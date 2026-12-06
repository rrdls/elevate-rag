#!/usr/bin/env python3
"""Reconcile 74 existing decisions, never judge prose and never apply a review."""

import argparse
import copy
import hashlib
import json
import re
import sys
from collections import Counter
from pathlib import Path

PACKAGE = Path(__file__).resolve().parent
ROOT = PACKAGE.parents[3]
HTML = ROOT / "apresentacoes/eniac-html"
CANON = HTML / "validacao/cientifica"
PRIOR = HTML / "planejamento/integracao-cientifica-24-25-v1"
CRITERIA = {"F12", "F16", "S02", "O02", "O04", "O06"}
SLIDES = {24, 25}
PREFIX = "M2425V6_FROM_V4_"
PINNED = {
    "review-v4.json": "180cdfeb0809339d5151b2a2ca9ffe8dd44c6f30ac3ef47e3d1a711871f4ae4e",
    "manifest-v4.json": "5379b41b9ab78c2a62c253388244f15520b2127d9f5b770413902b38751a1d8a",
    "manifest-v6.json": "23b1ab175224c7e85afc39114acc24837201b82596325bd842fa002281f52356",
    "material-composto-v4.md": "cfe90a2c9370225b0e6d3e0c7afec44e7dfcc33636eb0d3619e17a59e805890b",
    "material-composto-v6.md": "e36182004d9705554465b77a5a561045c610952c2a01d1c1c7bf1e8663c35c31",
    "extracao-material-v4.json": "94888174e10d555ccb66d72b80212dabc1a30a404e4ac98d3d14ec47687d0f78",
    "extracao-material-v6.json": "df3ed3b1c58d7a5fa1f9519ba7dbd4d4375b1224c4ba4f57829c4d530b22c9b1",
}
sys.path.insert(0, str(ROOT / ".agents/skills/write-scientific-text/scripts"))
import audit_text  # noqa: E402 -- API gate does not modify canonical progress.


def sha(value):
    return hashlib.sha256(value.encode("utf-8") if isinstance(value, str) else value).hexdigest()


def canonical(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def load(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def require(condition, message):
    if not condition:
        raise ValueError(message)


def check_file(path, expected):
    require(re.fullmatch(r"[0-9a-f]{64}", expected or "") is not None, "Explicit SHA-256 required")
    require(sha(Path(path).read_bytes()) == expected, "Changed file: " + str(path))
    return {"path": str(Path(path).resolve()), "sha256": expected}


def save(path, value):
    with Path(path).open("x", encoding="utf-8") as stream:
        json.dump(value, stream, ensure_ascii=False, indent=2)
        stream.write("\n")


def unique(items, key, label):
    result = {}
    for item in items:
        identity = key(item)
        require(identity not in result, "Duplicate " + label + ": " + str(identity))
        result[identity] = item
    return result


def contexts(manifest, text):
    units = unique(manifest["units"], lambda u: u["id"], "unit")
    result = {}
    for u in units.values():
        require(text[u["start"]:u["end"]] == u["text"], "Unit offset/text mismatch: " + u["id"])
        if u["kind"] != "section":
            continue
        match = re.match(r"^## Slide (\d{3}) — ([^\n]+)\n", u["text"])
        if match:
            identity = int(match[1])
            require(identity not in result, "Duplicate slide context: " + str(identity))
            result[identity] = u
    require(SLIDES <= result.keys(), "Missing slide context")
    return units, result


def map_units(old_manifest, new_manifest, old_text, new_text, requested):
    """Map by exact WHOLE slide context + relative Unicode span + kind, not ID."""
    old_units, old_context = contexts(old_manifest, old_text)
    new_units, new_context = contexts(new_manifest, new_text)
    mapping, proofs = {}, []
    for number in sorted(SLIDES):
        require(old_context[number]["text"] == new_context[number]["text"], "Changed whole slide context: " + str(number))

    def bind(identity):
        if identity in mapping:
            return mapping[identity]
        require(identity in old_units, "Unknown historical unit: " + identity)
        before = old_units[identity]
        contained = [(n, s) for n, s in old_context.items() if s["start"] <= before["start"] and before["end"] <= s["end"]]
        require(len(contained) == 1 and contained[0][0] in SLIDES, "Unit outside unique permitted slide: " + identity)
        number, old_slide = contained[0]
        new_slide = new_context[number]
        start = new_slide["start"] + before["start"] - old_slide["start"]
        end = new_slide["start"] + before["end"] - old_slide["start"]
        candidates = [u for u in new_units.values() if u["start"] == start and u["end"] == end and u["kind"] == before["kind"] and u["text"] == before["text"]]
        require(len(candidates) == 1, "No unique span/kind/text correspondence: " + identity)
        after = candidates[0]
        for field in ("object_type", "level"):
            require(before.get(field) == after.get(field), "Changed unit semantics: " + identity + "/" + field)
        mapping[identity] = after["id"]
        proof = {"old_unit": identity, "new_unit": after["id"], "slide": number, "kind": before["kind"], "text": before["text"], "text_sha256": sha(before["text"]), "old": {k: before[k] for k in ("start", "end", "line")}, "new": {k: after[k] for k in ("start", "end", "line")}, "relative_start": before["start"] - old_slide["start"], "relative_end": before["end"] - old_slide["start"], "context_sha256": sha(old_slide["text"]), "old_section": old_slide["id"], "new_section": new_slide["id"], "requested_judgment_or_anchor": identity in requested}
        proofs.append(proof)
        # Parent paragraph and heading are context, not newly approved units.
        for field in ("parent", "heading"):
            if field in before:
                mapped = bind(before[field])
                require(after.get(field) == mapped, "Changed parent/heading context: " + identity)
                proof[field + "_mapping"] = {"old": before[field], "new": mapped}
            else:
                require(field not in after, "Introduced parent/heading: " + identity)
        return after["id"]

    for identity in sorted(requested):
        bind(identity)
    require(len(set(mapping.values())) == len(mapping), "Non-injective unit correspondence")
    return mapping, proofs


def validate_bindings(review, manifest, text):
    require(review["document_sha256"] == manifest["document_sha256"] == sha(text), "Document binding mismatch")
    require(review["manifest_sha256"] == sha(canonical(manifest)), "Canonical manifest binding mismatch")
    for key in ("catalog_sha256", "protocol_sha256"):
        require(review[key] == manifest[key], "Review binding mismatch: " + key)


def preservation(original, candidate, target_pairs, added_witnesses):
    for key in set(original) | set(candidate):
        if key not in {"checks", "witnesses"}:
            require(original.get(key) == candidate.get(key), "Unrelated field changed: " + key)
    require(candidate["witnesses"] == {**original["witnesses"], **added_witnesses}, "Inherited witness changed")
    require(not original["witnesses"].keys() & added_witnesses.keys(), "Witness name collision")
    require(len(original["checks"]) == len(candidate["checks"]), "Changed total check count")
    for before, after in zip(original["checks"], candidate["checks"]):
        pair = (before["unit"], before["criterion"])
        require(pair == (after["unit"], after["criterion"]), "Changed check order/identity")
        if pair not in target_pairs:
            require(before == after, "Changed unrelated judgment: " + str(pair))


def reconcile(old_review, target, old_manifest, new_manifest, old_text, new_text, source_texts, catalog):
    validate_bindings(old_review, old_manifest, old_text)
    validate_bindings(target, new_manifest, new_text)
    for key in ("catalog_sha256", "protocol_sha256", "profile"):
        require(old_manifest[key] == new_manifest[key], "Changed review premise: " + key)
    require(old_review["profile_overrides"] == target["profile_overrides"], "Changed audience override")
    for key in set(old_review["contract"]) | set(target["contract"]):
        if key != "permitted_sources":
            require(old_review["contract"].get(key) == target["contract"].get(key), "Changed contract premise: " + key)
    old_checks = [c for c in old_review["checks"] if c["status"] != "UNKNOWN"]
    require(len(old_checks) == 74 and Counter(c["status"] for c in old_checks) == {"PASS": 70, "NA": 4}, "Historical scope/count changed")
    require(Counter(c["criterion"] for c in old_checks) == {"F12": 33, "F16": 33, "S02": 2, "O02": 2, "O04": 2, "O06": 2}, "Historical criterion scope changed")
    unique(old_checks, lambda c: (c["unit"], c["criterion"]), "historical judgment")
    names = {a["ref"] for c in old_checks for a in c["anchors"] if "ref" in a}
    requested = {c["unit"] for c in old_checks}
    for c in old_checks:
        requested.update(a["unit"] for a in c["anchors"] if "unit" in a)
        requested.update(re.findall(r"\b[FSPOH]\d{4}\b", c["reason"]))
    require(len(names) == 51, "Historical witness set changed")
    requested.update(old_review["witnesses"][n]["unit"] for n in names if "unit" in old_review["witnesses"][n])
    mapping, unit_proof = map_units(old_manifest, new_manifest, old_text, new_text, requested)
    old_units = {u["id"]: u for u in old_manifest["units"]}
    new_units = {u["id"]: u for u in new_manifest["units"]}
    old_sources = unique(old_review["sources"], lambda s: s["id"], "historical source")
    target_sources = unique(target["sources"], lambda s: s["id"], "target source")
    added, witness_map, source_proof = {}, {}, {}
    for name in sorted(names):
        before = old_review["witnesses"][name]
        new_name = PREFIX + name.removeprefix("M2425V2_")
        require(new_name not in target["witnesses"], "Witness name collision: " + new_name)
        require(set(before) in ({"unit", "quote"}, {"source", "quote"}), "Non-direct historical witness")
        require(isinstance(before["quote"], str) and bool(before["quote"].strip()), "Empty quote")
        after = copy.deepcopy(before)
        if "unit" in before:
            require(before["quote"] in old_units[before["unit"]]["text"], "Historical local quote missing")
            after["unit"] = mapping[before["unit"]]
            require(before["quote"] in new_units[after["unit"]]["text"], "Current local quote missing")
        else:
            sid = before["source"]
            require(sid in target_sources and old_sources[sid] == target_sources[sid], "Source declaration changed: " + sid)
            source = old_sources[sid]
            require(sid in source_texts and sha(source_texts[sid]) == source["sha256"], "Source bytes changed: " + sid)
            require(before["quote"] in source_texts[sid], "External quote missing: " + name)
            require(source["role"] == ("original" if "_CODE_" in sid else "evidence"), "Source origin/role changed")
            source_proof[sid] = {"source": copy.deepcopy(source), "bytes_sha256": sha(source_texts[sid]), "quotes": []}
        added[new_name] = after
        witness_map[name] = {"new_name": new_name, "old": before, "new": after, "quote_sha256": sha(before["quote"])}
    for name, proof in witness_map.items():
        if "source" in proof["old"]:
            source_proof[proof["old"]["source"]]["quotes"].append({"witness": name, "sha256": proof["quote_sha256"], "start_unicode": source_texts[proof["old"]["source"]].index(proof["old"]["quote"])})
    candidate = copy.deepcopy(target)
    candidate["witnesses"].update(added)
    indices = unique([{"index": i, **c} for i, c in enumerate(target["checks"])], lambda c: (c["unit"], c["criterion"]), "target judgment")
    expected = audit_text.expected_checks(new_manifest, catalog)
    delta, target_pairs = [], set()
    for historical in old_checks:
        pair = (mapping[historical["unit"]], historical["criterion"])
        require(pair in indices and pair in expected and pair not in target_pairs, "Unmapped/duplicate target pair")
        target_pairs.add(pair)
        index = indices[pair]["index"]
        before = target["checks"][index]
        require(before == {"unit": pair[0], "criterion": pair[1], "status": "UNKNOWN", "reason": "", "anchors": []}, "Target already has a judgment: " + str(pair))
        after = copy.deepcopy(historical)
        after["unit"] = pair[0]
        substitutions = []
        def transpose(match):
            old = match[0]
            require(old in mapping, "Unmapped ID in historical reason: " + old)
            if old != mapping[old]:
                substitutions.append({"old": old, "new": mapping[old]})
            return mapping[old]
        after["reason"] = re.sub(r"\b[FSPOH]\d{4}\b", transpose, historical["reason"])
        anchors = []
        for anchor in historical["anchors"]:
            if "ref" in anchor:
                require(set(anchor) == {"ref"}, "Malformed indirect anchor")
                anchors.append({"ref": witness_map[anchor["ref"]]["new_name"]})
            else:
                require(set(anchor) == {"unit", "quote"}, "Unsupported direct anchor")
                require(anchor["quote"] in old_units[anchor["unit"]]["text"], "Historical direct quote missing")
                anchors.append({"unit": mapping[anchor["unit"]], "quote": anchor["quote"]})
        after["anchors"] = anchors
        if after["status"] == "NA":
            require(after.get("na_condition") == expected[pair]["na_condition"] and bool(after["na_condition"]), "NA condition changed")
        candidate["checks"][index] = after
        delta.append({"old_pair": [historical["unit"], historical["criterion"]], "new_pair": list(pair), "historical": historical, "target_before": before, "proposed": after, "reason_id_transpositions": substitutions})
    preservation(target, candidate, target_pairs, added)
    require(Counter(x["proposed"]["status"] for x in delta) == {"PASS": 70, "NA": 4}, "Decision status changed")
    return candidate, {"checks": delta, "units": unit_proof, "witnesses": witness_map, "sources": source_proof, "preserved_top_level_fields": sorted(set(target) - {"checks", "witnesses"})}


def actual_evidence(old_extraction, new_extraction, old_inventory, current_inventory):
    proofs, files = [], []
    for number in sorted(SLIDES):
        old = next(s for s in old_extraction["slides"] if s["id"] == number)
        new = next(s for s in new_extraction["slides"] if s["id"] == number)
        # Entire DOM structure/text, not a title or a rendered-text substring.
        for field in ("title", "title_raw", "whole_rendered_text", "article_outer_html", "article_outer_html_sha256", "html_text_nodes", "html_blocks", "svg_texts", "labels", "objects", "exclusions", "canvas", "dom_counts"):
            require(old[field] == new[field], "Changed extracted slide content: " + str(number) + "/" + field)
        require(sha(new["article_outer_html"]) == new["article_outer_html_sha256"], "DOM hash mismatch")
        for field in ("id", "title", "notes", "sha256"):
            require(old["canonical_speech"][field] == new["canonical_speech"][field], "Changed canonical speech")
        require(sha(new["canonical_speech"]["notes"]) == new["canonical_speech"]["sha256"], "Speech hash mismatch")
        a = next(s for s in old_inventory["slides"] if s["id"] == number)
        b = next(s for s in current_inventory["slides"] if s["id"] == number)
        for field in ("title", "narrative_role", "visible_lines_from_deck", "source_mentions_from_deck", "objects"):
            require(a[field] == b[field], "Changed inventory slide content: " + field)
        require(a["speech"]["text"] == b["speech"]["text"] == new["canonical_speech"]["notes"], "Inventory speech mismatch")
        images = []
        for field in ("image", "pdf_image"):
            require(a[field]["sha256"] == b[field]["sha256"], "Changed screen/PDF pixels: " + str(number))
            image_path = (HTML / "validacao" / b[field]["path"]).resolve()
            record = check_file(image_path, b[field]["sha256"])
            files.append(record)
            images.append({"channel": field, **record, "historical_sha256": a[field]["sha256"]})
        require(new["actual_screenshot_sha256"] == new["screenshot"]["sha256"] == b["image"]["sha256"], "Screenshot extraction mismatch")
        proofs.append({"slide": number, "title": b["title"], "dom_sha256": new["article_outer_html_sha256"], "speech_sha256": new["canonical_speech"]["sha256"], "images": images, "old_speech_location": {k: old["canonical_speech"][k] for k in ("source_start_utf16", "source_end_utf16", "source_start_line", "source_end_line")}, "new_speech_location": {k: new["canonical_speech"][k] for k in ("source_start_utf16", "source_end_utf16", "source_start_line", "source_end_line")}})
    return proofs, files


def pinned_inputs(expected_review_sha):
    records = [check_file(CANON / n, h) for n, h in PINNED.items()]
    records.append(check_file(CANON / "review-v6.json", expected_review_sha))
    for path in [HTML / "planejamento/cientifica-mecanismos-24-25-v2.json", PRIOR / "recibo.json", PRIOR / "candidato/delta-alvo.json", PRIOR / "helper.py", HTML / "validacao/slides-inventory-v2.json", HTML / "validacao/slides-inventory-v4.json"]:
        records.append(check_file(path, sha(path.read_bytes())))
    manifest = load(CANON / "manifest-v6.json")
    catalog, catalog_sha = audit_text.load_catalog()
    require(catalog_sha == manifest["catalog_sha256"], "Current catalog changed")
    require(audit_text.protocol_digest() == manifest["protocol_sha256"], "Current scientific protocol changed")
    records.append(check_file(manifest["profile"]["path"], manifest["profile"]["sha256"]))
    inventory = load(HTML / "validacao/slides-inventory-v4.json")
    require(sha((HTML / "validacao/slides-inventory-v4.json").read_bytes()) == "12e486092d04465250b6378bc10681d92827b2d0ff1a51e6f0c692aaac4089fc", "Current visual inventory changed")
    for r in inventory["source_files"]:
        records.append(check_file((HTML / "validacao" / r["path"]).resolve(), r["sha256"]))
    records.append(check_file(HTML / "validacao" / inventory["pdf"]["path"], inventory["pdf"]["sha256"]))
    require(inventory["pdf"]["sha256"] == "bd95efaa3ba019b286b6354d3090a5448309a8f4e01607906e38b1ccea34ae88" and inventory["pdf"]["page_count"] == 45, "Unexpected current PDF")
    return records, catalog


def build(expected_review_sha):
    files, catalog = pinned_inputs(expected_review_sha)
    old, target = load(CANON / "review-v4.json"), load(CANON / "review-v6.json")
    source_texts = {}
    for s in old["sources"]:
        if s["id"].startswith("M2425V2_SRC_"):
            files.append(check_file(s["path"], s["sha256"]))
            source_texts[s["id"]] = Path(s["path"]).read_text(encoding="utf-8")
    historical = [c for c in old["checks"] if c["status"] != "UNKNOWN"]
    prior = load(PRIOR / "candidato/delta-alvo.json")
    require(unique(historical, lambda c: (c["unit"], c["criterion"]), "historical check") == unique(prior["checks"], lambda c: (c["unit"], c["criterion"]), "prior check"), "Historical checks diverge from examined integration")
    require(all(old["witnesses"].get(k) == v for k, v in prior["witnesses_added"].items()), "Historical witnesses diverge from examined integration")
    candidate, delta = reconcile(old, target, load(CANON / "manifest-v4.json"), load(CANON / "manifest-v6.json"), (CANON / "material-composto-v4.md").read_text(encoding="utf-8"), (CANON / "material-composto-v6.md").read_text(encoding="utf-8"), source_texts, catalog)
    pixel_proof, image_files = actual_evidence(load(CANON / "extracao-material-v4.json"), load(CANON / "extracao-material-v6.json"), load(HTML / "validacao/slides-inventory-v2.json"), load(HTML / "validacao/slides-inventory-v4.json"))
    files.extend(image_files)
    return target, candidate, delta, pixel_proof, list({f["path"]: f for f in files}.values())


def prepare(expected_review_sha):
    require(not (PACKAGE / "candidato").exists(), "Refusing existing candidate output")
    original, candidate, delta, pixels, files = build(expected_review_sha)
    destination = PACKAGE / "candidato"
    destination.mkdir(exist_ok=False)
    save(destination / "review-v6-proposto.json", candidate)
    save(destination / "delta-74.json", delta["checks"])
    save(destination / "mapa-unidades.json", delta["units"])
    save(destination / "mapa-witnesses.json", delta["witnesses"])
    save(destination / "premissas-fontes-pixels.json", {"sources": delta["sources"], "slides": pixels, "current_input_files": files})
    manifest = load(CANON / "manifest-v6.json")
    text = (CANON / "material-composto-v6.md").read_text(encoding="utf-8")
    baseline_gate = audit_text.gate(text, manifest, original, base=CANON, input_path=CANON / "material-composto-v6.md")
    proposed_gate = audit_text.gate(text, manifest, candidate, base=CANON, input_path=CANON / "material-composto-v6.md")
    added_errors = list((Counter(proposed_gate["errors"]) - Counter(baseline_gate["errors"])).elements())
    removed_errors = list((Counter(baseline_gate["errors"]) - Counter(proposed_gate["errors"])).elements())
    require(not added_errors, "New gate failures introduced: " + repr(added_errors[:5]))
    save(destination / "gate-diagnostico.json", {"status": "DIAGNOSTIC_ONLY_NOT_SCIENTIFIC_APPROVAL", "baseline_state": baseline_gate["state"], "proposed_state": proposed_gate["state"], "baseline_error_count": len(baseline_gate["errors"]), "proposed_error_count": len(proposed_gate["errors"]), "added_errors": added_errors, "removed_errors": removed_errors, "remaining_counts": dict(Counter(c["status"] for c in candidate["checks"]))})
    for f in files:
        check_file(f["path"], f["sha256"])
    artifacts = [check_file(p, sha(p.read_bytes())) for p in sorted(destination.iterdir()) if p.is_file()]
    receipt = {"status": "MECHANICAL_PROPOSAL_ONLY_NOT_APPLIED_NOT_NEW_JUDGMENTS", "original_review_v6_sha256": expected_review_sha, "historical_review_v4_sha256": PINNED["review-v4.json"], "proposed_review_sha256": sha((destination / "review-v6-proposto.json").read_bytes()), "helper_sha256": sha(Path(__file__).read_bytes()), "criteria": sorted(CRITERIA), "slides": sorted(SLIDES), "judgment_count": 74, "statuses": {"PASS": 70, "NA": 4}, "unit_count": len({x["new_pair"][0] for x in delta["checks"]}), "witnesses_added": len(delta["witnesses"]), "reason_id_transpositions": sum(bool(x["reason_id_transpositions"]) for x in delta["checks"]), "sources_added_or_changed": 0, "preserved_fields": delta["preserved_top_level_fields"], "gate_state": proposed_gate["state"], "artifacts": artifacts, "limits": ["Correspondência mecânica de decisões humanas/agentes já examinadas; não cria análise semântica nem comprova verdade científica.", "O material completo mudou fora das telas 24/25; não se transfere aprovação global ou de outra unidade.", "F21, atribuição, referências, filas de fontes e workflow permanecem exatamente como no review-v6 de entrada.", "Fontes externas conservam role=evidence, identidade UNKNOWN e quotes exatas; código próprio conserva role=original.", "Nenhuma aplicação, alteração de produção ou operação Git foi executada."]}
    save(PACKAGE / "recibo.json", receipt)
    return receipt


def verify(expected_candidate_sha):
    receipt = load(PACKAGE / "recibo.json")
    check_file(Path(__file__), receipt["helper_sha256"])
    require(expected_candidate_sha == receipt["proposed_review_sha256"], "Explicit proposal hash mismatch")
    check_file(PACKAGE / "candidato/review-v6-proposto.json", expected_candidate_sha)
    _, rebuilt, delta, pixels, files = build(receipt["original_review_v6_sha256"])
    require(rebuilt == load(PACKAGE / "candidato/review-v6-proposto.json"), "Proposal differs from deterministic reconciliation")
    require(delta["checks"] == load(PACKAGE / "candidato/delta-74.json"), "Changed 74-pair delta")
    require(delta["units"] == load(PACKAGE / "candidato/mapa-unidades.json"), "Changed unit map")
    require(delta["witnesses"] == load(PACKAGE / "candidato/mapa-witnesses.json"), "Changed witness map")
    saved = load(PACKAGE / "candidato/premissas-fontes-pixels.json")
    require(saved == {"sources": delta["sources"], "slides": pixels, "current_input_files": files}, "Changed premise evidence")
    for f in receipt["artifacts"]:
        check_file(f["path"], f["sha256"])
    return {"status": "PROPOSAL_REBUILT_AND_VERIFIED_NOT_APPLIED", "candidate_sha256": expected_candidate_sha, "judgments": 74, "semantic_approval": False}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    prepare_parser = sub.add_parser("prepare")
    prepare_parser.add_argument("--expected-review-sha256", required=True)
    verify_parser = sub.add_parser("verify")
    verify_parser.add_argument("--expected-candidate-sha256", required=True)
    args = parser.parse_args()
    result = prepare(args.expected_review_sha256) if args.command == "prepare" else verify(args.expected_candidate_sha256)
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
