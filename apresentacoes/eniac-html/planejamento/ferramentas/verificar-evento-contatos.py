"""Verify current rendered contacts, exact cover repeats, and body preservation.

uv run --no-project --with zxing-cpp==2.3.0 --with pillow==12.0.0 python planejamento/ferramentas/verificar-evento-contatos.py
Only reads images. It does not retouch or regenerate them or approve science.
"""
import hashlib
from html.parser import HTMLParser
import io
import json
import os
from pathlib import Path
import subprocess

from PIL import Image, ImageChops
import zxingcpp

ROOT = Path(__file__).resolve().parents[2]
REPO = ROOT.parents[1]
BASE = "f9033f73bd1adfa5adada17c3bec46dec2f8b75e"


def sha(data):
    return hashlib.sha256(data).hexdigest()


def old_bytes(file):
    return subprocess.check_output(["git", "show", f"{BASE}:{file.relative_to(REPO).as_posix()}"], cwd=REPO)


def load(file):
    return json.loads(file.read_text(encoding="utf-8"))


class Links(HTMLParser):
    def __init__(self, markup):
        super().__init__()
        self.hrefs = []
        self.feed(markup)

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self.hrefs.append(dict(attrs).get("href"))


def verify():
    extraction_path = ROOT / "validacao/cientifica/extracao-material-v8.json"
    extraction = load(extraction_path)
    assert len(extraction["slides"]) == 46
    frozen = {}

    def bind(file, expected=None):
        digest = sha(file.read_bytes())
        assert expected is None or digest == expected, f"Arquivo alterado: {file}"
        frozen[file] = digest
        return {"path": os.path.relpath(file, ROOT), "sha256": digest}

    bind(extraction_path)
    for record in extraction["source_files"]:
        bind((extraction_path.parent / record["path"]).resolve(), record["sha256"])
    bind(Path(__file__).resolve())
    links = load(ROOT / "src/content/presentation-links.json")
    article = REPO / "artefatos-artigo/template-latex/sbc-template.tex"
    bind(article)
    assert f"\\url{{{links['repository']}}}" in article.read_text(encoding="utf-8")
    assert links["linkedin"] in Links(extraction["slides"][1]["article_outer_html"]).hrefs
    assert links["repository"] in Links(extraction["slides"][40]["article_outer_html"]).hrefs
    assert links["event"]["name"] in extraction["slides"][0]["whole_rendered_text"]
    assert links["event"]["name"] in extraction["slides"][41]["whole_rendered_text"]
    covers, qr = [], []
    for medium in ("render", "pdf-render"):
        first = ROOT / f"validacao/{medium}/slide-01.png"
        last = ROOT / f"validacao/{medium}/slide-42.png"
        assert first.read_bytes() == last.read_bytes(), f"Capas diferentes em {medium}"
        covers.append({"medium": medium, "first": bind(first), "repeat": bind(last), "byte_equal": True})
        screenshot = ROOT / f"validacao/{medium}/slide-41.png"
        decoded = zxingcpp.read_barcode(Image.open(screenshot).convert("RGB"))
        assert decoded is not None and decoded.text == links["repository"], f"QR incorreto/ilegível em {medium}"
        qr.append({"image": bind(screenshot), "decoded": decoded.text})
    deck_path = ROOT / "src/content/deck.json"
    deck, previous = load(deck_path), json.loads(old_bytes(deck_path))
    assert deck[0]["lines"] == deck[41]["lines"]
    assert deck[42]["kind"] == "references"
    unchanged, pixel_checks = [], []
    for old_id in [*range(3, 41), *range(42, 46)]:
        new_id = old_id if old_id <= 40 else old_id + 1
        left = {key: value for key, value in previous[old_id - 1].items() if key != "id"}
        right = {key: value for key, value in deck[new_id - 1].items() if key != "id"}
        assert left == right, f"Conteúdo/fala alterado fora do pedido: {old_id}->{new_id}"
        unchanged.append({"old_id": old_id, "current_id": new_id, "all_content_fields_equal": True})
        for medium in ("render", "pdf-render"):
            old_file = ROOT / f"validacao/{medium}/slide-{old_id:02d}.png"
            current_file = ROOT / f"validacao/{medium}/slide-{new_id:02d}.png"
            before = Image.open(io.BytesIO(old_bytes(old_file))).convert("RGB")
            after = Image.open(current_file).convert("RGB")
            assert before.size == after.size == (1600, 900)
            # Exclude only the footer, whose index/total legitimately changed.
            difference = ImageChops.difference(before.crop((0, 0, 1600, 832)), after.crop((0, 0, 1600, 832)))
            box = difference.getbbox()
            body = ImageChops.difference(before.crop((0, 76, 1600, 832)), after.crop((0, 76, 1600, 832)))
            assert body.getbbox() is None, f"Corpo do slide alterado: {medium}/{old_id}->{new_id}"
            pixel_checks.append({"medium": medium, "old_id": old_id, "current_id": new_id,
                                 "area": [0, 0, 1600, 832], "pixel_equal": box is None,
                                 "difference_bounds": box, "body_area": [0, 76, 1600, 832],
                                 "body_pixel_equal": True, "image": bind(current_file)})
    for file, expected in frozen.items():
        assert sha(file.read_bytes()) == expected, f"Entrada mudou durante a verificação: {file}"
    return {"state": "LOCAL_REQUEST_VERIFIED_NOT_INTEGRAL_APPROVAL", "historical_revision": BASE,
            "covers": covers, "qr_independent_decoder": "zxing-cpp 2.3.0", "qr": qr,
            "unchanged_content": unchanged, "body_pixel_comparisons": pixel_checks,
            "sources": [{"path": str(file), "sha256": digest} for file, digest in frozen.items()],
            "limits": ["Igualdade é preservação, não aprovação científica ou estética nova.",
                       "Comparação ampla y=0..831 preserva diagnósticos de cabeçalho; o corpo y=76..831 é confrontado separadamente, sem edição das imagens.",
                       "Leitura do QR nos rasters não certifica distância de leitura em todo projetor ou câmera."]}


if __name__ == "__main__":
    result = verify()
    output = ROOT / "validacao/evento-contatos-v2.json"
    with output.open("x", encoding="utf-8") as stream:
        json.dump(result, stream, ensure_ascii=False, indent=2)
        stream.write("\n")
    differences = [item for item in result["body_pixel_comparisons"] if not item["pixel_equal"]]
    print(json.dumps({"state": result["state"], "output": str(output), "covers_equal": 2,
                      "qr_decoded": len(result["qr"]), "unchanged_slides": len(result["unchanged_content"]),
                      "body_comparisons": len(result["body_pixel_comparisons"]), "body_differences": 0,
                      "header_diagnostics": len(differences)}, indent=2))
