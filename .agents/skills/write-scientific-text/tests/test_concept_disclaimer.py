"""Casos sintéticos de dependência em ressalva; o gate não entende termos."""
import unittest
from test_audit_text import completed_fixture, fixture_gate


class DisclaimerDependencyTests(unittest.TestCase):
    def test_negative_disclaimer_does_not_override_failed_f12(self):
        text = ('Os números são ilustrativos, não embeddings observados.\n\n'
                'O conceito técnico é apresentado apenas depois desta ressalva.')
        manifest, review = completed_fixture(text)
        row = next(c for c in review['checks'] if c['unit'] == 'F0001' and c['criterion'] == 'F12')
        row.update(status='FAIL',
                   reason='Neste caso sintético, o público não conhece embedding e a ressalva utiliza o termo antes de sua definição; o estatuto ilustrativo não resolve a dependência.',
                   anchors=[{'unit': 'F0001', 'quote': 'não embeddings observados'}])
        self.assertEqual(fixture_gate(text, manifest, review)['state'], 'REJECTED')

    def test_unexamined_dependency_is_not_na(self):
        text = 'Os números são ilustrativos, não embeddings observados.'
        manifest, review = completed_fixture(text)
        row = next(c for c in review['checks'] if c['unit'] == 'F0001' and c['criterion'] == 'F12')
        row.update(status='UNKNOWN',
                   reason='A definição anterior necessária ao público não foi localizada neste caso; a ausência de evidência não é não aplicação.',
                   anchors=[{'unit': 'F0001', 'quote': 'embeddings'}])
        self.assertEqual(fixture_gate(text, manifest, review)['state'], 'REJECTED')


if __name__ == '__main__':
    unittest.main()
