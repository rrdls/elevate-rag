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

type Scenario = { name: string; question: string; lexical: [string, number][]; dense: [string, number][]; evidence: string[] };

export const scenarios: Scenario[] = [
  {
    name: 'Política de retry completa',
    question: 'Qual é a política de retry do Payment Service, incluindo intervalo e exceções?',
    lexical: [['D3',12.5],['D7',10.2],['D1',8.7],['D8',6.2],['D2',5.9],['D4',1.3]],
    dense: [['D1',.93],['D2',.91],['D7',.89],['D3',.87],['D8',.72],['D4',.63],['D5',.43],['D6',.4]],
    evidence: ['D1','D2','D3'],
  },
  {
    name: 'Código de erro PAY-042',
    question: 'O que significa o erro PAY-042?',
    lexical: [['D5',12.5],['D6',2.4]],
    dense: [['D6',.94],['D5',.92],['D4',.43],['D1',.31],['D3',.30],['D2',.28],['D7',.25],['D8',.22]],
    evidence: ['D5'],
  },
  {
    name: 'Pergunta em linguagem natural',
    question: 'Quantas vezes uma operação de pagamento pode ser repetida?',
    lexical: [['D3',3.8],['D7',3.4],['D1',2.1],['D8',.9]],
    dense: [['D1',.93],['D7',.90],['D2',.87],['D8',.83],['D3',.79],['D4',.65],['D5',.42],['D6',.4]],
    evidence: ['D1'],
  },
];
