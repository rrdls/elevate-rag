import copy
import importlib.util
import unittest
from pathlib import Path

SPEC = importlib.util.spec_from_file_location("verify_partial", Path(__file__).with_name("verificar-parecer-23-45-v1.py"))
v = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(v)


class HistoricalLedgerTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.report = v.load(v.REPORT)
        cls.manifest = v.load(v.MANIFEST)
        cls.resolver = v.Resolver()

    def test_real_813_units_and_869_claims(self):
        result = v.validate(self.report, self.manifest, self.resolver)
        self.assertEqual((result["sources"], result["literal_witnesses"], result["units"], result["claims"]), (71, 48, 813, 869))
        self.assertEqual(sum(result["statuses_preserved"].values()), 813)

    def rejected(self, mutate, reason):
        report = copy.deepcopy(self.report)
        mutate(report)
        with self.assertRaisesRegex(ValueError, reason):
            v.validate(report, self.manifest, self.resolver)

    def test_missing_unit_is_not_full_coverage(self):
        self.rejected(lambda d: d["attribution_reviews"].pop(), "Cobertura")

    def test_duplicate_unit_is_not_compensation(self):
        self.rejected(lambda d: d["attribution_reviews"].append(copy.deepcopy(d["attribution_reviews"][0])), "duplicada")

    def test_same_id_different_text_is_rejected(self):
        self.rejected(lambda d: d["attribution_reviews"][0].update(text="Outro texto"), "Texto/hash")

    def test_quote_and_offset_cannot_be_normalized_silently(self):
        self.rejected(lambda d: d["attribution_reviews"][0]["claims"][0].update(start=1), "Offset/quote")

    def test_invented_primary_quote_rejected(self):
        self.rejected(lambda d: d["support_witnesses"]["INDEX"].update(quote="PASSAGEM_NAO_EXISTENTE"), "não literal")

    def test_source_hash_not_a_mutable_label(self):
        self.rejected(lambda d: d["sources"][0].update(sha256="0" * 64), "Fonte primária mudou")

    def test_unknown_citation_rejected(self):
        def mutate(d):
            claim = next(c for r in d["attribution_reviews"] for c in r["claims"] if c.get("citations"))
            claim["citations"][0]["reference"] = "OBRA_INVENTADA"
        self.rejected(mutate, "Citação ausente")

    def test_source_registry_duplicate_rejected(self):
        self.rejected(lambda d: d["sources"].append(copy.deepcopy(d["sources"][0])), "Fonte duplicada")

    def test_all_45_declared_image_and_metadata_links(self):
        additional = (self.report["consultation"]["current_browser_screenshots_opened"]
                      + self.report["consultation"]["current_pdf_pages_opened_in_this_attribution_task"]
                      + self.report["primary_metadata_consulted"])
        self.assertEqual(len(additional), 45)
        for record in additional:
            self.resolver(record)

    def test_historical_image_does_not_accept_another_hash(self):
        record = copy.deepcopy(self.report["consultation"]["current_browser_screenshots_opened"][0])
        record["sha256"] = "0" * 64
        with self.assertRaisesRegex(ValueError, "Hash da fonte diverge"):
            self.resolver(record)


if __name__ == "__main__":
    unittest.main(verbosity=2)
