"""Behavioral tests of the gate, not automated assessments of scientific truth."""

import copy
import importlib.util
import json
import subprocess
import sys
import tempfile
import unittest
from unittest import mock
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("scientific_audit", ROOT / "scripts" / "audit_text.py")
audit = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audit)
from workflow_integrity import step_basis


def refresh_fixture_steps(manifest, review):
    """Execution witnesses ONLY for old isolated synthetic integrity fixtures.

    Workflow-specific tests use the real gate/checkpoint without this helper.
    This is not a production shortcut or an assessment of scientific content.
    """
    for step in review["workflow"]["steps"]:
        step.update(status="DONE", reason="Synthetic fixture isolates another invariant; no real execution or scientific approval claimed.",
                    anchors=[{"unit": "D0001", "quote": next(u["text"] for u in manifest["units"] if u["id"] == "D0001")}],
                    basis_sha256=step_basis(step["id"], manifest, review),
                    recorded_at="2020-01-01T00:00:00+00:00", reviewer=review["reviewer"]["id"])


def fixture_gate(text, manifest, review, **kwargs):
    refresh_fixture_steps(manifest, review)
    return audit.gate(text, manifest, review, **kwargs)


def completed_fixture(text, fmt="markdown", scope="fragment"):
    """A complete structural record. Semantic judgments are synthetic stubs.

    This helper exists only to isolate validation behavior. It is not provided
    as a writer-side auto-approval function and is not a scientific review.
    """
    manifest = audit.scan(text, fmt, scope)
    catalog, _ = audit.load_catalog()
    review = audit.review_template(manifest, catalog)
    review["contract"].update(language="pt-BR", audience="pesquisadores", discipline="teste sintético", purpose="examinar um registro de teste", permitted_sources=["Fixtures sintéticas"], excluded_sources=["Pesquisa real"])
    review["reviewer"]["id"] = "fixture estrutural, não revisor científico"
    units = {u["id"]: u for u in manifest["units"]}

    def anchors(unit):
        if unit["kind"] == "transition":
            return [{"unit": key, "quote": units[key]["text"]} for key in (unit["source"], unit["target"])]
        return [{"unit": unit["id"], "quote": unit["text"]}]

    review["coverage"] = {"status": "PASS", "reason": "Fixture sintética: inventário corresponde aos limites deste caso de teste.", "anchors": anchors(units["D0001"])}
    for record in review["checks"]:
        record.update(status="PASS", reason=f"Fixture estrutural de {record['criterion']} na unidade {record['unit']}; não constitui avaliação de significado.", anchors=anchors(units[record["unit"]]))
    for record in review["risk_reviews"]:
        risk = next(item for item in manifest["risks"] if item["id"] == record["id"])
        record.update(status="PASS", reason=f"Fixture verifica o registro de exame da expressão {risk['quote']!r}; não decide sua pertinência científica.", anchors=anchors(units[risk["unit"]]))
    for record in review["attribution_reviews"]:
        unit = units[record["unit"]]
        record.update(status="PASS", reason="Fixture integralmente sintética para isolar invariantes do gate, não análise de autoria real.", claims=[{
            "id": record["unit"] + "-C1",
            "start": 0, "end": len(unit["text"]), "quote": unit["text"],
            "origin": "synthetic_example", "mode": "authorial", "status": "PASS",
            "reason": "Texto exclusivo deste teste sintético; classificação não reutilizável em manuscrito.",
            "support": [], "citations": []}])
    refresh_fixture_steps(manifest, review)
    return manifest, review


class InventoryTests(unittest.TestCase):
    def test_scan_is_deterministic(self):
        text = "# Resultados\n\nO valor médio foi 1.25 s. A mediana foi 1.20 s.\n\nA dispersão é apresentada na tabela."
        self.assertEqual(audit.scan(text), audit.scan(text))

    def test_decimal_and_abbreviation_do_not_create_false_sentences(self):
        manifest = audit.scan("O Prof. Silva mediu 1.25 s. A mediana foi 1.20 s.")
        self.assertEqual(len([u for u in manifest["units"] if u["kind"] == "sentence"]), 2)

    def test_nested_sections_and_transitions_are_inventoried(self):
        manifest = audit.scan("# Método\n\nUma entrada é lida. Ela é validada.\n\n## Saída\n\nO resultado é registrado.", scope="document")
        kinds = [u["kind"] for u in manifest["units"]]
        self.assertEqual(kinds.count("heading"), 2)
        self.assertEqual(kinds.count("section"), 2)
        self.assertEqual(kinds.count("paragraph"), 2)
        self.assertEqual(kinds.count("sentence"), 3)
        self.assertEqual(kinds.count("transition"), 2)
        self.assertNotIn("fragment", kinds)

    def test_unknown_seed_never_passes(self):
        text = "A amostra contém dez registros."
        manifest = audit.scan(text)
        catalog, _ = audit.load_catalog()
        review = audit.review_template(manifest, catalog)
        self.assertTrue(all(c["status"] == "UNKNOWN" for c in review["checks"]))
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "REJECTED")

    def test_empty_input_is_blocked(self):
        self.assertTrue(audit.scan(" \n\n")["automatic_failures"])

    def test_latex_inclusion_is_not_silently_skipped(self):
        manifest = audit.scan("\\input{arquivo-nao-lido}\n", "latex")
        self.assertTrue(any("Inclusão" in f["reason"] for f in manifest["automatic_failures"]))

    def test_escaped_percent_then_comment(self):
        manifest = audit.scan("A taxa foi 50\\%. % TODO não publicado\nO registro foi mantido.", "latex")
        self.assertFalse(manifest["automatic_failures"])
        sentences = [u["text"] for u in manifest["units"] if u["kind"] == "sentence"]
        self.assertEqual(len(sentences), 2)
        self.assertNotIn("TODO", " ".join(sentences))

    def test_literal_portuguese_todo_is_not_placeholder(self):
        self.assertFalse(audit.scan("Todo inteiro par pertence ao conjunto definido.")["automatic_failures"])

    def test_placeholder_cannot_be_overridden(self):
        text = "O resultado foi TODO."
        manifest, review = completed_fixture(text)
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "REJECTED")

    def test_literal_marker_can_be_an_object_of_study(self):
        text = "O marcador `TODO` é o objeto textual analisado neste exemplo."
        manifest, review = completed_fixture(text)
        risk_id = next(r["id"] for r in manifest["risks"] if r["category"] == "placeholder")
        record = next(r for r in review["risk_reviews"] if r["id"] == risk_id)
        record.update(interpretation="literal", reason="A expressão entre crases é explicitamente o objeto textual analisado, não um espaço a preencher.")
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "ACCEPTED")

    def test_pending_marker_remains_blocked_after_review(self):
        text = "O resultado da execução foi TODO."
        manifest, review = completed_fixture(text)
        review["risk_reviews"][0]["interpretation"] = "pending"
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "REJECTED")

    def test_literal_code_marker_has_to_be_reviewed(self):
        text = '```python\nprint("TODO")\n```\n'
        manifest, review = completed_fixture(text)
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "REJECTED")
        review["risk_reviews"][0].update(interpretation="literal", reason="O código imprime esta string literal; o marcador é dado do programa, não operação incompleta.")
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "ACCEPTED")

    def test_unclosed_code_block_is_blocked(self):
        manifest = audit.scan("```python\nx = 1\n")
        self.assertTrue(manifest["automatic_failures"])

    def test_code_and_table_are_objects_not_silently_discarded(self):
        manifest = audit.scan("```python\nx = 1\n```\n\n| Medida | Valor |\n| --- | --- |\n| n | 10 |\n")
        objects = [u for u in manifest["units"] if u["kind"] == "object"]
        self.assertEqual(len(objects), 2)

    def test_same_line_equation_is_supported(self):
        manifest = audit.scan("\\begin{equation} x = 1 \\end{equation}\n", "latex")
        self.assertFalse(manifest["automatic_failures"])
        self.assertEqual(len([u for u in manifest["units"] if u["kind"] == "object"]), 1)

    def test_latex_caption_gets_sentence_review(self):
        manifest = audit.scan("\\begin{figure}\n\\caption{Resultado no conjunto avaliado.}\n\\end{figure}\n", "latex")
        self.assertTrue(any(u["kind"] == "sentence" and u["text"] == "Resultado no conjunto avaliado." for u in manifest["units"]))

    def test_latex_document_title_is_reviewed_before_document(self):
        manifest = audit.scan("\\documentclass{article}\n\\title{Comparação dos métodos}\n\\begin{document}\nUm resultado foi registrado.\n\\end{document}\n", "latex", "document")
        title = next(u for u in manifest["units"] if u.get("role") == "document_title")
        self.assertEqual(title["text"], "Comparação dos métodos")
        catalog, _ = audit.load_catalog()
        self.assertIn((title["id"], "F01"), audit.expected_checks(manifest, catalog))

    def test_latex_heading_with_label_is_supported(self):
        manifest = audit.scan("\\section{Método}\\label{sec:metodo}\n\nUma entrada é registrada.", "latex")
        self.assertFalse(manifest["automatic_failures"])
        self.assertTrue(any(u["kind"] == "heading" and u["text"] == "Método" for u in manifest["units"]))

    def test_image_and_caption_are_not_silently_ignored(self):
        manifest = audit.scan("![Taxa no conjunto avaliado.](figura.png)\n")
        self.assertTrue(any(u.get("object_type") == "image" for u in manifest["units"]))
        self.assertTrue(any(u["kind"] == "sentence" and u["text"] == "Taxa no conjunto avaliado." for u in manifest["units"]))

    def test_control_character_is_rejected(self):
        self.assertTrue(any(f["criterion"] == "A01" for f in audit.scan("Uma frase\x7f.")["automatic_failures"]))

    def test_document_marker_in_comment_does_not_hide_a_fragment(self):
        manifest = audit.scan("% \\begin{document}\nUma entrada foi registrada.\n", "latex")
        self.assertFalse(manifest["automatic_failures"])
        self.assertTrue(any(u["kind"] == "sentence" for u in manifest["units"]))


class GateTests(unittest.TestCase):
    def setUp(self):
        self.text = "A amostra contém dez registros. O conjunto foi preservado."
        self.manifest, self.review = completed_fixture(self.text)

    def verdict(self):
        return fixture_gate(self.text, self.manifest, self.review)

    def test_complete_structural_record_is_accepted_with_limited_assurance(self):
        report = self.verdict()
        self.assertEqual(report["state"], "ACCEPTED")
        self.assertIn("julgamentos semânticos", report["assurance"])

    def test_every_required_pair_has_a_record(self):
        self.review["checks"].pop()
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_one_unknown_blocks_all(self):
        self.review["checks"][0]["status"] = "UNKNOWN"
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_one_failure_blocks_all(self):
        self.review["checks"][0]["status"] = "FAIL"
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_named_tool_with_failed_mechanism_review_blocks_acceptance(self):
        # O diagnóstico abaixo é fornecido pelo revisor. O teste confere que
        # os demais PASS não compensam uma caixa-preta, não tenta reconhecer
        # suficiência de explicação automaticamente por palavras-chave.
        text = "A recuperação usa busca híbrida no banco vetorial."
        manifest, review = completed_fixture(text)
        record = next(c for c in review["checks"] if c["unit"] == "F0001" and c["criterion"] == "F16")
        record.update(status="FAIL", reason="O banco é apenas nomeado: representação, recuperadores, fusão e corte necessários à transformação não estão explicados.")
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "REJECTED")

    def test_unknown_delegated_mechanism_is_not_compensated_by_other_passes(self):
        text = "A biblioteca combina as listas recuperadas."
        manifest, review = completed_fixture(text)
        record = next(c for c in review["checks"] if c["unit"] == "F0001" and c["criterion"] == "F16")
        record.update(status="UNKNOWN", reason="A regra de combinação necessária ao argumento ainda não foi consultada; delegação não comprova o mecanismo ou seus parâmetros.")
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "REJECTED")

    def test_missing_necessary_method_example_blocks_section_acceptance(self):
        text = "# Método\n\nOs resultados são combinados por uma regra de pontuação."
        manifest, review = completed_fixture(text)
        record = next(c for c in review["checks"] if c["unit"] == "S0001" and c["criterion"] == "S02")
        record.update(status="FAIL", reason="O revisor não consegue reconstruir os pesos e o corte; faltam definição da regra e exemplo necessário com entradas, pontuações e saída interpretada.")
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "REJECTED")

    def test_na_for_mandatory_criterion_is_rejected(self):
        self.review["checks"][0]["status"] = "NA"
        self.assertIn("NA indevido", " ".join(self.verdict()["errors"]))

    def test_conditional_na_requires_evidence(self):
        record = next(c for c in self.review["checks"] if c["criterion"] == "F08")
        record.update(status="NA", reason="Este enunciado registra o tamanho do conjunto sem atribuição de causa.")
        self.assertEqual(self.verdict()["state"], "ACCEPTED")
        record["anchors"] = []
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_duplicate_record_is_rejected(self):
        self.review["checks"].append(copy.deepcopy(self.review["checks"][0]))
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_unknown_criterion_cannot_replace_required_check(self):
        self.review["checks"][0]["criterion"] = "INVENTADO"
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_automatic_result_cannot_be_supplied_as_semantic_override(self):
        extra = copy.deepcopy(self.review["checks"][0])
        extra.update(unit="D0001", criterion="A01")
        self.review["checks"].append(extra)
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_generic_reason_does_not_pass(self):
        self.review["checks"][0]["reason"] = "Correto."
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_nonexistent_quote_does_not_pass(self):
        self.review["checks"][0]["anchors"][0]["quote"] = "texto inventado"
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_missing_anchor_does_not_pass(self):
        self.review["checks"][0]["anchors"] = []
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_transition_requires_both_sides(self):
        check = next(c for c in self.review["checks"] if c["criterion"] == "T01")
        check["anchors"].pop()
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_changed_input_invalidates_entire_review(self):
        report = fixture_gate(self.text + " Outra afirmação.", self.manifest, self.review)
        self.assertEqual(report["state"], "REJECTED")

    def test_tampered_manifest_does_not_reduce_obligations(self):
        self.manifest["units"] = [u for u in self.manifest["units"] if u["kind"] != "sentence"]
        self.review["manifest_sha256"] = audit.digest(audit.canonical(self.manifest))
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_catalog_change_invalidates_review(self):
        catalog, _ = audit.load_catalog()
        catalog["criteria"][3]["accept"] += " Nova condição."
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "criteria.json"
            path.write_text(json.dumps(catalog), encoding="utf-8")
            self.assertEqual(fixture_gate(self.text, self.manifest, self.review, catalog_path=path)["state"], "REJECTED")

    def test_protocol_change_invalidates_review_even_with_same_catalog(self):
        with mock.patch.object(audit, "protocol_digest", return_value="f" * 64):
            self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_lexical_alert_is_not_an_automatic_ban(self):
        text = "A palavra robusto precisa de uma definição operacional."
        manifest, review = completed_fixture(text)
        self.assertTrue(manifest["risks"])
        self.assertFalse(manifest["automatic_failures"])
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "ACCEPTED")

    def test_unreviewed_alert_is_rejected(self):
        text = "O método é robusto."
        manifest, review = completed_fixture(text)
        review["risk_reviews"] = []
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "REJECTED")

    def test_invented_source_quote_and_changed_source_are_rejected(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "evidence.txt"
            original = "Registro sintético: dez entradas."
            path.write_text(original, encoding="utf-8")
            self.review["sources"] = [{"id": "E1", "path": str(path), "sha256": audit.digest(original), "role": "evidence"}]
            self.review["checks"][0]["anchors"].append({"source": "E1", "quote": "Registro sintético"})
            self.assertEqual(self.verdict()["state"], "ACCEPTED")
            self.review["checks"][0]["anchors"][-1]["quote"] = "outra fonte"
            self.assertEqual(self.verdict()["state"], "REJECTED")
            self.review["checks"][0]["anchors"][-1]["quote"] = "Registro sintético"
            path.write_text("Registro modificado.", encoding="utf-8")
            self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_embedded_fragment_requires_both_contexts_or_boundaries(self):
        self.review["contract"].update(position="embedded", before_is_boundary=True, after_is_boundary=False)
        self.assertEqual(self.verdict()["state"], "REJECTED")
        self.review["contract"]["after_is_boundary"] = True
        self.assertEqual(self.verdict()["state"], "ACCEPTED")

    def test_invalid_contract_and_coverage_are_rejected(self):
        self.review["contract"]["audience"] = ""
        self.review["coverage"]["status"] = "UNKNOWN"
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_malformed_anchor_and_id_are_rejected_without_false_acceptance(self):
        self.review["checks"][0]["anchors"] = [{"unit": [], "quote": "dez"}]
        self.assertEqual(self.verdict()["state"], "REJECTED")
        self.review["checks"][0]["unit"] = []
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_risk_with_non_list_anchors_is_rejected(self):
        text = "O método é robusto."
        manifest, review = completed_fixture(text)
        review["risk_reviews"][0]["anchors"] = None
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "REJECTED")

    def test_reusable_anchor_preserves_checks(self):
        anchor = self.review["checks"][0]["anchors"][0]
        self.review["witnesses"] = {"W1": anchor}
        self.review["checks"][0]["anchors"] = [{"ref": "W1"}]
        self.assertEqual(self.verdict()["state"], "ACCEPTED")
        self.review["witnesses"]["W1"]["quote"] = "evidência inexistente"
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_unknown_or_recursive_witness_is_rejected(self):
        self.review["checks"][0]["anchors"] = [{"ref": "AUSENTE"}]
        self.assertEqual(self.verdict()["state"], "REJECTED")
        self.review["witnesses"] = {"AUSENTE": {"ref": "AUSENTE"}}
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_transition_can_use_reusable_bilateral_evidence(self):
        check = next(c for c in self.review["checks"] if c["criterion"] == "T01")
        self.review["witnesses"] = {"ESQUERDA": check["anchors"][0], "DIREITA": check["anchors"][1]}
        check["anchors"] = [{"ref": "ESQUERDA"}, {"ref": "DIREITA"}]
        self.assertEqual(self.verdict()["state"], "ACCEPTED")
        check["anchors"].pop()
        self.assertEqual(self.verdict()["state"], "REJECTED")

    def test_risk_can_use_reusable_evidence(self):
        text = "O termo robusto está definido no exemplo."
        manifest, review = completed_fixture(text)
        review["witnesses"] = {"TERMO": review["risk_reviews"][0]["anchors"][0]}
        review["risk_reviews"][0]["anchors"] = [{"ref": "TERMO"}]
        self.assertEqual(fixture_gate(text, manifest, review)["state"], "ACCEPTED")


class CommandTests(unittest.TestCase):
    def test_scan_and_gate_real_cli(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            source, manifest, review, report = [root / x for x in ("text.md", "manifest.json", "review.json", "report.json")]
            source.write_text("O conjunto contém dez registros.", encoding="utf-8")
            cli = [sys.executable, str(ROOT / "scripts" / "audit_text.py")]
            inspected = subprocess.run(cli + ["scan", "--input", str(source), "--manifest", str(manifest), "--review-template", str(review)], capture_output=True, text=True)
            self.assertEqual(inspected.returncode, 0, inspected.stderr)
            tested = subprocess.run(cli + ["gate", "--input", str(source), "--manifest", str(manifest), "--review", str(review), "--report", str(report)], capture_output=True, text=True)
            self.assertEqual(tested.returncode, 1)
            self.assertEqual(json.loads(report.read_text())["state"], "REJECTED")

    def test_scan_cannot_overwrite_manuscript(self):
        with tempfile.TemporaryDirectory() as tmp:
            source = Path(tmp) / "text.md"
            original = "Uma frase a revisar."
            source.write_text(original, encoding="utf-8")
            result = subprocess.run([sys.executable, str(ROOT / "scripts" / "audit_text.py"), "scan", "--input", str(source), "--manifest", str(source), "--review-template", str(Path(tmp) / "review.json")], capture_output=True, text=True)
            self.assertEqual(result.returncode, 2)
            self.assertEqual(source.read_text(), original)

    def test_hardlinked_output_cannot_overwrite_manuscript(self):
        with tempfile.TemporaryDirectory() as tmp:
            source = Path(tmp) / "text.md"
            output = Path(tmp) / "output.json"
            source.write_text("Uma frase a revisar.", encoding="utf-8")
            output.hardlink_to(source)
            result = subprocess.run([sys.executable, str(ROOT / "scripts" / "audit_text.py"), "scan", "--input", str(source), "--manifest", str(output), "--review-template", str(Path(tmp) / "review.json")], capture_output=True, text=True)
            self.assertEqual(result.returncode, 2)
            self.assertEqual(source.read_text(), "Uma frase a revisar.")

    def test_invalid_utf8_is_an_execution_error_not_success(self):
        with tempfile.TemporaryDirectory() as tmp:
            source = Path(tmp) / "invalid.md"
            source.write_bytes(b"\xff")
            result = subprocess.run([sys.executable, str(ROOT / "scripts" / "audit_text.py"), "scan", "--input", str(source), "--manifest", str(Path(tmp) / "manifest.json"), "--review-template", str(Path(tmp) / "review.json")], capture_output=True, text=True)
            self.assertEqual(result.returncode, 2)


if __name__ == "__main__":
    unittest.main()
