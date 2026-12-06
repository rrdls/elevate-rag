import hashlib
import json
import subprocess
import unittest
from pathlib import Path


BASE = Path(__file__).resolve().parent


class ExpansionPackageTests(unittest.TestCase):
    def test_current_end_to_end_package(self):
        result = subprocess.run(
            ["node", str(BASE / "verificar-pacote.mjs")],
            check=True, capture_output=True, text=True,
        )
        receipt = json.loads(result.stdout)
        self.assertEqual(receipt["state"], "PASS")
        self.assertEqual(receipt["tests"], 8)
        self.assertEqual(receipt["slides"], 13)
        self.assertEqual(receipt["originalsPreserved"], 11)
        self.assertEqual(receipt["slotSeconds"], 720)

    def test_all_production_scripts_parse(self):
        scripts = sorted(BASE.glob("*.mjs"))
        self.assertGreaterEqual(len(scripts), 9)
        for script in scripts:
            with self.subTest(script=script.name):
                subprocess.run(["node", "--check", str(script)], check=True, capture_output=True)

    def test_preservation_recheck_does_not_rewrite_identical_evidence(self):
        receipt_path = BASE / "preservacao-verificada.json"
        before = hashlib.sha256(receipt_path.read_bytes()).hexdigest()
        result = subprocess.run(
            ["node", str(BASE / "preservar-originais.mjs"), "verify"],
            check=True, capture_output=True, text=True,
        )
        receipt = json.loads(result.stdout)
        self.assertEqual(receipt["state"], "ORIGINALS_BYTE_IDENTICAL")
        self.assertEqual(len(receipt["checks"]), 11)
        self.assertTrue(all(
            check["image_identical"] and check["notes_identical"] and check["content_identical"]
            for check in receipt["checks"]
        ))
        self.assertEqual(before, hashlib.sha256(receipt_path.read_bytes()).hexdigest())


if __name__ == "__main__":
    unittest.main(verbosity=2)
