#!/usr/bin/env python3
"""Bind a complete slide-review record to current artifacts, without judging design.

Only Python's standard library is required. A successful gate establishes record
integrity and coverage, not that a human's visual/scientific judgments are true.
"""

import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import re
import sys


DEFAULT_CATALOG = Path(__file__).resolve().parents[1] / "references/review-criteria.json"
STATUSES = {"PASS", "FAIL", "UNKNOWN", "NA"}
SHA256 = re.compile(r"^[0-9a-f]{64}$")
LIMITS = [
    "O gate verifica integridade, cobertura e declarações registradas; não julga beleza, clareza, plágio ou verdade científica.",
    "Hashes vinculam os arquivos atuais; não demonstram que o revisor realmente examinou o conteúdo ou que a evidência sustenta o julgamento.",
    "Localizadores e razões são exigidos, mas sua especificidade e pertinência semântica exigem conferência responsável.",
    "A contagem PDF é metadado do inventário confrontado com a cobertura; este script não interpreta páginas, pixels, fontes ou geometria PDF.",
    "O gate científico independente continua obrigatório no escopo de prosa científica alterada.",
]


def digest(path):
    value = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            value.update(chunk)
    return value.hexdigest()


def write_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def nonempty(value):
    return isinstance(value, str) and bool(value.strip())


def load_object(path, label, errors):
    try:
        value = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError) as exc:
        errors.append(f"{label}: não foi possível ler JSON: {exc}")
        return {}
    if not isinstance(value, dict):
        errors.append(f"{label}: deve ser um objeto JSON")
        return {}
    return value


def resolve_file(record, base, label, errors):
    """Check a file reference and all current bytes, not just the stored digest."""
    if not isinstance(record, dict):
        errors.append(f"{label}: referência deve ser objeto com path e sha256")
        return None
    if not nonempty(record.get("path")):
        errors.append(f"{label}: path ausente")
        return None
    try:
        path = Path(record["path"])
        path = (base / path).resolve() if not path.is_absolute() else path.resolve()
    except (OSError, ValueError) as exc:
        errors.append(f"{label}: path inválido: {exc}")
        return None
    expected = record.get("sha256")
    if not isinstance(expected, str) or not SHA256.fullmatch(expected):
        errors.append(f"{label}: sha256 deve conter 64 caracteres hexadecimais minúsculos")
    try:
        if not path.is_file():
            errors.append(f"{label}: arquivo ausente ou não regular: {path}")
        elif digest(path) != expected:
            errors.append(f"{label}: sha256 divergente no arquivo atual: {path}")
    except (OSError, ValueError) as exc:
        errors.append(f"{label}: falha de leitura: {exc}")
    return path


def read_catalog(path, errors):
    catalog = load_object(path, "catálogo", errors)
    scopes = {}
    for scope in ("slide", "deck"):
        items = catalog.get(scope)
        if not isinstance(items, list) or not items:
            errors.append(f"catálogo.{scope}: lista não vazia obrigatória")
            items = []
        criteria = {}
        for index, item in enumerate(items):
            label = f"catálogo.{scope}[{index}]"
            if not isinstance(item, dict) or not nonempty(item.get("id")):
                errors.append(f"{label}: id obrigatório")
                continue
            criterion_id = item["id"]
            if criterion_id in criteria:
                errors.append(f"{label}: critério duplicado: {criterion_id}")
            for field in ("accept", "reject", "evidence"):
                if not nonempty(item.get(field)):
                    errors.append(f"{label}: {field} obrigatório")
            if "na_condition" not in item or (
                item["na_condition"] is not None and not nonempty(item["na_condition"])
            ):
                errors.append(f"{label}: na_condition deve ser null ou condição explícita")
            criteria[criterion_id] = item
        scopes[scope] = criteria
    return scopes


def read_inventory(path, errors):
    inventory = load_object(path, "inventário", errors)
    base = path.parent
    files = inventory.get("source_files")
    if not isinstance(files, list) or not files:
        errors.append("inventário.source_files: lista não vazia obrigatória")
        files = []
    source_paths = []
    for index, record in enumerate(files):
        resolved = resolve_file(record, base, f"source_files[{index}]", errors)
        if resolved is not None:
            source_paths.append(str(resolved))
    if len(set(source_paths)) != len(source_paths):
        errors.append("inventário.source_files: arquivos duplicados")

    slides = inventory.get("slides")
    if not isinstance(slides, list) or not slides:
        errors.append("inventário.slides: lista não vazia obrigatória")
        slides = []
    units, ids, pages, image_paths = [], [], [], []
    for index, slide in enumerate(slides):
        label = f"slides[{index}]"
        if not isinstance(slide, dict):
            errors.append(f"{label}: deve ser objeto")
            continue
        slide_id = slide.get("id")
        if type(slide_id) is not int or slide_id < 1:
            errors.append(f"{label}: id deve ser inteiro positivo")
        else:
            ids.append(slide_id)
            units.append(f"S{slide_id:03d}")
        if not nonempty(slide.get("title")):
            errors.append(f"{label}: title obrigatório")
        page = slide.get("pdf_page")
        if type(page) is not int or page < 1:
            errors.append(f"{label}: pdf_page deve ser inteiro positivo")
        else:
            pages.append(page)
            if page != slide_id:
                errors.append(f"{label}: pdf_page deve corresponder ao id/ordem do slide")
        resolved = resolve_file(slide.get("image"), base, f"{label}.image", errors)
        if resolved is not None:
            image_paths.append(str(resolved))
    if ids != list(range(1, len(slides) + 1)):
        errors.append("inventário.slides: ids devem ser únicos, contíguos e ordenados desde 1")
    if len(set(image_paths)) != len(image_paths):
        errors.append("inventário.slides: screenshot compartilhada/duplicada entre slides")

    pdf = inventory.get("pdf")
    resolve_file(pdf, base, "inventário.pdf", errors)
    count = pdf.get("page_count") if isinstance(pdf, dict) else None
    if type(count) is not int or count < 1:
        errors.append("inventário.pdf.page_count: inteiro positivo obrigatório")
    elif count != len(slides) or sorted(pages) != list(range(1, count + 1)):
        errors.append("inventário.pdf: páginas devem cobrir exatamente todos os slides")
    return inventory, units


def expected_pairs(scopes, units):
    return {(unit, criterion) for unit in units for criterion in scopes["slide"]} | {
        ("deck", criterion) for criterion in scopes["deck"]
    }


def safe_digest(path):
    try:
        return digest(path)
    except OSError:
        return None


def inspect_inputs(inventory_path, catalog_path):
    errors = []
    scopes = read_catalog(catalog_path, errors)
    inventory, units = read_inventory(inventory_path, errors)
    return errors, scopes, inventory, units


def initialize(inventory_path, review_path, catalog_path):
    errors, scopes, _, units = inspect_inputs(inventory_path, catalog_path)
    if errors:
        return {"accepted": False, "errors": errors, "limits": LIMITS}
    if review_path.exists():
        return {"accepted": False, "errors": [f"init não sobrescreve revisão existente: {review_path}"], "limits": LIMITS}
    judgments = []
    for unit in units + ["deck"]:
        criteria = scopes["deck" if unit == "deck" else "slide"]
        for criterion in criteria:
            judgments.append({
                "unit": unit,
                "criterion": criterion,
                "status": "UNKNOWN",
                "reason": "",
                "evidence": [],
                "na_condition": None,
            })
    write_json(review_path, {
        "schema_version": 1,
        "inventory_sha256": digest(inventory_path),
        "catalog_sha256": digest(catalog_path),
        "judgments": judgments,
    })
    return {
        "initialized": True,
        "review": str(review_path),
        "judgments": len(judgments),
        "status": "UNKNOWN",
        "errors": [],
        "limits": LIMITS,
    }


def evaluate(inventory_path, review_path, catalog_path):
    errors, scopes, inventory, units = inspect_inputs(inventory_path, catalog_path)
    review = load_object(review_path, "revisão", errors)
    if type(review.get("schema_version")) is not int or review.get("schema_version") != 1:
        errors.append("revisão.schema_version: versão 1 obrigatória")
    inventory_hash, catalog_hash = safe_digest(inventory_path), safe_digest(catalog_path)
    if inventory_hash is None or review.get("inventory_sha256") != inventory_hash:
        errors.append("revisão.inventory_sha256: inventário mudou ou vínculo ausente")
    if catalog_hash is None or review.get("catalog_sha256") != catalog_hash:
        errors.append("revisão.catalog_sha256: catálogo mudou ou vínculo ausente")
    pairs = expected_pairs(scopes, units)
    judgments = review.get("judgments")
    if not isinstance(judgments, list):
        errors.append("revisão.judgments: lista obrigatória")
        judgments = []
    seen, counts = Counter(), Counter()
    verified_evidence = 0
    for index, judgment in enumerate(judgments):
        label = f"judgments[{index}]"
        if not isinstance(judgment, dict):
            errors.append(f"{label}: deve ser objeto")
            continue
        unit, criterion = judgment.get("unit"), judgment.get("criterion")
        if not isinstance(unit, str) or not isinstance(criterion, str):
            errors.append(f"{label}: unit e criterion obrigatórios")
            continue
        pair = (unit, criterion)
        seen[pair] += 1
        label = f"{unit}/{criterion}"
        if pair not in pairs:
            errors.append(f"{label}: par inesperado")
        criterion_def = scopes["deck" if unit == "deck" else "slide"].get(criterion, {})
        status = judgment.get("status")
        if not isinstance(status, str) or status not in STATUSES:
            errors.append(f"{label}: status deve ser PASS, FAIL, UNKNOWN ou NA")
        else:
            counts[status] += 1
            if status in {"FAIL", "UNKNOWN"}:
                errors.append(f"{label}: julgamento bloqueante {status}")
        if not nonempty(judgment.get("reason")):
            errors.append(f"{label}: reason localizada obrigatória")
        condition = criterion_def.get("na_condition")
        if status == "NA":
            if not nonempty(condition):
                errors.append(f"{label}: NA proibido em critério não condicional")
            elif judgment.get("na_condition") != condition:
                errors.append(f"{label}: NA deve vincular a na_condition exata do catálogo")
        elif judgment.get("na_condition") is not None:
            errors.append(f"{label}: na_condition só se aplica a status NA")
        evidence = judgment.get("evidence")
        if not isinstance(evidence, list) or not evidence:
            errors.append(f"{label}: evidência obrigatória, inclusive para NA")
            evidence = []
        evidence_keys = set()
        for number, record in enumerate(evidence):
            evidence_label = f"{label}.evidence[{number}]"
            resolved = resolve_file(record, review_path.parent, evidence_label, errors)
            if isinstance(record, dict):
                locator = record.get("locator")
                if not nonempty(locator):
                    errors.append(f"{evidence_label}: locator localizado obrigatório")
                elif resolved is not None:
                    key = (str(resolved), locator.strip())
                    if key in evidence_keys:
                        errors.append(f"{evidence_label}: evidência duplicada")
                    evidence_keys.add(key)
                    verified_evidence += 1
    for pair in sorted(pairs - set(seen)):
        errors.append(f"{pair[0]}/{pair[1]}: julgamento ausente")
    for pair, count in sorted(seen.items()):
        if count > 1:
            errors.append(f"{pair[0]}/{pair[1]}: {count} julgamentos duplicados")
    return {
        "schema_version": 1,
        "accepted": not errors,
        "decision": "ACCEPTED_RECORD" if not errors else "REJECTED_RECORD",
        "inventory_sha256": inventory_hash,
        "catalog_sha256": catalog_hash,
        "review_sha256": safe_digest(review_path),
        "coverage": {
            "slides": len(units),
            "expected_pairs": len(pairs),
            "recorded_judgments": len(judgments),
            "unique_expected_pairs": len(pairs & set(seen)),
            "statuses": dict(sorted(counts.items())),
            "evidence_references": verified_evidence,
            "source_files": len(inventory.get("source_files", [])) if isinstance(inventory.get("source_files"), list) else 0,
        },
        "errors": errors,
        "limits": LIMITS,
    }


def referenced_paths(document_path):
    """Prevent a report destination from destroying its own input artifacts."""
    try:
        value = json.loads(document_path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return set()
    paths = set()

    def visit(item):
        if isinstance(item, dict):
            if nonempty(item.get("path")):
                try:
                    candidate = Path(item["path"])
                    paths.add((document_path.parent / candidate).resolve())
                except (OSError, ValueError):
                    pass  # The actual gate separately rejects invalid references.
            for child in item.values():
                visit(child)
        elif isinstance(item, list):
            for child in item:
                visit(child)

    visit(value)
    return paths


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=("init", "gate"))
    parser.add_argument("--inventory", required=True, type=Path)
    parser.add_argument("--review", required=True, type=Path)
    parser.add_argument("--catalog", type=Path, default=DEFAULT_CATALOG)
    parser.add_argument("--report", type=Path)
    args = parser.parse_args(argv)
    if args.command == "gate" and args.report is None:
        parser.error("gate exige --report")
    paths = [args.inventory.resolve(), args.review.resolve(), args.catalog.resolve()]
    if args.report is not None and args.report.resolve() in paths:
        parser.error("--report não pode sobrescrever inventário, revisão ou catálogo")
    protected = referenced_paths(paths[0]) | referenced_paths(paths[1])
    if args.report is not None and args.report.resolve() in protected:
        parser.error("--report não pode sobrescrever fonte, screenshot, PDF ou evidência")
    if args.review.resolve() in {args.inventory.resolve(), args.catalog.resolve()}:
        parser.error("--review deve ser diferente do inventário e catálogo")
    result = (initialize if args.command == "init" else evaluate)(*paths)
    if args.report is not None:
        write_json(args.report, result)
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0 if (result.get("initialized") if args.command == "init" else result.get("accepted")) else 1


if __name__ == "__main__":
    sys.exit(main())
