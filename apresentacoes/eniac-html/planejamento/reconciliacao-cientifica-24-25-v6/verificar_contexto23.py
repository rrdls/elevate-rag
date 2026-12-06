#!/usr/bin/env python3
"""Supplement: historical reason mentions slide 23; no judgments are imported."""

from pathlib import Path

import helper as h


def main():
    files = []
    for version in (4, 6):
        for name in (f"manifest-v{version}.json", f"material-composto-v{version}.md", f"extracao-material-v{version}.json"):
            files.append(h.check_file(h.CANON / name, h.PINNED[name]))
    old_m, new_m = [h.load(h.CANON / f"manifest-v{v}.json") for v in (4, 6)]
    sections = [next(u for u in m["units"] if u["kind"] == "section" and u["text"].startswith("## Slide 023 —")) for m in (old_m, new_m)]
    h.require(sections[0]["text"] == sections[1]["text"], "Explicit historical context 23 changed")
    for version, section in zip((4, 6), sections):
        text = (h.CANON / f"material-composto-v{version}.md").read_text(encoding="utf-8")
        h.require(text[section["start"]:section["end"]] == section["text"], "Context 23 offset mismatch")
    extracted = [h.load(h.CANON / f"extracao-material-v{v}.json")["slides"][22] for v in (4, 6)]
    for field in ("id", "title", "article_outer_html", "article_outer_html_sha256", "whole_rendered_text", "html_blocks", "svg_texts", "labels", "objects"):
        h.require(extracted[0][field] == extracted[1][field], "Changed extracted context 23: " + field)
    for field in ("id", "title", "notes", "sha256"):
        h.require(extracted[0]["canonical_speech"][field] == extracted[1]["canonical_speech"][field], "Changed speech context 23")
    images = []
    inventories = [h.load(h.HTML / f"validacao/slides-inventory-v{v}.json") for v in (2, 4)]
    for version in (2, 4):
        p = h.HTML / f"validacao/slides-inventory-v{version}.json"
        files.append(h.check_file(p, h.sha(p.read_bytes())))
    for field in ("image", "pdf_image"):
        old, new = [i["slides"][22][field] for i in inventories]
        h.require(old["sha256"] == new["sha256"], "Changed screen/PDF context 23")
        record = h.check_file((h.HTML / "validacao" / new["path"]).resolve(), new["sha256"])
        files.append(record)
        images.append({"channel": field, **record})
    delta = h.load(h.PACKAGE / "candidato/delta-74.json")
    reason = next(c for c in delta if c["old_pair"] == ["F0444", "F16"])
    h.require("contexto 23" in reason["historical"]["reason"] and "contexto 23" in reason["proposed"]["reason"], "Historical dependency no longer matches")
    result = {"status": "EXPLICIT_CONTEXT_INVARIANCE_ONLY_NOT_JUDGMENT", "old_pair": reason["old_pair"], "new_pair": reason["new_pair"], "reason_historical": reason["historical"]["reason"], "reason_transposed": reason["proposed"]["reason"], "context_slide": 23, "section_sha256": h.sha(sections[0]["text"]), "locations": [{k: s[k] for k in ("id", "kind", "start", "end", "line")} for s in sections], "dom_sha256": extracted[1]["article_outer_html_sha256"], "speech_sha256": extracted[1]["canonical_speech"]["sha256"], "images": images, "files": files, "script_sha256": h.sha(Path(__file__).read_bytes()), "limit": "Nenhum critério da tela 23 foi transferido; registra-se apenas a premissa de contexto explicitamente citada na razão histórica."}
    h.save(h.PACKAGE / "contexto-adicional-23.json", result)
    print(result["status"])


if __name__ == "__main__":
    main()
