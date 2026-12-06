"""Real-gate discriminators. All mutations stay in memory or temporary files."""

import copy
import tempfile
import unittest
from pathlib import Path

import helper as h


class IntegrationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.original = h.load(h.PACKAGE / "original/review-v4.json")
        cls.candidate = h.load(h.PACKAGE / "candidato/review-v4.json")
        cls.manifest = h.load(h.PACKAGE / "original/manifest-v4.json")
        cls.text = (h.PACKAGE / "original/material-composto-v4.md").read_text(encoding="utf-8")
        cls.report = h.load(h.PACKAGE / "original/parecer-v2.json")
        cls.sources = {x["report_source"]: x["source"] for x in h.load(h.PACKAGE / "fontes/inventario-origem.json")}
        cls.receipt = h.load(h.PACKAGE / "recibo.json")
        cls.targets = {(c["unit"], c["criterion"]) for c in cls.report["checks"]}
        cls.baseline_errors = set(h.load(h.PACKAGE / "gate-candidato.json")["errors"])

    def normalize(self, report=None, manifest=None, sources=None):
        return h.normalize(self.original, manifest or self.manifest, self.text, report or self.report, sources or self.sources)

    def new_gate_errors(self, review):
        return set(h.real_gate(review, self.manifest, self.text)["errors"]) - self.baseline_errors

    def test_01_exact_candidate_rebuild_and_no_unrelated_changes(self):
        rebuilt, changes = self.normalize()
        self.assertEqual(rebuilt, self.candidate)
        self.assertEqual(len(changes), 74)
        h.preservation(self.original, rebuilt, self.targets)

    def test_02_explicit_candidate_hash_is_required(self):
        with self.assertRaisesRegex(ValueError, "not explicitly authorized"):
            h.verify("0" * 64)

    def test_03_changed_original_hash_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "Hash mismatch"):
            h.require_hash(h.CANON / "review-v4.json", "0" * 64)

    def test_04_unicode_offset_shift_is_rejected(self):
        modified = copy.deepcopy(self.manifest)
        next(u for u in modified["units"] if u["id"] == "F0441")["start"] += 1
        with self.assertRaisesRegex(ValueError, "Unicode offsets"):
            self.normalize(manifest=modified)

    def test_05_unit_hash_tampering_is_rejected(self):
        modified = copy.deepcopy(self.report)
        modified["units"][0]["unit_sha256"] = "0" * 64
        with self.assertRaisesRegex(ValueError, "Unit hash"):
            self.normalize(report=modified)

    def test_06_local_ids_cannot_substitute_global_ids(self):
        modified = copy.deepcopy(self.report)
        modified["witnesses"]["W_F0002"]["unit"] = "F0002"
        with self.assertRaisesRegex(ValueError, "Global witness"):
            self.normalize(report=modified)

    def test_07_external_primary_cannot_be_camouflaged_as_own_original(self):
        modified = copy.deepcopy(self.sources)
        modified["QWEN"]["role"] = "original"
        with self.assertRaisesRegex(ValueError, "camouflage"):
            self.normalize(sources=modified)

    def test_08_made_up_primary_quote_is_rejected(self):
        modified = copy.deepcopy(self.report)
        modified["witnesses"]["P_EOS"]["quote"] += "FAKE SUPPORT"
        with self.assertRaisesRegex(ValueError, "Primary quote mismatch"):
            self.normalize(report=modified)

    def test_09_unrelated_workflow_and_attribution_cannot_change(self):
        for field in ["workflow", "progress", "attribution_reviews", "references", "risk_reviews"]:
            modified = copy.deepcopy(self.candidate)
            modified[field] = None
            with self.assertRaisesRegex(ValueError, "Unrelated field"):
                h.preservation(self.original, modified, self.targets)

    def test_10_unrelated_check_cannot_change(self):
        modified = copy.deepcopy(self.candidate)
        modified["checks"][0]["status"] = "PASS"
        with self.assertRaisesRegex(ValueError, "Unrelated check"):
            h.preservation(self.original, modified, self.targets)

    def test_11_unconditional_criterion_cannot_be_na(self):
        modified = copy.deepcopy(self.report)
        row = next(c for c in modified["checks"] if c["unit"] == "S0140")
        row.update(status="NA", na_condition="Convenient")
        with self.assertRaisesRegex(ValueError, "Unproven NA"):
            self.normalize(report=modified)

    def test_12_real_gate_detects_bad_global_quote(self):
        modified = copy.deepcopy(self.candidate)
        modified["witnesses"][h.PREFIX + "U_F0441"]["quote"] += "FAKE"
        errors = self.new_gate_errors(modified)
        self.assertTrue(any("Justificativa ou evidência inválida: ('F0441', 'F16')" in e for e in errors))

    def test_13_real_gate_detects_missing_external_source(self):
        modified = copy.deepcopy(self.candidate)
        modified["sources"] = [s for s in modified["sources"] if s["id"] != h.PREFIX + "SRC_QWEN"]
        errors = self.new_gate_errors(modified)
        self.assertTrue(any("Justificativa ou evidência inválida: ('F0441', 'F16')" in e for e in errors))

    def test_14_real_gate_detects_changed_primary_bytes(self):
        modified = copy.deepcopy(self.candidate)
        source = next(s for s in modified["sources"] if s["id"] == h.PREFIX + "SRC_QWEN")
        with tempfile.TemporaryDirectory(prefix="eniac-gate-discriminator-") as directory:
            path = Path(directory) / "altered-source.txt"
            path.write_text(Path(source["path"]).read_text(encoding="utf-8") + "\nALTERED\n", encoding="utf-8")
            source["path"] = str(path)
            errors = self.new_gate_errors(modified)
        self.assertIn("Fonte inacessível, alterada ou inválida: " + h.PREFIX + "SRC_QWEN", errors)

    def test_15_real_gate_detects_missing_pair_not_only_global_rejection(self):
        modified = copy.deepcopy(self.candidate)
        modified["checks"] = [c for c in modified["checks"] if (c["unit"], c["criterion"]) != ("S0140", "S02")]
        self.assertIn("Critério não revisado: ('S0140', 'S02')", self.new_gate_errors(modified))

    def test_16_final_pin_and_canonical_preservation(self):
        result = h.verify(self.receipt["candidate_sha256"])
        self.assertEqual(result["status"], "HASH_PIN_AND_PRESERVATION_VERIFIED_NOT_APPLIED")
        self.assertEqual(h.sha((h.CANON / "review-v4.json").read_bytes()), self.receipt["expected_original_sha256"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
