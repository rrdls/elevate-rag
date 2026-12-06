#!/usr/bin/env python3
"""Vista de acompanhamento; nunca preenche ou aprova julgamentos científicos."""
from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from datetime import datetime
import hashlib
import json
import os
from pathlib import Path
import re
import tempfile

LABELS = {"contract": "Contrato e público", "draft": "Texto e inventário",
          "initial_review": "Revisão inicial integral", "source_search": "Busca de fontes",
          "source_validation": "Confronto integral das fontes", "final_review": "Revisão final"}
KINDS = {"sentence": "Frases", "heading": "Títulos", "object": "Objetos",
         "paragraph": "Parágrafos", "transition": "Conexões", "section": "Seções",
         "fragment": "Fragmento", "document": "Escopo global"}


def sha(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def load(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def located(path, base):
    p = Path(path)
    return p.resolve() if p.is_absolute() else (base / p).resolve()


def cell(value):
    return str(value).replace("|", "\\|").replace("\n", " ")


def link(path, base):
    return f"[{Path(path).name}](<{os.path.relpath(Path(path), base)}>)"


def atomic_text(path, text):
    path = Path(path)
    fd, name = tempfile.mkstemp(prefix=".andamento-", dir=path.parent)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as stream:
            stream.write(text)
        os.replace(name, path)
    finally:
        if os.path.exists(name):
            os.unlink(name)


def protected_paths(input_path, manifest_path, review_path, manifest, review):
    paths = [Path(input_path).resolve(), Path(manifest_path).resolve(), Path(review_path).resolve()]
    if manifest.get("profile"):
        paths.append(Path(manifest["profile"]["path"]).resolve())
    base = Path(review_path).resolve().parent
    for source in review.get("sources", []):
        for key in ("path", "original_path"):
            if source.get(key):
                paths.append(located(source[key], base))
    config = review.get("progress", {})
    for pdf in config.get("pdfs", []):
        paths.extend(Path(pdf[k]).resolve() for k in ("pdf", "receipt", "source"))
    paths.extend(Path(t["path"]).resolve() for t in config.get("tests", []))
    for package in config.get("execution_plan", {}).get("packages", []):
        paths.extend(located(e["path"], base) for e in package.get("evidence", []))
    return paths


def render(input_path, manifest_path, review_path, manifest, review, report=None):
    from audit_text import gate, load_catalog, protocol_digest
    from workflow_integrity import step_basis
    config = review["progress"]
    plan = config.get("execution_plan")
    if plan is not None:
        from execution_plan import validate_plan
        validate_plan(plan, Path(review_path).resolve().parent)
    output = Path(config["output"]).resolve()
    for protected in protected_paths(input_path, manifest_path, review_path, manifest, review):
        if output == protected or (output.exists() and protected.exists() and output.samefile(protected)):
            raise ValueError("Painel não pode sobrescrever manuscrito, perfil, registro ou evidência.")
    text = Path(input_path).read_text(encoding="utf-8")
    if report is None:
        report = gate(text, manifest, review, base=Path(review_path).resolve().parent, input_path=Path(input_path))
    base = output.parent
    now = datetime.now().astimezone().isoformat(timespec="seconds")
    stale = []
    digest = hashlib.sha256(text.encode()).hexdigest()
    if manifest.get("document_sha256") != digest or review.get("document_sha256") != digest:
        stale.append("texto diferente do inventário/registro")
    if manifest.get("protocol_sha256") != protocol_digest() or review.get("protocol_sha256") != protocol_digest():
        stale.append("protocolo alterado: revisão precisa ser retomada/revalidada")
    if any("alterad" in e.lower() or "hash" in e.lower() for e in report["errors"]):
        stale.append("há diagnóstico de integridade no gate; conferir o relatório detalhado")
    state = "DESATUALIZADO — REVALIDAÇÃO NECESSÁRIA" if stale else (
        "APROVADO SOB O ESCOPO REGISTRADO" if report["state"] == "ACCEPTED" else "REVISÃO EM ANDAMENTO — NÃO APROVADO")
    lines = ["# Andamento da revisão", "", f"Atualizado em: **{now}**.", "", f"Estado: **{state}**.", "",
             "Este arquivo é um snapshot gerado do registro, não um processo em segundo plano. Durante trabalho anunciado, mais de dez minutos sem atualização indica acompanhamento desatualizado.", "",
             f"Agora: {config.get('activity', 'Atividade não informada.')}", "",
             f"Próxima ação: {config.get('next', 'Próxima ação não informada.')}", ""]
    if plan is not None:
        from execution_plan import render_plan
        lines.extend(render_plan(plan, Path(review_path).resolve().parent))
    if stale:
        lines.extend(["Avisos de atualidade:", "", *[f"- {s}." for s in stale], ""])
    lines.extend(["## Etapas", "", "| Etapa | Execução válida nesta versão |", "| --- | --- |"])
    current = None
    for step in review.get("workflow", {}).get("steps", []):
        valid = not stale and step.get("status") == "DONE" and step.get("basis_sha256") == step_basis(step["id"], manifest, review)
        if not valid and current is None:
            current = LABELS.get(step["id"], step["id"])
        lines.append(f"| {LABELS.get(step['id'], step['id'])} | {'Concluída' if valid else 'Pendente ou exige revalidação'} |")
    lines.extend(["", f"Primeira etapa ainda não encerrada: **{current or 'nenhuma; conferir o gate integral'}**.", "",
                  "## Cobertura", "", "Conclusão local exige todos os critérios em PASS/NA justificados e origem aprovada quando aplicável. Não é aprovação do capítulo; se houver aviso de desatualização, os números abaixo são somente o registro salvo.", "",
                  "| Unidade | Total | Conclusão local registrada | Falta concluir |", "| --- | ---: | ---: | ---: |"])
    checks = defaultdict(list)
    for check in review.get("checks", []):
        checks[check["unit"]].append(check)
    origins = {a["unit"]: a for a in review.get("attribution_reviews", [])}
    complete = defaultdict(list)
    totals = Counter(u["kind"] for u in manifest["units"])
    catalog, _ = load_catalog()
    required = {kind: {c['id'] for c in catalog['criteria'] if c['mode']=='semantic' and kind in c['scopes']} for kind in KINDS}
    for unit in manifest["units"]:
        group = checks[unit["id"]]
        origin = origins.get(unit["id"])
        if group and {c['criterion'] for c in group} == required[unit['kind']] and len(group) == len(required[unit['kind']]) and all(c["status"] in {"PASS", "NA"} and c.get("reason") and c.get("anchors") for c in group) and (
            unit["kind"] not in {"sentence", "heading", "object"} or
            origin and origin["status"] == "PASS" and origin.get("claims") and all(c["status"] == "PASS" for c in origin["claims"])):
            complete[unit["kind"]].append(unit["id"])
    for kind, label in KINDS.items():
        if totals[kind]:
            lines.append(f"| {label} | {totals[kind]} | {len(complete[kind])} | {totals[kind]-len(complete[kind])} |")
    counts = Counter(c["status"] for c in review.get("checks", []))
    lines.extend(["", "Critérios registrados: " + "; ".join(f"{s}: {counts[s]}" for s in ("PASS", "NA", "UNKNOWN", "FAIL")) + ".", "",
                  f"Gate executado para este painel: **{report['state']}**, {len(report['errors'])} diagnósticos. Diagnósticos incluem revisão faltante; não são essa quantidade de defeitos de prosa.", "",
                  "## Fontes pendentes", "", "| Responsável | Pedidos abertos |", "| --- | ---: |"])
    requests = review.get("source_requests", [])
    opened = [q for q in requests if q["status"] == "OPEN"]
    for owner, label in (("agent", "Agente"), ("user", "Você")):
        lines.append(f"| {label} | {sum(q['owner']==owner for q in opened)} |")
    lines.extend(["", f"Resolvidos: {sum(q['status']=='RESOLVED' for q in requests)}; removidos com disposição: {sum(q['status']=='REMOVED' for q in requests)}.", ""])
    if opened:
        lines.extend(["| Pedido | Responsável / acesso | Falta verificar |", "| --- | --- | --- |"])
        for request in opened:
            lines.append(f"| {cell(request['id'])} | {cell(request['owner'])} / {cell(request['access'])} | {cell(request['need'])} |")
        lines.append("")
    lines.extend(["## PDF e testes", ""])
    for pdf in config.get("pdfs", []):
        try:
            receipt = load(pdf["receipt"])
            valid = sha(pdf["pdf"]) == receipt["pdf_sha256"] and sha(pdf["source"]) == receipt["chapter_sha256"] and not receipt.get("problems")
            lines.append(f"- {link(pdf['pdf'], base)}: {'atualizado para a fonte registrada' if valid else 'desatualizado ou com problemas'}; {receipt.get('pages', '?')} páginas; compilado em {receipt.get('built_at', '?')}.")
        except (OSError, KeyError, ValueError):
            lines.append(f"- {link(pdf['pdf'], base)}: recibo/artefato indisponível ou inválido.")
    for test in config.get("tests", []):
        p = Path(test["path"])
        try:
            raw = p.read_text(encoding="utf-8")
            match = re.search(r"Ran (\d+) tests? in [\d.]+s\s+OK\s*$", raw)
            result = f"{match[1]} testes passaram" if match else "resultado não reconhecido como aprovação de testes"
            if sha(p) != test["sha256"]:
                result = "log alterado desde o registro: conferir novamente"
            lines.append(f"- {link(p, base)}: {result}; registrado em {test['recorded_at']}. Não equivale à aprovação científica nem a uma nova execução.")
        except OSError:
            lines.append(f"- {link(p, base)}: log indisponível.")
    if not config.get("pdfs") and not config.get("tests"):
        lines.append("Artefatos e resultados técnicos ainda não registrados no acompanhamento.")
    lines.extend(["", "## Roadmap", ""])
    for item in config.get("roadmap", []):
        lines.append(f"- {item}")
    if not config.get("roadmap"):
        lines.append("Sem ações futuras adicionais registradas.")
    lines.extend(["", "## Registros", "", f"Manifesto: {link(manifest_path, base)}. Registro canônico: {link(review_path, base)}.", "",
                  "Commit/push finais não são inferidos do painel, do PDF ou dos testes: precisam de verificação explícita de Git e remoto no encerramento.", ""])
    atomic_text(output, "\n".join(lines))
    return {"state": "PROGRESS_VIEW_GENERATED", "scientific_state": report["state"], "output": str(output), "stale": bool(stale)}


def refresh(input_path, manifest_path, review_path, manifest, review, report=None):
    if review.get("progress", {}).get("output"):
        return render(input_path, manifest_path, review_path, manifest, review, report)
    return None


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    for option in ("input", "manifest", "review"):
        parser.add_argument("--"+option, required=True)
    for option in ("output", "activity", "next", "pdf", "pdf-receipt", "pdf-source"):
        parser.add_argument("--"+option)
    parser.add_argument("--roadmap", action="append")
    parser.add_argument("--test-log", action="append")
    parser.add_argument("--plan", help="Importar plano inicial para progress.execution_plan; não mantém segunda autoridade.")
    parser.add_argument("--set-package")
    parser.add_argument("--package-status", choices=("PENDING", "IN_PROGRESS", "BLOCKED", "DONE"))
    parser.add_argument("--package-reason")
    parser.add_argument("--package-blocker", default="")
    parser.add_argument("--package-evidence", action="append", default=[])
    args = parser.parse_args(argv)
    try:
        from audit_text import write_json
        manifest, review = load(args.manifest), load(args.review)
        config = review.setdefault("progress", {})
        if args.plan:
            if "execution_plan" in config:
                raise ValueError("Plano já registrado. Atualize o pacote; mudança estrutural exige delta justificado no histórico do plano canônico.")
            if Path(args.plan).resolve() in {Path(args.review).resolve(), Path(args.input).resolve(), Path(args.manifest).resolve()}:
                raise ValueError("Entrada do plano precisa ser distinta dos registros científicos.")
            config["execution_plan"] = load(args.plan)
        package_options = (args.package_status, args.package_reason, args.package_blocker, args.package_evidence)
        if args.set_package:
            if not args.package_status or not args.package_reason or "execution_plan" not in config:
                raise ValueError("Atualização exige plano, --package-status e --package-reason.")
            from execution_plan import update_package
            config["execution_plan"] = update_package(
                config["execution_plan"], args.set_package, args.package_status,
                args.package_reason, args.package_evidence, args.package_blocker,
                base=Path(args.review).resolve().parent)
        elif any(package_options):
            raise ValueError("Opções de pacote exigem --set-package.")
        for field in ("output", "activity", "next"):
            value = getattr(args, field)
            if value is not None:
                config[field] = str(Path(value).resolve()) if field == "output" else value
        if not config.get("output") or not config.get("activity") or not config.get("next"):
            raise ValueError("Primeiro uso exige --output, --activity e --next.")
        if args.roadmap is not None:
            config["roadmap"] = args.roadmap
        trio = (args.pdf, args.pdf_receipt, args.pdf_source)
        if any(trio):
            if not all(trio):
                raise ValueError("PDF exige --pdf, --pdf-receipt e --pdf-source juntos.")
            pdf = dict(zip(("pdf", "receipt", "source"), (str(Path(p).resolve()) for p in trio)))
            config["pdfs"] = [p for p in config.get("pdfs", []) if p["pdf"] != pdf["pdf"]] + [pdf]
        if args.test_log:
            config["tests"] = [{"path": str(Path(p).resolve()), "sha256": sha(p), "recorded_at": datetime.now().astimezone().isoformat(timespec="seconds")} for p in args.test_log]
        ledger = Path(args.review).resolve()
        for protected in protected_paths(args.input, args.manifest, args.review, manifest, review):
            if protected == ledger:
                continue
            if ledger.exists() and protected.exists() and ledger.samefile(protected):
                raise ValueError("Registro não pode sobrescrever uma fonte ou manuscrito.")
        for source in review.get("sources", []):
            for field in ("path", "original_path"):
                if source.get(field) and ledger == located(source[field], ledger.parent):
                    raise ValueError("Registro não pode ser também uma fonte de evidência.")
        if ledger in {Path(args.input).resolve(), Path(args.manifest).resolve()}:
            raise ValueError("Registro, entrada e manifesto precisam de caminhos distintos.")
        result = render(args.input, args.manifest, args.review, manifest, review)
        # Gravar somente metadados de acompanhamento; nunca os julgamentos.
        write_json(args.review, review)
        print(json.dumps(result, ensure_ascii=False))
        return 0
    except (OSError, ValueError, KeyError, TypeError) as exc:
        print(json.dumps({"state": "INVALID_INPUT", "error": str(exc)}, ensure_ascii=False))
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
