"""Finite operational packages; never assign scientific acceptance or judgments."""

from __future__ import annotations

import copy
from datetime import datetime, timezone
import hashlib
from pathlib import Path
import re


STATUSES = frozenset({"PENDING", "IN_PROGRESS", "BLOCKED", "DONE"})
TEXT_FIELDS = ("title", "deliverable", "done_when", "owner", "next_action")


def _text(value, label):
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"Plano: {label} precisa ser texto não vazio.")


def _date(value, label):
    _text(value, label)
    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError as exc:
        raise ValueError(f"Plano: {label} precisa ser data ISO com fuso.") from exc
    if parsed.tzinfo is None:
        raise ValueError(f"Plano: {label} precisa incluir fuso.")


def _path(value, base):
    location = Path(value)
    return (location if location.is_absolute() else Path(base) / location).resolve()


def _sha(location):
    try:
        if not location.is_file():
            raise ValueError(f"Plano: evidência não é arquivo existente: {location}.")
        result = hashlib.sha256()
        with location.open("rb") as stream:
            for block in iter(lambda: stream.read(1024 * 1024), b""):
                result.update(block)
        return result.hexdigest()
    except OSError as exc:
        raise ValueError(f"Plano: evidência inacessível: {location}.") from exc


def _validate_plan(plan, base, *, check_evidence=True):
    if not isinstance(plan, dict) or type(plan.get("schema_version")) is not int or plan["schema_version"] != 1:
        raise ValueError("Plano: schema_version deve ser 1.")
    for key in ("id", "goal", "scope", "completion_criterion"):
        _text(plan.get(key), key)
    _date(plan.get("updated_at"), "updated_at")
    packages = plan.get("packages")
    if not isinstance(packages, list) or not packages:
        raise ValueError("Plano: packages precisa ser lista não vazia.")
    history = plan.get("history")
    if not isinstance(history, list) or any(not isinstance(event, dict) for event in history):
        raise ValueError("Plano: history precisa ser lista de eventos.")
    indexed = {}
    for package in packages:
        if not isinstance(package, dict):
            raise ValueError("Plano: pacote precisa ser objeto.")
        pid = package.get("id")
        _text(pid, "ID do pacote")
        if pid in indexed:
            raise ValueError(f"Plano: ID de pacote duplicado: {pid}.")
        indexed[pid] = package
        for key in TEXT_FIELDS:
            _text(package.get(key), f"{pid}.{key}")
        status = package.get("status")
        if not isinstance(status, str) or status not in STATUSES:
            raise ValueError(f"Plano: estado inválido em {pid}.")
        dependencies = package.get("depends_on")
        if not isinstance(dependencies, list) or any(not isinstance(dep, str) or not dep.strip() for dep in dependencies):
            raise ValueError(f"Plano: dependências inválidas em {pid}.")
        if len(dependencies) != len(set(dependencies)):
            raise ValueError(f"Plano: dependências duplicadas em {pid}.")
        blocker = package.get("blocker")
        if not isinstance(blocker, str) or (status == "BLOCKED" and not blocker.strip()) or (status != "BLOCKED" and blocker.strip()):
            raise ValueError(f"Plano: bloqueio incompatível com o estado de {pid}.")
        evidence = package.get("evidence")
        if not isinstance(evidence, list):
            raise ValueError(f"Plano: evidências inválidas em {pid}.")
        if status == "DONE" and not evidence:
            raise ValueError(f"Plano: DONE exige evidência em {pid}.")
        seen = set()
        for item in evidence:
            if not isinstance(item, dict):
                raise ValueError(f"Plano: evidência inválida em {pid}.")
            _text(item.get("path"), f"{pid}.evidence.path")
            signature = item.get("sha256")
            if not isinstance(signature, str) or not re.fullmatch(r"[0-9a-f]{64}", signature):
                raise ValueError(f"Plano: SHA-256 inválido em {pid}.")
            location = _path(item["path"], base)
            if location in seen:
                raise ValueError(f"Plano: evidência duplicada em {pid}.")
            seen.add(location)
            if check_evidence and _sha(location) != signature:
                raise ValueError(f"Plano: evidência alterada em {pid}: {location}.")
    for pid, package in indexed.items():
        for dep in package["depends_on"]:
            if dep not in indexed:
                raise ValueError(f"Plano: dependência inexistente {dep} em {pid}.")
            if package["status"] in {"IN_PROGRESS", "DONE"} and indexed[dep]["status"] != "DONE":
                raise ValueError(f"Plano: {package['status']} em {pid} depende de pacote ainda não fechado: {dep}.")
    # Kahn's algorithm avoids recursion limits for large, finite plans.
    remaining = {pid: len(package["depends_on"]) for pid, package in indexed.items()}
    children = {pid: [] for pid in indexed}
    for pid, package in indexed.items():
        for dep in package["depends_on"]:
            children[dep].append(pid)
    ready = [pid for pid, count in remaining.items() if count == 0]
    visited = 0
    while ready:
        pid = ready.pop()
        visited += 1
        for child in children[pid]:
            remaining[child] -= 1
            if remaining[child] == 0:
                ready.append(child)
    if visited != len(indexed):
        raise ValueError("Plano: ciclo de dependências, incluindo possível autorreferência.")


def validate_plan(plan, base: Path) -> None:
    """Validate structure, dependencies and current evidence, without any writes."""
    _validate_plan(plan, base)


def _invalid_evidence_packages(plan, base):
    invalid = set()
    for package in plan["packages"]:
        for item in package["evidence"]:
            try:
                current = _sha(_path(item["path"], base))
            except (OSError, ValueError, RuntimeError):
                invalid.add(package["id"])
                break
            if current != item["sha256"]:
                invalid.add(package["id"])
                break
    return invalid


def _invalidation_closure(plan, roots):
    children = {package["id"]: [] for package in plan["packages"]}
    for package in plan["packages"]:
        for dependency in package["depends_on"]:
            children[dependency].append(package["id"])
    affected = set(roots)
    pending = list(roots)
    while pending:
        for child in children[pending.pop()]:
            if child not in affected:
                affected.add(child)
                pending.append(child)
    return affected


def _cell(value):
    return str(value).replace("|", "\\|").replace("\r", " ").replace("\n", " ")


def render_plan(plan, base: Path) -> list[str]:
    """Render all remaining work; DONE means operational delivery only."""
    validate_plan(plan, base)
    packages = plan["packages"]
    indexed = {package["id"]: package for package in packages}
    pending = {package["id"]: [dep for dep in package["depends_on"] if indexed[dep]["status"] != "DONE"] for package in packages}
    done = sum(package["status"] == "DONE" for package in packages)
    ready = [package for package in packages if package["status"] == "PENDING" and not pending[package["id"]]]
    blocked = [package for package in packages if package["status"] == "BLOCKED" or (package["status"] != "DONE" and pending[package["id"]])]
    lines = ["## Plano de execução", "", f"Objetivo: {_cell(plan['goal'])}", "",
             f"Escopo: {_cell(plan['scope'])}", "",
             f"Pacotes: totais {len(packages)}; fechados {done}; restantes {len(packages) - done}; prontos {len(ready)}; bloqueados {len(blocked)}.", "",
             "Prontos são pacotes PENDING com dependências fechadas. Bloqueados incluem bloqueios explícitos e dependências pendentes.", "",
             "DONE registra entrega operacional; não representa aprovação científica. O encerramento exige o critério global e as verificações científicas correspondentes.", "",
             f"Critério de encerramento: {_cell(plan['completion_criterion'])}", "",
             f"Última atualização do plano: {_cell(plan['updated_at'])}.", "",
             "| ID | Título | Estado | Dependências pendentes | O que falta / critério de saída |",
             "| --- | --- | --- | --- | --- |"]
    for package in packages:
        detail = f"Critério: {package['done_when']}"
        if package["status"] != "DONE":
            detail = f"Próxima ação: {package['next_action']}. {detail}"
        if package["blocker"]:
            detail = f"Bloqueio: {package['blocker']}. {detail}"
        lines.append("| " + " | ".join(_cell(value) for value in (package["id"], package["title"], package["status"], ", ".join(pending[package["id"]]) or "—", detail)) + " |")
    lines.extend(["", "Pacotes ativos e próximas ações:", ""])
    active = [package for package in packages if package["status"] == "IN_PROGRESS"]
    if not active:
        lines.append("Nenhum pacote IN_PROGRESS registrado.")
    for package in active:
        lines.append(f"- {_cell(package['id'])} ({_cell(package['owner'])}): {_cell(package['next_action'])}.")
    lines.extend(["", "Prontos para iniciar: " + (", ".join(_cell(package["id"]) for package in ready) or "nenhum") + ".", ""])
    return lines


def update_package(plan, pid, status, reason, evidence_paths=(), blocker="", *, base=None) -> dict:
    """Return a validated copy, explicitly invalidating dependent deliveries.

    Relative evidence paths use base, defaulting to the current directory.
    A non-DONE update archives evidence of the target, every package with
    invalid evidence, and all their descendants. Descendants become PENDING;
    BLOCKED descendants retain their state and explanation. Every invalidation
    records the supplied reason, original evidence and triggering roots.
    DONE updates always require strictly current prior evidence: changing a
    file and supplying its new hash cannot silently renew an old delivery.
    No file is created or overwritten, and failures never mutate the input.
    """
    base = Path.cwd() if base is None else Path(base)
    _text(reason, "razão da atualização")
    if not isinstance(status, str) or status not in STATUSES:
        raise ValueError("Plano: estado de atualização inválido.")
    _validate_plan(plan, base, check_evidence=status == "DONE")
    if isinstance(evidence_paths, (str, bytes, Path)):
        raise ValueError("Plano: evidence_paths precisa ser sequência de caminhos.")
    updated = copy.deepcopy(plan)
    package = next((item for item in updated["packages"] if item["id"] == pid), None)
    if package is None:
        raise ValueError(f"Plano: pacote inexistente: {pid}.")
    prior = package["status"]
    now = datetime.now(timezone.utc).isoformat(timespec="seconds")
    invalidation_metadata = {}
    if status != "DONE":
        invalid_roots = _invalid_evidence_packages(plan, base)
        roots = {pid} | invalid_roots
        affected = _invalidation_closure(plan, roots)
        for item in updated["packages"]:
            if item["id"] not in affected:
                continue
            old_status = item["status"]
            archived = copy.deepcopy(item["evidence"])
            new_status = status if item["id"] == pid else (
                "BLOCKED" if old_status == "BLOCKED" else "PENDING")
            # Preserve blocked descendants' original access/context explanation.
            new_blocker = blocker if item["id"] == pid else (
                item["blocker"] if new_status == "BLOCKED" else "")
            item.update(status=new_status, blocker=new_blocker, evidence=[])
            if item["id"] == pid or old_status != new_status or archived:
                event = {
                    "recorded_at": now, "package_id": item["id"],
                    "from_status": old_status, "to_status": new_status,
                    "reason": reason, "action": "INVALIDATE_EVIDENCE_AND_DEPENDENTS",
                    "trigger_package_id": pid, "invalidation_roots": sorted(roots),
                    "invalid_evidence_roots": sorted(invalid_roots),
                    "invalidated_evidence": archived, "evidence": [],
                }
                if item["id"] == pid:
                    invalidation_metadata = {key: event[key] for key in (
                        "action", "trigger_package_id", "invalidation_roots",
                        "invalid_evidence_roots", "invalidated_evidence")}
                else:
                    updated["history"].append(event)
    evidence = {_path(item["path"], base): item for item in package["evidence"]}
    new_evidence = []
    try:
        for value in evidence_paths:
            if not isinstance(value, (str, Path)) or not str(value).strip():
                raise ValueError("Plano: caminho de evidência inválido.")
            location = _path(value, base)
            item = {"path": str(location), "sha256": _sha(location)}
            evidence[location] = item
            new_evidence.append(copy.deepcopy(item))
    except TypeError as exc:
        raise ValueError("Plano: evidence_paths precisa ser sequência de caminhos.") from exc
    package.update(status=status, blocker=blocker, evidence=list(evidence.values()))
    updated["updated_at"] = now
    updated["history"].append({"recorded_at": now, "package_id": pid, "from_status": prior,
                               "to_status": status, "reason": reason, "evidence": new_evidence,
                               **invalidation_metadata})
    validate_plan(updated, base)
    return updated
