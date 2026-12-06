#!/usr/bin/env python3
"""Inventory scientific prose and validate an evidence-backed review ledger.

The gate checks records, coverage, hashes and anchors. It does not evaluate
source entailment, scientific truth, grammar or rhetorical coherence by itself.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
import tempfile
import unicodedata
from pathlib import Path

# Import only the helper bundled with this implementation, including API use.
sys.path.insert(0, str(Path(__file__).resolve().parent))
from review_integrity import (ATTRIBUTION_KINDS, POLICY, profile_snapshot,
                              validate_attribution, validate_profile)
from workflow_integrity import (STEPS, pending_markdown, record_step, resume_review,
                                validate_requests, validate_steps, workflow_template)

CATALOG = Path(__file__).resolve().parents[1] / "references" / "criteria.json"
KINDS = {"document", "fragment", "section", "heading", "paragraph", "sentence", "transition", "object"}
GENERIC_REASONS = {"ok", "correto", "adequado", "aprovado", "sem problemas", "texto claro", "atende ao critério", "looks good", "passed", "all good"}
RISK_PATTERNS = {
    "precision": r"\b(?:robust[oa]s?|eficientes?|melhor(?:es)?|adequad[oa]s?|relevantes?|significativ[oa]s?|importantes?|substancial|inovador[ae]?s?|robust|efficient|better|significant)\b",
    "scope": r"\b(?:sempre|nunca|todos|qualquer|garante|comprova|definitivamente|always|never|guarantees|proves)\b",
    "causality": r"\b(?:causa|causou|provoca|resulta em|devido a|leva a|causes|caused|leads to|due to)\b",
    "reference": r"\b(?:isso|isto|esse processo|essa abordagem|respectivamente|this approach|these results|respectively)\b",
    "quantity": r"\b\d+(?:[.,]\d+)?\s*\\?%|\bp\s*[<=>]\s*0[.,]\d+",
}
PLACEHOLDER_PATTERN = r"\b(?:TODO|TBD|FIXME)\b|\[(?:CITATION NEEDED|CITAÇÃO NECESSÁRIA|REFERÊNCIA A PREENCHER|PREENCHER)\]"


def digest(value: str | bytes) -> str:
    return hashlib.sha256(value.encode("utf-8") if isinstance(value, str) else value).hexdigest()


def canonical(value: object) -> str:
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def protocol_digest(catalog_path: Path = CATALOG) -> str:
    """Pin instructions and executable behavior, not only criterion names."""
    root = Path(__file__).resolve().parents[1]
    files = [root / "SKILL.md", *sorted((root / "scripts").glob("*.py")), *sorted((root / "references").glob("*"))]
    records = []
    for location in files:
        if location.is_file():
            content = catalog_path.read_bytes() if location == CATALOG else location.read_bytes()
            records.append((str(location.relative_to(root)), digest(content)))
    return digest(canonical(records))


def load_catalog(path: Path = CATALOG) -> tuple[dict, str]:
    data = json.loads(path.read_text(encoding="utf-8"))
    if data.get("version") != 1 or not isinstance(data.get("criteria"), list):
        raise ValueError("Catálogo incompatível.")
    seen = set()
    for rule in data["criteria"]:
        if not isinstance(rule, dict) or not isinstance(rule.get("id"), str) or rule["id"] in seen:
            raise ValueError("Critério sem identificador único.")
        seen.add(rule["id"])
        if rule.get("mode") not in {"automatic", "semantic"}:
            raise ValueError("Modo de critério incompatível.")
        if not isinstance(rule.get("scopes"), list) or not rule["scopes"] or not set(rule["scopes"]) <= KINDS:
            raise ValueError("Escopo de critério inválido.")
        for field in ("accept", "reject", "verify"):
            if not isinstance(rule.get(field), str) or not rule[field].strip():
                raise ValueError("Critério sem teste operacional.")
        if rule.get("na_condition") is not None and not isinstance(rule["na_condition"], str):
            raise ValueError("Condição de não aplicação inválida.")
    automatic = {r["id"] for r in data["criteria"] if r["mode"] == "automatic"}
    if automatic != {"A01", "A02", "A03"}:
        raise ValueError("Critério automático sem implementação correspondente.")
    return data, digest(path.read_bytes())


def sentence_spans(text: str, start: int, end: int) -> list[tuple[int, int]]:
    """Conservative deterministic splitting; semantic coverage is still reviewed."""
    protected = set()
    region = text[start:end]
    patterns = [r"\b\d+\.\d+", r"\b(?:Prof|Dr|Dra|Sr|Sra|Fig|Figs|Eq|Eqs|et al|etc|vs|p\. ex|e\.g|i\.e)\.", r"https?://\S+"]
    for pattern in patterns:
        for match in re.finditer(pattern, region, re.I):
            protected.update(range(start + match.start(), start + match.end()))
    spans = []
    cursor = start
    i = start
    while i < end:
        if text[i] in ".!?" and i not in protected:
            j = i + 1
            while j < end and text[j] in ".!?\"'”’)]}":
                j += 1
            if j == end or text[j].isspace():
                spans.append((cursor, j))
                cursor = j
                i = j
                continue
        i += 1
    if text[cursor:end].strip():
        spans.append((cursor, end))
    return [(a, b) for a, b in spans if text[a:b].strip()]


def scan(text: str, fmt: str = "markdown", scope: str = "fragment", catalog_path: Path = CATALOG, profile: dict | None = None) -> dict:
    if fmt not in {"text", "markdown", "latex"} or scope not in {"fragment", "document"}:
        raise ValueError("Formato ou escopo não suportado.")
    _, catalog_hash = load_catalog(catalog_path)
    visible = list(text)
    exclusions = []
    parser_errors = []
    preamble_titles = []
    preamble_end = 0
    if fmt == "latex":
        offset = 0
        for line in text.splitlines(keepends=True):
            for index, char in enumerate(line):
                if char != "%":
                    continue
                slashes = 0
                for prior in reversed(line[:index]):
                    if prior != "\\":
                        break
                    slashes += 1
                if slashes % 2 == 0:
                    end = offset + len(line.rstrip("\r\n"))
                    for position in range(offset + index, end):
                        visible[position] = " "
                    exclusions.append({"kind": "latex_comment", "start": offset + index, "end": end})
                    break
            offset += len(line)
        comment_masked = "".join(visible)
        begin = comment_masked.find("\\begin{document}")
        if begin >= 0:
            stop = begin + len("\\begin{document}")
            preamble_end = stop
            before = "".join(visible[:begin])
            preamble_titles = [(match.start(1), match.end(1)) for match in re.finditer(r"\\title(?:\[[^\]]*\])?\{([^{}\n]*)\}", before)]
            if "\\title" in before and not preamble_titles:
                parser_errors.append("Título do preâmbulo não segmentado; fornecer representação verificável.")
            visible[:stop] = ["\n" if c == "\n" else " " for c in text[:stop]]
            for first, last in preamble_titles:
                visible[first:last] = list(before[first:last])
            exclusions.append({"kind": "preamble", "start": 0, "end": stop})
            finish = comment_masked.find("\\end{document}", stop)
            if finish < 0:
                parser_errors.append("Documento LaTeX sem fechamento.")
            else:
                visible[finish:] = ["\n" if c == "\n" else " " for c in text[finish:]]
                exclusions.append({"kind": "after_document", "start": finish, "end": len(text)})
    view = "".join(visible)
    if fmt == "latex" and re.search(r"\\(?:input|include|subfile)\s*(?:\{|\b)", view):
        parser_errors.append("Inclusão LaTeX não resolvida: fornecer o conteúdo autorizado expandido.")
    units = []
    counts = {}

    def add(kind: str, start: int, end: int, **extra: object) -> dict:
        while start < end and view[start].isspace():
            start += 1
        while end > start and view[end - 1].isspace():
            end -= 1
        prefix = {"document": "D", "fragment": "G", "section": "S", "heading": "H", "paragraph": "P", "sentence": "F", "transition": "T", "object": "O"}[kind]
        counts[kind] = counts.get(kind, 0) + 1
        unit = {"id": f"{prefix}{counts[kind]:04}", "kind": kind, "start": start, "end": end, "line": text.count("\n", 0, start) + 1, "text": view[start:end], **extra}
        units.append(unit)
        return unit

    paragraphs = []
    headings = []
    for first, last in preamble_titles:
        add("heading", first, last, level=0, role="document_title")

    def paragraph(a: int, b: int, **extra: object) -> None:
        if not view[a:b].strip():
            return
        p = add("paragraph", a, b, **extra)
        paragraphs.append(p)
        sentences = [add("sentence", x, y, parent=p["id"]) for x, y in sentence_spans(view, p["start"], p["end"])]
        for left, right in zip(sentences, sentences[1:]):
            add("transition", left["start"], right["end"], source=left["id"], target=right["id"], boundary="sentence")

    lines = []
    cursor = 0
    for line in view.splitlines(keepends=True):
        lines.append((cursor, cursor + len(line), line))
        cursor += len(line)
    if cursor < len(view):
        lines.append((cursor, len(view), view[cursor:]))
    pending = None
    i = 0
    while i < len(lines):
        a, b, line = lines[i]
        if b <= preamble_end:
            i += 1
            continue
        heading = re.match(r"^\s*(#{1,6})\s+(.+?)\s*#*\s*$", line) if fmt == "markdown" else None
        tex_heading = re.match(r"^\s*\\(chapter|section|subsection|subsubsection)\*?(?:\[[^\]]*\])?\{([^{}\n]*)\}\s*(?:\\label\{[^{}]*\}\s*)*$", line) if fmt == "latex" else None
        image = re.match(r"^\s*!\[([^\]]*)\]\(([^)]+)\)\s*$", line) if fmt == "markdown" else None
        fence = re.match(r"^\s*(`{3,}|~{3,})", line) if fmt == "markdown" else None
        tex_object = re.match(r"^\s*\\begin\{(figure\*?|table\*?|equation\*?|align\*?|algorithm|verbatim|lstlisting|tikzpicture)\}", line) if fmt == "latex" else None
        table = fmt == "markdown" and "|" in line and i + 1 < len(lines) and bool(re.match(r"^\s*\|?\s*:?-{3,}:?\s*\|", lines[i + 1][2]))
        if heading or tex_heading or image or fence or tex_object or table or not line.strip():
            if pending is not None:
                paragraph(pending, a)
                pending = None
        if heading or tex_heading:
            m = heading or tex_heading
            level = len(m[1]) if heading else {"chapter": 1, "section": 2, "subsection": 3, "subsubsection": 4}[m[1]]
            h = add("heading", a + m.start(2), a + m.end(2), level=level)
            headings.append((h, a, level))
        elif image:
            obj = add("object", a, b, object_type="image")
            if image[1].strip():
                paragraph(a + image.start(1), a + image.end(1), role="caption", object=obj["id"])
        elif fence or tex_object or table:
            j = i + 1
            if fence:
                closing = re.compile(r"^\s*" + re.escape(fence[1][0]) + "{" + str(len(fence[1])) + r",}\s*$")
                while j < len(lines) and not closing.match(lines[j][2]):
                    j += 1
                if j == len(lines):
                    parser_errors.append("Cerca de código Markdown sem fechamento.")
            elif tex_object:
                closing = "\\end{" + tex_object[1] + "}"
                if closing in line:
                    j = i
                else:
                    while j < len(lines) and closing not in lines[j][2]:
                        j += 1
                if j == len(lines):
                    parser_errors.append("Ambiente de objeto LaTeX sem fechamento.")
            else:
                while j < len(lines) and lines[j][2].strip() and "|" in lines[j][2]:
                    j += 1
                j -= 1
            end = lines[j][1] if j < len(lines) else len(view)
            source_credit = None
            if tex_object and j < len(lines):
                k = j + 1
                while k < len(lines) and not lines[k][2].strip():
                    k += 1
                credit = lines[k][2] if k < len(lines) else ""
                prefix = re.match(r"^\s*\\noindent\s*\\textit\{(?:Fonte|Source)\s*:", credit)
                if prefix:
                    depth, escaped, closing_credit = 0, False, None
                    for pos in range(credit.index("{"), len(credit)):
                        char = credit[pos]
                        if escaped:
                            escaped = False
                            continue
                        if char == "\\":
                            escaped = True
                        elif char == "{":
                            depth += 1
                        elif char == "}":
                            depth -= 1
                            if depth == 0:
                                closing_credit = pos
                                break
                    if closing_credit is None or credit[closing_credit + 1:].strip():
                        parser_errors.append("Crédito de fonte LaTeX não segmentado; fornecer representação verificável.")
                    else:
                        source_credit = (lines[k][0], lines[k][1])
                        end, j = lines[k][1], k
            obj = add("object", a, end, object_type="code" if fence else tex_object[1] if tex_object else "table")
            if tex_object:
                for caption in re.finditer(r"\\caption(?:\[[^\]]*\])?\{([^{}]*)\}", view[a:end]):
                    paragraph(a + caption.start(1), a + caption.end(1), role="caption", object=obj["id"])
                if "\\caption" in view[a:end] and not any(p.get("object") == obj["id"] for p in paragraphs):
                    parser_errors.append("Legenda LaTeX com estrutura não segmentada; fornecer versão expandida verificável.")
                if source_credit:
                    paragraph(*source_credit, role="source_credit", object=obj["id"])
            i = j
        elif fmt == "latex" and re.match(r"^\s*\\(?:chapter|section|subsection|subsubsection)\b", line):
            parser_errors.append("Título LaTeX não segmentado; fornecer representação verificável.")
        elif line.strip() and pending is None:
            pending = a
        i += 1
    if pending is not None:
        paragraph(pending, len(view))
    for index, (h, start, level) in enumerate(headings):
        end = next((other_start for _, other_start, other_level in headings[index + 1:] if other_level <= level), len(view))
        add("section", start, end, heading=h["id"], level=level)
    paragraphs.sort(key=lambda p: p["start"])
    for left, right in zip(paragraphs, paragraphs[1:]):
        add("transition", left["start"], right["end"], source=left["id"], target=right["id"], boundary="paragraph")
    add("document", 0, len(view), scope=scope)
    if scope == "fragment":
        add("fragment", 0, len(view))
    if not any(u["kind"] in {"sentence", "heading", "object"} for u in units):
        parser_errors.append("Não há unidade examinável.")
    risks = []
    for unit in units:
        if unit["kind"] not in {"sentence", "heading"}:
            continue
        for category, pattern in RISK_PATTERNS.items():
            for match in re.finditer(pattern, unit["text"], re.I):
                risks.append({"id": f"R{len(risks)+1:04}", "unit": unit["id"], "category": category, "quote": match[0]})
    marker_spans = set()
    for unit in units:
        if unit["kind"] not in {"sentence", "heading", "object"}:
            continue
        for match in re.finditer(PLACEHOLDER_PATTERN, unit["text"]):
            span = (unit["start"] + match.start(), unit["start"] + match.end())
            if span not in marker_spans:
                risks.append({"id": f"R{len(risks)+1:04}", "unit": unit["id"], "category": "placeholder", "quote": match[0]})
                marker_spans.add(span)
    problems = []
    if "\ufffd" in text or any(unicodedata.category(ch) == "Cc" and ch not in "\n\r\t" for ch in text):
        problems.append({"criterion": "A01", "reason": "Unicode substituído ou controle inválido."})
    problems.extend({"criterion": "A03", "reason": reason} for reason in parser_errors)
    return {"schema_version": 1, "document_sha256": digest(text), "catalog_sha256": catalog_hash, "protocol_sha256": protocol_digest(catalog_path), "format": fmt, "scope": scope, "profile": profile, "units": units, "exclusions": exclusions, "risks": risks, "automatic_failures": problems}


def expected_checks(manifest: dict, catalog: dict) -> dict[tuple[str, str], dict]:
    return {(unit["id"], rule["id"]): rule for unit in manifest["units"] for rule in catalog["criteria"] if rule["mode"] == "semantic" and unit["kind"] in rule["scopes"]}


def review_template(manifest: dict, catalog: dict) -> dict:
    review = {
        "schema_version": 1, "document_sha256": manifest["document_sha256"], "catalog_sha256": manifest["catalog_sha256"], "protocol_sha256": manifest["protocol_sha256"], "manifest_sha256": digest(canonical(manifest)),
        "contract": {"operation": "draft", "scope": manifest["scope"], "language": "", "audience": "", "discipline": "", "purpose": "", "position": "standalone", "before_is_boundary": None, "after_is_boundary": None},
        "reviewer": {"id": "", "kind": "agent", "independent": False}, "sources": [], "witnesses": {},
        "coverage": {"status": "UNKNOWN", "reason": "", "anchors": []},
        "checks": [{"unit": u, "criterion": c, "status": "UNKNOWN", "reason": "", "anchors": []} for u, c in expected_checks(manifest, catalog)],
        "risk_reviews": [{"id": risk["id"], "status": "UNKNOWN", "reason": "", "anchors": []} for risk in manifest["risks"]],
        "profile_overrides": {}, "references": [],
        "source_requests": [], "workflow": workflow_template(),
        "attribution_reviews": [{"unit": unit["id"], "unit_sha256": digest(unit["text"]), "status": "UNKNOWN", "reason": "", "claims": []} for unit in manifest["units"] if unit["kind"] in ATTRIBUTION_KINDS],
    }
    review["contract"]["citation_policy"] = dict(POLICY)
    profile = manifest.get("profile")
    if profile:
        for key in ("language", "audience", "discipline", "reader_context"):
            review["contract"][key] = profile["data"][key]
    return review


def meaningful(reason: object) -> bool:
    return isinstance(reason, str) and bool(reason.strip()) and reason.strip().lower().rstrip(".! ") not in GENERIC_REASONS


def gate(text: str, manifest: dict, review: dict, catalog_path: Path = CATALOG, base: Path | None = None, input_path: Path | None = None, checkpoint: dict | None = None) -> dict:
    catalog, catalog_hash = load_catalog(catalog_path)
    errors = []
    if not isinstance(manifest, dict) or not isinstance(review, dict):
        raise ValueError("Manifesto e revisão precisam ser objetos JSON.")
    if manifest.get("schema_version") != 1 or review.get("schema_version") != 1:
        errors.append("Versão de registro incompatível.")
    snapshot = manifest.get("profile")
    if input_path:
        # --profile is a deliberate per-run selection; otherwise rediscover.
        explicit = snapshot.get("path") if isinstance(snapshot, dict) and snapshot.get("selection") == "explicit" else None
        current = profile_snapshot(input_path, explicit)
        if current is not None:
            current["selection"] = "explicit" if explicit else "nearest"
        if current != snapshot:
            errors.append("Seleção ou conteúdo do perfil mudou desde a inspeção.")
    fresh = scan(text, manifest.get("format", ""), manifest.get("scope", ""), catalog_path, profile=snapshot)
    if canonical(fresh) != canonical(manifest):
        errors.append("Manifesto alterado, incompleto ou incompatível com a entrada atual.")
    for key, expected in (("document_sha256", digest(text)), ("catalog_sha256", catalog_hash), ("protocol_sha256", fresh["protocol_sha256"]), ("manifest_sha256", digest(canonical(fresh)))):
        if review.get(key) != expected:
            errors.append("Hash de revisão inválido: " + key)
    errors.extend(f"{failure['criterion']}: {failure['reason']}" for failure in fresh["automatic_failures"])
    units = {unit["id"]: unit for unit in fresh["units"]}
    contract = review.get("contract")
    if not isinstance(contract, dict):
        contract = {}
    for field in ("language", "audience", "discipline", "purpose"):
        if not meaningful(contract.get(field)):
            errors.append("Contrato não preenchido: " + field)
    if contract.get("operation") not in {"draft", "revise", "review", "translate"} or contract.get("scope") != fresh["scope"] or contract.get("position") not in {"standalone", "embedded"}:
        errors.append("Operação, escopo ou posição inválidos no contrato.")
    errors.extend(validate_profile(snapshot, contract, review.get("profile_overrides", {}), meaningful))
    if contract.get("citation_policy") != POLICY:
        errors.append("Política obrigatória de citações ausente ou dispensada.")
    reviewer = review.get("reviewer")
    if not isinstance(reviewer, dict) or not meaningful(reviewer.get("id")) or reviewer.get("kind") not in {"agent", "human"} or not isinstance(reviewer.get("independent"), bool):
        errors.append("Responsável pela revisão não identificado corretamente.")
    sources = {}
    declared = review.get("sources", [])
    if not isinstance(declared, list):
        errors.append("Inventário de fontes inválido.")
        declared = []
    for source in declared:
        if not isinstance(source, dict) or not meaningful(source.get("id")) or source["id"] in sources:
            errors.append("Fonte sem identificador único.")
            continue
        try:
            location = Path(source["path"])
            if not location.is_absolute():
                location = (base or Path.cwd()) / location
            content = location.read_bytes().decode("utf-8")
            if source.get("sha256") != digest(content):
                raise ValueError("hash")
            if source.get("role") not in {"evidence", "context_before", "context_after", "original", "rendered", "bibliography", "metadata"}:
                raise ValueError("role")
            sources[source["id"]] = {**source, "text": content}
        except (OSError, UnicodeError, KeyError, TypeError, ValueError):
            errors.append("Fonte inacessível, alterada ou inválida: " + source["id"])
    if contract.get("position") == "embedded":
        for side in ("before", "after"):
            boundary = contract.get(side + "_is_boundary")
            present = any(source["role"] == "context_" + side for source in sources.values())
            if not isinstance(boundary, bool) or (not boundary and not present):
                errors.append("Contexto inserido sem fronteira ou contexto verificado: " + side)

    witnesses = review.get("witnesses", {})
    if not isinstance(witnesses, dict):
        errors.append("Registro de evidências reutilizáveis inválido.")
        witnesses = {}
    for name, witness in witnesses.items():
        if not meaningful(name) or not isinstance(witness, dict) or "ref" in witness:
            errors.append("Evidência reutilizável não direta: " + str(name))

    def resolve_anchor(anchor: object) -> dict | None:
        if not isinstance(anchor, dict):
            return None
        if "ref" in anchor:
            if set(anchor) != {"ref"} or not isinstance(anchor["ref"], str):
                return None
            anchor = witnesses.get(anchor["ref"])
            if not isinstance(anchor, dict) or "ref" in anchor:
                return None
        return anchor

    def valid_anchors(record: dict, unit_id: str) -> bool:
        anchors = record.get("anchors")
        if not isinstance(anchors, list) or not anchors:
            return False
        local = False
        anchored_units = set()
        current = units[unit_id]
        for original_anchor in anchors:
            anchor = resolve_anchor(original_anchor)
            if anchor is None or not isinstance(anchor.get("quote"), str) or not anchor["quote"].strip():
                return False
            if "unit" in anchor and "source" not in anchor and isinstance(anchor["unit"], str):
                other = units.get(anchor["unit"])
                if other is None or anchor["quote"] not in other["text"]:
                    return False
                anchored_units.add(other["id"])
                if current["start"] <= other["start"] and other["end"] <= current["end"]:
                    local = True
            elif "source" in anchor and "unit" not in anchor and isinstance(anchor["source"], str):
                source = sources.get(anchor["source"])
                if source is None or anchor["quote"] not in source["text"]:
                    return False
            else:
                return False
        if current["kind"] == "transition":
            return {current["source"], current["target"]} <= anchored_units
        return local

    coverage = review.get("coverage")
    if not isinstance(coverage, dict) or coverage.get("status") != "PASS" or not meaningful(coverage.get("reason")) or not valid_anchors(coverage, "D0001"):
        errors.append("Cobertura sem conferência documentada.")
    expected = expected_checks(fresh, catalog)
    seen = set()
    checks = review.get("checks", [])
    if not isinstance(checks, list):
        errors.append("Checklist inválido.")
        checks = []
    for check in checks:
        if not isinstance(check, dict):
            errors.append("Julgamento não é um objeto.")
            continue
        if not isinstance(check.get("unit"), str) or not isinstance(check.get("criterion"), str):
            errors.append("Identificadores de julgamento precisam ser strings.")
            continue
        key = (check.get("unit"), check.get("criterion"))
        if key not in expected or key in seen:
            errors.append("Julgamento extra, duplicado ou desconhecido: " + str(key))
            continue
        seen.add(key)
        status = check.get("status")
        if status not in {"PASS", "NA", "FAIL", "UNKNOWN"}:
            errors.append("Estado inválido: " + str(key))
        elif status in {"FAIL", "UNKNOWN"}:
            errors.append("Critério não aprovado: " + str(key) + " = " + status)
        elif status == "NA" and expected[key]["na_condition"] is None:
            errors.append("NA indevido para critério obrigatório: " + str(key))
        if not meaningful(check.get("reason")) or not valid_anchors(check, key[0]):
            errors.append("Justificativa ou evidência inválida: " + str(key))
    for key in expected.keys() - seen:
        errors.append("Critério não revisado: " + str(key))
    risks = {risk["id"]: risk for risk in fresh["risks"]}
    seen_risks = set()
    risk_reviews = review.get("risk_reviews", [])
    if not isinstance(risk_reviews, list):
        errors.append("Revisão de alertas inválida.")
        risk_reviews = []
    for record in risk_reviews:
        if not isinstance(record, dict) or not isinstance(record.get("id"), str) or record["id"] not in risks or record["id"] in seen_risks:
            errors.append("Alerta desconhecido ou duplicado.")
            continue
        seen_risks.add(record["id"])
        risk = risks[record["id"]]
        risk_anchors = [resolve_anchor(anchor) for anchor in record["anchors"]] if isinstance(record.get("anchors"), list) else []
        anchored_term = any(isinstance(anchor, dict) and anchor.get("unit") == risk["unit"] and isinstance(anchor.get("quote"), str) and risk["quote"] in anchor["quote"] for anchor in risk_anchors)
        if record.get("status") != "PASS" or not meaningful(record.get("reason")) or not valid_anchors(record, risk["unit"]) or not anchored_term:
            errors.append("Alerta sem resolução documentada: " + record["id"])
        if risk["category"] == "placeholder" and record.get("interpretation") != "literal":
            errors.append("A02: marcador pendente ou não classificado como menção literal: " + record["id"])
    if risks.keys() - seen_risks:
        errors.append("Alertas sem revisão: " + ", ".join(sorted(risks.keys() - seen_risks)))
    if any(risk["category"] == "placeholder" and risk["id"] not in seen_risks for risk in risks.values()):
        errors.append("A02: marcador sem classificação e evidência.")
    errors.extend(validate_attribution(units, review, sources, meaningful))
    external_units = {r.get("unit") for r in review.get("attribution_reviews", []) if isinstance(r, dict) and isinstance(r.get("unit"), str) and isinstance(r.get("claims"), list) and any(isinstance(c, dict) and c.get("origin") == "external" for c in r["claims"])} if isinstance(review.get("attribution_reviews"), list) else set()
    for check in checks:
        if not isinstance(check, dict) or check.get("status") != "NA":
            continue
        if (check.get("unit") in external_units and check.get("criterion") in {"F07", "F15", "F22"}) or (review.get("references") and check.get("criterion") in {"D07", "D11"}):
            errors.append("NA indevido: há conteúdo externo ou referências para " + str((check.get("unit"), check.get("criterion"))))
    checkpoint_errors = None
    if checkpoint is not None:
        checkpoint_errors = record_step(checkpoint["step"], checkpoint["reason"], checkpoint["anchors"], fresh, review, units, sources, expected, meaningful, valid_anchors, errors)
    acquisition_errors = validate_requests(review, units, sources, meaningful, valid_anchors)
    source_search_ready = not acquisition_errors and not validate_steps(fresh, review, meaningful, valid_anchors, through="source_search") and not any("Hash de revisão" in e or "Manifesto alterado" in e or "Fonte inacessível" in e or "perfil" in e.lower() or "existência não verificada" in e or "diverge da fonte de verificação" in e for e in errors)
    errors.extend("Fluxo: " + e for e in validate_requests(review, units, sources, meaningful, valid_anchors, require_closed=True))
    errors.extend("Fluxo: " + e for e in validate_steps(fresh, review, meaningful, valid_anchors))
    report = {"schema_version": 1, "state": "ACCEPTED" if not errors else "REJECTED", "scope": fresh["scope"], "document_sha256": digest(text), "protocol_sha256": fresh["protocol_sha256"], "units": len(units), "required_semantic_checks": len(expected), "automatic_checks": 3, "risks": len(risks), "errors": errors, "assurance": "Validação determinística do registro e das âncoras; a correção dos julgamentos semânticos depende da revisão e das evidências."}
    if checkpoint_errors is not None:
        report["checkpoint"] = {"state": "BLOCKED" if checkpoint_errors else "STEP_RECORDED_NOT_APPROVED", "step": checkpoint["step"], "errors": checkpoint_errors}
    report["source_search_ready"] = source_search_ready
    return report


def write_json(path: str | None, value: dict) -> None:
    if path:
        location = Path(path)
        temporary = None
        try:
            with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", dir=location.resolve().parent, prefix=".scientific-review-", delete=False) as stream:
                temporary = Path(stream.name)
                stream.write(json.dumps(value, ensure_ascii=False, indent=2) + "\n")
            temporary.replace(location)
        finally:
            if temporary and temporary.exists():
                temporary.unlink()


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    inspect = sub.add_parser("scan")
    inspect.add_argument("--input", required=True)
    inspect.add_argument("--format", choices=("text", "markdown", "latex"), default="markdown")
    inspect.add_argument("--scope", choices=("fragment", "document"), default="fragment")
    inspect.add_argument("--manifest", required=True)
    inspect.add_argument("--review-template", required=True)
    inspect.add_argument("--profile", help="Perfil explícito; sem esta opção, usar o perfil mais próximo da entrada.")
    inspect.add_argument("--resume-review", help="Preservar a fila e o histórico de uma revisão anterior, invalidando sua aprovação.")
    release = sub.add_parser("gate")
    release.add_argument("--input", required=True)
    release.add_argument("--manifest", required=True)
    release.add_argument("--review", required=True)
    release.add_argument("--report")
    pending = sub.add_parser("pending", help="Gerar vista de pendências a partir do registro único, sem aprovar o rascunho.")
    pending.add_argument("--input", required=True)
    pending.add_argument("--manifest", required=True)
    pending.add_argument("--review", required=True)
    pending.add_argument("--output", required=True)
    checkpoint_parser = sub.add_parser("checkpoint", help="Registrar execução de uma etapa com motivo e evidências; não aprova prosa.")
    checkpoint_parser.add_argument("--input", required=True)
    checkpoint_parser.add_argument("--manifest", required=True)
    checkpoint_parser.add_argument("--review", required=True)
    checkpoint_parser.add_argument("--step", choices=STEPS, required=True)
    checkpoint_parser.add_argument("--reason", required=True)
    checkpoint_parser.add_argument("--anchors", required=True, help="Arquivo JSON contendo uma lista de âncoras localizadas.")
    args = parser.parse_args(argv)
    try:
        protected = [Path(args.input), CATALOG]
        selected = None
        if args.command == "scan":
            selected = profile_snapshot(args.input, args.profile)
            if selected:
                selected["selection"] = "explicit" if args.profile else "nearest"
                protected.append(Path(selected["path"]))
            if args.resume_review:
                protected.append(Path(args.resume_review))
            if Path(args.review_template).exists():
                raise ValueError("Registro de revisão já existe. Usar --resume-review e uma saída nova para preservar pendências.")
        outputs = [Path(args.manifest), Path(args.review_template)] if args.command == "scan" else ([Path(args.output)] if args.command == "pending" else ([Path(args.report)] if args.command == "gate" and args.report else []))
        if args.command != "scan":
            protected.extend([Path(args.manifest), Path(args.review)])
            # Protect the actual profile even if a stale/tampered manifest omits it.
            for parent in Path(args.input).resolve().parents:
                candidate = parent / "perfil-escrita.json"
                if candidate.is_file():
                    protected.append(candidate)
                    break
        resolved = [item.resolve() for item in outputs]
        if len(resolved) != len(set(resolved)):
            raise ValueError("Saídas precisam ter caminhos distintos.")
        for output in outputs:
            for source in protected:
                if output.resolve() == source.resolve() or (output.exists() and source.exists() and output.samefile(source)):
                    raise ValueError("Saída não pode sobrescrever entrada, catálogo ou registro de revisão.")
        text = Path(args.input).read_bytes().decode("utf-8")
        if args.command == "scan":
            manifest = scan(text, args.format, args.scope, profile=selected)
            catalog, _ = load_catalog()
            review = review_template(manifest, catalog)
            if args.resume_review:
                previous = json.loads(Path(args.resume_review).read_text(encoding="utf-8"))
                if not isinstance(previous, dict) or not isinstance(previous.get("workflow"), dict) or not isinstance(previous.get("source_requests"), list):
                    raise ValueError("Retomada exige um registro anterior com fluxo e fila explícitos.")
                review = resume_review(previous, review, {u["id"]: u for u in manifest["units"]}, Path(args.resume_review).resolve().parent)
                if previous.get("progress", {}).get("output"):
                    import copy
                    review["progress"] = copy.deepcopy(previous["progress"])
                    review["progress"]["activity"] = "Retomada registrada; julgamentos e etapas exigem revalidação nesta versão."
            write_json(args.manifest, manifest)
            write_json(args.review_template, review)
            from progress import refresh
            refresh(args.input, args.manifest, args.review_template, manifest, review)
            print(canonical({"state": "NEEDS_REVIEW", "units": len(manifest["units"]), "risks": len(manifest["risks"]), "automatic_failures": manifest["automatic_failures"]}))
            return 1 if manifest["automatic_failures"] else 0
        manifest = json.loads(Path(args.manifest).read_text(encoding="utf-8"))
        review = json.loads(Path(args.review).read_text(encoding="utf-8"))
        output_path = args.report if args.command == "gate" else (args.output if args.command == "pending" else None)
        if output_path and isinstance(manifest, dict) and isinstance(manifest.get("profile"), dict):
            profile_path = Path(manifest["profile"]["path"])
            output = Path(output_path)
            if output.resolve() == profile_path.resolve() or (output.exists() and profile_path.exists() and output.samefile(profile_path)):
                raise ValueError("Relatório não pode sobrescrever o perfil de escrita.")
        if output_path and isinstance(review, dict) and isinstance(review.get("sources"), list):
            for source in review["sources"]:
                for path_field in ("path", "original_path"):
                    if isinstance(source, dict) and isinstance(source.get(path_field), str):
                        declared_path = Path(source[path_field])
                        if not declared_path.is_absolute():
                            declared_path = Path(args.review).resolve().parent / declared_path
                        output = Path(output_path)
                        if output.resolve() == declared_path.resolve() or (output.exists() and declared_path.exists() and output.samefile(declared_path)):
                            raise ValueError("Relatório não pode sobrescrever uma fonte de evidência.")
        checkpoint_data = None
        if args.command == "checkpoint":
            location = Path(args.review)
            # This command deliberately updates only the canonical ledger, never a source/manuscript.
            source_paths = [Path(args.input), CATALOG, Path(args.manifest), Path(args.anchors)]
            if isinstance(manifest.get("profile"), dict):
                source_paths.append(Path(manifest["profile"]["path"]))
            for parent in Path(args.input).resolve().parents:
                candidate = parent / "perfil-escrita.json"
                if candidate.is_file():
                    source_paths.append(candidate)
                    break
            for declared in review.get("sources", []):
                for field in ("path", "original_path"):
                    if isinstance(declared, dict) and isinstance(declared.get(field), str):
                        source_paths.append(Path(declared[field]) if Path(declared[field]).is_absolute() else location.resolve().parent / declared[field])
            for source in source_paths:
                if location.resolve() == source.resolve() or (location.exists() and source.exists() and location.samefile(source)):
                    raise ValueError("O checkpoint não pode sobrescrever entrada, fonte, âncoras ou manifesto.")
            checkpoint_data = {"step": args.step, "reason": args.reason, "anchors": json.loads(Path(args.anchors).read_text(encoding="utf-8"))}
        report = gate(text, manifest, review, base=Path(args.review).resolve().parent, input_path=Path(args.input), checkpoint=checkpoint_data)
        if args.command == "pending":
            Path(args.output).write_text(pending_markdown(manifest, review, report), encoding="utf-8")
            from progress import refresh
            refresh(args.input, args.manifest, args.review, manifest, review, report)
            print(canonical({"state": "PENDING_VIEW_GENERATED", "scientific_state": report["state"], "output": args.output}))
            return 0
        if args.command == "checkpoint":
            result = report["checkpoint"]
            if result["errors"]:
                from progress import refresh
                refresh(args.input, args.manifest, args.review, manifest, review)
                print(json.dumps(result, ensure_ascii=False, indent=2))
                return 1
            write_json(args.review, review)
            from progress import refresh
            refresh(args.input, args.manifest, args.review, manifest, review)
            print(canonical(result))
            return 0
        write_json(args.report, report)
        from progress import refresh
        refresh(args.input, args.manifest, args.review, manifest, review, report)
        print(json.dumps(report, ensure_ascii=False, indent=2))
        return 0 if report["state"] == "ACCEPTED" else 1
    except (OSError, UnicodeError, ValueError, TypeError, KeyError) as exc:
        print(canonical({"state": "INVALID_INPUT", "error": str(exc)}), file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
