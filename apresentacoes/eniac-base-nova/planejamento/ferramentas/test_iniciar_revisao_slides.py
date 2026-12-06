"""Mechanical generator regressions; never initialize canonical review records."""

import contextlib
import importlib.util
import io
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch


TOOL_PATH = Path(__file__).with_name("iniciar-revisao-slides-v1.py")
SPEC = importlib.util.spec_from_file_location("slide_inventory_initializer", TOOL_PATH)
TOOL = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(TOOL)
PDF_SHA = "a" * 64
VALID_ARGS = ["--version", "v2", "--extraction-version", "v4", "--pdf-sha256", PDF_SHA]


class GeneratorTests(unittest.TestCase):
    def test_explicit_versions_and_hash_are_required_and_invalid_cli_never_generates(self):
        options = TOOL.parse_arguments(VALID_ARGS)
        self.assertEqual((options.version, options.extraction_version, options.pdf_sha256), ("v2", "v4", PDF_SHA))
        self.assertFalse(options.check_only)
        self.assertEqual(options.expected_slides, 45)
        bad_arguments = [
            [], VALID_ARGS[:4], ["--check-only"],
            ["--version", "v02", *VALID_ARGS[2:]],
            ["--version", "../v2", *VALID_ARGS[2:]],
            [*VALID_ARGS[:3], "v0", *VALID_ARGS[4:]],
            [*VALID_ARGS[:-1], "A" * 64],
            [*VALID_ARGS[:-1], "a" * 63],
            [*VALID_ARGS[:-1], "g" * 64],
            [*VALID_ARGS, "--version", "v3"],
            [*VALID_ARGS, "--extraction-version=v5"],
            [*VALID_ARGS, "--pdf-sha256=" + PDF_SHA],
            [*VALID_ARGS, "--overwrite"],
            [*VALID_ARGS, "--expected-slides", "0"],
            [*VALID_ARGS, "--expected-slides", "-1"],
            [*VALID_ARGS, "--expected-slides", "046"],
            [*VALID_ARGS, "--expected-slides=46.0"],
            [*VALID_ARGS, "--expected-slides=46", "--expected-slides=45"],
        ]
        for arguments in bad_arguments:
            with self.subTest(arguments=arguments):
                result = subprocess.run([sys.executable, str(TOOL_PATH), *arguments], text=True, capture_output=True, check=False)
                self.assertEqual(result.returncode, 2)
                self.assertEqual(result.stdout, "")
                self.assertIn("error:", result.stderr)

    def test_versions_select_new_paths_without_modifying_historical_records(self):
        with tempfile.TemporaryDirectory(prefix="eniac-inventory-versions-") as directory:
            base = Path(directory)
            old, new = TOOL.output_paths("v1", base), TOOL.output_paths("v2", base)
            for file in old.values():
                TOOL.write_new(file, {"historical": file.name})
            before = {file: file.read_bytes() for file in old.values()}
            TOOL.assert_outputs_available(new)
            self.assertEqual(new["review"].name, "slides-review-v2.json")
            for key in new:
                self.assertNotEqual(old[key], new[key])
            self.assertEqual(before, {file: file.read_bytes() for file in old.values()})
            for file in new.values():
                self.assertFalse(file.exists(), "Selecting paths must not create a record.")

    def test_each_existing_destination_or_dangling_symlink_blocks_without_overwrite(self):
        for key in ["inventory", "review", "gate", "commands"]:
            with self.subTest(key=key), tempfile.TemporaryDirectory(prefix="eniac-inventory-existing-") as directory:
                outputs = TOOL.output_paths("v2", Path(directory))
                TOOL.write_new(outputs[key], {"existing": key})
                before = outputs[key].read_bytes()
                with self.assertRaisesRegex(ValueError, "Não sobrescrever"):
                    TOOL.assert_outputs_available(outputs)
                with self.assertRaises(FileExistsError):
                    TOOL.write_new(outputs[key], {"overwrite": True})
                self.assertEqual(before, outputs[key].read_bytes())
                with patch.object(TOOL, "output_paths", return_value=outputs), patch.object(TOOL, "build_inventory") as builder:
                    with self.assertRaisesRegex(ValueError, "Não sobrescrever"):
                        TOOL.main(VALID_ARGS)
                    builder.assert_not_called()
                self.assertEqual(sum(file.exists() for file in outputs.values()), 1)
        with tempfile.TemporaryDirectory(prefix="eniac-inventory-symlink-") as directory:
            outputs = TOOL.output_paths("v2", Path(directory))
            outputs["inventory"].parent.mkdir(parents=True)
            outputs["inventory"].symlink_to("missing-target.json")
            with self.assertRaisesRegex(ValueError, "Não sobrescrever"):
                TOOL.assert_outputs_available(outputs)
            self.assertTrue(outputs["inventory"].is_symlink())

    def test_check_only_dispatches_explicit_checkpoint_and_does_not_write_or_approve(self):
        with tempfile.TemporaryDirectory(prefix="eniac-inventory-check-") as directory:
            base = Path(directory)
            fixture = base / "source.txt"
            fixture.write_text("Frozen fixture bytes", encoding="utf-8")
            frozen = [(fixture, TOOL.digest(fixture))]
            inventory = {"slides": [{"id": index + 1} for index in range(45)], "expected_judgments": 545, "pdf": {"sha256": PDF_SHA}}
            output = io.StringIO()
            with patch.object(TOOL, "output_paths", return_value=TOOL.output_paths("v2", base)), patch.object(TOOL, "build_inventory", return_value=(inventory, frozen)) as builder, patch.object(TOOL, "write_new") as writer, contextlib.redirect_stdout(output):
                self.assertEqual(TOOL.main([*VALID_ARGS, "--check-only"]), 0)
                builder.assert_called_once_with("v2", "v4", PDF_SHA, 45)
                writer.assert_not_called()
            result = json.loads(output.getvalue())
            self.assertEqual(result["version"], "v2")
            self.assertEqual(result["extraction_version"], "v4")
            self.assertEqual(result["expected_judgments"], 545)
            self.assertNotIn("accepted", result)
            self.assertFalse((base / "validacao").exists())
            fixture.write_text("Changed fixture bytes", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "Entrada mudou"):
                TOOL.verify_frozen(frozen)

    def test_explicit_count_checks_all_ordered_pages_without_learning_count_from_outputs(self):
        records = [{"id": number} for number in range(1, 47)]
        options = TOOL.parse_arguments([*VALID_ARGS, "--expected-slides", "46"])
        self.assertEqual(options.expected_slides, 46)
        TOOL.assert_order(records, "fixture", expected_slides=46)
        with self.assertRaisesRegex(ValueError, "45 telas contratadas"):
            TOOL.assert_order(records, "fixture")
        for broken in [records[:-1], records[1:], [*records[:-1], records[-2]], list(reversed(records))]:
            with self.subTest(ids=[r["id"] for r in broken]), self.assertRaisesRegex(ValueError, "46 telas contratadas"):
                TOOL.assert_order(broken, "fixture", expected_slides=46)
        pages = [{"page": number} for number in range(1, 47)]
        TOOL.assert_order(pages, "raster", "page", expected_slides=46)

    def test_check_only_for_new_contract_passes_explicit_count_without_writes(self):
        inventory = {"slides": [{"id": n} for n in range(1, 47)], "expected_judgments": 557, "pdf": {"sha256": PDF_SHA}}
        output = io.StringIO()
        with patch.object(TOOL, "build_inventory", return_value=(inventory, [])) as builder, patch.object(TOOL, "write_new") as writer, contextlib.redirect_stdout(output):
            self.assertEqual(TOOL.main([*VALID_ARGS, "--expected-slides=46", "--check-only"]), 0)
            builder.assert_called_once_with("v2", "v4", PDF_SHA, 46)
            writer.assert_not_called()
        self.assertEqual(json.loads(output.getvalue())["expected_judgments"], 557)


if __name__ == "__main__":
    unittest.main()
