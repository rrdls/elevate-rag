#!/usr/bin/env python3
"""Initialize a hash-bound slide inventory, never a visual/scientific approval.

Run from any directory. The runtime/build are read-only. Explicit record and
extraction versions plus the full PDF hash select a checkpoint; existing records
are never deliberately overwritten. The historical filename remains reusable.
"""

import argparse
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys


PROJECT = Path(__file__).resolve().parents[2]
REPOSITORY = PROJECT.parents[1]
SKILL = REPOSITORY / ".agents/skills/create-html-slides"
EXPECTED_SLIDES = 45
SHA256 = re.compile(r"[0-9a-f]{64}\Z")
VERSION = re.compile(r"v[1-9]\d*\Z")


def require(condition, message):
    if not condition:
        raise ValueError(message)


def version_argument(value):
    if not VERSION.fullmatch(value):
        raise argparse.ArgumentTypeError("versão deve ser v seguido de inteiro positivo, sem zeros iniciais (ex.: v2)")
    return value


def sha256_argument(value):
    if not SHA256.fullmatch(value):
        raise argparse.ArgumentTypeError("SHA-256 deve conter exatamente 64 caracteres hexadecimais minúsculos")
    return value


def count_argument(value):
    if not re.fullmatch(r"[1-9]\d*", value):
        raise argparse.ArgumentTypeError("contagem deve ser um inteiro positivo sem zeros iniciais")
    return int(value)


def parse_arguments(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    parser.add_argument("--version", required=True, type=version_argument, help="Versão dos novos registros, por exemplo v2.")
    parser.add_argument("--extraction-version", required=True, type=version_argument, help="Versão da extração composta a vincular, por exemplo v4.")
    parser.add_argument("--pdf-sha256", required=True, type=sha256_argument, help="SHA-256 integral do PDF declarado no recibo de exportação, sem aprová-lo como definitivo.")
    parser.add_argument("--expected-slides", type=count_argument, default=EXPECTED_SLIDES, help="Contagem contratada explicitamente; padrão histórico 45, não inferida das saídas.")
    parser.add_argument("--check-only", action="store_true", help="Conferir entradas sem criar inventário/revisão/relatório.")
    arguments = list(sys.argv[1:] if argv is None else argv)
    for option in ["--version", "--extraction-version", "--pdf-sha256", "--expected-slides", "--check-only"]:
        if sum(argument == option or argument.startswith(option + "=") for argument in arguments) > 1:
            parser.error(f"opção repetida: {option}")
    return parser.parse_args(arguments)


def output_paths(version, project=PROJECT):
    version_argument(version)
    return {key: project / f"validacao/slides-{name}-{version}.json" for key, name in [("inventory", "inventory"), ("review", "review"), ("gate", "gate"), ("commands", "inicializacao")]}


def assert_outputs_available(outputs):
    for output in outputs.values():
        # A dangling symlink is also an existing destination, never an invitation
        # to follow it or truncate another file.
        require(not output.exists() and not output.is_symlink(), f"Não sobrescrever registro existente: {output}")


def digest(file):
    value = hashlib.sha256()
    with file.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            value.update(chunk)
    return value.hexdigest()


def text_digest(value):
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


def load(file):
    return json.loads(file.read_bytes().decode("utf-8"))


def relative(file, base):
    import os
    return Path(os.path.relpath(file, base)).as_posix()


def reference(file, base, **extra):
    return {"path": relative(file, base), "sha256": digest(file), **extra}


def resolve_reference(record, document, label):
    require(isinstance(record, dict), f"{label}: referência ausente.")
    require(isinstance(record.get("path"), str) and record["path"], f"{label}: path ausente.")
    require(isinstance(record.get("sha256"), str) and SHA256.fullmatch(record["sha256"]), f"{label}: SHA-256 inválido.")
    file = (document.parent / record["path"]).resolve()
    require(file.is_file(), f"{label}: arquivo ausente: {file}")
    require(digest(file) == record["sha256"], f"{label}: bytes atuais divergem do recibo: {file}")
    return file


def assert_order(records, label, key="id", expected_slides=EXPECTED_SLIDES):
    require(isinstance(records, list), f"{label}: lista ausente.")
    require([item.get(key) for item in records] == list(range(1, expected_slides + 1)), f"{label}: cobertura não corresponde às {expected_slides} telas contratadas em ordem.")


def build_inventory(version, extraction_version, pdf_sha256, expected_slides=EXPECTED_SLIDES):
    version_argument(version)
    version_argument(extraction_version)
    sha256_argument(pdf_sha256)
    require(type(expected_slides) is int and expected_slides > 0, "Contagem contratada deve ser inteiro positivo.")
    output_dir = output_paths(version)["inventory"].parent
    export_path = PROJECT / "validacao/exportacao-pdf.json"
    browser_path = PROJECT / "validacao/navegador.json"
    extraction_path = PROJECT / f"validacao/cientifica/extracao-material-{extraction_version}.json"
    export, browser, extraction = map(load, [export_path, browser_path, extraction_path])
    require(export.get("status") == "TECHNICAL_EXPORT_VERIFIED_DRAFT", "Exportação técnica DRAFT não concluída.")
    require(browser.get("status") == "COMPLETED" and browser.get("test_failure") is None, "Recibo de navegador não concluído.")
    require(extraction.get("status") == "MATERIAL_EXTRACTED_NOT_SCIENTIFICALLY_REVIEWED", "Extração composta não concluída.")
    require(extraction.get("output_version", "v2") == extraction_version, "Versão declarada da extração diverge da versão selecionada.")
    for document, fields in [(export, ["external_requests", "failed_requests", "page_errors", "pending_layouts"]), (browser, ["errors", "external", "failed", "pending_layouts", "overflow_slides", "overlap_slides"]), (extraction, ["external_requests", "failed_requests", "page_errors"])]:
        for field in fields:
            require(document.get(field) == [], f"Recibo contém pendência mecânica em {field}.")
    assert_order(browser.get("slides"), "navegador.slides", expected_slides=expected_slides)
    assert_order(extraction.get("slides"), "extração.slides", expected_slides=expected_slides)
    assert_order(export.get("pages"), "exportação.pages", expected_slides=expected_slides)
    assert_order(export.get("raster_pages"), "exportação.raster_pages", "page", expected_slides=expected_slides)

    # Union the existing, explicit snapshots, then verify every current byte.
    # Only directories already declared by the extraction are inspected for
    # completeness; no general scan of the dissertation/code repository occurs.
    sources = {}

    def add(file, expected=None):
        file = file.resolve()
        actual = digest(file)
        require(expected is None or actual == expected, f"Fonte alterada: {file}")
        require(file not in sources or sources[file] == actual, f"Recibos discordam sobre: {file}")
        sources[file] = actual

    for document_path, document, fields in [(export_path, export, ["source_files", "build_files"]), (extraction_path, extraction, ["source_files"])]:
        for field in fields:
            require(isinstance(document.get(field), list) and document[field], f"Snapshot ausente: {document_path.name}/{field}")
            for index, item in enumerate(document[field]):
                file = resolve_reference(item, document_path, f"{document_path.name}/{field}/{index}")
                add(file, item["sha256"])
    declared_directories = extraction.get("source_scope", {}).get("directories")
    require(declared_directories == ["src", "public/assets", "scripts", "dist"], "Escopo de diretórios mudou; conferir o gerador antes de continuar.")
    for directory in declared_directories:
        for file in (PROJECT / directory).rglob("*"):
            require(not file.is_symlink(), f"Symlink não esperado no escopo congelado: {file}")
            if file.is_file():
                require(file.resolve() in sources, f"Arquivo atual omitido dos snapshots: {file}")

    deck_path = resolve_reference(extraction.get("deck"), extraction_path, "extração.deck")
    script_path = resolve_reference(extraction.get("master_script"), extraction_path, "extração.master_script")
    require(resolve_reference(extraction.get("browser_receipt"), extraction_path, "extração.browser_receipt") == browser_path, "Extração aponta para outro recibo do navegador.")
    material_path = resolve_reference(extraction.get("material"), extraction_path, "extração.material")
    require(material_path == PROJECT / f"validacao/cientifica/material-composto-{extraction_version}.md", "Extração aponta para material de outra versão.")
    pdf_path = resolve_reference(export.get("pdf"), export_path, "exportação.pdf")
    require(export["pdf"]["sha256"] == pdf_sha256, "PDF não corresponde ao SHA-256 integral explicitamente selecionado.")
    require(export["pdf"].get("page_count") == expected_slides, "Contagem PDF divergente da contratada.")
    deck = load(deck_path)
    assert_order(deck, "deck", expected_slides=expected_slides)
    script = script_path.read_bytes().decode("utf-8")
    script_utf16 = script.encode("utf-16-le")
    for file in [export_path, browser_path, extraction_path, material_path, Path(__file__).resolve(), SKILL / "SKILL.md", SKILL / "references/review-protocol.md", SKILL / "references/review-criteria.json", SKILL / "scripts/review_slides.py", SKILL / "tests/test_review_slides.py"]:
        add(file)

    slides = []
    for index, slide in enumerate(deck):
        current, captured, page, raster = browser["slides"][index], extraction["slides"][index], export["pages"][index], export["raster_pages"][index]
        slide_id, title, speech = slide["id"], slide["title"], slide["notes"]
        require(all(item.get("title") == title for item in [current, captured, page]), f"Título divergente na tela {slide_id}.")
        require(isinstance(speech, str) and speech.strip(), f"Fala vazia na tela {slide_id}.")
        canonical = captured.get("canonical_speech", {})
        require(canonical.get("notes") == speech and canonical.get("sha256") == text_digest(speech), f"Fala deck/extração divergente na tela {slide_id}.")
        start, end = canonical.get("source_start_utf16"), canonical.get("source_end_utf16")
        require(type(start) is int and type(end) is int and 0 <= start < end, f"Âncora de fala inválida na tela {slide_id}.")
        require(script_utf16[2 * start:2 * end].decode("utf-16-le") == speech, f"Âncora MD não corresponde à fala {slide_id}.")
        note_check = current.get("speaker_notes", {})
        require(note_check.get("verified") is True and note_check.get("canonical_sha256") == text_digest(speech) == note_check.get("actual_sha256"), f"Notas na UI não correspondem à fala {slide_id}.")
        image = resolve_reference(current.get("image"), browser_path, f"navegador.slide/{slide_id}/image")
        captured_image = resolve_reference(captured.get("screenshot"), extraction_path, f"extração.slide/{slide_id}/screenshot")
        require(image == captured_image and current["image"]["sha256"] == captured.get("actual_screenshot_sha256"), f"Screenshot navegador/extração divergente na tela {slide_id}.")
        pdf_image = resolve_reference(raster.get("image"), export_path, f"exportação.raster/{slide_id}")
        add(image); add(pdf_image)
        source_mentions = []
        for field, text in [("notes", speech)] + [(f"lines/{line_index}", line) for line_index, line in enumerate(slide.get("lines", []))]:
            for mention in re.finditer(r"\[[^\]\n]+\]", text):
                source_mentions.append({"literal": mention[0], "deck_locator": f"/{index}/{field}", "start_unicode": mention.start(), "end_unicode": mention.end()})
        slides.append({
            "id": slide_id,
            "unit": f"S{slide_id:03d}",
            "title": title,
            "narrative_role": {"kind": slide.get("kind"), "section": slide.get("section"), "origin": "Campos literais do deck; não é interpretação narrativa nova."},
            "visible_lines_from_deck": slide.get("lines", []),
            "speech": {"text": speech, "sha256": text_digest(speech), "master_script": reference(script_path, output_dir, locator=f"linhas {canonical['source_start_line']}–{canonical['source_end_line']}"), "deck_locator": f"/{index}/notes"},
            "source_mentions_from_deck": source_mentions,
            "source_mentions_limit": "Menções literais entre colchetes; não são validação bibliográfica nem comprovação das afirmações.",
            "typography_observed_in_browser_receipt": current.get("fonts", []),
            "resources_observed_in_browser_receipt": current.get("images", []),
            "objects": [{key: obj.get(key) for key in ["id", "tag", "path", "role", "aria_label", "alt", "src", "svg_text_ids"]} for obj in captured.get("objects", [])],
            "object_markup_and_text_evidence": reference(extraction_path, output_dir, locator=f"/slides/{index}; objetos/outer_html, html_blocks, svg_texts e labels"),
            "image": reference(image, output_dir),
            "pdf_page": slide_id,
            "pdf_image": reference(pdf_image, output_dir),
            "pdf_media_box": page.get("media_box"),
            "browser_measurements": reference(browser_path, output_dir, locator=f"/slides/{index}"),
            "export_measurements": reference(export_path, output_dir, locator=f"/pages/{index}; /raster_pages/{index}"),
        })
    catalog = load(SKILL / "references/review-criteria.json")
    require(len(catalog["slide"]) == 12 and len(catalog["deck"]) == 5, "Catálogo mudou: conferir a cobertura antes de continuar.")
    expected_pairs = expected_slides * len(catalog["slide"]) + len(catalog["deck"])
    frozen = sorted(sources.items(), key=lambda item: str(item[0]))
    inventory = {
        "schema_version": 1,
        "output_version": version,
        "extraction_version": extraction_version,
        "checkpoint_pdf_sha256": pdf_sha256,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "status": "MECHANICAL_INVENTORY_NOT_REVIEWED",
        "expected_judgments": expected_pairs,
        "expected_slides": expected_slides,
        "source_files": [{"path": relative(file, output_dir), "sha256": value} for file, value in frozen],
        "slides": slides,
        "pdf": reference(pdf_path, output_dir, page_count=expected_slides),
        "input_receipts": [reference(file, output_dir) for file in [export_path, browser_path, extraction_path]],
        "limits": [
            f"Inventário mecânico; não contém PASS, FAIL ou NA sem julgamento responsável. init oficial criará todos os {expected_pairs} pares como UNKNOWN.",
            "Títulos, falas, campos narrativos, menções e objetos são copiados das entradas vinculadas; não há descrição científica ou aprovação nova.",
            "O registro inicial ainda não tem razões/evidências de julgamento: o gate deve reprovar. Imagens/recibos disponíveis não equivalem a inspeção ou pertinência de evidência.",
            "Snapshot limitado à união dos recibos declarados e arquivos explícitos do gerador/skill; não realiza varredura geral fora da apresentação.",
        ],
    }
    return inventory, frozen


def verify_frozen(frozen):
    for file, expected in frozen:
        require(digest(file) == expected, f"Entrada mudou durante a inicialização: {file}")


def write_new(file, value):
    file.parent.mkdir(parents=True, exist_ok=True)
    with file.open("x", encoding="utf-8") as handle:
        json.dump(value, handle, ensure_ascii=False, indent=2)
        handle.write("\n")


def main(argv=None):
    args = parse_arguments(argv)
    outputs = output_paths(args.version)
    if not args.check_only:
        assert_outputs_available(outputs)
    inventory, frozen = build_inventory(args.version, args.extraction_version, args.pdf_sha256, args.expected_slides)
    expected_pairs = inventory["expected_judgments"]
    verify_frozen(frozen)
    if args.check_only:
        print(json.dumps({"checked": True, "version": args.version, "extraction_version": args.extraction_version, "slides": len(inventory["slides"]), "source_files": len(frozen), "expected_judgments": inventory["expected_judgments"], "pdf_sha256": inventory["pdf"]["sha256"]}, ensure_ascii=False, indent=2))
        return 0
    write_new(outputs["inventory"], inventory)
    gate_script = SKILL / "scripts/review_slides.py"
    commands = []

    def run(command, expected):
        completed = subprocess.run(command, cwd=REPOSITORY, text=True, capture_output=True, check=False)
        record = {"command": command, "cwd": str(REPOSITORY), "exit_code": completed.returncode, "stdout_sha256": text_digest(completed.stdout), "stderr": completed.stderr}
        if command[-1] == "-v" or "init" in command:
            record["stdout"] = completed.stdout
        commands.append(record)
        require(completed.returncode == expected, f"Comando terminou com código inesperado: {command}: {completed.stderr or completed.stdout[:500]}")
        return completed

    run([sys.executable, "-m", "unittest", "discover", "-s", str(SKILL / "tests"), "-v"], 0)
    run([sys.executable, str(gate_script), "init", "--inventory", str(outputs["inventory"]), "--review", str(outputs["review"])], 0)
    review = load(outputs["review"])
    require(len(review["judgments"]) == expected_pairs and all(item["status"] == "UNKNOWN" and not item["reason"] and not item["evidence"] for item in review["judgments"]), "init não produziu o registro UNKNOWN esperado.")
    run([sys.executable, str(gate_script), "gate", "--inventory", str(outputs["inventory"]), "--review", str(outputs["review"]), "--report", str(outputs["gate"])], 1)
    gate = load(outputs["gate"])
    require(gate.get("accepted") is False and gate.get("decision") == "REJECTED_RECORD", "Gate deveria reprovar a revisão inicial.")
    require(gate["coverage"]["statuses"] == {"UNKNOWN": expected_pairs} and gate["coverage"]["evidence_references"] == 0, "Gate não corresponde ao registro inicial sem julgamentos/evidências.")
    require(len(gate["errors"]) == expected_pairs * 3 and all(any(reason in error for reason in ["julgamento bloqueante UNKNOWN", "reason localizada obrigatória", "evidência obrigatória, inclusive para NA"]) for error in gate["errors"]), "Gate encontrou problema além das pendências de revisão esperadas.")
    verify_frozen(frozen)
    write_new(outputs["commands"], {
        "created_at": datetime.now(timezone.utc).isoformat(),
        "status": "INITIALIZED_UNKNOWN_GATE_REJECTED_AS_EXPECTED",
        "selected_inputs": {"version": args.version, "extraction_version": args.extraction_version, "pdf_sha256": args.pdf_sha256, "expected_slides": args.expected_slides},
        "generator": reference(Path(__file__).resolve(), outputs["commands"].parent),
        "commands": commands,
        "outputs": {key: reference(file, outputs["commands"].parent) for key, file in outputs.items() if key != "commands"},
        "coverage": gate["coverage"],
        "gate_errors": len(gate["errors"]),
        "limits": inventory["limits"],
    })
    print(json.dumps({"status": "INITIALIZED_UNKNOWN_GATE_REJECTED_AS_EXPECTED", "coverage": gate["coverage"], "gate_errors": len(gate["errors"]), "outputs": {key: relative(file, PROJECT) for key, file in outputs.items()}}, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (OSError, ValueError, KeyError, TypeError) as error:
        print(f"Inicialização interrompida: {error}", file=sys.stderr)
        sys.exit(1)
