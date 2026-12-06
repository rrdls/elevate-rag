"""Discriminators operate on real ledger structures, never on pass-string checks."""

import copy
import importlib.util
import tempfile
import unittest
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
SPEC = importlib.util.spec_from_file_location("reconcile_2425_v6", HERE / "helper.py")
h = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(h)


class ReconciliationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.old = h.load(h.CANON / "review-v4.json")
        cls.target = h.load(h.CANON / "review-v6.json")
        cls.old_manifest = h.load(h.CANON / "manifest-v4.json")
        cls.new_manifest = h.load(h.CANON / "manifest-v6.json")
        cls.old_text = (h.CANON / "material-composto-v4.md").read_text(encoding="utf-8")
        cls.new_text = (h.CANON / "material-composto-v6.md").read_text(encoding="utf-8")
        cls.catalog, _ = h.audit_text.load_catalog()
        cls.sources = {s["id"]: Path(s["path"]).read_text(encoding="utf-8") for s in cls.old["sources"] if s["id"].startswith("M2425V2_SRC_")}

    def reconcile(self, **overrides):
        args = {"old_review": self.old, "target": self.target, "old_manifest": self.old_manifest, "new_manifest": self.new_manifest, "old_text": self.old_text, "new_text": self.new_text, "source_texts": self.sources, "catalog": self.catalog}
        args.update(overrides)
        return h.reconcile(**args)

    def test_real_complete_scope_and_preservation(self):
        candidate, delta = self.reconcile()
        self.assertEqual(len(delta["checks"]), 74)
        self.assertEqual(Counter(c["proposed"]["status"] for c in delta["checks"]), {"PASS": 70, "NA": 4})
        self.assertEqual(Counter(u["kind"] for u in delta["units"] if u["requested_judgment_or_anchor"]), {"sentence": 33, "section": 2, "object": 2})
        self.assertEqual(len(delta["witnesses"]), 51)
        for key in set(self.target) - {"checks", "witnesses"}:
            self.assertEqual(candidate[key], self.target[key], key)
        self.assertEqual(candidate["sources"], self.target["sources"])
        for c in delta["checks"]:
            self.assertEqual(c["historical"]["status"], c["proposed"]["status"])
            self.assertEqual(c["historical"].get("na_condition"), c["proposed"].get("na_condition"))
        mapped = {u["old_unit"]: u["new_unit"] for u in delta["units"]}
        self.assertEqual(mapped["F0440"], "F0447")
        self.assertNotEqual(self.new_manifest["units"][0]["text"], "")

    def test_missing_or_duplicate_historical_pair_rejected(self):
        for duplicate in (False, True):
            with self.subTest(duplicate=duplicate):
                old = copy.deepcopy(self.old)
                positive = next(i for i, c in enumerate(old["checks"]) if c["status"] == "PASS")
                if duplicate:
                    old["checks"][positive + 1] = copy.deepcopy(old["checks"][positive])
                else:
                    old["checks"].pop(positive)
                with self.assertRaises(ValueError):
                    self.reconcile(old_review=old)

    def test_current_unknown_with_reason_is_not_silently_overwritten(self):
        target = copy.deepcopy(self.target)
        c = next(c for c in target["checks"] if c["unit"] == "F0447" and c["criterion"] == "F12")
        c["reason"] = "Pendente de exame por outro revisor."
        with self.assertRaisesRegex(ValueError, "already has a judgment"):
            self.reconcile(target=target)

    def test_existing_decision_is_not_replaced(self):
        target = copy.deepcopy(self.target)
        c = next(c for c in target["checks"] if c["unit"] == "F0447" and c["criterion"] == "F12")
        c["status"] = "FAIL"
        with self.assertRaisesRegex(ValueError, "already has a judgment"):
            self.reconcile(target=target)

    def test_na_condition_must_remain_exact(self):
        old = copy.deepcopy(self.old)
        next(c for c in old["checks"] if c["status"] == "NA")["na_condition"] = "Uma aproximação da condição, não a condição original."
        with self.assertRaisesRegex(ValueError, "NA condition changed"):
            self.reconcile(old_review=old)

    def test_new_witness_name_collision_rejected(self):
        target = copy.deepcopy(self.target)
        target["witnesses"][h.PREFIX + "P_EOS"] = {"unit": "F0447", "quote": "Um embedding"}
        with self.assertRaisesRegex(ValueError, "Witness name collision"):
            self.reconcile(target=target)

    def test_unrelated_inherited_witness_preserved(self):
        target = copy.deepcopy(self.target)
        inherited = {"unit": "F0447", "quote": "Um embedding"}
        target["witnesses"]["OUTRA_FRENTE"] = inherited
        candidate, _ = self.reconcile(target=target)
        self.assertEqual(candidate["witnesses"]["OUTRA_FRENTE"], inherited)

    def test_source_bytes_and_declaration_mutations_rejected(self):
        sources = dict(self.sources)
        sources["M2425V2_SRC_FAST"] += "\nAlteração posterior."
        with self.assertRaisesRegex(ValueError, "Source bytes changed"):
            self.reconcile(source_texts=sources)
        target = copy.deepcopy(self.target)
        next(s for s in target["sources"] if s["id"] == "M2425V2_SRC_FAST")["role"] = "original"
        with self.assertRaisesRegex(ValueError, "Source declaration changed"):
            self.reconcile(target=target)

    def test_missing_external_or_local_quote_rejected(self):
        for name in ("M2425V2_P_EOS", "M2425V2_U_F0440"):
            with self.subTest(name=name):
                old = copy.deepcopy(self.old)
                old["witnesses"][name]["quote"] = "QUOTE_QUE_NAO_EXISTE"
                with self.assertRaisesRegex(ValueError, "quote missing"):
                    self.reconcile(old_review=old)

    def test_profile_override_or_protocol_change_rejected(self):
        target = copy.deepcopy(self.target)
        target["profile_overrides"]["audience"] = "Outro público"
        with self.assertRaisesRegex(ValueError, "audience override"):
            self.reconcile(target=target)
        manifest = copy.deepcopy(self.new_manifest)
        manifest["protocol_sha256"] = "a" * 64
        target = copy.deepcopy(self.target)
        target["protocol_sha256"] = "a" * 64
        target["manifest_sha256"] = h.sha(h.canonical(manifest))
        with self.assertRaisesRegex(ValueError, "Changed review premise"):
            self.reconcile(target=target, new_manifest=manifest)

    def test_unit_offset_kind_and_text_hash_discriminators(self):
        for mutation in ("offset", "kind", "text"):
            with self.subTest(mutation=mutation):
                manifest = copy.deepcopy(self.new_manifest)
                u = next(u for u in manifest["units"] if u["id"] == "F0447")
                if mutation == "offset":
                    u["start"] += 1
                elif mutation == "kind":
                    u["kind"] = "paragraph"
                else:
                    u["text"] += " "
                with self.assertRaises(ValueError):
                    h.map_units(self.old_manifest, manifest, self.old_text, self.new_text, {"F0440"})

    def test_duplicate_text_elsewhere_cannot_rescue_missing_context(self):
        # A matching ID/text/kind in a different section is not a correspondence.
        manifest = copy.deepcopy(self.new_manifest)
        u = next(u for u in manifest["units"] if u["id"] == "F0447")
        text = self.new_text + "\n\n" + u["text"]
        u["start"], u["end"] = len(self.new_text) + 2, len(text)
        u["line"] = text[:u["start"]].count("\n") + 1
        with self.assertRaisesRegex(ValueError, "No unique span/kind/text"):
            h.map_units(self.old_manifest, manifest, self.old_text, text, {"F0440"})

    def test_duplicate_slide_context_rejected(self):
        manifest = copy.deepcopy(self.new_manifest)
        u = copy.deepcopy(next(u for u in manifest["units"] if u["id"] == "S0140"))
        u["id"] = "S9999"
        manifest["units"].append(u)
        with self.assertRaisesRegex(ValueError, "Duplicate slide context"):
            h.map_units(self.old_manifest, manifest, self.old_text, self.new_text, {"F0440"})

    def test_context_change_even_when_sentence_identical_rejected(self):
        # Keep the target sentence intact; change a label elsewhere in its slide.
        old_text = self.old_text.replace("REPRESENTAÇÃO DOS TEXTOS", "REPRESENTAÇÃO DOS TEXTOZ", 1)
        manifest = copy.deepcopy(self.old_manifest)
        for u in manifest["units"]:
            u["text"] = old_text[u["start"]:u["end"]]
        with self.assertRaisesRegex(ValueError, "Changed whole slide context"):
            h.map_units(manifest, self.new_manifest, old_text, self.new_text, {"F0440"})

    def test_parent_change_rejected(self):
        manifest = copy.deepcopy(self.new_manifest)
        next(u for u in manifest["units"] if u["id"] == "F0447")["parent"] = "P0001"
        with self.assertRaisesRegex(ValueError, "parent/heading context"):
            h.map_units(self.old_manifest, manifest, self.old_text, self.new_text, {"F0440"})

    def test_unmapped_id_in_historical_reason_rejected(self):
        old = copy.deepcopy(self.old)
        next(c for c in old["checks"] if c["status"] == "PASS")["reason"] += " Ver também F0001."
        with self.assertRaisesRegex(ValueError, "outside unique permitted slide"):
            self.reconcile(old_review=old)

    def test_file_hash_mutation_and_exclusive_output(self):
        with tempfile.TemporaryDirectory() as folder:
            p = Path(folder) / "evidence.json"
            h.save(p, {"state": "fixture"})
            original = h.sha(p.read_bytes())
            h.check_file(p, original)
            with self.assertRaises(FileExistsError):
                h.save(p, {"state": "replacement"})
            p.write_bytes(p.read_bytes() + b" ")
            with self.assertRaisesRegex(ValueError, "Changed file"):
                h.check_file(p, original)

    def test_pixel_and_speech_mutations_rejected(self):
        old = h.load(h.CANON / "extracao-material-v4.json")
        new = h.load(h.CANON / "extracao-material-v6.json")
        old_inventory = h.load(h.HTML / "validacao/slides-inventory-v2.json")
        new_inventory = h.load(h.HTML / "validacao/slides-inventory-v4.json")
        altered = copy.deepcopy(new_inventory)
        altered["slides"][23]["pdf_image"]["sha256"] = "0" * 64
        with self.assertRaisesRegex(ValueError, "Changed screen/PDF pixels"):
            h.actual_evidence(old, new, old_inventory, altered)
        new["slides"][23]["canonical_speech"]["notes"] += " Nova frase."
        with self.assertRaisesRegex(ValueError, "Changed canonical speech"):
            h.actual_evidence(old, new, old_inventory, new_inventory)


if __name__ == "__main__":
    unittest.main(verbosity=2)
