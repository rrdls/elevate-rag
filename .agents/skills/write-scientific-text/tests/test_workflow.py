"""Real workflow/checkpoint behavior; no fixture_gate refresh shortcuts here.

Prose and metadata remain explicitly synthetic test inputs, not scientific
judgments or live references. Execution witnesses use the actual checkpoints.
"""

import copy
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

from test_audit_text import ROOT, audit, completed_fixture
from test_attribution import external_fixture, write_source
from workflow_integrity import STEPS, pending_markdown, resume_review, workflow_template


def ready_fixture(text="Este é um exemplo sintético para testar o fluxo."):
    manifest, review = completed_fixture(text)
    review["workflow"] = workflow_template()
    return text, manifest, review


def checkpoint(text, manifest, review, sid):
    return audit.gate(text, manifest, review, checkpoint={"step": sid,
        "reason": "Synthetic test records actual checkpoint execution for " + sid + "; no scientific truth claimed.",
        "anchors": [{"unit": "D0001", "quote": text.strip()}]})


def execute_steps(text, manifest, review, through="final_review"):
    for sid in STEPS[:STEPS.index(through) + 1]:
        result = checkpoint(text, manifest, review, sid)
        if result["checkpoint"]["errors"]:
            raise AssertionError(result["checkpoint"])


def open_request(review, owner="agent", access="UNKNOWN", reference=None):
    cid = review["attribution_reviews"][0]["claims"][0]["id"]
    return {"id": "SRC-001", "claims": [cid], "need": "Conferir a definição e a contagem no texto original.",
            "reference": reference, "owner": owner, "access": access,
            "attempts": [], "status": "OPEN", "resolution": "", "anchors": []}


class CheckpointTests(unittest.TestCase):
    def setUp(self):
        self.text, self.manifest, self.review = ready_fixture()

    def test_complete_actual_sequence_is_accepted(self):
        execute_steps(self.text, self.manifest, self.review)
        result = audit.gate(self.text, self.manifest, self.review)
        self.assertEqual(result["state"], "ACCEPTED", result)

    def test_missing_workflow_blocks_even_complete_scientific_ledger(self):
        self.review.pop("workflow")
        self.assertEqual(audit.gate(self.text, self.manifest, self.review)["state"], "REJECTED")

    def test_empty_seed_cannot_claim_initial_review_completed(self):
        self.review["checks"][0].update(status="UNKNOWN", reason="", anchors=[])
        execute_steps(self.text, self.manifest, self.review, "draft")
        result = checkpoint(self.text, self.manifest, self.review, "initial_review")
        self.assertEqual(result["checkpoint"]["state"], "BLOCKED")
        self.assertEqual(self.review["workflow"]["steps"][2]["status"], "UNKNOWN")

    def test_initial_review_cannot_skip_alerts(self):
        text, manifest, review = ready_fixture("Neste exemplo sintético, o termo robusto é examinado.")
        review["risk_reviews"][0].update(status="UNKNOWN", reason="", anchors=[])
        execute_steps(text, manifest, review, "draft")
        self.assertEqual(checkpoint(text, manifest, review, "initial_review")["checkpoint"]["state"], "BLOCKED")

    def test_initial_review_cannot_leave_part_of_sentence_unclassified(self):
        claim = self.review["attribution_reviews"][0]["claims"][0]
        claim.update(end=4, quote=self.text[:4])
        execute_steps(self.text, self.manifest, self.review, "draft")
        self.assertEqual(checkpoint(self.text, self.manifest, self.review, "initial_review")["checkpoint"]["state"], "BLOCKED")

    def test_explained_unknown_is_examined_but_not_accepted(self):
        self.review["checks"][0].update(status="UNKNOWN", reason="Contexto sintético necessário não fornecido; informação especificamente pendente.")
        execute_steps(self.text, self.manifest, self.review, "initial_review")
        self.assertEqual(audit.gate(self.text, self.manifest, self.review)["state"], "REJECTED")

    def test_cannot_skip_or_reorder_steps(self):
        result = checkpoint(self.text, self.manifest, self.review, "source_search")
        self.assertEqual(result["checkpoint"]["state"], "BLOCKED")

    def test_missing_evidence_cannot_record_step(self):
        result = audit.gate(self.text, self.manifest, self.review, checkpoint={"step": "contract", "reason": "O contrato foi conferido no teste sintético.", "anchors": []})
        self.assertEqual(result["checkpoint"]["state"], "BLOCKED")

    def test_source_permissions_must_be_explicit_in_contract(self):
        del self.review["contract"]["permitted_sources"]
        result = checkpoint(self.text, self.manifest, self.review, "contract")
        self.assertEqual(result["checkpoint"]["state"], "BLOCKED")

    def test_complete_semantic_checks_do_not_compensate_missing_step(self):
        execute_steps(self.text, self.manifest, self.review)
        self.review["workflow"]["steps"].pop(2)
        self.assertEqual(audit.gate(self.text, self.manifest, self.review)["state"], "REJECTED")

    def test_checkpoint_binds_actual_record_not_just_checkbox(self):
        execute_steps(self.text, self.manifest, self.review)
        self.review["checks"][0]["reason"] += " Changed after the recorded inspection."
        result = audit.gate(self.text, self.manifest, self.review)
        self.assertEqual(result["state"], "REJECTED")
        self.assertIn("desatualizada", " ".join(result["errors"]))

    def test_future_or_out_of_sequence_dates_block(self):
        execute_steps(self.text, self.manifest, self.review)
        self.review["workflow"]["steps"][3]["recorded_at"] = "2999-01-01T00:00:00+00:00"
        self.assertEqual(audit.gate(self.text, self.manifest, self.review)["state"], "REJECTED")

    def test_rechecking_earlier_step_invalidates_later_steps(self):
        execute_steps(self.text, self.manifest, self.review)
        checkpoint(self.text, self.manifest, self.review, "draft")
        self.assertTrue(all(s["status"] == "UNKNOWN" for s in self.review["workflow"]["steps"][2:]))

    def test_final_checkpoint_cannot_approve_semantic_failure(self):
        self.review["checks"][0].update(status="FAIL", reason="Defeito retórico identificado neste caso sintético; corrigir o trecho.")
        execute_steps(self.text, self.manifest, self.review, "source_validation")
        result = checkpoint(self.text, self.manifest, self.review, "final_review")
        self.assertEqual(result["checkpoint"]["state"], "BLOCKED")

    def test_stable_claim_ids_are_required(self):
        self.review["attribution_reviews"][0]["claims"][0].pop("id")
        self.assertIn("identificador estável", " ".join(audit.gate(self.text, self.manifest, self.review)["errors"]))


class SourceQueueTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.text, self.manifest, self.review = external_fixture(self.root)
        self.review["workflow"] = workflow_template()

    def set_pending(self):
        claim = self.review["attribution_reviews"][0]["claims"][0]
        claim.update(status="UNKNOWN", reason="Artigo sintético ainda não consultado; conteúdo necessário pendente.", support=[])
        for check in self.review["checks"]:
            if check["criterion"] in {"F06", "F07", "F15", "F21", "F22", "D07", "D11"}:
                check.update(status="UNKNOWN", reason="No teste, falta confronto do conteúdo original; não basta o metadado sintético.")
        return claim

    def add_failed_attempt(self, request):
        write_source(self.root, self.review, "ACCESS", "HTTP 403 for the synthetic publication endpoint.", "original")
        request["attempts"] = [{"outcome": request["access"], "reason": "Resposta de acesso insuficiente preservada no registro sintético.",
            "anchors": [{"unit": "F0001", "quote": self.text}, {"source": "ACCESS", "quote": "HTTP 403"}]}]

    def test_unsupported_external_claim_without_request_is_never_untracked(self):
        self.set_pending()
        result = audit.gate(self.text, self.manifest, self.review)
        self.assertIn("sem pedido de fonte", " ".join(result["errors"]))

    def test_agent_handles_accessible_source_not_user(self):
        request = open_request(self.review, owner="user", access="AVAILABLE", reference="R1")
        self.review["source_requests"] = [request]
        result = audit.gate(self.text, self.manifest, self.review)
        self.assertIn("fonte acessível", " ".join(result["errors"]))

    def test_user_download_needs_verified_identity_and_real_access_evidence(self):
        self.set_pending()
        self.review["source_requests"] = [open_request(self.review, owner="user", access="UNAVAILABLE", reference="R1")]
        execute_steps(self.text, self.manifest, self.review, "initial_review")
        result = checkpoint(self.text, self.manifest, self.review, "source_search")
        self.assertEqual(result["checkpoint"]["state"], "BLOCKED")

    def test_unverified_candidate_cannot_be_sent_to_user(self):
        self.set_pending()
        request = open_request(self.review, owner="user", access="UNAVAILABLE", reference="R1")
        self.add_failed_attempt(request)
        self.review["source_requests"] = [request]
        self.review["references"][0]["verification"]["status"] = "UNKNOWN"
        execute_steps(self.text, self.manifest, self.review, "initial_review")
        result = checkpoint(self.text, self.manifest, self.review, "source_search")
        self.assertEqual(result["checkpoint"]["state"], "BLOCKED")

    def test_pass_label_does_not_replace_actual_metadata_identity_matching(self):
        self.set_pending()
        request = open_request(self.review, owner="user", access="UNAVAILABLE", reference="R1")
        self.add_failed_attempt(request)
        self.review["source_requests"] = [request]
        self.review["references"][0]["identity"]["title"] = "Another article, not the requested publication"
        execute_steps(self.text, self.manifest, self.review, "initial_review")
        result = checkpoint(self.text, self.manifest, self.review, "source_search")
        self.assertEqual(result["checkpoint"]["state"], "BLOCKED")
        view = pending_markdown(self.manifest, self.review, audit.gate(self.text, self.manifest, self.review))
        self.assertIn("Pedidos ao usuário não são liberados", view)

    def test_user_receives_only_verified_unavailable_requests_and_gate_blocks(self):
        self.set_pending()
        request = open_request(self.review, owner="user", access="UNAVAILABLE", reference="R1")
        self.add_failed_attempt(request)
        self.review["source_requests"] = [request]
        execute_steps(self.text, self.manifest, self.review, "source_search")
        result = audit.gate(self.text, self.manifest, self.review)
        self.assertTrue(result["source_search_ready"], result)
        self.assertEqual(result["state"], "REJECTED")
        view = pending_markdown(self.manifest, self.review, result)
        self.assertIn("Synthetic Fixture", view)
        self.assertIn("SRC-001", view)
        self.assertIn("NÃO APROVADO", view)
        self.assertEqual(checkpoint(self.text, self.manifest, self.review, "source_validation")["checkpoint"]["state"], "BLOCKED")

    def test_unidentified_source_stays_with_agent_without_fabricated_article(self):
        self.set_pending()
        request = open_request(self.review)
        self.review["source_requests"] = [request]
        execute_steps(self.text, self.manifest, self.review, "source_search")
        result = audit.gate(self.text, self.manifest, self.review)
        view = pending_markdown(self.manifest, self.review, result)
        self.assertIn("Fonte ainda a localizar", view)
        user_part = view.split("## Arquivos necessários do usuário")[1].split("## Pendências do agente")[0]
        self.assertNotIn("SRC-001", user_part)

    def test_merely_marking_resolved_without_reading_does_not_close_request(self):
        self.set_pending()
        request = open_request(self.review, access="AVAILABLE", reference="R1")
        request.update(status="RESOLVED", resolution="Marked resolved without evidence in this negative test.", anchors=[{"unit": "F0001", "quote": self.text}])
        self.review["source_requests"] = [request]
        self.assertIn("sem suporte aprovado", " ".join(audit.gate(self.text, self.manifest, self.review)["errors"]))

    def test_original_content_with_real_support_closes_request_and_sequence(self):
        request = open_request(self.review, access="AVAILABLE", reference="R1")
        request.update(status="RESOLVED", resolution="Controlled source and consulted passage matched to this synthetic claim.",
            anchors=[{"unit": "F0001", "quote": self.text}, {"source": "E1", "quote": "Synthetic source: ten entries."}])
        self.review["source_requests"] = [request]
        execute_steps(self.text, self.manifest, self.review)
        self.assertEqual(audit.gate(self.text, self.manifest, self.review)["state"], "ACCEPTED")

    def test_abstract_that_fully_supports_claim_does_not_force_a_full_pdf_download(self):
        self.review["sources"][1]["extent"] = "abstract"
        request = open_request(self.review, access="ABSTRACT_ONLY", reference="R1")
        request.update(status="RESOLVED", resolution="In this controlled case the consulted abstract supports the whole assertion; no detail outside it is claimed.",
            anchors=[{"unit": "F0001", "quote": self.text}, {"source": "E1", "quote": "Synthetic source: ten entries."}])
        self.review["source_requests"] = [request]
        execute_steps(self.text, self.manifest, self.review)
        self.assertEqual(audit.gate(self.text, self.manifest, self.review)["state"], "ACCEPTED")

    def test_invalid_queue_is_not_exported_as_a_download_assignment(self):
        self.set_pending()
        self.review["source_requests"] = [open_request(self.review, owner="user", access="AVAILABLE", reference="R1")]
        result = audit.gate(self.text, self.manifest, self.review)
        view = pending_markdown(self.manifest, self.review, result)
        self.assertIn("Pedidos ao usuário não são liberados", view)


class ResumeTests(unittest.TestCase):
    def setUp(self):
        self.text, self.manifest, self.review = ready_fixture()
        self.request = open_request(self.review)
        self.review["source_requests"] = [self.request]

    def resume(self, text):
        manifest = audit.scan(text)
        fresh = audit.review_template(manifest, audit.load_catalog()[0])
        fresh = resume_review(self.review, fresh, {u["id"]: u for u in manifest["units"]})
        return manifest, fresh

    def test_pending_requests_survive_text_change_and_approval_is_invalidated(self):
        changed = "Este rascunho sintético foi alterado para testar uma retomada."
        manifest, fresh = self.resume(changed)
        self.assertEqual(fresh["source_requests"], [self.request])
        self.assertEqual(fresh["workflow"]["history"][-1]["source_requests"], [self.request])
        self.assertTrue(all(c["status"] == "UNKNOWN" for c in fresh["checks"]))
        self.assertTrue(all(s["status"] == "UNKNOWN" for s in fresh["workflow"]["steps"]))
        self.assertEqual(audit.gate(changed, manifest, fresh)["state"], "REJECTED")

    def test_unchanged_claims_keep_ids_but_not_approval(self):
        _, fresh = self.resume(self.text)
        self.assertEqual(fresh["attribution_reviews"][0]["claims"][0]["id"], self.review["attribution_reviews"][0]["claims"][0]["id"])
        self.assertEqual(fresh["attribution_reviews"][0]["claims"][0]["status"], "UNKNOWN")

    def test_unchanged_unit_keeps_ids_when_citation_is_outside_proposition_quote(self):
        text = "Esta é uma afirmação sintética [fixture]."
        manifest, previous = completed_fixture(text)
        claim = previous["attribution_reviews"][0]["claims"][0]
        claim.update(end=text.index(" [fixture]"), quote=text[:text.index(" [fixture]")], citations=[{"reference": "TEST_ONLY", "quote": "[fixture]"}])
        fresh = audit.review_template(manifest, audit.load_catalog()[0])
        fresh = resume_review(previous, fresh, {u["id"]: u for u in manifest["units"]})
        self.assertEqual(fresh["attribution_reviews"][0]["claims"][0]["id"], claim["id"])
        self.assertEqual(fresh["attribution_reviews"][0]["claims"][0]["status"], "UNKNOWN")

    def test_deleted_request_is_caught_by_preserved_snapshot(self):
        manifest, fresh = self.resume(self.text)
        fresh["source_requests"] = []
        result = audit.gate(self.text, manifest, fresh)
        self.assertIn("desapareceram sem disposição", " ".join(result["errors"]))

    def test_older_pending_requests_cannot_be_lost_across_multiple_resumes(self):
        _, first = self.resume(self.text)
        first["source_requests"] = []
        fresh = audit.review_template(self.manifest, audit.load_catalog()[0])
        fresh = resume_review(first, fresh, {u["id"]: u for u in self.manifest["units"]})
        result = audit.gate(self.text, self.manifest, fresh)
        self.assertIn("desapareceram sem disposição", " ".join(result["errors"]))

    def test_historical_snapshot_tampering_blocks(self):
        manifest, fresh = self.resume(self.text)
        fresh["workflow"]["history"][0]["source_requests"] = []
        self.assertIn("Snapshot histórico alterado", " ".join(audit.gate(self.text, manifest, fresh)["errors"]))

    def test_removed_claim_requires_history_disposition_and_new_text_evidence(self):
        changed = "Novo exemplo sintético sem a afirmação antiga."
        manifest, fresh = self.resume(changed)
        _, _, inspected = ready_fixture(changed)
        # Independent controlled structural judgments for the new test input.
        fresh["attribution_reviews"], fresh["checks"], fresh["coverage"] = inspected["attribution_reviews"], inspected["checks"], inspected["coverage"]
        fresh["attribution_reviews"][0]["claims"][0]["id"] = "NEW-C1"
        fresh["source_requests"][0].update(status="REMOVED", resolution="The prior synthetic assertion was removed, not silently considered supported.", anchors=[{"unit": "D0001", "quote": changed}])
        fresh["workflow"]["reconciliation"] = {"status": "PASS", "reason": "All prior requests retained with explicit removal of the old claim; current claim inventoried separately.", "anchors": [{"unit": "D0001", "quote": changed}]}
        execute_steps(changed, manifest, fresh)
        self.assertEqual(audit.gate(changed, manifest, fresh)["state"], "ACCEPTED")

    def test_resume_rebases_relative_sources_without_losing_provenance(self):
        self.review["sources"] = [{"id": "E1", "path": "source.txt", "sha256": "test-only", "role": "original"}]
        fresh = audit.review_template(self.manifest, audit.load_catalog()[0])
        fresh = resume_review(self.review, fresh, {u["id"]: u for u in self.manifest["units"]}, Path("/tmp/test-original-folder"))
        self.assertEqual(fresh["sources"][0]["path"], "/tmp/test-original-folder/source.txt")


class WorkflowCommandTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.text, self.manifest, self.review = ready_fixture()
        self.paths = {k: self.root / (k + ".json") for k in ("manifest", "review", "anchors")}
        self.input = self.root / "input.md"
        self.input.write_text(self.text, encoding="utf-8")
        for key in ("manifest", "review"):
            self.paths[key].write_text(json.dumps(getattr(self, key)), encoding="utf-8")
        self.paths["anchors"].write_text(json.dumps([{"unit": "D0001", "quote": self.text}]), encoding="utf-8")
        self.cli = [sys.executable, str(ROOT / "scripts/audit_text.py")]

    def run_command(self, command, *args):
        return subprocess.run(self.cli + [command, "--input", str(self.input), "--manifest", str(self.paths["manifest"]), "--review", str(self.paths["review"]), *args], capture_output=True, text=True)

    def test_actual_cli_checkpoints_then_gate(self):
        for sid in STEPS:
            result = self.run_command("checkpoint", "--step", sid, "--reason", "Controlled synthetic CLI test records this execution, not scientific truth.", "--anchors", str(self.paths["anchors"]))
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            self.assertIn("STEP_RECORDED_NOT_APPROVED", result.stdout)
        result = self.run_command("gate", "--report", str(self.root / "report.json"))
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_pending_view_is_generated_without_granting_approval(self):
        output = self.root / "pending.md"
        result = self.run_command("pending", "--output", str(output))
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("REJECTED", result.stdout)
        self.assertIn("NÃO APROVADO", output.read_text())

    def test_pending_output_cannot_clobber_canonical_review(self):
        original = self.paths["review"].read_bytes()
        result = self.run_command("pending", "--output", str(self.paths["review"]))
        self.assertEqual(result.returncode, 2)
        self.assertEqual(self.paths["review"].read_bytes(), original)

    def test_checkpoint_failure_does_not_mutate_review(self):
        original = self.paths["review"].read_bytes()
        result = self.run_command("checkpoint", "--step", "final_review", "--reason", "This negative case skips earlier execution steps.", "--anchors", str(self.paths["anchors"]))
        self.assertEqual(result.returncode, 1)
        self.assertEqual(self.paths["review"].read_bytes(), original)

    def test_scan_refuses_to_overwrite_existing_review_and_offers_resume(self):
        original = self.paths["review"].read_bytes()
        result = subprocess.run(self.cli + ["scan", "--input", str(self.input), "--manifest", str(self.root / "fresh-manifest.json"), "--review-template", str(self.paths["review"])], capture_output=True, text=True)
        self.assertEqual(result.returncode, 2)
        self.assertEqual(self.paths["review"].read_bytes(), original)

    def test_actual_cli_resume_preserves_history(self):
        result = subprocess.run(self.cli + ["scan", "--input", str(self.input), "--manifest", str(self.root / "fresh-manifest.json"), "--review-template", str(self.root / "fresh-review.json"), "--resume-review", str(self.paths["review"])], capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        fresh = json.loads((self.root / "fresh-review.json").read_text())
        self.assertEqual(len(fresh["workflow"]["history"]), 1)
        self.assertEqual(fresh["workflow"]["history"][0]["review_sha256"], __import__("workflow_integrity").fingerprint(self.review))


if __name__ == "__main__":
    unittest.main()
