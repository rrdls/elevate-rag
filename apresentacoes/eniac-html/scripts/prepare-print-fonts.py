#!/usr/bin/env python3
"""Freeze the existing Inter/JetBrains fonts for reliable native Chromium PDF.

Reproduce with:
  uv run --no-project --with 'fonttools[woff]==4.61.1' python scripts/prepare-print-fonts.py
Runtime/build/export use the committed static files and need no Python packages.
"""

import hashlib
import json
from pathlib import Path
import shutil

import fontTools
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public/assets/fonts"
WEIGHTS = (400, 500, 600, 650, 700, 750)


def checksum(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    if fontTools.version != "4.61.1":
        raise SystemExit("Use fonttools[woff]==4.61.1 para reproduzir os mesmos arquivos.")
    OUTPUT.mkdir(parents=True, exist_ok=True)
    records = []
    definitions = (
        (ROOT / "public/assets/InterVariable.woff2", "Scientific Sans Print Text", "sans-text", {"opsz": 14}),
        (ROOT / "public/assets/InterVariable.woff2", "Scientific Sans Print Display", "sans-display", {"opsz": 32}),
        (ROOT / "node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2", "Scientific Mono Print", "mono", {}),
        (ROOT / "node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-greek-wght-normal.woff2", "Scientific Mono Print Greek", "mono-greek", {}),
    )
    for source, family, label, fixed in definitions:
        for weight in WEIGHTS:
            font = TTFont(source, recalcTimestamp=False)
            axes = {**fixed, "wght": weight}
            if set(axes) != {axis.axisTag for axis in font["fvar"].axes}:
                raise ValueError(f"Fixar todos os eixos em {source}")
            instantiateVariableFont(font, axes, inplace=True, optimize=True)
            if "fvar" in font:
                raise ValueError("A instância final não pode manter eixos variáveis.")
            style = f"Weight {weight}"
            names = {1: family, 2: style, 4: f"{family} {style}", 6: f"{family.replace(' ', '')}-{weight}", 16: family, 17: style}
            for name_id, value in names.items():
                font["name"].removeNames(nameID=name_id)
                font["name"].setName(value, name_id, 3, 1, 0x409)
            font.flavor = None
            target = OUTPUT / f"{label}-{weight}.ttf"
            font.save(target, reorderTables=True)
            check = TTFont(target)
            if "fvar" in check:
                raise ValueError(f"Arquivo gerado ainda variável: {target}")
            records.append({
                "file": str(target.relative_to(ROOT)), "sha256": checksum(target),
                "bytes": target.stat().st_size, "family": family, "axes_pinned": axes,
                "variable_axes_remaining": [], "source": str(source.relative_to(ROOT)), "source_sha256": checksum(source),
            })
    licenses = []
    for source, target in (
        (ROOT / "public/assets/Inter-LICENSE.txt", OUTPUT / "Inter-OFL.txt"),
        (ROOT / "node_modules/@fontsource-variable/jetbrains-mono/LICENSE", OUTPUT / "JetBrains-Mono-OFL.txt"),
    ):
        shutil.copyfile(source, target)
        licenses.append({"file": str(target.relative_to(ROOT)), "sha256": checksum(target), "source": str(source.relative_to(ROOT)), "source_sha256": checksum(source)})
    manifest = {
        "schema_version": 1, "tool": "fontTools", "tool_version": fontTools.version,
        "command": "uv run --no-project --with 'fonttools[woff]==4.61.1' python scripts/prepare-print-fonts.py",
        "purpose": "Instâncias estáticas das fontes existentes, somente para impressão; contornar Type3/bounding boxes do Chromium com fontes variáveis.",
        "source_families": ["Inter", "JetBrains Mono"],
        "source_provenance": {"Inter": "validacao/assets.json", "JetBrains Mono": "@fontsource-variable/jetbrains-mono@5.3.0 (package-lock.json)"},
        "note": "Formas e pesos vêm dos mesmos arquivos; opsz é fixado em14 para texto e32 para títulos. A impressão requer nova inspeção visual, não equivalência de pixels presumida.",
        "diagnostic_reference": "https://issues.chromium.org/issues/513143921",
        "fonts": records, "licenses": licenses,
    }
    (OUTPUT / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{len(records)} fontes estáticas e {len(licenses)} licenças preservadas em {OUTPUT}")


if __name__ == "__main__":
    main()
