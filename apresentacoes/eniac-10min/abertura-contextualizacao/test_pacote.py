"""Verificações executáveis da entrega, não um substituto da revisão científica."""
import json
import subprocess
import unittest
from pathlib import Path

BASE = Path(__file__).resolve().parent
ROOT = BASE.parents[2]
AUDITOR = ROOT / '.agents/skills/write-scientific-text/scripts/audit_text.py'


class AberturaENIAC(unittest.TestCase):
    def test_13_originais_preservados_no_estado_vivo(self):
        result = subprocess.run(['node', str(BASE / 'operar-abertura.mjs'), 'verify'], capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        receipt = json.loads(result.stdout)
        self.assertEqual(receipt['pageCount'], 14)
        self.assertEqual(len(receipt['checks']), 13)

    def test_gates_atuais_de_texto_e_objeto(self):
        for suffix, filename in [('texto', 'NOVA-ABERTURA.md'), ('objeto', 'OBJETO-ABERTURA.md')]:
            result = subprocess.run(['python', str(AUDITOR), 'gate', '--input', str(BASE / filename), '--manifest', str(BASE / f'manifest-{suffix}.json'), '--review', str(BASE / f'review-{suffix}.json'), '--report', str(BASE / f'gate-{suffix}.json')], capture_output=True, text=True)
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            self.assertEqual(json.loads((BASE / f'gate-{suffix}.json').read_text())['state'], 'ACCEPTED')

    def test_roteiro_exportacoes_navegacao_e_ponteiro(self):
        result = subprocess.run(['node', str(BASE / 'verificar-pacote.mjs')], capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertTrue(all(json.loads(result.stdout)['requirements'].values()))


if __name__ == '__main__':
    unittest.main(verbosity=2)
