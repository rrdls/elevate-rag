"""Acompanhamento é uma vista fiel, não um atalho de aprovação."""
from contextlib import redirect_stdout
from io import StringIO
import json
import copy
from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import audit_text as audit
import progress


class ProgressTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.base = Path(self.tmp.name)
        self.input = self.base / "texto.md"
        self.input.write_text("Primeira frase. Segunda frase.", encoding="utf-8")
        self.manifest = audit.scan(self.input.read_text(), "markdown", "fragment")
        catalog, _ = audit.load_catalog()
        self.review = audit.review_template(self.manifest, catalog)
        self.mp, self.rp, self.out = (self.base / p for p in ("manifest.json", "review.json", "ANDAMENTO.md"))
        audit.write_json(self.mp, self.manifest)
        audit.write_json(self.rp, self.review)

    def run_progress(self, extra=()):
        with redirect_stdout(StringIO()):
            return progress.main(["--input", str(self.input), "--manifest", str(self.mp), "--review", str(self.rp),
                                  "--output", str(self.out), "--activity", "Revisando este bloco", "--next", "Conferir conexões", *extra])

    def test_view_preserves_all_scientific_state(self):
        before = progress.load(self.rp)
        self.assertEqual(self.run_progress(), 0)
        after = progress.load(self.rp)
        for key in before:
            self.assertEqual(before[key], after[key], key)
        self.assertIn("| Frases | 2 | 0 | 2 |", self.out.read_text())
        self.assertIn("REJECTED", self.out.read_text())

    def test_unit_complete_does_not_approve_document(self):
        sentence = next(u for u in self.manifest["units"] if u["kind"] == "sentence")
        for c in self.review["checks"]:
            if c["unit"] == sentence["id"]:
                c.update(status="PASS", reason="Observação localizada do conteúdo.", anchors=[{"unit":sentence["id"],"quote":sentence["text"]}])
        a = next(a for a in self.review["attribution_reviews"] if a["unit"] == sentence["id"])
        a.update(status="PASS", claims=[{"status":"PASS"}])
        audit.write_json(self.rp, self.review)
        self.assertEqual(self.run_progress(), 0)
        self.assertIn("| Frases | 2 | 1 | 1 |", self.out.read_text())
        self.assertIn("NÃO APROVADO", self.out.read_text())

    def test_protocol_and_text_changes_are_visible(self):
        self.input.write_text("Texto alterado.", encoding="utf-8")
        self.review["protocol_sha256"] = "0"*64
        audit.write_json(self.rp, self.review)
        self.assertEqual(self.run_progress(), 0)
        self.assertIn("DESATUALIZADO", self.out.read_text())
        self.assertIn("protocolo alterado", self.out.read_text())

    def test_protected_output_rejected_without_ledger_mutation(self):
        before = self.rp.read_bytes()
        self.out = self.input
        self.assertEqual(self.run_progress(), 2)
        self.assertEqual(self.rp.read_bytes(), before)
        self.assertEqual(self.input.read_text(), "Primeira frase. Segunda frase.")

    def test_hardlinked_output_cannot_overwrite_ledger(self):
        self.out.hardlink_to(self.rp)
        before = self.rp.read_bytes()
        self.assertEqual(self.run_progress(), 2)
        self.assertEqual(self.rp.read_bytes(), before)

    def test_pdf_must_match_receipt_and_current_source(self):
        pdf, receipt = self.base / "capitulo.pdf", self.base / "receipt.json"
        pdf.write_bytes(b"pdf didatico")
        receipt.write_text(json.dumps({"pdf_sha256":progress.sha(pdf), "chapter_sha256":progress.sha(self.input), "pages":1,"problems":[],"built_at":"2026-01-01T00:00:00Z"}))
        extra = ["--pdf",str(pdf),"--pdf-receipt",str(receipt),"--pdf-source",str(self.input)]
        self.assertEqual(self.run_progress(extra), 0)
        self.assertIn("atualizado para a fonte registrada", self.out.read_text())
        pdf.write_bytes(b"pdf alterado")
        self.assertEqual(self.run_progress(), 0)
        self.assertIn("desatualizado ou com problemas", self.out.read_text())

    def test_log_result_not_promoted_to_scientific_approval(self):
        log = self.base / "tests.txt"
        log.write_text("Ran 7 tests in 0.01s\n\nOK\n")
        self.assertEqual(self.run_progress(["--test-log", str(log)]), 0)
        self.assertIn("7 testes passaram", self.out.read_text())
        self.assertIn("NÃO APROVADO", self.out.read_text())
        log.write_text("Ran 7 tests in 0.01s\n\nFAILED\n")
        self.assertEqual(self.run_progress(), 0)
        self.assertIn("log alterado", self.out.read_text())

    def test_gate_and_pending_refresh_registered_view(self):
        self.assertEqual(self.run_progress(), 0)
        self.out.write_text("vista antiga")
        with redirect_stdout(StringIO()):
            rc = audit.main(["gate","--input",str(self.input),"--manifest",str(self.mp),"--review",str(self.rp)])
        self.assertEqual(rc, 1)
        self.assertNotEqual(self.out.read_text(), "vista antiga")
        self.out.write_text("vista antiga")
        with redirect_stdout(StringIO()):
            rc = audit.main(["pending","--input",str(self.input),"--manifest",str(self.mp),"--review",str(self.rp),"--output",str(self.base/"pending.md")])
        self.assertEqual(rc, 0)
        self.assertNotEqual(self.out.read_text(), "vista antiga")

    def test_resume_preserves_roadmap_but_invalidates_activity(self):
        self.assertEqual(self.run_progress(["--roadmap","Depois: capítulo metodológico"]), 0)
        with redirect_stdout(StringIO()):
            rc = audit.main(["scan","--input",str(self.input),"--format","markdown","--resume-review",str(self.rp),
                             "--manifest",str(self.base/"manifest-v2.json"),"--review-template",str(self.base/"review-v2.json")])
        self.assertEqual(rc, 0)
        new = progress.load(self.base/"review-v2.json")
        self.assertEqual(new["progress"]["roadmap"], ["Depois: capítulo metodológico"])
        self.assertIn("revalidação", new["progress"]["activity"])
        self.assertIn("| Frases | 2 | 0 | 2 |", self.out.read_text())

    def test_blocked_checkpoint_also_refreshes_without_inventing_done(self):
        self.assertEqual(self.run_progress(), 0)
        anchors = self.base / 'anchors.json'
        anchors.write_text('[]')
        self.out.write_text('vista antiga')
        with redirect_stdout(StringIO()):
            rc = audit.main(['checkpoint','--input',str(self.input),'--manifest',str(self.mp),'--review',str(self.rp),
                             '--step','contract','--reason','Contrato ainda não preenchido, tentativa negativa.', '--anchors',str(anchors)])
        self.assertEqual(rc, 1)
        self.assertNotEqual(self.out.read_text(), 'vista antiga')
        self.assertTrue(all(s['status']=='UNKNOWN' for s in progress.load(self.rp)['workflow']['steps']))

    def test_missing_check_cannot_inflate_local_completion(self):
        sentence = next(u for u in self.manifest['units'] if u['kind']=='sentence')
        self.review['checks'] = [c for c in self.review['checks'] if not (c['unit']==sentence['id'] and c['criterion']=='F12')]
        for c in self.review['checks']:
            if c['unit']==sentence['id']:
                c.update(status='PASS',reason='Exame localizado informado.',anchors=[{'unit':sentence['id'],'quote':sentence['text']}])
        row=next(a for a in self.review['attribution_reviews'] if a['unit']==sentence['id'])
        row.update(status='PASS',claims=[{'status':'PASS'}])
        audit.write_json(self.rp,self.review)
        self.assertEqual(self.run_progress(),0)
        self.assertIn('| Frases | 2 | 0 | 2 |',self.out.read_text())

    def plan(self):
        return {'schema_version':1, 'id':'PLANO', 'goal':'Entregar o manuscrito',
                'scope':'Texto e fontes autorizadas', 'completion_criterion':'Gate atual e entrega conferidos',
                'updated_at':'2026-01-01T00:00:00+00:00', 'history':[],
                'packages':[{'id':'P1','title':'Confrontar fontes','depends_on':[], 'status':'PENDING',
                             'deliverable':'Confronto localizado','done_when':'Passagens verificadas',
                             'owner':'Agente','next_action':'Ler fonte identificada', 'evidence':[], 'blocker':''}]}

    def test_plan_import_preserves_scientific_state_and_basis(self):
        from workflow_integrity import STEPS, step_basis
        plan_path = self.base/'plano.json'
        plan_path.write_text(json.dumps(self.plan()))
        before = progress.load(self.rp)
        bases = {sid:step_basis(sid,self.manifest,before) for sid in STEPS}
        digest = audit.protocol_digest()
        self.assertEqual(self.run_progress(['--plan',str(plan_path)]),0)
        after = progress.load(self.rp)
        self.assertEqual({k:v for k,v in after.items() if k!='progress'},before)
        self.assertEqual({sid:step_basis(sid,self.manifest,after) for sid in STEPS},bases)
        self.assertEqual(audit.protocol_digest(),digest)
        self.assertLess(self.out.read_text().index('## Plano de execução'),self.out.read_text().index('## Etapas'))
        self.assertIn('restantes 1',self.out.read_text())

    def test_plan_update_does_not_approve_prose(self):
        plan_path = self.base/'plano.json'
        plan_path.write_text(json.dumps(self.plan()))
        self.assertEqual(self.run_progress(['--plan',str(plan_path)]),0)
        artifact = self.base/'consulta.txt'
        artifact.write_text('Consulta localizada realmente registrada.')
        self.assertEqual(self.run_progress(['--set-package','P1','--package-status','DONE',
                                          '--package-reason','A operação foi conferida, não o manuscrito inteiro.',
                                          '--package-evidence',str(artifact)]),0)
        self.assertIn('restantes 0',self.out.read_text())
        self.assertIn('NÃO APROVADO',self.out.read_text())
        self.assertIn('| Frases | 2 | 0 | 2 |',self.out.read_text())

    def test_invalid_plan_or_update_preserves_both_files(self):
        self.assertEqual(self.run_progress(),0)
        before_review,before_output=self.rp.read_bytes(),self.out.read_bytes()
        bad=self.plan();bad['packages'][0]['depends_on']=['ausente']
        p=self.base/'invalido.json';p.write_text(json.dumps(bad))
        self.assertEqual(self.run_progress(['--plan',str(p)]),2)
        self.assertEqual(self.rp.read_bytes(),before_review)
        self.assertEqual(self.out.read_bytes(),before_output)
        self.assertEqual(self.run_progress(['--package-status','DONE']),2)
        self.assertEqual(self.rp.read_bytes(),before_review)

    def test_resume_keeps_plan_without_transferring_scientific_approval(self):
        p=self.base/'plano.json';p.write_text(json.dumps(self.plan()))
        self.assertEqual(self.run_progress(['--plan',str(p)]),0)
        prior=copy.deepcopy(progress.load(self.rp)['progress']['execution_plan'])
        with redirect_stdout(StringIO()):
            rc=audit.main(['scan','--input',str(self.input),'--format','markdown','--resume-review',str(self.rp),
                           '--manifest',str(self.base/'novo.manifest.json'),'--review-template',str(self.base/'novo.review.json')])
        self.assertEqual(rc,0)
        after=progress.load(self.base/'novo.review.json')
        self.assertEqual(after['progress']['execution_plan'],prior)
        self.assertTrue(all(c['status']=='UNKNOWN' for c in after['checks']))


if __name__ == "__main__":
    unittest.main()
