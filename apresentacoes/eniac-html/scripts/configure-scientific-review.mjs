import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repo = path.resolve(root, '../..');
const file = path.join(root, 'validacao/cientifica/review-v1.json');
const r = JSON.parse(fs.readFileSync(file, 'utf8'));
const readerContext = JSON.parse(fs.readFileSync(path.join(repo, 'perfil-escrita.json'))).reader_context;
r.contract = { ...r.contract,
  operation: 'draft', audience: 'Pesquisadores de Ciência da Computação em apresentação de congresso ENIAC',
  purpose: 'Redigir e revisar o roteiro mestre ampliado e texto de tela para apresentação HTML do artigo ENIAC, sem limite de tempo, com aprofundamentos rastreados à dissertação e ao código.',
  reader_context: readerContext,
  permitted_sources: [
    'apresentacoes/eniac-html/planejamento/ROTEIRO-MESTRE.md',
    'artefatos-artigo/template-latex/sbc-template.tex',
    'artefatos-artigo/template-latex/sbc-template.bib',
    'apresentacoes/eniac-10min/abertura-contextualizacao/ROTEIRO-FALA-COM-CONTEXTO.md',
    'apresentacoes/eniac-html/planejamento/parecer-cobertura-artigo.md',
    'apresentacoes/eniac-html/planejamento/parecer-mecanismos-codigo.md',
    'apresentacoes/eniac-html/planejamento/parecer-numeros-publicados.json',
    'dissertacao-nova-versao-template-ufsc/textos/grafo-sinapi.tex',
    'dissertacao-nova-versao-template-ufsc/textos/metodo-vinculacao.tex',
    'dissertacao-nova-versao-template-ufsc/textos/referencial-teorico.tex',
    'dissertacao-nova-versao-template-ufsc/textos/avaliacao-experimental.tex',
    'src/chain_kg/pipeline.py', 'src/chain_kg/graphdb_store.py', 'src/chain_kg/ontology/base.ttl',
    'src/semantic_baseline/pipeline.py', 'src/sinapi/qdrant_simple.py', 'src/evaluation_kg/evaluator.py',
  ].map(p => path.join(repo, p)),
  excluded_sources: ['Resultados não publicados da dissertação não podem ser apresentados como resultados do artigo; credenciais e arquivos de ambiente estão fora de escopo.'],
};
r.profile_overrides = { audience: r.contract.audience, reader_context: readerContext };
r.reviewer = { id: '/root', kind: 'agent', independent: false };
fs.writeFileSync(file, JSON.stringify(r, null, 2) + '\n');
const anchors = [{ unit: 'H0001', quote: 'Roteiro mestre — ENIAC em HTML' }];
fs.writeFileSync(path.join(root, 'validacao/cientifica/anchors-contract.json'), JSON.stringify(anchors, null, 2) + '\n');
console.log('Contrato/perfil configurados; julgamentos científicos continuam UNKNOWN.');
