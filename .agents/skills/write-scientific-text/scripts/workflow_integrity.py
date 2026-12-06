"""Evidence-backed execution checkpoints and source acquisition queue.

The canonical state is review.json. A checklist records execution, not truth;
scientific acceptance remains the responsibility of the complete semantic gate.
"""

import copy
import hashlib
import json
from datetime import datetime, timezone

from review_integrity import ORIGINS

STEPS = ("contract", "draft", "initial_review", "source_search", "source_validation", "final_review")
LABELS = {"contract": "Contrato e público", "draft": "Rascunho completo",
          "initial_review": "Revisão inicial", "source_search": "Busca e fila de fontes",
          "source_validation": "Confronto das fontes", "final_review": "Revisão final"}


def fingerprint(value):
    raw = json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()


def workflow_template():
    return {"steps": [{"id": sid, "status": "UNKNOWN", "reason": "", "anchors": [],
                       "basis_sha256": "", "recorded_at": "", "reviewer": ""} for sid in STEPS],
            "history": [], "reconciliation": None}


def claims_by_id(review):
    result, errors = {}, []
    records = review.get("attribution_reviews", [])
    if not isinstance(records, list):
        return {}, ["Inventário de autoria inválido."]
    for record in records:
        if not isinstance(record, dict) or not isinstance(record.get("claims"), list):
            continue
        for claim in record["claims"]:
            cid = claim.get("id") if isinstance(claim, dict) else None
            if not isinstance(cid, str) or not cid.strip() or cid in result:
                errors.append("Proposição sem identificador estável único.")
                continue
            result[cid] = {**claim, "unit": record.get("unit")}
    return result, errors


def step_basis(sid, manifest, review):
    common = {"document": manifest["document_sha256"], "protocol": manifest["protocol_sha256"],
              "profile": manifest.get("profile"), "contract": review.get("contract")}
    if sid in {"initial_review", "final_review"}:
        common.update({k: review.get(k) for k in ("coverage", "checks", "risk_reviews", "attribution_reviews", "sources", "witnesses")})
    if sid in {"source_search", "source_validation", "final_review"}:
        common.update({k: review.get(k) for k in ("source_requests", "references", "sources", "attribution_reviews", "witnesses")})
    return fingerprint(common)


def historical_claims(review):
    result = {}
    workflow = review.get("workflow", {})
    for snapshot in workflow.get("history", []) if isinstance(workflow, dict) else []:
        if isinstance(snapshot, dict):
            for cid, claim in snapshot.get("claims", {}).items():
                if isinstance(claim, dict):
                    result[cid] = claim
    return result


def validate_requests(review, units, sources, meaningful, valid_anchors, require_closed=False):
    claims, errors = claims_by_id(review)
    requests = review.get("source_requests")
    if not isinstance(requests, list):
        return errors + ["Fila de fontes ausente ou inválida."]
    references = {r["id"]: r for r in review.get("references", []) if isinstance(r, dict) and isinstance(r.get("id"), str)} if isinstance(review.get("references"), list) else {}
    old_claims = historical_claims(review)
    seen, covered = set(), set()
    for request in requests:
        if not isinstance(request, dict) or not meaningful(request.get("id")) or request["id"] in seen:
            errors.append("Pedido de fonte sem identificador único.")
            continue
        rid = request["id"]
        seen.add(rid)
        targets = request.get("claims")
        if not isinstance(targets, list) or not targets or any(not isinstance(t, str) for t in targets) or len(set(targets)) != len(targets):
            errors.append(rid + ": proposições-alvo inválidas.")
            continue
        covered.update(targets)
        if not meaningful(request.get("need")) or request.get("owner") not in {"agent", "user"} or request.get("access") not in {"UNKNOWN", "AVAILABLE", "UNAVAILABLE", "ABSTRACT_ONLY"}:
            errors.append(rid + ": necessidade, responsável ou acesso inválidos.")
        reference = references.get(request.get("reference")) if isinstance(request.get("reference"), str) else None
        if request.get("reference") is not None and reference is None:
            errors.append(rid + ": obra candidata não registrada.")
        attempts = request.get("attempts")
        if not isinstance(attempts, list):
            attempts = []
            errors.append(rid + ": tentativas de acesso inválidas.")
        attempted_access = set()
        for attempt in attempts:
            if (not isinstance(attempt, dict) or attempt.get("outcome") not in {"AVAILABLE", "UNAVAILABLE", "ABSTRACT_ONLY"}
                    or not meaningful(attempt.get("reason")) or not valid_anchors(attempt, "D0001")
                    or not any(isinstance(a, dict) and isinstance(a.get("source"), str) and a["source"] in sources for a in attempt.get("anchors", []))):
                errors.append(rid + ": acesso sem tentativa e evidência localizadas.")
            else:
                attempted_access.add(attempt["outcome"])
        if request.get("owner") == "user" and (request.get("access") not in {"UNAVAILABLE", "ABSTRACT_ONLY"}
                or request.get("access") not in attempted_access or not reference
                or reference.get("verification", {}).get("status") != "PASS"):
            errors.append(rid + ": download delegado sem obra verificada e acesso insuficiente comprovado.")
        if request.get("access") == "AVAILABLE" and request.get("owner") != "agent":
            errors.append(rid + ": fonte acessível deve ser consultada pelo agente.")
        status = request.get("status")
        if status not in {"OPEN", "RESOLVED", "REMOVED"}:
            errors.append(rid + ": estado inválido do pedido.")
        if status == "OPEN":
            if any(t not in claims for t in targets):
                errors.append(rid + ": alvo mudou; reconciliar a pendência, não descartá-la.")
            if require_closed:
                errors.append(rid + ": fonte pendente impede aprovação.")
        elif status == "RESOLVED":
            if not meaningful(request.get("resolution")) or not valid_anchors(request, "D0001"):
                errors.append(rid + ": resolução sem explicação e evidências.")
            for target in targets:
                claim = claims.get(target)
                if not claim or claim.get("status") != "PASS" or not claim.get("support"):
                    errors.append(rid + ": proposição resolvida sem suporte aprovado: " + target)
                elif reference and not any(isinstance(a, dict) and isinstance(a.get("source"), str) and sources.get(a["source"], {}).get("reference") == reference["id"] for a in claim["support"]):
                    errors.append(rid + ": apoio não provém da obra solicitada: " + target)
        elif status == "REMOVED":
            text = units.get("D0001", {}).get("text", "")
            if not meaningful(request.get("resolution")) or not valid_anchors(request, "D0001"):
                errors.append(rid + ": remoção sem disposição explícita e evidências atuais.")
            for target in targets:
                old = old_claims.get(target)
                if target in claims or not old or not meaningful(old.get("quote")) or old["quote"] in text:
                    errors.append(rid + ": remoção não demonstrada no histórico/texto atual: " + target)
    for cid, claim in claims.items():
        if claim.get("origin") == "external" and (claim.get("status") != "PASS" or not claim.get("support")) and cid not in covered:
            errors.append(cid + ": afirmação externa sem suporte e sem pedido de fonte rastreável.")
    return errors


def examined(review, expected, units, risks, meaningful, valid_anchors):
    """UNKNOWN can be examined and explained; an empty UNKNOWN seed cannot."""
    errors, seen = [], set()
    for check in review.get("checks", []) if isinstance(review.get("checks"), list) else []:
        if not isinstance(check, dict):
            errors.append("Julgamento inválido na revisão inicial.")
            continue
        key = (check.get("unit"), check.get("criterion")) if isinstance(check.get("unit"), str) and isinstance(check.get("criterion"), str) else None
        if key not in expected or key in seen:
            errors.append("Revisão inicial com julgamento extra ou duplicado.")
            continue
        seen.add(key)
        if check.get("status") not in {"PASS", "FAIL", "UNKNOWN", "NA"} or not meaningful(check.get("reason")) or not valid_anchors(check, key[0]):
            errors.append("Revisão inicial sem exame documentado: " + str(key))
    if set(expected) != seen:
        errors.append("Revisão inicial não examinou todos os critérios.")
    coverage = review.get("coverage", {})
    if not isinstance(coverage, dict) or coverage.get("status") != "PASS" or not meaningful(coverage.get("reason")) or not valid_anchors(coverage, "D0001"):
        errors.append("Revisão inicial sem conferência de cobertura.")
    claims, claim_errors = claims_by_id(review)
    errors.extend(claim_errors)
    by_unit = {c.get("unit") for c in claims.values() if isinstance(c.get("unit"), str)}
    needed = {u["id"] for u in units.values() if u["kind"] in {"sentence", "heading", "object"}}
    if needed - by_unit:
        errors.append("Revisão inicial deixou unidades sem proposições/rótulos classificados.")
    for record in review.get("attribution_reviews", []):
        if isinstance(record, dict) and record.get("unit") in needed and record.get("unit_sha256") != hashlib.sha256(units[record["unit"]]["text"].encode("utf-8")).hexdigest():
            errors.append("Revisão inicial com snapshot de autoria desatualizado.")
    for cid, claim in claims.items():
        if not isinstance(claim.get("origin"), str) or claim["origin"] not in ORIGINS or not meaningful(claim.get("reason")):
            errors.append(cid + ": origem e pendência não examinadas.")
    for uid in needed:
        text, covered = units[uid]["text"], set()
        for claim in claims.values():
            if claim.get("unit") != uid:
                continue
            start, end = claim.get("start"), claim.get("end")
            if type(start) is not int or type(end) is not int or not 0 <= start < end <= len(text) or claim.get("quote") != text[start:end]:
                errors.append(uid + ": proposição sem localização exata.")
                continue
            covered.update(range(start, end))
            for citation in claim.get("citations", []):
                token = citation.get("quote") if isinstance(citation, dict) else None
                if isinstance(token, str) and token and token in text:
                    first = text.find(token)
                    covered.update(range(first, first + len(token)))
        if any(c.isalnum() and i not in covered for i, c in enumerate(text)):
            errors.append(uid + ": informação sem classificação na revisão inicial.")
    expected_risks = {r["id"]: r for r in risks}
    seen_risks = set()
    for record in review.get("risk_reviews", []) if isinstance(review.get("risk_reviews"), list) else []:
        rid = record.get("id") if isinstance(record, dict) else None
        if not isinstance(rid, str) or rid not in expected_risks or rid in seen_risks:
            errors.append("Revisão inicial de alertas duplicada ou inválida.")
            continue
        seen_risks.add(rid)
        if record.get("status") not in {"PASS", "FAIL", "UNKNOWN"} or not meaningful(record.get("reason")) or not valid_anchors(record, expected_risks[rid]["unit"]):
            errors.append("Alerta sem exame na revisão inicial: " + rid)
    if set(expected_risks) != seen_risks:
        errors.append("Revisão inicial não examinou todos os alertas.")
    return errors


def validate_steps(manifest, review, meaningful, valid_anchors, through="final_review"):
    errors = []
    workflow = review.get("workflow")
    if not isinstance(workflow, dict) or not isinstance(workflow.get("steps"), list):
        return ["Checklist de execução ausente."]
    steps = workflow["steps"]
    if [s.get("id") if isinstance(s, dict) else None for s in steps] != list(STEPS):
        return ["Checklist de execução incompleto, duplicado ou fora de ordem."]
    last = None
    for step in steps[:STEPS.index(through) + 1]:
        sid = step["id"]
        if step.get("status") != "DONE" or not meaningful(step.get("reason")) or not valid_anchors(step, "D0001") or step.get("basis_sha256") != step_basis(sid, manifest, review):
            errors.append(LABELS[sid] + ": etapa pendente, sem evidência ou desatualizada.")
        try:
            when = datetime.fromisoformat(step.get("recorded_at", "").replace("Z", "+00:00"))
            if when.tzinfo is None or when > datetime.now(timezone.utc) or (last and when < last):
                raise ValueError("ordem")
            last = when
        except (ValueError, TypeError, AttributeError):
            errors.append(LABELS[sid] + ": execução sem data ou fora da sequência.")
        if not meaningful(step.get("reviewer")):
            errors.append(LABELS[sid] + ": responsável não identificado.")
    history = workflow.get("history")
    if not isinstance(history, list):
        errors.append("Histórico de retomada inválido.")
    elif history:
        reconciliation = workflow.get("reconciliation")
        if not isinstance(reconciliation, dict) or reconciliation.get("status") != "PASS" or not meaningful(reconciliation.get("reason")) or not valid_anchors(reconciliation, "D0001"):
            errors.append("Retomada sem reconciliação explícita das pendências anteriores.")
        previous_ids = set()
        for previous in history:
            if not isinstance(previous, dict) or not isinstance(previous.get("source_requests"), list) or not isinstance(previous.get("claims"), dict):
                errors.append("Snapshot anterior sem fila/proposições preservadas.")
                continue
            if previous.get("snapshot_sha256") != fingerprint({k: v for k, v in previous.items() if k != "snapshot_sha256"}):
                errors.append("Snapshot histórico alterado.")
            previous_ids.update(r.get("id") for r in previous["source_requests"] if isinstance(r, dict) and isinstance(r.get("id"), str))
        current_ids = {r.get("id") for r in review.get("source_requests", []) if isinstance(r, dict) and isinstance(r.get("id"), str)} if isinstance(review.get("source_requests"), list) else set()
        if previous_ids - current_ids:
            errors.append("Pedidos anteriores desapareceram sem disposição: " + ", ".join(sorted(previous_ids - current_ids)))
    return errors


def record_step(sid, reason, anchors, manifest, review, units, sources, expected, meaningful, valid_anchors, gate_errors):
    errors = []
    workflow = review.get("workflow")
    if not isinstance(workflow, dict) or not isinstance(workflow.get("steps"), list) or [s.get("id") if isinstance(s, dict) else None for s in workflow["steps"]] != list(STEPS):
        return ["Checklist de execução inválido; gerar o registro inicial."]
    if sid not in STEPS or not meaningful(reason) or not valid_anchors({"anchors": anchors}, "D0001"):
        return ["Etapa, motivo ou evidências inválidos."]
    if not meaningful(review.get("reviewer", {}).get("id")):
        errors.append("Responsável pela execução não identificado.")
    index = STEPS.index(sid)
    if index:
        errors.extend(validate_steps(manifest, review, meaningful, valid_anchors, STEPS[index - 1]))
    if any("Hash de revisão" in e or "Manifesto alterado" in e or "Fonte inacessível" in e or "perfil" in e.lower() for e in gate_errors):
        errors.append("Snapshot atual inválido; reinspecionar antes de registrar uma etapa.")
    contract = review.get("contract", {})
    if sid == "contract":
        for key in ("operation", "language", "audience", "discipline", "purpose"):
            if not meaningful(contract.get(key)):
                errors.append("Contrato incompleto: " + key)
        for key in ("permitted_sources", "excluded_sources"):
            if not isinstance(contract.get(key), list) or any(not meaningful(v) for v in contract[key]):
                errors.append("Contrato sem limites de fontes explícitos: " + key)
    if sid == "draft" and manifest["automatic_failures"]:
        errors.append("Rascunho sem inventário mecanicamente íntegro.")
    if sid == "initial_review":
        errors.extend(examined(review, expected, units, manifest["risks"], meaningful, valid_anchors))
    if sid in {"source_search", "source_validation"}:
        errors.extend(validate_requests(review, units, sources, meaningful, valid_anchors, require_closed=sid == "source_validation"))
    if sid == "source_search" and any("existência não verificada" in e or "diverge da fonte de verificação" in e or "identidade bibliográfica incompleta" in e for e in gate_errors):
        errors.append("Obra candidata sem identidade bibliográfica verificada; não delegar um download presumido.")
    if sid == "source_validation":
        relevant = {"F06", "F07", "F15", "F21", "F22", "D07", "D11", "O03", "O07"}
        for check in review.get("checks", []):
            if check.get("criterion") in relevant and check.get("status") not in {"PASS", "NA"}:
                errors.append("Confronto das fontes pendente: " + str((check.get("unit"), check.get("criterion"))))
        if any("Atribuição:" in e or "NA indevido" in e for e in gate_errors):
            errors.append("Confronto de autoria/fontes ainda contém defeitos ou lacunas.")
    if sid == "final_review":
        errors.extend(gate_errors)
    if errors:
        return errors
    step = workflow["steps"][index]
    step.update(status="DONE", reason=reason, anchors=anchors, basis_sha256=step_basis(sid, manifest, review),
                recorded_at=datetime.now(timezone.utc).isoformat(), reviewer=review.get("reviewer", {}).get("id", ""))
    # Updating an earlier checkpoint never silently preserves later approvals.
    for later in workflow["steps"][index + 1:]:
        later.update(status="UNKNOWN", basis_sha256="", recorded_at="", reviewer="")
    return []


def resume_review(previous, fresh, units, previous_base=None):
    """Carry needs/history, never carry scientific approval into a new snapshot."""
    claims, _ = claims_by_id(previous)
    old_workflow = previous.get("workflow", {})
    history = copy.deepcopy(old_workflow.get("history", [])) if isinstance(old_workflow, dict) else []
    snapshot = {"review_sha256": fingerprint(previous), "document_sha256": previous.get("document_sha256"),
                    "protocol_sha256": previous.get("protocol_sha256"), "claims": claims,
                    "source_requests": copy.deepcopy(previous.get("source_requests", [])),
                    "steps": copy.deepcopy(old_workflow.get("steps", [])) if isinstance(old_workflow, dict) else []}
    snapshot["snapshot_sha256"] = fingerprint(snapshot)
    history.append(snapshot)
    fresh["workflow"]["history"] = history
    fresh["workflow"]["reconciliation"] = {"status": "UNKNOWN", "reason": "", "anchors": []}
    for key in ("sources", "references", "source_requests", "reviewer", "profile_overrides"):
        fresh[key] = copy.deepcopy(previous.get(key, fresh[key]))
    if previous_base is not None:
        from pathlib import Path
        for source in fresh["sources"]:
            for field in ("path", "original_path"):
                if isinstance(source.get(field), str) and not Path(source[field]).is_absolute():
                    source[field] = str((previous_base / source[field]).resolve())
    # Keep user/task choices while preferring the new selected profile defaults.
    for key in ("operation", "purpose", "position", "before_is_boundary", "after_is_boundary", "permitted_sources", "excluded_sources"):
        if key in previous.get("contract", {}):
            fresh["contract"][key] = copy.deepcopy(previous["contract"][key])
    for key in ("language", "audience", "discipline", "reader_context"):
        if not fresh["contract"].get(key) and key in previous.get("contract", {}):
            fresh["contract"][key] = copy.deepcopy(previous["contract"][key])
    for key, value in fresh.get("profile_overrides", {}).items():
        fresh["contract"][key] = copy.deepcopy(value)
    for request in fresh.get("source_requests", []):
        if request.get("status") == "RESOLVED":
            request.update(status="OPEN", owner="agent", resolution="", anchors=[])
    old_by_snapshot = {}
    old_by_id = {}
    for record in previous.get("attribution_reviews", []):
        if isinstance(record, dict) and isinstance(record.get("claims"), list):
            signature = record.get("unit_sha256")
            if isinstance(signature, str):
                old_by_snapshot.setdefault(signature, []).append(record)
            if isinstance(record.get("unit"), str):
                old_by_id[record["unit"]] = record
    # Match only exact whole unit text; changed units require explicit remapping.
    for record in fresh["attribution_reviews"]:
        candidates = old_by_snapshot.get(record["unit_sha256"], [])
        prior = candidates.pop(0) if candidates else None
        # Backward-compatible identity preservation for an unchanged whole input.
        if prior is None and previous.get("document_sha256") == fresh["document_sha256"]:
            candidate = old_by_id.get(record["unit"])
            text = units[record["unit"]]["text"]
            if candidate and all(isinstance(c, dict) and type(c.get("start")) is int and type(c.get("end")) is int and text[c["start"]:c["end"]] == c.get("quote") for c in candidate["claims"]):
                prior = candidate
        if prior:
            record["claims"] = copy.deepcopy(prior["claims"])
            for claim in record["claims"]:
                claim.update(status="UNKNOWN", reason="")
    return fresh


def pending_markdown(manifest, review, report):
    claims, claim_errors = claims_by_id(review)
    old = historical_claims(review)
    references = {r["id"]: r for r in review.get("references", []) if isinstance(r, dict) and isinstance(r.get("id"), str)}
    lines = ["# Pendências de fontes e validação", "", "Vista gerada do registro de revisão; não editar como fonte de verdade.",
             "", "Estado: RASCUNHO — NÃO APROVADO" if report["state"] != "ACCEPTED" else "Estado: APROVADO NO ESCOPO DO REGISTRO",
             "Documento: " + manifest["document_sha256"], ""]
    requests = review.get("source_requests", [])
    if not report.get("source_search_ready"):
        lines.extend(["A fila ainda exige conferência: a etapa de busca não tem execução atual válida. Pedidos ao usuário não são liberados nesta vista.", ""])
    for owner, label in (("user", "Arquivos necessários do usuário"), ("agent", "Pendências do agente")):
        lines.extend(["## " + label, ""])
        selected = [r for r in requests if isinstance(r, dict) and r.get("status") == "OPEN" and r.get("owner") == owner and (owner == "agent" or report.get("source_search_ready"))]
        if not selected:
            lines.extend(["Nenhum pedido registrado nesta categoria. Isso não comprova validação completa.", ""])
        for request in selected:
            identity = references.get(request.get("reference"), {}).get("identity", {})
            lines.extend(["### " + str(request.get("id")), "", "Obra: " + str(identity.get("title", "Fonte ainda a localizar")),
                          "Autoria/ano: " + str(identity.get("author", "não identificada")) + " / " + str(identity.get("year", "não identificado")),
                          "DOI/URL: " + str(identity.get("identifier", "não identificado; não inventar")),
                          "Acesso: " + str(request.get("access")), "Necessidade: " + str(request.get("need")), ""])
            for cid in request.get("claims", []):
                claim = claims.get(cid, old.get(cid, {}))
                lines.append("- " + str(cid) + " / " + str(claim.get("unit", "reconciliação necessária")) + ": " + str(claim.get("quote", "alvo não encontrado")))
            lines.append("")
    lines.extend(["## Checklist de execução", ""])
    for step in review.get("workflow", {}).get("steps", []):
        lines.append("- " + LABELS.get(step.get("id"), str(step.get("id"))) + ": " + str(step.get("status")))
    lines.extend(["", "## Bloqueios atuais do gate", ""])
    lines.extend("- " + e for e in [*claim_errors, *report.get("errors", [])])
    if not report.get("errors") and not claim_errors:
        lines.append("Nenhum bloqueio registrado no escopo atual.")
    return "\n".join(lines) + "\n"
