"""Adjacent visible object credits; controlled fixtures are not scientific reviews."""

import tempfile
import unittest
from pathlib import Path

from test_audit_text import audit, completed_fixture, fixture_gate
from test_attribution import external_fixture


EQUATION = "\\begin{equation}\nn=10.\n\\end{equation}\n"
CREDIT = r"\noindent\textit{Fonte: contagem da fonte \cite{synthetic}.}"


class LatexSourceCreditTests(unittest.TestCase):
    def objects(self, text):
        return [u for u in audit.scan(text, "latex")["units"] if u["kind"] == "object"]

    def controlled_record(self, text):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        _, _, base = external_fixture(Path(temp.name), "latex")
        manifest, review = completed_fixture(text, "latex")
        review["sources"], review["references"] = base["sources"], base["references"]
        for record in review["attribution_reviews"]:
            claim = record["claims"][0]
            claim.update(origin="external", mode="paraphrase",
                reason="Synthetic ten-entry source used only to test visible-credit integrity.",
                support=[{"source": "E1", "quote": "Synthetic source: ten entries.",
                          "locator": "controlled fixture paragraph 1"}],
                citations=[{"reference": "R1", "quote": r"\cite{synthetic}"}])
        return manifest, review

    def test_immediate_visible_credit_belongs_to_object_span(self):
        text = EQUATION + CREDIT + "\n"
        obj = self.objects(text)[0]
        self.assertIn(CREDIT, obj["text"])
        self.assertEqual(text[obj["start"]:obj["end"]], obj["text"])

    def test_credit_keeps_its_own_sentence_review_and_object_link(self):
        manifest = audit.scan(EQUATION + CREDIT + "\n", "latex")
        paragraph = next(u for u in manifest["units"] if u.get("role") == "source_credit")
        self.assertEqual(paragraph["object"], "O0001")
        self.assertEqual(paragraph["text"], CREDIT)
        self.assertTrue(any(u["kind"] == "sentence" and u.get("parent") == paragraph["id"]
                            for u in manifest["units"]))

    def test_blank_lines_and_excluded_comments_do_not_break_adjacency(self):
        text = EQUATION + "\n% editorial note not published\n\n" + CREDIT + "\n"
        obj = self.objects(text)[0]
        self.assertIn(CREDIT, obj["text"])
        self.assertNotIn("editorial note", obj["text"])

    def test_an_intervening_paragraph_prevents_credit_capture(self):
        text = EQUATION + "Outra afirmação científica.\n\n" + CREDIT + "\n"
        obj = self.objects(text)[0]
        self.assertNotIn(CREDIT, obj["text"])
        self.assertNotIn("Outra afirmação", obj["text"])

    def test_credit_does_not_extend_into_following_prose(self):
        text = EQUATION + CREDIT + "\nUma afirmação posterior.\n"
        obj = self.objects(text)[0]
        self.assertIn(CREDIT, obj["text"])
        self.assertNotIn("afirmação posterior", obj["text"])

    def test_two_equations_receive_only_their_own_credit(self):
        other = CREDIT.replace("synthetic", "second")
        objects = self.objects(EQUATION + CREDIT + "\n" + EQUATION + other + "\n")
        self.assertEqual(len(objects), 2)
        self.assertIn(CREDIT, objects[0]["text"])
        self.assertNotIn(other, objects[0]["text"])
        self.assertIn(other, objects[1]["text"])
        self.assertNotIn(CREDIT, objects[1]["text"])

    def test_nested_latex_braces_in_credit_are_supported(self):
        credit = CREDIT.replace("contagem", r"\emph{contagem}")
        self.assertIn(credit, self.objects(EQUATION + credit + "\n")[0]["text"])

    def test_escaped_braces_do_not_close_the_credit_wrapper(self):
        credit = CREDIT.replace("contagem", r"rótulo \{contagem\}")
        self.assertIn(credit, self.objects(EQUATION + credit + "\n")[0]["text"])

    def test_english_source_marker_is_supported(self):
        credit = CREDIT.replace("Fonte:", "Source:")
        self.assertIn(credit, self.objects(EQUATION + credit + "\n")[0]["text"])

    def test_table_credit_is_associated_without_absorbing_next_paragraph(self):
        table = "\\begin{table}\nUm objeto de teste.\n\\end{table}\n"
        obj = self.objects(table + CREDIT + "\nParágrafo seguinte.\n")[0]
        self.assertEqual(obj["object_type"], "table")
        self.assertIn(CREDIT, obj["text"])
        self.assertNotIn("Parágrafo seguinte", obj["text"])

    def test_unfinished_credit_blocks_supported_segmentation(self):
        text = EQUATION + CREDIT[:-1] + "\n"
        manifest = audit.scan(text, "latex")
        self.assertTrue(any(f["criterion"] == "A03" for f in manifest["automatic_failures"]))

    def test_prose_after_credit_wrapper_is_not_silently_attached(self):
        text = EQUATION + CREDIT + " Outra afirmação.\n"
        manifest = audit.scan(text, "latex")
        self.assertNotIn("Outra afirmação", self.objects(text)[0]["text"])
        self.assertTrue(any(f["criterion"] == "A03" for f in manifest["automatic_failures"]))

    def test_a_comment_is_not_a_published_credit(self):
        self.assertNotIn(CREDIT, self.objects(EQUATION + "% " + CREDIT + "\n")[0]["text"])

    def test_recognition_does_not_approve_seed_judgments(self):
        text = EQUATION + CREDIT + "\n"
        manifest = audit.scan(text, "latex")
        catalog, _ = audit.load_catalog()
        review = audit.review_template(manifest, catalog)
        self.assertTrue(all(c["status"] == "UNKNOWN" for c in review["checks"]))
        self.assertEqual(audit.gate(text, manifest, review)["state"], "REJECTED")

    def test_external_object_can_use_its_visible_adjacent_credit(self):
        text = EQUATION + CREDIT + "\n"
        manifest, review = self.controlled_record(text)
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "ACCEPTED")

    def test_later_credit_cannot_approve_an_uncredited_object(self):
        text = EQUATION + "Uma afirmação intermediária.\n\n" + CREDIT + "\n"
        manifest, review = self.controlled_record(text)
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "REJECTED")

    def test_object_credit_does_not_replace_next_sentence_citation(self):
        text = EQUATION + CREDIT + "\nUma afirmação externa sem crédito.\n"
        manifest, review = self.controlled_record(text)
        report = fixture_gate(text, manifest, review)
        self.assertEqual(report["state"], "REJECTED")
        self.assertTrue(any("citação ausente nesta frase" in e for e in report["errors"]))


if __name__ == "__main__":
    unittest.main()
