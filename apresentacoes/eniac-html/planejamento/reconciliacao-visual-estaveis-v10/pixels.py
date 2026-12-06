"""Read-only comparison of the 22 inspected images; never retouch a bitmap.

uv run --no-project --with pillow==12.0.0 python pixels.py [--check-only]
"""
import hashlib
import io
import json
from pathlib import Path
import subprocess
import sys
from PIL import Image, ImageChops

HERE = Path(__file__).resolve().parent
PROJECT = HERE.parents[1]
REPOSITORY = PROJECT.parents[1]
BASE = "731f929aa4b5a2fd6de620ed48415c33842d5254"
IDS = [3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 16]


def sha(data):
    return hashlib.sha256(data).hexdigest()


def verify():
    historical = json.loads((PROJECT / "validacao/slides-inventory-v4.json").read_text())
    current = json.loads((PROJECT / "validacao/slides-inventory-v7.json").read_text())
    results = []
    for slide in IDS:
        for medium, key in [("render", "image"), ("pdf-render", "pdf_image")]:
            file = PROJECT / f"validacao/{medium}/slide-{slide:02d}.png"
            old = subprocess.check_output(["git", "show", f"{BASE}:{file.relative_to(REPOSITORY).as_posix()}"], cwd=REPOSITORY)
            now = file.read_bytes()
            assert sha(old) == historical["slides"][slide - 1][key]["sha256"]
            assert sha(now) == current["slides"][slide - 1][key]["sha256"]
            a, b = Image.open(io.BytesIO(old)).convert("RGB"), Image.open(io.BytesIO(now)).convert("RGB")
            assert a.size == b.size == (1600, 900)
            body = (0, 76, 1600, 832)
            assert ImageChops.difference(a.crop(body), b.crop(body)).getbbox() is None, (slide, medium, "corpo mudou")
            difference = ImageChops.difference(a, b)
            results.append({"slide": slide, "medium": medium, "historical_sha256": sha(old), "current": {"path": str(file), "sha256": sha(now)}, "body_area": body, "body_pixel_equal": True, "full_image_byte_equal": old == now, "header_difference_bounds": ImageChops.difference(a.crop((0, 0, 1600, 76)), b.crop((0, 0, 1600, 76))).getbbox(), "footer_difference_bounds_relative_to_y832": ImageChops.difference(a.crop((0, 832, 1600, 900)), b.crop((0, 832, 1600, 900))).getbbox(), "full_difference_bounds": difference.getbbox()})
    return {"state": "BODY_PIXELS_EQUAL_NOT_VISUAL_APPROVAL", "historical_commit": BASE, "slides": IDS, "comparisons": results, "script": {"path": str(Path(__file__).resolve()), "sha256": sha(Path(__file__).read_bytes())}, "limits": ["Corpo y=76..831 igual por pixels; não se afirma igualdade da imagem inteira.", "Cabeçalho e rodapé conservam diferenças localizadas: segmentação do separador e total 45→46.", "Preservação não substitui os pareceres de hierarquia, legibilidade, contraste ou semântica."]}


if __name__ == "__main__":
    result = verify()
    if "--check-only" not in sys.argv:
        with (HERE / "pixels.json").open("x", encoding="utf-8") as output:
            json.dump(result, output, ensure_ascii=False, indent=2)
            output.write("\n")
    print(json.dumps({"state": result["state"], "comparisons": len(result["comparisons"]), "body_differences": 0, "full_images_equal": sum(p["full_image_byte_equal"] for p in result["comparisons"])}))
