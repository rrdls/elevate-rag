"""Operational plan invariants, using temporary artifacts only."""

import copy
import hashlib
from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from execution_plan import render_plan, update_package, validate_plan


class ExecutionPlanTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.base = Path(self.tmp.name)
        self.artifact = self.base / "entrega.txt"
        self.artifact.write_text("Entrega operacional verificável.", encoding="utf-8")
        self.plan = {"schema_version": 1, "id": "CAP3", "goal": "Concluir o trabalho acordado",
                     "scope": "Capítulo e conexões delimitadas", "completion_criterion": "Gate atual e entregáveis conferidos",
                     "updated_at": "2026-01-01T00:00:00+00:00", "history": [],
                     "packages": [self.package("P1"), self.package("P2", ["P1"]), self.package("P3")]}

    def package(self, pid, dependencies=()):
        return {"id": pid, "title": f"Pacote {pid}", "depends_on": list(dependencies), "status": "PENDING",
                "deliverable": "Registro localizado", "done_when": "Entregável conferido", "owner": "Agente",
                "next_action": "Examinar o material autorizado", "evidence": [], "blocker": ""}

    def evidence(self):
        return {"path": self.artifact.name, "sha256": hashlib.sha256(self.artifact.read_bytes()).hexdigest()}

    def close(self, plan, pid):
        return update_package(plan, pid, "DONE", "Conferência do entregável realizada.", [self.artifact.name], base=self.base)

    def assert_invalid(self, plan):
        before = copy.deepcopy(plan)
        with self.assertRaises(ValueError):
            validate_plan(plan, self.base)
        self.assertEqual(plan, before)

    def test_valid_plan_and_render_do_not_mutate(self):
        before = copy.deepcopy(self.plan)
        validate_plan(self.plan, self.base)
        text = "\n".join(render_plan(self.plan, self.base))
        self.assertEqual(self.plan, before)
        self.assertIn("totais 3; fechados 0; restantes 3; prontos 2; bloqueados 1", text)
        self.assertIn("| P2 | Pacote P2 | PENDING | P1 |", text)
        self.assertIn("Prontos para iniciar: P1, P3", text)
        self.assertIn("não representa aprovação científica", text)
        self.assertNotIn("%", text)

    def test_duplicate_package_id_rejected(self):
        self.plan["packages"][1]["id"] = "P1"
        self.assert_invalid(self.plan)

    def test_nonexistent_dependency_rejected(self):
        self.plan["packages"][0]["depends_on"] = ["MISSING"]
        self.assert_invalid(self.plan)

    def test_cycle_and_self_reference_rejected(self):
        for dependencies in (["P2"], ["P1"]):
            with self.subTest(dependencies=dependencies):
                plan = copy.deepcopy(self.plan)
                plan["packages"][0]["depends_on"] = dependencies
                self.assert_invalid(plan)

    def test_duplicate_dependencies_rejected(self):
        self.plan["packages"][1]["depends_on"] = ["P1", "P1"]
        self.assert_invalid(self.plan)

    def test_bad_states_fields_and_version_rejected(self):
        for target, key, value in (("plan", "schema_version", True), ("plan", "goal", " "),
                                   ("plan", "updated_at", "2026-01-01"), ("plan", "history", {}),
                                   ("package", "status", "ACCEPTED"), ("package", "owner", ""),
                                   ("package", "depends_on", "P2"), ("package", "status", [])):
            with self.subTest(key=key, value=value):
                plan = copy.deepcopy(self.plan)
                (plan if target == "plan" else plan["packages"][0])[key] = value
                self.assert_invalid(plan)

    def test_blocked_requires_reason_and_other_states_clear_blocker(self):
        self.plan["packages"][0]["status"] = "BLOCKED"
        self.assert_invalid(self.plan)
        self.plan["packages"][0]["blocker"] = "Aguardar fonte identificada"
        validate_plan(self.plan, self.base)
        self.plan["packages"][0]["status"] = "PENDING"
        self.assert_invalid(self.plan)

    def test_done_without_evidence_or_open_dependency_rejected(self):
        self.plan["packages"][0]["status"] = "DONE"
        self.assert_invalid(self.plan)
        self.plan["packages"][0].update(status="PENDING")
        self.plan["packages"][1].update(status="DONE", evidence=[self.evidence()])
        self.assert_invalid(self.plan)

    def test_in_progress_requires_done_dependencies(self):
        self.plan["packages"][0].update(status="BLOCKED", blocker="Fonte indisponível")
        self.plan["packages"][1]["status"] = "IN_PROGRESS"
        self.assert_invalid(self.plan)
        self.plan["packages"][1]["status"] = "PENDING"
        before = copy.deepcopy(self.plan)
        with self.assertRaises(ValueError):
            update_package(self.plan, "P2", "IN_PROGRESS", "Iniciar exame", base=self.base)
        self.assertEqual(self.plan, before)

    def test_relative_evidence_checked_against_base_and_tampering_rejected(self):
        self.plan["packages"][0].update(status="DONE", evidence=[self.evidence()])
        validate_plan(self.plan, self.base)
        self.artifact.write_text("Mudança posterior.", encoding="utf-8")
        self.assert_invalid(self.plan)
        with self.assertRaises(ValueError):
            render_plan(self.plan, self.base)

    def test_missing_directory_and_malformed_hash_evidence_rejected(self):
        for evidence in ({"path": "ausente", "sha256": "0" * 64},
                         {"path": str(self.base), "sha256": "0" * 64},
                         {"path": self.artifact.name, "sha256": "inválido"}):
            with self.subTest(evidence=evidence):
                plan = copy.deepcopy(self.plan)
                plan["packages"][0].update(status="DONE", evidence=[evidence])
                self.assert_invalid(plan)

    def test_update_preserves_identity_dependencies_and_history(self):
        self.plan["history"].append({"note": "Planejamento inicial preservado"})
        before = copy.deepcopy(self.plan)
        result = self.close(self.plan, "P1")
        self.assertEqual(self.plan, before)
        for key in ("id", "goal", "scope", "completion_criterion"):
            self.assertEqual(result[key], before[key])
        self.assertEqual([p["depends_on"] for p in result["packages"]], [p["depends_on"] for p in before["packages"]])
        self.assertEqual(result["history"][:-1], before["history"])
        event = result["history"][-1]
        self.assertEqual((event["from_status"], event["to_status"]), ("PENDING", "DONE"))
        self.assertTrue(event["reason"])
        self.assertEqual(event["recorded_at"], result["updated_at"])
        self.assertEqual(event["evidence"][0]["sha256"], self.evidence()["sha256"])
        self.assertEqual(result["packages"][0]["evidence"][0]["path"], str(self.artifact))
        self.assertEqual(self.artifact.read_text(), "Entrega operacional verificável.")

    def test_update_errors_never_mutate_or_create_evidence(self):
        for pid, status, reason, evidence in (("MISSING", "DONE", "Conferido", []),
                                               ("P1", "DONE", "Conferido", []),
                                               ("P1", "DONE", "", [self.artifact]),
                                               ("P1", "DONE", "Conferido", ["ausente"]),
                                               ("P1", "DONE", "Conferido", str(self.artifact))):
            with self.subTest(pid=pid, status=status, evidence=evidence):
                before = copy.deepcopy(self.plan)
                with self.assertRaises(ValueError):
                    update_package(self.plan, pid, status, reason, evidence, base=self.base)
                self.assertEqual(self.plan, before)
                self.assertFalse((self.base / "ausente").exists())

    def test_reopening_done_invalidates_done_dependent_without_mutation(self):
        plan = self.close(self.close(self.plan, "P1"), "P2")
        before = copy.deepcopy(plan)
        result = update_package(plan, "P1", "PENDING", "Nova conferência necessária", base=self.base)
        self.assertEqual(plan, before)
        self.assertEqual([p["status"] for p in result["packages"]], ["PENDING"] * 3)
        self.assertTrue(all(not p["evidence"] for p in result["packages"]))
        events = result["history"][len(plan["history"]):]
        self.assertEqual({event["package_id"] for event in events}, {"P1", "P2"})
        self.assertTrue(all(event["invalidated_evidence"] for event in events))
        self.assertTrue(all(event["reason"] == "Nova conferência necessária" for event in events))

    def test_changed_root_recovery_reopens_done_and_in_progress_descendants(self):
        self.plan["packages"][2]["depends_on"] = ["P2"]
        plan = self.close(self.close(self.plan, "P1"), "P2")
        plan = update_package(plan, "P3", "IN_PROGRESS", "Iniciar integração", base=self.base)
        before = copy.deepcopy(plan)
        old_hash = plan["packages"][0]["evidence"][0]["sha256"]
        self.artifact.write_text("Entrega mudou após o encerramento.", encoding="utf-8")
        with self.assertRaises(ValueError):
            update_package(plan, "P1", "DONE", "Repetir conclusão", [self.artifact], base=self.base)
        result = update_package(plan, "P1", "IN_PROGRESS", "Evidência mudou; reexaminar dependentes", base=self.base)
        self.assertEqual(plan, before)
        self.assertEqual([p["status"] for p in result["packages"]], ["IN_PROGRESS", "PENDING", "PENDING"])
        self.assertTrue(all(not p["evidence"] for p in result["packages"]))
        validate_plan(result, self.base)
        events = result["history"][len(plan["history"]):]
        root = next(event for event in events if event["package_id"] == "P1")
        self.assertEqual(root["invalidated_evidence"][0]["sha256"], old_hash)
        self.assertIn("P1", root["invalid_evidence_roots"])
        self.assertEqual(self.artifact.read_text(), "Entrega mudou após o encerramento.")
        text = "\n".join(render_plan(result, self.base))
        self.assertIn("fechados 0; restantes 3", text)

    def test_recovery_handles_independent_stale_roots_in_one_update(self):
        another = self.base / "outra-entrega.txt"
        another.write_text("Outra entrega", encoding="utf-8")
        plan = self.close(self.plan, "P1")
        plan = update_package(plan, "P3", "DONE", "Conferido", [another], base=self.base)
        self.artifact.write_text("Alterada", encoding="utf-8")
        another.write_text("Também alterada", encoding="utf-8")
        result = update_package(plan, "P1", "IN_PROGRESS", "Reabrir entregas sem evidência atual", base=self.base)
        validate_plan(result, self.base)
        self.assertEqual([p["status"] for p in result["packages"]], ["IN_PROGRESS", "PENDING", "PENDING"])
        events = result["history"][len(plan["history"]):]
        self.assertTrue(all(event["invalid_evidence_roots"] == ["P1", "P3"] for event in events))

    def test_blocked_descendant_preserves_explanation_and_archives_evidence(self):
        plan = self.close(self.plan, "P1")
        plan = update_package(plan, "P2", "BLOCKED", "Consulta sem acesso", [self.artifact],
                              blocker="Aguardar fonte identificada", base=self.base)
        result = update_package(plan, "P1", "PENDING", "Reexaminar a base", base=self.base)
        child = result["packages"][1]
        self.assertEqual(child["status"], "BLOCKED")
        self.assertEqual(child["blocker"], "Aguardar fonte identificada")
        self.assertEqual(child["evidence"], [])
        event = next(event for event in result["history"][len(plan["history"]):] if event["package_id"] == "P2")
        self.assertEqual(event["invalidated_evidence"], plan["packages"][1]["evidence"])

    def test_recovery_requires_reason_and_can_handle_missing_evidence(self):
        plan = self.close(self.plan, "P1")
        self.artifact.unlink()
        before = copy.deepcopy(plan)
        with self.assertRaises(ValueError):
            update_package(plan, "P1", "PENDING", "", base=self.base)
        self.assertEqual(plan, before)
        result = update_package(plan, "P1", "PENDING", "Arquivo de evidência ausente", base=self.base)
        validate_plan(result, self.base)
        self.assertEqual(result["packages"][0]["evidence"], [])
        self.assertEqual(result["history"][-1]["invalidated_evidence"], plan["packages"][0]["evidence"])

    def test_reopen_leaf_and_independent_work_allowed(self):
        plan = self.close(self.plan, "P1")
        result = update_package(plan, "P1", "IN_PROGRESS", "Reexaminar a entrega", base=self.base)
        self.assertEqual(result["packages"][0]["status"], "IN_PROGRESS")
        result = update_package(result, "P3", "BLOCKED", "Consulta sem acesso", blocker="Fonte indisponível", base=self.base)
        text = "\n".join(render_plan(result, self.base))
        self.assertIn("fechados 0; restantes 3; prontos 0; bloqueados 2", text)
        self.assertIn("- P1 (Agente): Examinar o material autorizado", text)
        self.assertIn("Bloqueio: Fonte indisponível", text)

    def test_completed_plan_still_disclaims_scientific_acceptance(self):
        plan = self.close(self.close(self.close(self.plan, "P1"), "P2"), "P3")
        text = "\n".join(render_plan(plan, self.base))
        self.assertIn("fechados 3; restantes 0; prontos 0; bloqueados 0", text)
        self.assertIn("não representa aprovação científica", text)
        self.assertIn("Critério de encerramento: Gate atual", text)

    def test_markdown_cells_escape_pipes_and_newlines(self):
        self.plan["packages"][0]["title"] = "Entrada | saída\nsegunda linha"
        text = "\n".join(render_plan(self.plan, self.base))
        self.assertIn("Entrada \\| saída segunda linha", text)


if __name__ == "__main__":
    unittest.main()
