import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const input = path.join(root, 'planejamento/ROTEIRO-MESTRE.md');
const text = fs.readFileSync(input, 'utf8');
const kinds = ['cover','profile','budget','pipe','building-section','entity','question','related-cost','related-graph','architecture','ontology','instance','document-tree','construction','scope','input','routing','family','attributes','retrieval','disambiguation','worked-flow','indexing','representations','lexical-mechanism','fusion','dataset','gold','protocol','metrics','f1','hit-chart','recall-chart','stage-table','attribute-table','tokens','noanswers','trace','limitations','future','closing','cover','references','references','references','references'];
const accents = ['Construction Cost Items','Ramos','orçamento','serviço','condições diferentes','catálogo','contribuições','custos','qual tarefa?','conectadas','o que será consultado','grafo','documentação','entidades e relações','avaliado','entrada','cada decisão','distintos','quatro atributos','pontuar coincidências','verificação','exemplo','metadados','similaridade','pesos','desambiguar','benchmark','códigos aceitáveis','K','selecioná-lo','conjuntos de decisões','seis pares observados','lista candidata','roteamento','subconjuntos diferentes','caminho completo','rejeição correta','se perde','não demonstra','investigações','evidência'];
// A única adição à sequência anterior; conservar os metadados das outras telas.
kinds.splice(15, 0, 'pipeline-overview');
accents.splice(15, 0, 'fluxo completo');
kinds.splice(23, 0, 'baseline-overview');
accents.splice(23, 0, 'busca híbrida à seleção');
// Divisões didáticas da v14; o conteúdo dos dois diagramas gerais permanece intacto.
function insertAfter(kind, additions) {
  const index = kinds.indexOf(kind) + 1;
  kinds.splice(index, 0, ...additions.map(([key]) => key));
  accents.splice(index, 0, ...additions.map(([, accent]) => accent));
}
insertAfter('construction', [['construction-example', 'às triplas']]);
insertAfter('retrieval', [['candidate-merge', 'lista candidata']]);
insertAfter('indexing', [['embedding-encoding', 'embedding']]);
insertAfter('lexical-mechanism', [['lexical-weight', 'peso documental'], ['lexical-idf', 'pontuação']]);
insertAfter('protocol', [['protocol-rules', 'comparação']]);
const tokenIndex = kinds.indexOf('tokens');
const tokenKind = kinds.splice(tokenIndex, 1)[0];
const tokenAccent = accents.splice(tokenIndex, 1)[0];
const afterTrace = kinds.indexOf('trace') + 1;
kinds.splice(afterTrace, 0, tokenKind);
accents.splice(afterTrace, 0, tokenAccent);
accents[kinds.indexOf('lexical-mechanism')] = 'termos';
kinds[kinds.indexOf('entity')] = 'linking-motivation';
accents[kinds.indexOf('linking-motivation')] = 'catálogo SINAPI';
for (const [kind,accent] of Object.entries({metrics:'recuperação e seleção',dataset:'projetos públicos',protocol:'avaliação experimental','recall-chart':'Candidate Recall@k','stage-table':'por etapa','attribute-table':'atributos: F1',noanswers:'finais vazias',trace:'descarte do alvo',tokens:'chamadas e tokens'})) accents[kinds.indexOf(kind)] = accent;
function formalSection(kind, fallback) {
  if (kind === 'pipeline-overview') return 'PROPOSTA · VISÃO GERAL';
  if (['architecture','ontology','instance','document-tree','construction','construction-example','scope'].includes(kind)) return 'PROPOSTA · 01 CONSTRUÇÃO DO GRAFO';
  if (['input','routing','family','attributes','retrieval','candidate-merge','disambiguation','worked-flow'].includes(kind)) return 'PROPOSTA · 02 ENTITY LINKING';
  if (['baseline-overview','indexing','embedding-encoding','representations','lexical-mechanism','lexical-weight','lexical-idf','fusion'].includes(kind)) return 'ABORDAGEM DE COMPARAÇÃO';
  if (['dataset','gold','protocol','protocol-rules','metrics','f1'].includes(kind)) return 'AVALIAÇÃO EXPERIMENTAL';
  if (['hit-chart','recall-chart','stage-table','attribute-table','noanswers','trace','tokens'].includes(kind)) return 'RESULTADOS E DIAGNÓSTICOS';
  if (kind === 'limitations') return 'LIMITAÇÕES';
  if (kind === 'future') return 'TRABALHOS FUTUROS';
  if (kind === 'closing') return 'CONCLUSÕES';
  return fallback;
}
const matches = [...text.matchAll(/^## Slide (\d+) — (.+)\n([\s\S]*?)(?=^## Slide |$(?![\s\S]))/gm)];
if (matches.length !== kinds.length) throw Error(`Esperadas ${kinds.length} telas planejadas; encontradas ${matches.length}.`);
const slides = matches.map((m, i) => {
  if (Number(m[1]) !== i + 1) throw Error(`Numeração fora de ordem na tela ${i + 1}`);
  const parts = /### Tela\n\n([\s\S]*?)\n### Fala\n\n([\s\S]*)/.exec(m[3]);
  if (!parts) throw Error(`Faltam texto de tela/fala na ${i + 1}`);
  const lines = parts[1].split('\n').filter(l => l.startsWith('- ')).map(l => l.slice(2));
  if (!lines.length || !parts[2].trim()) throw Error(`Tela ou fala vazia na ${i + 1}`);
  const section = i < 2 ? 'ARTIGO · ENIAC' : i < 7 ? 'CONTEXTO E PROBLEMA' : i < 9 ? 'TRABALHOS RELACIONADOS' : i < kinds.indexOf('pipeline-overview') ? 'REPRESENTAÇÃO SINAPI' : i < kinds.indexOf('baseline-overview') ? 'VINCULAÇÃO GUIADA PELO GRAFO' : i < kinds.indexOf('dataset') ? 'COMPARADOR HÍBRIDO' : i < kinds.indexOf('hit-chart') ? 'AVALIAÇÃO EXPERIMENTAL' : i < kinds.indexOf('limitations') ? 'RESULTADOS E DIAGNÓSTICOS' : i < kinds.lastIndexOf('cover') ? 'SÍNTESE E ALCANCE' : 'REFERÊNCIAS';
  return { id: i + 1, kind: kinds[i], section: kinds[i] === 'cover' ? 'ARTIGO · ENIAC' : formalSection(kinds[i], section), title: m[2], accent: kinds[i] === 'cover' ? accents[0] : accents[i] ?? '', lines, notes: parts[2].trim() };
});
const returnCover = slides.at(-5);
if (returnCover.kind !== 'cover' || JSON.stringify([slides[0].title,slides[0].lines]) !== JSON.stringify([returnCover.title,returnCover.lines])) throw Error('A capa de retorno deve conservar o mesmo título e texto de tela da abertura.');
const article = fs.readFileSync(path.resolve(root, '../../artefatos-artigo/template-latex/sbc-template.tex'), 'utf8');
const tableBlocks = [...article.matchAll(/\\begin\{tabular\}[^\n]*\n([\s\S]*?)\\end\{tabular\}/g)].map(m => m[1]);
if (tableBlocks.length !== 3) throw Error('Artigo deve fornecer as três tabelas publicadas.');
const modelNames = { 'gpt-5.4-nano': 'GPT-5.4 nano', 'gemini-3.1-flash-lite': 'Gemini 3.1 Flash Lite' };
const rows = block => [...block.matchAll(/\\texttt\{([^}]+)\}\s*&\s*(\d+)\s*&([^\n]+)/g)].map(m => ({ model: modelNames[m[1]], k: Number(m[2]), values: m[3].replace(/\\\\.*$/, '').split('&').map(s => s.trim()) }));
const performance = rows(tableBlocks[0]).map(r => ({ model: r.model, k: r.k, graphHit: Number(r.values[0]), hybridHit: Number(r.values[1]), delta: Number(r.values[2]), graphRecall: Number(r.values[3]), hybridRecall: Number(r.values[4]) }));
const tokens = rows(tableBlocks[2]).map(r => ({ model: r.model, k: r.k, hybridTokens: r.values[0], graphTokens: r.values[1], ratio: Number(r.values[2]), delta: Number(r.values[3]) }));
if (performance.length !== 6 || tokens.length !== 6) throw Error('Devem existir seis pares de condições em cada tabela comparativa.');
for (const r of performance) if ([r.graphHit, r.hybridHit, r.delta, r.graphRecall, r.hybridRecall].some(x => !Number.isFinite(x))) throw Error('Valor não numérico na Tabela 1.');
const out = path.join(root, 'src/content');
fs.writeFileSync(path.join(out, 'deck.json'), JSON.stringify(slides, null, 2) + '\n');
fs.writeFileSync(path.join(out, 'results.json'), JSON.stringify({ article_sha256: createHash('sha256').update(article).digest('hex'), N: 354, performance, tokens }, null, 2) + '\n');
const hashFile = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
fs.writeFileSync(path.join(root, 'validacao/compilacao-conteudo.json'), JSON.stringify({ compiled_at: new Date().toISOString(), source: 'planejamento/ROTEIRO-MESTRE.md', source_sha256: hashFile(input), compiler: { path: 'scripts/compile-deck.mjs', sha256: hashFile(fileURLToPath(import.meta.url)) }, article: { path: '../../artefatos-artigo/template-latex/sbc-template.tex', sha256: createHash('sha256').update(article).digest('hex') }, output_files: ['deck.json','results.json'].map(name => ({ path: `src/content/${name}`, sha256: hashFile(path.join(out,name)) })), slides: slides.length, state: 'DRAFT_NOT_SCIENTIFICALLY_APPROVED', note: 'Compilação de formato, não aprovação do conteúdo.' }, null, 2) + '\n');
console.log(`${slides.length} telas compiladas com fala e texto; dados comparativos lidos diretamente das tabelas do artigo.`);
