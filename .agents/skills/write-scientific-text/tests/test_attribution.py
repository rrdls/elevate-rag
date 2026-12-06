"""Negative and positive integrity cases. Synthetic works are NOT real references."""

import copy
import io
import json
import subprocess
import sys
import tempfile
import unittest
from datetime import datetime, timezone
from pathlib import Path
from unittest import mock
from urllib.error import HTTPError

from test_audit_text import ROOT, audit, completed_fixture, fixture_gate
from review_integrity import POLICY, citation_matches, identity_matches, profile_snapshot
import probe_reference as probe


def write_source(root, review, sid, text, role, **extra):
    path = root / (sid + ".txt")
    path.write_text(text, encoding="utf-8")
    review["sources"].append({"id": sid, "path": str(path), "sha256": audit.digest(text), "role": role, **extra})
    return path


def external_fixture(root, fmt="markdown"):
    """Controlled fabricated metadata ONLY for isolated integrity tests."""
    token = r"\cite{synthetic}" if fmt == "latex" else "[synthetic]"
    text = "A fonte sintética registra dez entradas " + token + "."
    manifest, review = completed_fixture(text, fmt)
    when = datetime.now(timezone.utc).isoformat()
    metadata = "Synthetic Fixture. Test Author. 2026. 10.0000/TEST-ONLY. No notice in this synthetic record."
    common = {"url": "https://fixture.invalid/TEST-ONLY", "retrieved_at": when}
    write_source(root, review, "M1", metadata, "metadata", authority="registry", **common)
    write_source(root, review, "E1", "Synthetic Fixture. Synthetic source: ten entries. No performance evaluation.", "evidence", reference="R1", version="synthetic v1", extent="full_text", identity_check={"status": "PASS", "reason": "The controlled fixture header is Synthetic Fixture; not a real paper.", "quote": "Synthetic Fixture."}, **common)
    write_source(root, review, "B1", "[synthetic] Test Author (2026). Synthetic Fixture. 10.0000/TEST-ONLY.", "bibliography")
    review["references"] = [{"id": "R1", "citation_key": "synthetic",
        "identity": {"title": "Synthetic Fixture", "author": "Test Author", "year": "2026", "identifier": "10.0000/TEST-ONLY"},
        "entry": {"source": "B1", "quote": Path(review["sources"][-1]["path"]).read_text()},
        "verification": {"status": "PASS", "reason": "Synthetic controlled metadata, not a live verification.", "anchor": {"source": "M1", "quote": metadata}},
        "publication_status": {"status": "PASS", "state": "checked_no_notice", "reason": "Only this synthetic fixture has been examined; not a real publication.", "anchor": {"source": "M1", "quote": "No notice in this synthetic record."}},
        "consulted_sources": ["E1"]}]
    claim = review["attribution_reviews"][0]["claims"][0]
    claim.update(origin="external", mode="paraphrase", reason="Test-only assertion matched to the controlled source about ten entries.",
        support=[{"source": "E1", "quote": "Synthetic source: ten entries.", "locator": "synthetic paragraph 1"}],
        citations=[{"reference": "R1", "quote": token}])
    return text, manifest, review


class AttributionTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.text, self.manifest, self.review = external_fixture(self.root)

    def report(self):
        return fixture_gate(self.text, self.manifest, self.review)

    def rejected(self, term=None):
        report = self.report()
        self.assertEqual(report["state"], "REJECTED", report)
        if term:
            self.assertIn(term, " ".join(report["errors"]))

    def test_complete_chain_accepts_only_integrity_of_controlled_record(self):
        report = self.report()
        self.assertEqual(report["state"], "ACCEPTED", report)
        self.assertIn("julgamentos semânticos", report["assurance"])

    def test_latex_citation_chain(self):
        self.text, self.manifest, self.review = external_fixture(self.root, "latex")
        self.assertEqual(self.report()["state"], "ACCEPTED")

    def test_source_concentration_review_is_required_even_for_one_work(self):
        record = next(c for c in self.review["checks"] if c["criterion"] == "D13")
        record.update(status="UNKNOWN", reason="A adequação da fonte única ao alcance ainda não foi examinada.")
        self.rejected("D13")

    def test_one_primary_work_is_not_rejected_by_a_reference_quota(self):
        record = next(c for c in self.review["checks"] if c["criterion"] == "D13")
        record.update(status="PASS", reason="Fixture sintética: a única alegação é a contagem desta obra identificada. Uma fonte original basta para esse relato localizado, sem alegação de consenso ou generalização.", anchors=[{"unit": "F0001", "quote": self.text}, {"source": "E1", "quote": "Synthetic source: ten entries."}])
        self.assertEqual(len(self.review["references"]), 1)
        self.assertEqual(self.report()["state"], "ACCEPTED")

    def test_inadequate_concentration_blocks_an_otherwise_complete_record(self):
        record = next(c for c in self.review["checks"] if c["criterion"] == "D13")
        record.update(status="FAIL", reason="Fixture de bloqueio: o exame de cobertura declarou concentração inadequada e necessidade de fonte adicional; demais checks verdes não compensam D13.")
        self.rejected("D13")

    def test_external_sentence_without_citation_is_rejected(self):
        self.review["attribution_reviews"][0]["claims"][0]["citations"] = []
        self.rejected("cada fonte")

    def test_citation_only_in_next_sentence_does_not_cover_previous_sentence(self):
        text = "A fonte registra dez entradas. O crédito aparece depois [synthetic]."
        manifest, review = completed_fixture(text)
        review["sources"], review["references"] = self.review["sources"], self.review["references"]
        claim = review["attribution_reviews"][0]["claims"][0]
        claim.update(origin="external", mode="paraphrase", support=self.review["attribution_reviews"][0]["claims"][0]["support"], citations=[{"reference": "R1", "quote": "[synthetic]"}])
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "REJECTED")

    def test_real_looking_doi_and_pass_do_not_replace_verification(self):
        self.review["references"][0]["verification"]["anchor"] = {"source": "MISSING", "quote": "10.0000/TEST-ONLY"}
        self.rejected("existência")

    def test_metadata_cannot_replace_consulted_article(self):
        self.review["attribution_reviews"][0]["claims"][0]["support"][0]["source"] = "M1"
        self.rejected("evidência")

    def test_source_from_another_work_cannot_support_this_reference(self):
        self.review["sources"][1]["reference"] = "R2"
        self.rejected("vínculo")

    def test_press_release_cannot_be_relabelled_as_the_original_article(self):
        src = self.review["sources"][1]
        original = Path(src["path"]).read_text()
        replaced = original.replace("Synthetic Fixture.", "Press release about a paper.")
        Path(src["path"]).write_text(replaced, encoding="utf-8")
        src["sha256"] = audit.digest(replaced)
        src["identity_check"]["quote"] = "Press release about a paper."
        self.rejected("identidade do conteúdo")

    def test_doi_for_another_work_is_rejected(self):
        self.review["references"][0]["identity"]["identifier"] = "10.0000/OTHER"
        self.rejected("diverge")

    def test_wrong_title_author_or_year_is_rejected(self):
        original = copy.deepcopy(self.review)
        for field in ("title", "author", "year"):
            with self.subTest(field=field):
                self.review = copy.deepcopy(original)
                self.review["references"][0]["identity"][field] = "UNRELATED"
                self.rejected("diverge")

    def test_invented_passage_is_rejected(self):
        self.review["attribution_reviews"][0]["claims"][0]["support"][0]["quote"] = "The method guarantees accuracy."
        self.rejected("evidência")

    def test_missing_locator_is_rejected(self):
        self.review["attribution_reviews"][0]["claims"][0]["support"][0]["locator"] = ""
        self.rejected("localização")

    def test_incomplete_proposition_coverage_is_rejected(self):
        claim = self.review["attribution_reviews"][0]["claims"][0]
        claim.update(end=7, quote=self.text[:7])
        self.rejected("partes")

    def test_missing_unit_review_is_rejected(self):
        self.review["attribution_reviews"] = []
        self.rejected("unidade não examinada")

    def test_unknown_proposition_or_source_verification_blocks(self):
        self.review["attribution_reviews"][0]["claims"][0]["status"] = "UNKNOWN"
        self.rejected("pendente")

    def test_unknown_support_does_not_hide_existing_citation_in_diagnostics(self):
        claim = self.review["attribution_reviews"][0]["claims"][0]
        claim.update(status="UNKNOWN", support=[])
        report = self.report()
        self.assertEqual(report["state"], "REJECTED")
        errors = " ".join(report["errors"])
        self.assertIn("sem evidência", errors)
        self.assertNotIn("referência sem citação no escopo", errors)

    def test_external_source_cannot_be_na_even_with_complete_ledger(self):
        for check in self.review["checks"]:
            if check["criterion"] in {"F07", "F22", "D11"}:
                check["status"] = "NA"
        self.rejected("NA indevido")

    def test_retracted_work_cannot_ground_valid_factual_claim(self):
        self.review["references"][0]["publication_status"]["state"] = "retracted"
        self.rejected("retratada")

    def test_unknown_publication_status_blocks(self):
        self.review["references"][0]["publication_status"]["status"] = "UNKNOWN"
        self.rejected("retratações")

    def test_quotation_requires_delimitation_and_locator(self):
        self.review["attribution_reviews"][0]["claims"][0]["mode"] = "quotation"
        self.rejected("literal")

    def test_borrowed_content_cannot_be_marked_authorial(self):
        self.review["attribution_reviews"][0]["claims"][0]["mode"] = "authorial"
        self.rejected("terceiros")

    def test_missing_bibliography_entry_blocks(self):
        self.review["references"][0]["entry"]["source"] = "NONE"
        self.rejected("entrada bibliográfica")

    def test_reference_identity_appearing_only_in_metadata_does_not_fix_wrong_entry(self):
        self.review["references"][0]["entry"]["quote"] = "[synthetic]"
        self.rejected("entrada bibliográfica")

    def test_duplicate_work_or_key_is_rejected(self):
        duplicate = copy.deepcopy(self.review["references"][0])
        duplicate["id"] = "R2"
        self.review["references"].append(duplicate)
        self.rejected("duplicada")

    def test_altered_consulted_text_invalidates_support(self):
        Path(self.review["sources"][1]["path"]).write_text("Changed source", encoding="utf-8")
        self.rejected("conteúdo")

    def test_missing_provenance_blocks(self):
        del self.review["sources"][1]["retrieved_at"]
        self.rejected("proveniência")

    def test_future_verification_date_blocks(self):
        self.review["sources"][0]["retrieved_at"] = "2999-01-01T00:00:00+00:00"
        self.rejected("existência")

    def test_local_primary_content_is_accepted_with_original_artifact_hash(self):
        src = self.review["sources"][1]
        original = self.root / "original.txt"
        original.write_text("Local primary synthetic artifact", encoding="utf-8")
        del src["url"]
        src.update(original_path=str(original), original_sha256=audit.digest(original.read_bytes()), consulted_at=datetime.now(timezone.utc).isoformat())
        self.assertEqual(self.report()["state"], "ACCEPTED")
        original.write_text("Altered artifact", encoding="utf-8")
        self.rejected("proveniência")

    def test_own_result_requires_own_evidence_not_fictional_citation(self):
        text = "Nosso registro contém dez entradas."
        manifest, review = completed_fixture(text)
        claim = review["attribution_reviews"][0]["claims"][0]
        claim["origin"] = "own_result"
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "REJECTED")
        write_source(self.root, review, "OWN", "Run: ten entries", "evidence")
        claim["support"] = [{"source": "OWN", "quote": "ten entries", "locator": "run summary"}]
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "ACCEPTED")

    def test_semantically_unsupported_real_looking_chain_still_requires_review(self):
        # The structure passes; semantic assessment finds an unsupported claim.
        self.assertEqual(self.report()["state"], "ACCEPTED")
        check = next(c for c in self.review["checks"] if c["criterion"] == "F22")
        check.update(status="FAIL", reason="A passagem consultada não sustenta esta interpretação; obter evidência ou restringir a afirmação.")
        self.rejected("F22")

    def test_policy_cannot_be_disabled(self):
        self.review["contract"]["citation_policy"]["external_sentence_citation"] = False
        self.rejected("Política")

    def test_wrong_citation_key_substring_does_not_match(self):
        self.assertFalse(citation_matches(r"\cite{r10}", "r1"))
        self.assertFalse(citation_matches("[10]", "1"))
        self.assertTrue(citation_matches(r"\cite[p. 2]{r1,r10}", "r1"))

    def test_bracket_groups_preserve_exact_keys_and_author_year(self):
        for token, key in [
            ("[Qwen3-Embedding; FastEmbed 0.8.0]", "Qwen3-Embedding"),
            ("[Qwen3-Embedding; FastEmbed 0.8.0]", "FastEmbed 0.8.0"),
            ("[Gatto et al., 2025]", "Gatto et al., 2025"),
            ("[Gatto et al., 2025; Sousa et al., 2025]", "Sousa et al., 2025"),
            ("[1, 2]", "2"),
        ]:
            with self.subTest(token=token, key=key):
                self.assertTrue(citation_matches(token, key))
        for token, key in [
            ("[r10; r2]", "r1"),
            ("[FastEmbed 0.8.0]", "FastEmbed 0.8"),
            ("[Gatto et al., 2025; Sousa et al., 2025]", "Sousa et al., 2024"),
            ("Qwen3-Embedding; FastEmbed 0.8.0", "Qwen3-Embedding"),
        ]:
            with self.subTest(token=token, key=key):
                self.assertFalse(citation_matches(token, key))

    def test_narrative_citation_matches_exact_author_and_year(self):
        for token, key in [
            ("CAIXA (2023)", "CAIXA, 2023"),
            ("Suárez-Figueroa et al. (2015)", "Suárez-Figueroa et al., 2015"),
            ("Author (2023a)", "Author, 2023a"),
        ]:
            with self.subTest(token=token, key=key):
                self.assertTrue(citation_matches(token, key))
        for token, key in [
            ("CAIXA (2024)", "CAIXA, 2023"),
            ("Outra CAIXA (2023)", "CAIXA, 2023"),
            ("CAIXA (2023)", "CAI, 2023"),
            ("CAIXA (2023)", "2023"),
            ("Author (2023b)", "Author, 2023a"),
            ("CAIXA 2023", "CAIXA, 2023"),
        ]:
            with self.subTest(token=token, key=key):
                self.assertFalse(citation_matches(token, key))

    def test_narrative_credit_keeps_full_attribution_chain_required(self):
        text = "Test Author (2026) registra dez entradas."
        manifest, review = completed_fixture(text)
        review["sources"] = copy.deepcopy(self.review["sources"])
        review["references"] = copy.deepcopy(self.review["references"])
        review["references"][0]["citation_key"] = "Test Author, 2026"
        claim = review["attribution_reviews"][0]["claims"][0]
        claim.update(
            origin="external", mode="paraphrase",
            support=copy.deepcopy(self.review["attribution_reviews"][0]["claims"][0]["support"]),
            citations=[{"reference": "R1", "quote": "Test Author (2026)"}],
        )
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "ACCEPTED")
        claim["support"] = []
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "REJECTED")

    def test_structured_crossref_fields_prevent_accidental_metadata_match(self):
        record = {"status": "ok", "message": {"title": ["A\n<i>p</i>-Value Study"], "DOI": "10.0000/test", "author": [{"given": "Test", "family": "Author"}], "published": {"date-parts": [[2026, 1, 1]]}, "references": [{"title": "Unrelated Title"}]}}
        raw = json.dumps(record)
        source = {"url": "https://api.crossref.org/works/10.0000%2Ftest", "text": raw}
        identity = {"title": "A p-Value Study", "author": "Test Author", "year": "2026", "identifier": "10.0000/test"}
        self.assertTrue(identity_matches(source, {"quote": raw}, identity, {}))
        identity["title"] = "Unrelated Title"
        self.assertFalse(identity_matches(source, {"quote": raw}, identity, {}))

    def test_undated_source_requires_explicit_date_verification_not_invented_year(self):
        source = {"url": "https://institution.invalid/page"}
        identity = {"title": "Page", "author": "Institution", "year": "s.d.", "identifier": source["url"]}
        anchor = {"quote": "Page. Institution. https://institution.invalid/page"}
        self.assertFalse(identity_matches(source, anchor, identity, {}))
        self.assertTrue(identity_matches(source, anchor, identity, {"date_state": "undated"}))


class ProfileTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.profile_data = json.loads((ROOT.parents[2] / "perfil-escrita.json").read_text())
        self.path = self.root / "perfil-escrita.json"
        self.path.write_text(json.dumps(self.profile_data), encoding="utf-8")
        self.input = self.root / "nested" / "text.md"
        self.input.parent.mkdir()
        self.input.write_text("Texto de teste.", encoding="utf-8")

    def test_nearest_profile_discovery_and_defaults(self):
        snapshot = profile_snapshot(self.input)
        manifest = audit.scan("Texto de teste.", profile=snapshot)
        review = audit.review_template(manifest, audit.load_catalog()[0])
        self.assertEqual(review["contract"]["audience"], self.profile_data["audience"])
        self.assertIn("Engenharia Civil", review["contract"]["reader_context"]["not_assumed"])
        self.assertEqual(review["contract"]["purpose"], "")
        self.assertTrue(all(r["status"] == "UNKNOWN" for r in review["attribution_reviews"]))

    def test_different_context_uses_its_profile_not_project_cwd(self):
        local = copy.deepcopy(self.profile_data)
        local["audience"] = "Pesquisadores de Medicina"
        (self.input.parent / "perfil-escrita.json").write_text(json.dumps(local), encoding="utf-8")
        self.assertEqual(profile_snapshot(self.input)["data"]["audience"], local["audience"])
        with tempfile.TemporaryDirectory() as outside:
            self.assertIsNone(profile_snapshot(Path(outside) / "unrelated.md"))

    def test_explicit_profile_wins(self):
        other = self.root / "other.json"
        data = copy.deepcopy(self.profile_data)
        data["audience"] = "Outro público"
        other.write_text(json.dumps(data), encoding="utf-8")
        self.assertEqual(profile_snapshot(self.input, other)["data"]["audience"], "Outro público")

    def profile_record(self):
        text = self.input.read_text()
        manifest, review = completed_fixture(text)
        snapshot = profile_snapshot(self.input)
        snapshot["selection"] = "nearest"
        manifest["profile"] = snapshot
        review["manifest_sha256"] = audit.digest(audit.canonical(manifest))
        for field in ("language", "audience", "discipline", "reader_context"):
            review["contract"][field] = snapshot["data"][field]
        return text, manifest, review

    def test_unchanged_profile_passes_and_changed_profile_invalidates(self):
        text, manifest, review = self.profile_record()
        self.assertEqual(fixture_gate(text, manifest, review, input_path=self.input)["state"], "ACCEPTED")
        self.path.write_text(self.path.read_text() + "\n", encoding="utf-8")
        self.assertEqual(fixture_gate(text, manifest, review, input_path=self.input)["state"], "REJECTED")

    def test_audience_override_is_explicit_and_does_not_change_profile(self):
        text, manifest, review = self.profile_record()
        review["contract"]["audience"] = "Outro público"
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "REJECTED")
        override = {"audience": "Outro público", "reader_context": {"assumed_knowledge": [], "not_assumed": [], "explanation_policy": "Definir todos os termos técnicos materiais."}}
        review["profile_overrides"] = override
        review["contract"].update(override)
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "ACCEPTED")
        self.assertEqual(json.loads(self.path.read_text())["audience"], self.profile_data["audience"])

    def test_audience_override_cannot_omit_reader_assumptions(self):
        text, manifest, review = self.profile_record()
        override = {"audience": "Outro público", "reader_context": {}}
        review["profile_overrides"] = override
        review["contract"].update(override)
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "REJECTED")

    def test_invalid_profile_never_silently_falls_back(self):
        self.path.write_text("{}", encoding="utf-8")
        with self.assertRaises(ValueError):
            profile_snapshot(self.input)

    def test_cli_loads_default_profile(self):
        manifest, review = self.root / "m.json", self.root / "r.json"
        run = subprocess.run([sys.executable, str(ROOT / "scripts/audit_text.py"), "scan", "--input", str(self.input), "--manifest", str(manifest), "--review-template", str(review)], capture_output=True, text=True)
        self.assertEqual(run.returncode, 0, run.stderr)
        self.assertEqual(json.loads(review.read_text())["contract"]["audience"], self.profile_data["audience"])

    def test_cli_profile_cannot_be_overwritten_by_output(self):
        run = subprocess.run([sys.executable, str(ROOT / "scripts/audit_text.py"), "scan", "--input", str(self.input), "--manifest", str(self.path), "--review-template", str(self.root / "r.json")], capture_output=True, text=True)
        self.assertEqual(run.returncode, 2)
        self.assertEqual(json.loads(self.path.read_text()), self.profile_data)

    def test_gate_cannot_overwrite_discovered_profile_even_if_manifest_omits_it(self):
        manifest, review = completed_fixture(self.input.read_text())
        manifest_path, review_path = self.root / "manifest.json", self.root / "review.json"
        manifest_path.write_text(json.dumps(manifest), encoding="utf-8")
        review_path.write_text(json.dumps(review), encoding="utf-8")
        run = subprocess.run([sys.executable, str(ROOT / "scripts/audit_text.py"), "gate", "--input", str(self.input), "--manifest", str(manifest_path), "--review", str(review_path), "--report", str(self.path)], capture_output=True, text=True)
        self.assertEqual(run.returncode, 2)
        self.assertEqual(json.loads(self.path.read_text()), self.profile_data)


class ProbeTests(unittest.TestCase):
    def response(self, message=None):
        reply = io.BytesIO(json.dumps({"status": "ok", "message": message or {"DOI": "10.0000/test", "title": ["Test Fixture"]}}).encode())
        reply.status = 200
        return reply

    def test_probe_fetches_exact_doi_and_does_not_approve(self):
        opener = mock.Mock(return_value=self.response())
        raw, receipt = probe.fetch_metadata("https://doi.org/10.0000/test", opener)
        self.assertEqual(receipt["sha256"], audit.digest(raw))
        self.assertEqual(receipt["state"], "METADATA_RETRIEVED_NOT_APPROVED")
        self.assertEqual(opener.call_args.kwargs["timeout"], 20)

    def test_probe_rejects_wrong_doi_response(self):
        with self.assertRaises(ValueError):
            probe.fetch_metadata("10.0000/test", mock.Mock(return_value=self.response({"DOI": "10.0000/other", "title": ["Test"]})))

    def test_probe_rejects_invalid_doi_before_network(self):
        opener = mock.Mock()
        with self.assertRaises(ValueError):
            probe.fetch_metadata("invented", opener)
        opener.assert_not_called()

    def test_404_is_not_found_in_this_registry_not_nonexistent_work(self):
        with tempfile.TemporaryDirectory() as tmp, mock.patch.object(probe, "fetch_metadata", side_effect=HTTPError("https://api.crossref.org", 404, "not found", {}, None)):
            with mock.patch("sys.stderr", new_callable=io.StringIO) as output:
                code = probe.main(["--doi", "10.0000/not-found", "--metadata", str(Path(tmp) / "m.json"), "--receipt", str(Path(tmp) / "r.json")])
            self.assertEqual(code, 1)
            self.assertIn("NOT_FOUND_IN_CROSSREF", output.getvalue())
            self.assertFalse((Path(tmp) / "m.json").exists())

    def test_probe_refuses_to_overwrite_existing_files(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "m.json"
            path.write_text("keep", encoding="utf-8")
            with mock.patch.object(probe, "fetch_metadata") as fetch, mock.patch("sys.stderr", new_callable=io.StringIO):
                code = probe.main(["--doi", "10.0000/test", "--metadata", str(path), "--receipt", str(Path(tmp) / "r.json")])
            self.assertEqual(code, 2)
            self.assertEqual(path.read_text(), "keep")
            fetch.assert_not_called()


if __name__ == "__main__":
    unittest.main()
