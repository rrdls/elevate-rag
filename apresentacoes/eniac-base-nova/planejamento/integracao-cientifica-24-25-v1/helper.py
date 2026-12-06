#!/usr/bin/env python3
"""Prepare/verify a hash-pinned proposal; deliberately has no apply command."""

import argparse
import copy
import difflib
import hashlib
import json
import re
import shutil
import sys
from collections import Counter
from pathlib import Path

PACKAGE = Path(__file__).resolve().parent
ROOT = PACKAGE.parents[3]
CANON = ROOT / "apresentacoes/eniac-html/validacao/cientifica"
REPORT = PACKAGE.parent / "cientifica-mecanismos-24-25-v2.json"
MATERIAL_SHA = "cfe90a2c9370225b0e6d3e0c7afec44e7dfcc33636eb0d3619e17a59e805890b"
PREFIX = "M2425V2_"
sys.path.insert(0, str(ROOT / ".agents/skills/write-scientific-text/scripts"))
import audit_text  # noqa: E402 -- real gate, no CLI progress side effect


def sha(value):
    return hashlib.sha256(value.encode("utf-8") if isinstance(value, str) else value).hexdigest()


def load(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def save(path, value):
    # Generated audit products are mechanical JSON transformations, not prose edits.
    with Path(path).open("x", encoding="utf-8") as stream:
        json.dump(value, stream, ensure_ascii=False, indent=2)
        stream.write("\n")


def require(condition, message):
    if not condition:
        raise ValueError(message)


def require_hash(path, expected):
    require(re.fullmatch(r"[0-9a-f]{64}", expected or "") is not None, "Explicit SHA-256 required")
    require(sha(Path(path).read_bytes()) == expected, "Hash mismatch: " + str(path))


def used_witnesses(report):
    return {a["ref"] for c in report["checks"] for a in c["anchors"] if "ref" in a}


def normalize(original, manifest, text, report, source_records):
    require(sha(text) == MATERIAL_SHA == report["versions"]["material_v4_sha256"], "Material baseline mismatch")
    units = {u["id"]: u for u in manifest["units"]}
    local_map = {u["projection_unit"]: u["id"] for u in report["units"]}
    for u in report["units"]:
        target = units[u["id"]]
        require(text[target["start"]:target["end"]] == target["text"] == u["text"], "Unicode offsets/text mismatch: " + u["id"])
        require(sha(target["text"]) == u["unit_sha256"], "Unit hash mismatch: " + u["id"])
        attribution = next(a for a in original["attribution_reviews"] if a["unit"] == u["id"])
        require(attribution["unit_sha256"] == u["unit_sha256"], "Attribution snapshot mismatch: " + u["id"])
    require(len(report["checks"]) == 74, "Not the reviewed 74 pairs")
    seen = set()
    result = copy.deepcopy(original)
    for sid, source in source_records.items():
        own = sid.startswith("CODE_")
        require(source["role"] == ("original" if own else "evidence"), "Source origin/role camouflage: " + sid)
        declared = next(s for s in report["sources"] if s["id"] == sid)
        require(source["sha256"] == declared["sha256"], "Source no longer matches consulted bytes: " + sid)
        require(Path(source["path"]).is_relative_to(PACKAGE / "fontes"), "Source outside durable package: " + sid)
        require_hash(source["path"], source["sha256"])
        if not own:
            require(source.get("reference") is None, "Unreviewed reference approval introduced: " + sid)
    source_ids = {s["id"] for s in original["sources"]}
    require(not any(s["id"] in source_ids for s in source_records.values()), "Source collision")
    result["sources"].extend(copy.deepcopy(list(source_records.values())))
    names = {}
    for key in sorted(used_witnesses(report)):
        witness = report["witnesses"][key]
        name = PREFIX + ("U_" + witness["unit"] if "unit" in witness else key)
        require(name not in result["witnesses"], "Witness collision: " + name)
        if "unit" in witness:
            require(witness["unit"] in units and witness["quote"] in units[witness["unit"]]["text"], "Global witness mismatch: " + key)
            value = {"unit": witness["unit"], "quote": witness["quote"]}
        else:
            source = source_records[witness["source"]]
            require(witness["quote"] in Path(source["path"]).read_text(encoding="utf-8"), "Primary quote mismatch: " + key)
            value = {"source": source["id"], "quote": witness["quote"]}
        names[key] = name
        result["witnesses"][name] = value
    indices = {(c["unit"], c["criterion"]): i for i, c in enumerate(result["checks"])}
    catalog, _ = audit_text.load_catalog()
    expected = audit_text.expected_checks(manifest, catalog)
    changes = []
    for supplied in report["checks"]:
        pair = (supplied["unit"], supplied["criterion"])
        require(pair in expected and pair not in seen, "Unknown/duplicate pair: " + str(pair))
        seen.add(pair)
        before = result["checks"][indices[pair]]
        require(before["status"] == "UNKNOWN", "Refusing to replace an existing decision: " + str(pair))
        record = {k: copy.deepcopy(supplied[k]) for k in ("unit", "criterion", "status", "reason", "anchors")}
        record["reason"] = re.sub(r"\bF\d{4}\b", lambda m: local_map.get(m[0], m[0]), record["reason"])
        record["anchors"] = [{"ref": names[a["ref"]]} if "ref" in a else copy.deepcopy(a) for a in record["anchors"]]
        if record["status"] == "NA":
            require(supplied.get("na_condition") == expected[pair]["na_condition"] and expected[pair]["na_condition"] is not None, "Unproven NA: " + str(pair))
            record["na_condition"] = supplied["na_condition"]
        require(record["status"] in {"PASS", "NA"}, "Report pair needs human reconciliation: " + str(pair))
        result["checks"][indices[pair]] = record
        changes.append({"unit": pair[0], "criterion": pair[1], "before": before, "after": record})
    require(len(changes) == 74, "Incomplete candidate")
    return result, changes


def real_gate(review, manifest, text):
    return audit_text.gate(text, manifest, review, base=PACKAGE / "candidato", input_path=CANON / "material-composto-v4.md")


def preservation(original, candidate, target_pairs):
    allowed = {"checks", "sources", "witnesses"}
    for key in set(original) | set(candidate):
        if key not in allowed:
            require(candidate.get(key) == original.get(key), "Unrelated field changed: " + key)
    require(candidate["sources"][:len(original["sources"])] == original["sources"], "Existing sources changed")
    require(all(candidate["witnesses"].get(k) == v for k, v in original["witnesses"].items()), "Existing witness changed")
    require(len(candidate["checks"]) == len(original["checks"]), "Check count changed")
    for old, new in zip(original["checks"], candidate["checks"]):
        require((old["unit"], old["criterion"]) == (new["unit"], new["criterion"]), "Check order/identity changed")
        if (old["unit"], old["criterion"]) not in target_pairs:
            require(old == new, "Unrelated check changed")


def prepare(expected_review_sha, expected_report_sha):
    require_hash(CANON / "review-v4.json", expected_review_sha)
    require_hash(REPORT, expected_report_sha)
    require_hash(CANON / "material-composto-v4.md", MATERIAL_SHA)
    for name in ("original", "candidato", "fontes"):
        (PACKAGE / name).mkdir(exist_ok=False)
    for name in ("review-v4.json", "manifest-v4.json", "material-composto-v4.md"):
        shutil.copy2(CANON / name, PACKAGE / "original" / name)
    shutil.copy2(REPORT, PACKAGE / "original/parecer-v2.json")
    original = load(PACKAGE / "original/review-v4.json")
    manifest = load(PACKAGE / "original/manifest-v4.json")
    text = (PACKAGE / "original/material-composto-v4.md").read_text(encoding="utf-8")
    report = load(PACKAGE / "original/parecer-v2.json")
    require(sha((CANON / "manifest-v4.json").read_bytes()) == report["versions"]["manifest_v4_sha256"], "Manifest drift")
    required = {report["witnesses"][key]["source"] for key in used_witnesses(report) if "unit" not in report["witnesses"][key]}
    source_map, inventory = {}, []
    for sid in sorted(required):
        old = next(s for s in report["sources"] if s["id"] == sid)
        path = Path(old["path"])
        require(path.is_absolute() and path.is_relative_to(ROOT), "Source is not durable/authorized: " + sid)
        require_hash(path, old["sha256"])
        dest = PACKAGE / "fontes" / (sid.lower() + path.suffix)
        shutil.copy2(path, dest)
        own = sid.startswith("CODE_")
        source_map[sid] = {"id": PREFIX + "SRC_" + sid, "path": str(dest), "sha256": old["sha256"], "role": "original" if own else "evidence"}
        if not own:
            # True external content, not relabeled as own_method to avoid attribution.
            source_map[sid].update({"reference": None, "identity_check": {"status": "UNKNOWN", "reason": "Conteúdo primário consultado no parecer; cadeia bibliográfica/F21 fora deste pacote, sem declaração de aprovação."}, "original_path": str(path), "original_sha256": old["sha256"], "consulted_at": report["created_utc"], "extent": "excerpt"})
        inventory.append({"report_source": sid, "source": source_map[sid], "origin": "own_method_code" if own else "external_primary_content", "attribution_state": "UNCHANGED_UNKNOWN_NOT_APPROVED", "reason": "Registro de suporte para F12/F16 e objetos; não atribui nem aprova proposições bibliográficas."})
    candidate, changes = normalize(original, manifest, text, report, source_map)
    targets = {(c["unit"], c["criterion"]) for c in changes}
    preservation(original, candidate, targets)
    save(PACKAGE / "candidato/review-v4.json", candidate)
    save(PACKAGE / "fontes/inventario-origem.json", inventory)
    save(PACKAGE / "diff.json", {"changed_checks": changes, "added_sources": list(source_map.values()), "added_witnesses": {k: v for k, v in candidate["witnesses"].items() if k not in original["witnesses"]}, "preserved_other_fields": True})
    return finalize(expected_review_sha, expected_report_sha)


def finalize(expected_review_sha, expected_report_sha):
    require_hash(CANON / "review-v4.json", expected_review_sha)
    require_hash(PACKAGE / "original/review-v4.json", expected_review_sha)
    require_hash(REPORT, expected_report_sha)
    original = load(PACKAGE / "original/review-v4.json")
    candidate = load(PACKAGE / "candidato/review-v4.json")
    manifest = load(PACKAGE / "original/manifest-v4.json")
    require_hash(CANON / "manifest-v4.json", sha((PACKAGE / "original/manifest-v4.json").read_bytes()))
    source_map = {item["report_source"]: item["source"] for item in load(PACKAGE / "fontes/inventario-origem.json")}
    rebuilt, _ = normalize(original, manifest, (PACKAGE / "original/material-composto-v4.md").read_text(encoding="utf-8"), load(PACKAGE / "original/parecer-v2.json"), source_map)
    require(rebuilt == candidate, "Candidate differs from deterministic reviewed transformation")
    manifest = load(PACKAGE / "original/manifest-v4.json")
    text = (PACKAGE / "original/material-composto-v4.md").read_text(encoding="utf-8")
    delta = load(PACKAGE / "diff.json")
    changes = delta["changed_checks"]
    targets = {(c["unit"], c["criterion"]) for c in changes}
    preservation(original, candidate, targets)
    # Diff the exact changed slice; quadratic matching on 42k repeated checks
    # conveys no extra preservation evidence and is needlessly expensive.
    old_delta = {"checks": [c["before"] for c in changes], "sources_added": [], "witnesses_added": {}}
    new_delta = {"checks": [c["after"] for c in changes], "sources_added": delta["added_sources"], "witnesses_added": delta["added_witnesses"]}
    save(PACKAGE / "original/delta-alvo.json", old_delta)
    save(PACKAGE / "candidato/delta-alvo.json", new_delta)
    old_lines = json.dumps(old_delta, ensure_ascii=False, indent=2).splitlines(True)
    new_lines = json.dumps(new_delta, ensure_ascii=False, indent=2).splitlines(True)
    (PACKAGE / "diff.patch").write_text("".join(difflib.unified_diff(old_lines, new_lines, fromfile="original/delta-alvo.json", tofile="candidato/delta-alvo.json")), encoding="utf-8")
    baseline_gate, candidate_gate = real_gate(original, manifest, text), real_gate(candidate, manifest, text)
    save(PACKAGE / "gate-original.json", baseline_gate)
    save(PACKAGE / "gate-candidato.json", candidate_gate)
    added = list((Counter(candidate_gate["errors"]) - Counter(baseline_gate["errors"])).elements())
    removed = list((Counter(baseline_gate["errors"]) - Counter(candidate_gate["errors"])).elements())
    package_errors = [e for e in candidate_gate["errors"] if PREFIX in e or any(str(pair) in e and ("Critério não aprovado" in e or "Justificativa ou evidência inválida" in e) for pair in targets)]
    require(not added and not package_errors, "Candidate has package errors; no application permitted")
    pinned = sha((PACKAGE / "candidato/review-v4.json").read_bytes())
    receipt = {"status": "CANDIDATE_ONLY_NOT_APPLIED_NOT_SCIENTIFIC_APPROVAL", "expected_original_sha256": expected_review_sha, "report_sha256": expected_report_sha, "material_sha256": MATERIAL_SHA, "candidate_sha256": pinned, "helper_sha256": sha(Path(__file__).read_bytes()), "protocol_sha256": manifest["protocol_sha256"], "changed_checks": len(changes), "counts": dict(Counter(c["after"]["status"] for c in changes)), "preserved_fields": sorted(set(original) - {"checks", "sources", "witnesses"}), "gate": {"baseline_state": baseline_gate["state"], "candidate_state": candidate_gate["state"], "baseline_errors": len(baseline_gate["errors"]), "candidate_errors": len(candidate_gate["errors"]), "removed_errors": removed, "added_errors": added, "package_errors": package_errors}, "remaining": "UNKNOWN globais, autoria/F21/referências e etapas globais continuam pendentes, inclusive nas telas 24/25. Nenhum deles foi aprovado ou preenchido por esta integração.", "application_requires": "Root must run verify with the explicit candidate SHA and unchanged original SHA before separately authorizing/copying; helper has no apply command."}
    save(PACKAGE / "recibo.json", receipt)
    require_hash(CANON / "review-v4.json", expected_review_sha)
    return receipt


def verify(expected_candidate_sha):
    receipt = load(PACKAGE / "recibo.json")
    require_hash(Path(__file__), receipt["helper_sha256"])
    require(expected_candidate_sha == receipt["candidate_sha256"], "Candidate SHA not explicitly authorized")
    require_hash(PACKAGE / "candidato/review-v4.json", expected_candidate_sha)
    require_hash(CANON / "review-v4.json", receipt["expected_original_sha256"])
    require_hash(CANON / "material-composto-v4.md", MATERIAL_SHA)
    require_hash(REPORT, receipt["report_sha256"])
    require_hash(PACKAGE / "original/review-v4.json", receipt["expected_original_sha256"])
    require_hash(PACKAGE / "original/parecer-v2.json", receipt["report_sha256"])
    require_hash(PACKAGE / "original/material-composto-v4.md", MATERIAL_SHA)
    original = load(PACKAGE / "original/review-v4.json")
    candidate = load(PACKAGE / "candidato/review-v4.json")
    manifest = load(PACKAGE / "original/manifest-v4.json")
    require_hash(CANON / "manifest-v4.json", sha((PACKAGE / "original/manifest-v4.json").read_bytes()))
    source_map = {item["report_source"]: item["source"] for item in load(PACKAGE / "fontes/inventario-origem.json")}
    rebuilt, _ = normalize(original, manifest, (PACKAGE / "original/material-composto-v4.md").read_text(encoding="utf-8"), load(PACKAGE / "original/parecer-v2.json"), source_map)
    require(rebuilt == candidate, "Candidate differs from deterministic reviewed transformation")
    targets = {(c["unit"], c["criterion"]) for c in load(PACKAGE / "diff.json")["changed_checks"]}
    preservation(original, candidate, targets)
    for source in candidate["sources"]:
        require_hash(source["path"], source["sha256"])
        require(not str(source["path"]).startswith("/tmp/"), "Temporary-only source")
    return {"status": "HASH_PIN_AND_PRESERVATION_VERIFIED_NOT_APPLIED", "candidate_sha256": expected_candidate_sha, "canonical_unchanged": True}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    prep = sub.add_parser("prepare")
    prep.add_argument("--expected-review-sha256", required=True)
    prep.add_argument("--expected-report-sha256", required=True)
    final = sub.add_parser("finalize", help="Resume only diagnostics of an already frozen candidate")
    final.add_argument("--expected-review-sha256", required=True)
    final.add_argument("--expected-report-sha256", required=True)
    check = sub.add_parser("verify")
    check.add_argument("--expected-candidate-sha256", required=True)
    args = parser.parse_args()
    if args.command == "prepare":
        result = prepare(args.expected_review_sha256, args.expected_report_sha256)
    elif args.command == "finalize":
        result = finalize(args.expected_review_sha256, args.expected_report_sha256)
    else:
        result = verify(args.expected_candidate_sha256)
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
