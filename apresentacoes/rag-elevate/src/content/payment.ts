const chunks = [
  ['D1', 'Política de tentativas', 'São permitidas até 3 tentativas em caso de falhas transitórias.'],
  ['D2', 'Intervalo entre tentativas', 'O intervalo entre tentativas é de 2 segundos.'],
  ['D3', 'Operações de estorno', 'Operações de estorno não possuem retry automático.'],
  ['D4', 'Timeout', 'O timeout é de 5 segundos.'],
  ['D5', 'Código de erro PAY-042', 'O erro PAY-042 indica falha de autenticação no provedor.'],
  ['D6', 'Código de erro PAY-043', 'O erro PAY-043 indica credencial expirada no provedor.'],
  ['D7', 'Política antiga de retry', 'Retry de até 5 tentativas.'],
  ['D8', 'Política de retry do Inventory Service', 'Retry de até 4 tentativas.'],
];

export const corpus = chunks.map(([id, title, text]) => ({
  id, title, text,
  service: id === 'D8' ? 'Inventory Service' : 'Payment Service',
  version: id === 'D7' ? '1.0' : '2.1',
}));

export const byId = new Map(corpus.map(chunk => [chunk.id, chunk]));

export function fuse(rankings: string[][], constant = 60) {
  const scores = new Map<string, number>();
  for (const ranking of rankings) {
    ranking.forEach((id, index) => scores.set(id, (scores.get(id) ?? 0) + 1 / (constant + index + 1)));
  }
  return [...scores].sort(([a, scoreA], [b, scoreB]) => scoreB - scoreA || a.localeCompare(b));
}

export const retryRankings = [
  ['D3', 'D7', 'D1', 'D8'],
  ['D1', 'D2', 'D7', 'D3'],
];

export const scenarios = [
  {
    name: 'Política de retry completa',
    question: 'Qual é a política de retry do Payment Service, incluindo intervalo e exceções?',
    lexical: ['D7', 'D1', 'D8', 'D2', 'D3', 'D4', 'D5', 'D6'],
    dense: ['D3', 'D1', 'D2', 'D7', 'D8', 'D4', 'D5', 'D6'],
    evidence: ['D1', 'D2', 'D3'],
  },
  {
    name: 'Código PAY-042',
    question: 'O que significa o erro PAY-042?',
    lexical: ['D5', 'D6', 'D4', 'D1', 'D2', 'D3', 'D7', 'D8'],
    dense: ['D6', 'D5', 'D4', 'D1', 'D3', 'D2', 'D7', 'D8'],
    evidence: ['D5'],
  },
  {
    name: 'Pergunta em linguagem natural',
    question: 'Quantas vezes um pagamento pode ser repetido?',
    lexical: ['D7', 'D2', 'D8', 'D1', 'D3', 'D4', 'D5', 'D6'],
    dense: ['D1', 'D2', 'D7', 'D3', 'D8', 'D4', 'D5', 'D6'],
    evidence: ['D1'],
  },
];
