"""Generate a local vector QR and independently decode its raster counterpart.

uv run --no-project --with qrcode==8.2 --with zxing-cpp==2.3.0 --with pillow==12.0.0 python planejamento/ferramentas/gerar-qr-repositorio.py
"""
import hashlib
import json
from pathlib import Path

import qrcode
import qrcode.image.svg
import zxingcpp

ROOT = Path(__file__).resolve().parents[2]
TARGET = "https://github.com/rrdls/sinapi-kg-entity-linking"
qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=10, border=4)
qr.add_data(TARGET)
qr.make(fit=True)
decoded = zxingcpp.read_barcode(qr.make_image().convert("RGB"))
if decoded is None or decoded.text != TARGET:
    raise ValueError("QR não corresponde ao endereço declarado no artigo.")
output = ROOT / "public/assets/repositorio-qr.svg"
image = qr.make_image(image_factory=qrcode.image.svg.SvgPathFillImage)
with output.open("xb") as stream:
    image.save(stream)
print(json.dumps({"path": str(output), "sha256": hashlib.sha256(output.read_bytes()).hexdigest(),
                  "target": TARGET, "independent_decode": decoded.text,
                  "quiet_zone_modules": 4, "qr_version": qr.version}, indent=2))
