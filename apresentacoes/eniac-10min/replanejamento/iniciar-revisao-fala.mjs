import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = process.cwd();
const base = path.join(root, 'apresentacoes/eniac-10min/replanejamento');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const hash = p => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const filename = path.join(base, 'review-fala-v2.json');
const review = read(filename);
if (review.checks.some(c => c.status !== 'UNKNOWN')) throw new Error('Não sobrescrever julgamentos executados.');
const previous = read(path.join(root, 'apresentacoes/eniac-10min/validacao/review-v4.json'));
const representation = read(path.join(base, 'fontes-representacao.json'));
review.contract = structuredClone(previous.contract);
review.contract.purpose = 'Conferir exclusivamente o texto integral para estudo e fala da apresentação ENIAC em onze slides e nove minutos-alvo, com um minuto de margem; não aprovar imagens, slides, notas do aplicativo ou exportações futuras.';
review.contract.audience = 'Cientistas da computação participantes do ENIAC, sem conhecimento presumido de Engenharia Civil nem leitura prévia do artigo ou da dissertação';
review.contract.reader_context.explanation_policy = 'Fala de artigo em dez minutos: explicar conceitos civis antes de depender deles e reconstruir os mecanismos centrais com o mesmo exemplo; distinguir esquema, construção documental, registros, navegação e comparação. Não alegar reprodução integral do ambiente histórico.';
review.contract.permitted_sources[1] = 'Dissertação atual: introdução e capítulos C4–C8, fontes primárias locais pertinentes, fundamentação atual quando necessária';
review.contract.excluded_sources[1] = 'Planos anteriores como fonte científica; versões anteriores da apresentação como evidência de execução ou de resultado';
review.profile_overrides = {audience:review.contract.audience, reader_context:structuredClone(review.contract.reader_context)};
const keep = new Set(['ARTICLE','PIPELINE','GRAPHDB','BASELINE','QDRANT_CODE','EVAL','C6','C7','AUTHOR1','AUTHOR2','NUMERIC','M_ONT','M_GRAPH','M_IBGE','M_CAIXA89714','M_CAIXA89800','M_CAIXA89848','M_CAIXAIDENT','M_NORMAL','M_IBGE_META','M_CAIXA','M_CAIXA_META','M_BIB_METODO','M_QWEN','E_QWEN','M_FEM','E_FEM','M_QHY','E_QHY','BIB','AL']);
review.sources = [...previous.sources.filter(s => keep.has(s.id)), ...representation.sources];
for (const [id,relative] of [
  ['C4','dissertacao-nova-versao-template-ufsc/textos/grafo-sinapi.tex'],
  ['C5','dissertacao-nova-versao-template-ufsc/textos/metodo-vinculacao.tex'],
  ['CONSTRUCTION','src/sinapi_extract_taxonomy_deprecated/generate_composicao_v2_pipeline.py'],
  ['ENRICHMENT','src/sinapi_extract_taxonomy_deprecated/enrich_composicao_v2_codes.py'],
  ['HISTORIC_BUILDER','dissertacao-nova-versao-template-ufsc/validacao/grafo-sinapi/builder-historico.py']
]) review.sources.push({id,path:path.join(root,relative),sha256:hash(path.join(root,relative)),role:'evidence'});
for (const source of review.sources) if(hash(source.path)!==source.sha256) throw new Error(`Fonte alterada, reexaminar: ${source.id}`);
review.references = [...previous.references, ...representation.references];
review.reviewer = {id:'/root',kind:'agent',independent:false};
review.progress = {activity:'Roteiro integral escrito; conferência por partes e integração ainda pendentes',next_action:'Revisar proposições, fontes, tempos e conexões; depois retomar criação nativa no Codex Slides',roadmap:[
  'Concluir replanejamento narrativo e visual com foco na representação SINAPI',
  'Salvar texto integral da fala, executar revisão científica e gate textual',
  'Preparar e verificar assets científicos e ilustração civil',
  'Retomar Codex Slides com template nativo e referências do piloto',
  'Conferir telas, notas, tempo e exportações da nova versão'
]};
fs.writeFileSync(filename,JSON.stringify(review,null,2)+'\n');
const references = '# Fontes externas utilizadas no roteiro\n\nAs marcas bibliográficas no texto são apoio de estudo, não instruções para leitura em voz alta. Os registros internos preservam a versão consultada e os trechos de apoio. Evidências de método e resultados próprios constam do registro de revisão, com código e dados, e não foram transformadas em citações de terceiros.\n\n'+review.references.map(r=>`## ${r.citation_key}\n\n\`\`\`bibtex\n${r.entry.quote}\n\`\`\``).join('\n\n')+'\n';
fs.writeFileSync(path.join(base,'FONTES-ROTEIRO.md'),references);
console.log(JSON.stringify({review:filename,sources:review.sources.length,references:review.references.length,checks:review.checks.length,document_sha256:review.document_sha256}));
