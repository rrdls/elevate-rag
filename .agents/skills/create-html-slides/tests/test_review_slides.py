"""Behavioral mutations in isolated fixtures, not approval of a real slide deck."""

import copy
import hashlib
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


SCRIPT = Path(__file__).resolve().parents[1] / "scripts/review_slides.py"
CATALOG = SCRIPT.parent.parent / "references/review-criteria.json"
SPEC = importlib.util.spec_from_file_location("review_slides", SCRIPT)
MODULE = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MODULE)


class ReviewSlidesTests(unittest.TestCase):
    def setUp(self):
        self.workspace = tempfile.TemporaryDirectory()
        self.addCleanup(self.workspace.cleanup)
        self.base = Path(self.workspace.name)
        self.inventory = self.base / "inventory.json"
        self.review = self.base / "review.json"
        self.report = self.base / "report.json"
        self.catalog = self.base / "catalog.json"
        self.catalog.write_bytes(CATALOG.read_bytes())
        (self.base / "source.tsx").write_text("export const title = 'Título';\n", encoding="utf-8")
        (self.base / "slide-1.png").write_bytes(b"synthetic screenshot one")
        (self.base / "slide-2.png").write_bytes(b"synthetic screenshot two")
        (self.base / "slides.pdf").write_bytes(b"synthetic pdf: no rendering claimed")
        (self.base / "measurements.json").write_text('{"fixture": "synthetic; no scientific approval"}', encoding="utf-8")
        self.data = {
            "source_files": [self.file_ref("source.tsx")],
            "slides": [
                {"id": 1, "title": "Primeiro", "image": self.file_ref("slide-1.png"), "pdf_page": 1},
                {"id": 2, "title": "Segundo", "image": self.file_ref("slide-2.png"), "pdf_page": 2},
            ],
            "pdf": {**self.file_ref("slides.pdf"), "page_count": 2},
        }
        self.write(self.inventory, self.data)
        result = MODULE.initialize(self.inventory, self.review, self.catalog)
        self.assertTrue(result["initialized"])
        self.judgments = self.read(self.review)
        for item in self.judgments["judgments"]:
            item["status"] = "PASS"
            item["reason"] = f"Fixture sintética: {item['unit']}/{item['criterion']}; conferência simulada localizada, não avaliação de slides reais."
            item["evidence"] = [{
                **self.file_ref("measurements.json"),
                "locator": f"fixture/{item['unit']}/{item['criterion']}",
            }]
        self.save_review()

    def file_ref(self, name):
        return {"path": name, "sha256": hashlib.sha256((self.base / name).read_bytes()).hexdigest()}

    @staticmethod
    def write(path, value):
        path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    @staticmethod
    def read(path):
        return json.loads(path.read_text(encoding="utf-8"))

    def save_review(self):
        self.write(self.review, self.judgments)

    def evaluate(self):
        return MODULE.evaluate(self.inventory, self.review, self.catalog)

    def reject(self, fragment):
        result = self.evaluate()
        self.assertFalse(result["accepted"], result)
        self.assertTrue(any(fragment in error for error in result["errors"]), result["errors"])

    def test_integral_synthetic_record_accepted_and_cli_emits_report(self):
        result = self.evaluate()
        self.assertTrue(result["accepted"], result["errors"])
        self.assertEqual(result["coverage"]["expected_pairs"], 29)
        self.assertEqual(result["coverage"]["unique_expected_pairs"], 29)
        self.assertEqual(result["coverage"]["statuses"], {"PASS": 29})
        process = subprocess.run([
            sys.executable, str(SCRIPT), "gate", "--inventory", str(self.inventory),
            "--review", str(self.review), "--catalog", str(self.catalog), "--report", str(self.report),
        ], check=False, capture_output=True, text=True)
        self.assertEqual(process.returncode, 0, process.stderr)
        self.assertEqual(self.read(self.report)["decision"], "ACCEPTED_RECORD")

    def test_init_produces_unknown_only_and_refuses_overwrite(self):
        target = self.base / "new-review.json"
        result = MODULE.initialize(self.inventory, target, self.catalog)
        self.assertTrue(result["initialized"])
        judgments = self.read(target)["judgments"]
        self.assertTrue(all(item["status"] == "UNKNOWN" for item in judgments))
        self.assertTrue(all(not item["evidence"] for item in judgments))
        before = target.read_bytes()
        self.assertFalse(MODULE.initialize(self.inventory, target, self.catalog)["accepted"])
        self.assertEqual(target.read_bytes(), before)
        self.assertFalse(MODULE.evaluate(self.inventory, target, self.catalog)["accepted"])

    def test_unknown_blocks(self):
        self.judgments["judgments"][0]["status"] = "UNKNOWN"
        self.save_review()
        self.reject("bloqueante UNKNOWN")

    def test_failure_blocks(self):
        self.judgments["judgments"][0]["status"] = "FAIL"
        self.save_review()
        self.reject("bloqueante FAIL")

    def test_na_on_unconditional_criterion_blocks(self):
        self.judgments["judgments"][0]["status"] = "NA"
        self.judgments["judgments"][0]["na_condition"] = "Inventado"
        self.save_review()
        self.reject("NA proibido")

    def test_conditional_na_requires_exact_condition_and_evidence(self):
        item = next(item for item in self.judgments["judgments"] if item["criterion"] == "C04")
        item["status"] = "NA"
        catalog_item = next(item for item in self.read(self.catalog)["slide"] if item["id"] == "C04")
        item["na_condition"] = catalog_item["na_condition"]
        item["reason"] = "Fixture S001: título institucional, sem gráfico ou tabela; exemplo sintético."
        self.save_review()
        self.assertTrue(self.evaluate()["accepted"])
        item["na_condition"] = "Não aplicável"
        self.save_review()
        self.reject("na_condition exata")
        item["na_condition"] = catalog_item["na_condition"]
        item["evidence"] = []
        self.save_review()
        self.reject("evidência obrigatória")

    def test_missing_pair_blocks(self):
        self.judgments["judgments"].pop()
        self.save_review()
        self.reject("julgamento ausente")

    def test_duplicate_pair_blocks(self):
        self.judgments["judgments"].append(copy.deepcopy(self.judgments["judgments"][0]))
        self.save_review()
        self.reject("julgamentos duplicados")

    def test_unexpected_pair_blocks(self):
        self.judgments["judgments"][0]["unit"] = "S999"
        self.save_review()
        self.reject("par inesperado")

    def test_evidence_missing_or_unlocalized_blocks(self):
        for field in ("evidence", "locator"):
            with self.subTest(field=field):
                original = copy.deepcopy(self.judgments["judgments"][0])
                if field == "evidence":
                    self.judgments["judgments"][0]["evidence"] = []
                else:
                    self.judgments["judgments"][0]["evidence"][0]["locator"] = " "
                self.save_review()
                self.assertFalse(self.evaluate()["accepted"])
                self.judgments["judgments"][0] = original

    def test_current_sources_screens_pdf_and_evidence_all_rehashed(self):
        for filename in ("source.tsx", "slide-1.png", "slides.pdf", "measurements.json"):
            with self.subTest(file=filename):
                path = self.base / filename
                original = path.read_bytes()
                path.write_bytes(original + b"changed")
                self.reject("sha256 divergente")
                path.write_bytes(original)
                self.assertTrue(self.evaluate()["accepted"])

    def test_stored_screenshot_hash_tamper_blocks_even_rebound_review(self):
        self.data["slides"][0]["image"]["sha256"] = "0" * 64
        self.write(self.inventory, self.data)
        self.judgments["inventory_sha256"] = MODULE.digest(self.inventory)
        self.save_review()
        self.reject("sha256 divergente")

    def test_inventory_change_invalidates_existing_review(self):
        self.data["slides"][0]["title"] = "Título revisado"
        self.write(self.inventory, self.data)
        self.reject("inventário mudou")

    def test_catalog_change_invalidates_existing_review(self):
        data = self.read(self.catalog)
        data["slide"][0]["accept"] += " Alterado."
        self.write(self.catalog, data)
        self.reject("catálogo mudou")

    def test_removed_slide_or_wrong_page_count_blocks(self):
        self.data["slides"].pop()
        self.write(self.inventory, self.data)
        self.judgments["inventory_sha256"] = MODULE.digest(self.inventory)
        self.save_review()
        self.reject("páginas devem cobrir")

    def test_duplicate_slide_and_shared_screenshot_block(self):
        self.data["slides"][1] = copy.deepcopy(self.data["slides"][0])
        self.write(self.inventory, self.data)
        self.judgments["inventory_sha256"] = MODULE.digest(self.inventory)
        self.save_review()
        self.reject("ids devem ser únicos")
        self.reject("screenshot compartilhada")

    def test_absolute_refs_and_review_relative_evidence_paths_work(self):
        for record in self.data["source_files"] + [slide["image"] for slide in self.data["slides"]] + [self.data["pdf"]]:
            record["path"] = str(self.base / record["path"])
        self.write(self.inventory, self.data)
        self.judgments["inventory_sha256"] = MODULE.digest(self.inventory)
        directory = self.base / "reviews"
        directory.mkdir()
        self.review = directory / "review.json"
        for item in self.judgments["judgments"]:
            item["evidence"][0]["path"] = "../measurements.json"
        self.save_review()
        self.assertTrue(self.evaluate()["accepted"])

    def test_malformed_input_fails_closed_and_cli_reports_failure(self):
        self.inventory.write_text("[]", encoding="utf-8")
        process = subprocess.run([
            sys.executable, str(SCRIPT), "gate", "--inventory", str(self.inventory),
            "--review", str(self.review), "--catalog", str(self.catalog), "--report", str(self.report),
        ], check=False, capture_output=True, text=True)
        self.assertEqual(process.returncode, 1, process.stderr)
        self.assertFalse(self.read(self.report)["accepted"])

    def test_cli_never_overwrites_inputs_with_report(self):
        for name in ("inventory.json", "review.json", "catalog.json", "source.tsx", "slide-1.png", "slides.pdf", "measurements.json"):
            with self.subTest(destination=name):
                target = self.base / name
                before = target.read_bytes()
                process = subprocess.run([
                    sys.executable, str(SCRIPT), "gate", "--inventory", str(self.inventory),
                    "--review", str(self.review), "--catalog", str(self.catalog), "--report", str(target),
                ], check=False, capture_output=True, text=True)
                self.assertEqual(process.returncode, 2, process.stderr)
                self.assertEqual(target.read_bytes(), before)

    def test_malformed_path_fails_closed(self):
        self.data["slides"][0]["image"]["path"] = "invalid\u0000path"
        self.write(self.inventory, self.data)
        self.judgments["inventory_sha256"] = MODULE.digest(self.inventory)
        self.save_review()
        self.assertFalse(self.evaluate()["accepted"])


if __name__ == "__main__":
    unittest.main()
