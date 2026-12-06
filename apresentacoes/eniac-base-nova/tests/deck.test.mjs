import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';

const slides = JSON.parse(fs.readFileSync(new URL('../src/content/deck.json', import.meta.url)));
const data = JSON.parse(fs.readFileSync(new URL('../src/content/results.json', import.meta.url)));
const attributeExample = JSON.parse(fs.readFileSync(new URL('../src/content/attribute-example.json', import.meta.url)));

test('Perfil ENIAC: vínculo CERTI informado pelo autor, preservando a completa e sincronizando falas', () => {
  const view = fs.readFileSync(new URL('../src/SlideView.tsx', import.meta.url), 'utf8');
  assert.match(view, /compact && <div className="profile-affiliation profile-employment"/);
  assert.match(view, /Pesquisador de Engenharia e Tecnologia<br \/><strong>Fundação CERTI<\/strong>/);
  const compact = JSON.parse(fs.readFileSync(new URL('../compacta/deck.json', import.meta.url)));
  assert.match(compact[1].notes, /pesquisador de Engenharia e Tecnologia na Fundação CERTI/);
  const oral = fs.readFileSync(new URL('../compacta/ROTEIRO-ORAL-SEM-LIMITE.md', import.meta.url), 'utf8');
  assert.match(oral.split('## 02 — Renato Ramos')[1].split('## 03')[0], /pesquisador de Engenharia e Tecnologia na Fundação CERTI/);
  assert.doesNotMatch(slides[1].notes, /CERTI/);
});

test('Dados: origens agrupadas antes do conjunto agregado; 332 códigos vinculados às 354 descrições', () => {
  const renderer=fs.readFileSync(new URL('../src/SlideBodyMore.tsx',import.meta.url),'utf8').split("case 'dataset':")[1].split("case 'gold':")[0];
  assert.match(renderer,/className="dataset-origins"/);
  assert.match(renderer,/className="dataset-aggregate"/);
  assert.doesNotMatch(renderer,/dataset-gather/);
  assert.match(renderer,/Conjunto agregado dos 3 projetos/);
  assert.ok(renderer.indexOf('<strong>813</strong>')<renderer.indexOf('<strong>683</strong>'));
  assert.ok(renderer.indexOf('<strong>683</strong>')<renderer.indexOf('<strong>354</strong>'));
  assert.match(renderer,/className="dataset-stage dataset-evaluated"><strong>354<\/strong><div><span>descrições avaliadas<\/span><p>\{l\[4\]\}<\/p>/);
  assert.ok(slides.find(s=>s.kind==='dataset').lines[4].includes('332 códigos-alvo distintos'));
});

test('LLM: balão de texto consistente, sem estrelas; diagramas gerais continuam protegidos pelo teste próprio', () => {
  for(const file of ['src/LinkingMotivation.tsx','src/SlideBody.tsx']) {
    const source=fs.readFileSync(new URL(`../${file}`,import.meta.url),'utf8');
    assert.match(source,/<MessageSquareText /);
    assert.doesNotMatch(source,/Sparkles/);
  }
});

test('Contexto: SINAPI e sua expansão aparecem no slide03 das duas versões, com a fala sincronizada', () => {
  const compact = JSON.parse(fs.readFileSync(new URL('../compacta/deck.json', import.meta.url)));
  const definition = 'SINAPI — Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil [IBGE, 2017].';
  for (const deck of [slides, compact]) {
    assert.equal(deck[2].kind, 'budget');
    assert.equal(deck[2].lines[3], definition);
    assert.match(deck[2].notes, /Usamos o SINAPI, Sistema Nacional de Pesquisa de Custos e Índices da Construção Civil \[IBGE, 2017\]/);
  }
  const renderer = fs.readFileSync(new URL('../src/SlideBody.tsx', import.meta.url), 'utf8');
  assert.match(renderer, /className="budget-catalogue" title=\{<>Catálogo de serviços<span className="budget-sinapi">\(SINAPI\)<\/span>/);
  assert.match(renderer, /className="budget-captions"/);
});

test('Restrição do autor: diagramas protegidos; somente ENIAC pode trazer modelos nas caixas da baseline', () => {
  const hash = value => createHash('sha256').update(value).digest('hex');
  const diagrams = fs.readFileSync(new URL('../src/diagrams.tsx', import.meta.url), 'utf8');
  // Duas únicas mudanças autorizadas:20px à direita do primeiro bloco offline
  // da ENIAC e encurtamento correspondente da sua seta, sem tocar a completa.
  const priorDiagrams=diagrams
    .replace('{ x: 0, w: models ? 400 : 380, Icon: FileText, labels: [l[1], l[2]] }','{ x: 0, w: 380, Icon: FileText, labels: [l[1], l[2]] }')
    .replace("<path d={models ? 'M406 106H466' : 'M386 106H466'} />",'<path d="M386 106H466" />');
  assert.equal(hash(priorDiagrams), 'b7d2fb4a6e10eb2a205fc82a4356b3982dac3b0c5d949430c83bcfc74a4e65c5');
  assert.match(diagrams,/w: models \? 400 : 380/);
  assert.match(diagrams,/models \? 'M406 106H466' : 'M386 106H466'/);
  assert.equal(hash(diagrams.slice(diagrams.indexOf('export function PipelineOverview'))), '604683bebb3d3e5e67bdc8b140d7951392215c1102cdce15af0ddfa5c7c1f030');
  const body = fs.readFileSync(new URL('../src/SlideBody.tsx', import.meta.url), 'utf8');
  assert.match(body, /!compact && <div className="baseline-models"/);
  assert.match(body, /models=\{compact \? baselineModels.models : undefined\}/);
  for (const [kind, expected] of Object.entries({
    'pipeline-overview': 'f42b785fda4e955ce92c909f66798d8eff5993be745fa5164f9dfc48cee184ee',
    'baseline-overview': 'd396db5e8bd4f2d7f81e372bbb9d01be9787776986a0f5e6e1dbb411d0c6a53c',
  })) {
    const s=slides.find(slide=>slide.kind===kind);
    const paragraphs=s.notes.split('\n\n');
    const originalNotes=kind==='baseline-overview'?paragraphs[0]:s.notes;
    assert.equal(hash(JSON.stringify([s.title,s.lines,originalNotes])),expected,kind);
    if(kind==='baseline-overview') {
      const models=JSON.parse(fs.readFileSync(new URL('../src/content/baseline-models.json',import.meta.url)));
      assert.deepEqual(paragraphs.slice(1),[models.notes]);
    }
  }
});

test('Detalhamentos: exemplos mantêm estatuto didático e unidades explícitas', () => {
  const merge = slides.find(s=>s.kind==='candidate-merge');
  assert.match(merge.notes,/não são códigos SINAPI nem uma condição experimental/);
  assert.match(merge.notes,/mesma quantidade de pares coincidentes/);
  assert.match(slides.find(s=>s.kind==='embedding-encoding').lines.join(' '),/EOS: marcador de fim/);
  assert.match(slides.find(s=>s.kind==='lexical-idf').notes,/não afirmamos que ele esteve ativo nos experimentos/);
  assert.match(slides.find(s=>s.kind==='f1').lines.join(' '),/ACABAMENTO = CROMADA, ACIONAMENTO = SENSOR DE PRESENÇA/);
  assert.equal(2*2.2/(2+1.2),1.375);
  assert.equal(Math.log10(100/10),1);
  assert.equal(Math.log10(100/100),0);
});

test('Exemplo enriquecido: quatro pares explícitos e três registros reais do mesmo ramo RDF', () => {
  const ttl = fs.readFileSync(new URL(`../${attributeExample.source}`, import.meta.url), 'utf8');
  assert.equal(createHash('sha256').update(ttl).digest('hex'), attributeExample.source_sha256);
  assert.deepEqual(attributeExample.attributes.map(a => [a.key,a.value]), [
    ['ACABAMENTO','CROMADA'],['INSTALACAO','MESA'],['TIPO','LAVATORIO'],['ACIONAMENTO','SENSOR DE PRESENÇA'],
  ]);
  const blocks = [...ttl.matchAll(/<https:\/\/example\.org\/sinapi-kg\/resource\/servico\/SINAPI_CT_LOUCAS_E_METAIS\/\d+>\n[\s\S]*?\n\.\n/g)].map(m => m[0]);
  const slug = value => value.normalize('NFKD').replace(/\p{M}/gu,'').toUpperCase().replace(/[^A-Z0-9]+/g,'_').replace(/^_|_$/g,'');
  const sameBranch = blocks.filter(b => b.includes(`kg:COMPONENTE <${attributeExample.component_uri}>`));
  assert.ok(sameBranch.length > 3);
  for (const a of attributeExample.attributes) {
    assert.ok(attributeExample.description.toLowerCase().includes(a.evidence.toLowerCase()));
    for (const option of a.options) assert.ok(sameBranch.some(b => b.includes(`kg:${a.key} <https://example.org/sinapi-kg/resource/valor/${a.key}/${slug(option)}>`)), `${a.key}/${option} no ramo`);
  }
  for (const c of attributeExample.candidates) {
    const block = sameBranch.find(b => b.includes(`kg:codigoSinapi "${c.code}"`));
    assert.ok(block, `Serviço ${c.code} no mesmo ramo`);
    assert.match(block, /kg:classeSinapiCodigo "INHI"/);
    for (const [key,value] of Object.entries(c.attributes)) assert.ok(block.includes(`kg:${key} <https://example.org/sinapi-kg/resource/valor/${key}/${slug(value)}>`),`${c.code}/${key}`);
  }
});

test('Exemplo enriquecido: pontuação didática 4/3/3, sem promover coincidência a seleção final', () => {
  assert.deepEqual(attributeExample.candidates.map(c => [c.code,attributeExample.attributes.filter(a => c.attributes[a.key] === a.value).length]), [['100854',4],['106779',3],['106778',3]]);
  const extraction=slides.find(s=>s.kind==='attributes'), scoring=slides.find(s=>s.kind==='retrieval');
  assert.match(extraction.notes,/não uma resposta observada do modelo/);
  assert.match(extraction.notes,/Não preenchemos uma aplicação PCD/);
  assert.match(scoring.notes,/não é o ranking integral/);
  assert.match(scoring.notes,/não exige coincidência de todos os pares/);
  assert.match(slides.find(s=>s.kind==='candidate-merge').notes,/retomamos a torneira/);
  assert.equal(slides[19].kind,'family'); assert.equal(slides[23].kind,'disambiguation');
});
test('Torneira: documentação e consulta são distintas; imagem aprovada e quatro pares mantêm a sequência', () => {
  const compact=JSON.parse(fs.readFileSync(new URL('../compacta/deck.json',import.meta.url)));
  assert.equal(compact[3].kind,'faucet-context');
  for(const sourceId of [5,13,21,22]) {
    const s=compact.find(s=>s.sourceId===sourceId); assert.ok(s);
    assert.doesNotMatch(JSON.stringify(s),/luminária|10378[467]|100 MM/i);
  }
  assert.match(compact.find(s=>s.sourceId===13).notes,/construímos o grafo a partir do caderno; depois interpretamos a descrição/);
  assert.match(compact.find(s=>s.sourceId===21).notes,/não para reconstruir o caderno/);
  assert.equal(attributeExample.candidates[2].attributes.APLICACAO,'PCD');
  assert.ok(!attributeExample.attributes.some(a=>a.key==='APLICACAO'));
  assert.ok(fs.existsSync(new URL('../public/previas-exemplos-kg/01-torneira-v2-setas.png',import.meta.url)));
  const renderer=fs.readFileSync(new URL('../src/FaucetExample.tsx',import.meta.url),'utf8');
  assert.match(renderer,/SENSOR DE/);assert.match(renderer,/faucet-document-object/);
  assert.doesNotMatch(renderer,/100 MM|CAMINHO ATIVO/);
});
test('Contexto da torneira: descrição igual à extração, quatro destaques e chamadas preservadas', () => {
  const compact=JSON.parse(fs.readFileSync(new URL('../compacta/deck.json',import.meta.url)));
  assert.equal(compact[3].lines[0],'Torneira cromada, de mesa, para lavatório, com sensor de presença.');
  assert.doesNotMatch(compact[3].notes,/omite o acionamento/);
  assert.match(compact[3].notes,/com sensor de presença/);
  const renderer=fs.readFileSync(new URL('../src/FaucetExample.tsx',import.meta.url),'utf8');
  const context=renderer.slice(renderer.indexOf('export function FaucetContext'),renderer.indexOf('function FaucetFactorTree'));
  assert.match(context,/ContextFaucetArtwork/);
  assert.match(context,/faucet-input-description/);
  assert.match(context,/cromada\|mesa\|lavatório\|sensor de presença/);
  assert.doesNotMatch(context,/faucet-unspecified/);
  assert.doesNotMatch(context,/className="notice/);
  assert.match(renderer,/text:\['Sensor de','presença'\]/);
  assert.match(renderer,/text:\['Cromada'\]/);
  assert.match(renderer,/text:\['De mesa'\]/);
  assert.match(renderer,/fontSize="24"/);
  assert.ok(fs.existsSync(new URL('../public/previas-exemplos-kg/01-torneira-v3-sem-anotacoes.png',import.meta.url)));
});
test('Métricas ENIAC preparam resultados, separam gabarito e preservam a completa', () => {
  const compact=JSON.parse(fs.readFileSync(new URL('../compacta/deck.json',import.meta.url)));
  const metric=compact.find(s=>s.kind==='metrics');
  assert.equal(metric.sourceId,38);
  assert.equal(metric.title,'Métricas da avaliação');
  assert.deepEqual(metric.lines.slice(0,2),[
    'Candidate Recall@k: ao menos um código aceitável entre até k candidatos.',
    'Hit@3: ao menos um código aceitável entre até três serviços finais.',
  ]);
  assert.deepEqual(metric.lines.slice(5),[
    'Hit de roteamento: grupo, caderno e componente: ao menos um rótulo compatível em cada etapa.',
    'F1 de classes e pares de atributos: média harmônica de precisão e revocação [Manning et al., 2008].',
    'Saídas vazias: descrições sem código final.',
    'Chamadas: média por descrição.',
    'Tokens: média por descrição, em milhares.',
    'Razão: tokens da proposta ÷ tokens do híbrido.',
  ]);
  assert.match(metric.notes,/O gabarito só entra na avaliação/);
  assert.equal(slides[37].title,'Métricas de recuperação e seleção');
  assert.equal(slides[37].lines.length,5);
  const renderer=fs.readFileSync(new URL('../src/EvaluationMetrics.tsx',import.meta.url),'utf8');
  assert.equal((renderer.match(/<ArrowRight\b/g)||[]).length,1);
  assert.match(renderer,/Referência do exemplo:/);
  assert.match(renderer,/só na avaliação/);
  assert.match(renderer,/EXEMPLO DIDÁTICO/);
  assert.match(renderer,/PROPOSTA/);
});
test('Exemplos opcionais da torneira preservam ontologia, diagramas e estatuto dos dados', () => {
  const compact=JSON.parse(fs.readFileSync(new URL('../compacta/deck.json',import.meta.url)));
  const plan=JSON.parse(fs.readFileSync(new URL('../compacta/roteiro.json',import.meta.url)));
  const walkthrough=JSON.parse(fs.readFileSync(new URL('../src/content/faucet-walkthrough.json',import.meta.url)));
  assert.deepEqual(compact.filter(s=>s.supplemental&&s.seconds===0).map(s=>[s.id,s.kind,s.seconds]),[[10,'faucet-tbox-abox',0],[12,'faucet-worked-example',0]]);
  assert.equal(compact[8].kind,'ontology');
  assert.deepEqual(compact[8].lines.slice(0,3),slides[10].lines.slice(0,3));
  assert.match(compact[8].lines[3],/Entrega: documentação técnica convertida/);
  assert.equal(compact[7].lines[16],'Grafo: expansão e recuperação via SPARQL.');
  assert.equal(compact.find(s=>s.kind==='attributes').title,'Extração de atributos da descrição');
  assert.match(compact.find(s=>s.kind==='faucet-worked-example').notes,/não uma execução histórica observada/);
  assert.equal(walkthrough.status,'DIDACTIC_LLM_CHOICES_WITH_VERIFIED_KG_VALUES_NOT_HISTORICAL_EXECUTION');
  assert.equal(walkthrough.description,compact[3].lines[0]);
  assert.equal(walkthrough.verified_retrieval.candidate_count_before_cut,12);
  assert.equal(walkthrough.verified_retrieval.highlighted_service,'100854');
  assert.equal(walkthrough.verified_retrieval.highlighted_score,4);
  assert.equal(walkthrough.rdf.sensor_predicate_type,'rdf:Property');
  const graph=fs.readFileSync(new URL('../../../src/sinapi_graphdb/kg/sinapi_kg.ttl',import.meta.url));
  assert.equal(createHash('sha256').update(graph).digest('hex'),walkthrough.source_sha256);
  const originals=plan.slides.filter(s=>!s.supplemental).flatMap(s=>[s.source,...(s.merge??[])]);
  assert.equal(new Set(originals).size,originals.length);
  assert.equal(plan.slides.filter(s=>s.supplemental).length,6);
});
test('Planilhas, gold e conclusão: transcrição real, remoção autorizada e agenda sincronizada', () => {
  const compact=JSON.parse(fs.readFileSync(new URL('../compacta/deck.json',import.meta.url)));
  const examples=JSON.parse(fs.readFileSync(new URL('../src/content/evaluation-examples.json',import.meta.url)));
  const chunks=fs.readFileSync(new URL('../../../data/consolidated/chunks/consolidated-all.jsonl',import.meta.url),'utf8').trim().split('\n').map(JSON.parse);
  for(const sheet of examples.spreadsheets) for(const row of sheet.rows) {
    const origin=chunks.flatMap(c=>c.project_sources).find(o=>o.project_name==='ubs-porte-1'&&o.csv_metadata?.source_file===sheet.file&&Number(o.csv_metadata?.source_row_index)===row.row);
    assert.ok(origin,`${sheet.file}:${row.row}`);
    assert.equal(origin.csv_metadata.descricao,row.description);assert.equal(origin.csv_metadata.item,row.item);
    assert.equal(Number(origin.csv_metadata.quantidade),row.quantity);assert.equal(origin.csv_metadata.unidade,row.unit);
  }
  const gold=JSON.parse(fs.readFileSync(new URL('../../../data/consolidated/gold/dataset_gold.json',import.meta.url))).find(x=>x.chunk_id===examples.gold.chunk_id);
  assert.equal(gold.gold_items.length,1);const g=gold.gold_items[0];
  assert.equal(chunks.find(c=>c.chunk_id===gold.chunk_id).text,examples.gold.text);
  assert.equal(g.gold_classification.classe_sinapi,examples.gold.classification.class);
  assert.equal(g.gold_classification.grupo_funcional_id,examples.gold.classification.group);
  assert.equal(g.gold_classification.caderno,examples.gold.classification.document);
  assert.deepEqual(g.gold_classification.componente_normalizado,[examples.gold.classification.component]);
  assert.deepEqual(g.gold_extraction,examples.gold.attributes);
  assert.deepEqual(g.gold_disambiguation.map(s=>s.code),examples.gold.services.map(s=>s.code));
  assert.equal(compact.some(s=>s.kind==='disambiguation'),false);
  assert.equal(compact.find(s=>s.kind==='retrieval').id,16);
  assert.equal(compact.find(s=>s.kind==='spreadsheet-examples').id,19);
  assert.equal(compact.find(s=>s.kind==='gold-record-example').id,21);
  assert.equal(compact.find(s=>s.kind==='study-conclusions').id,32);
  assert.equal(compact.find(s=>s.kind==='future').id,33);
  assert.doesNotMatch(compact.find(s=>s.kind==='future').lines.join(' '),/Aperfeiçoar normalização|pós-validação simbólica/);
  const oral=fs.readFileSync(new URL('../compacta/ROTEIRO-ORAL-SEM-LIMITE.md',import.meta.url),'utf8');
  assert.equal([...oral.matchAll(/^## \d{2} — /gm)].length,39);
  assert.doesNotMatch(oral.split('## 33 —')[1].split('## 34 —')[0],/normalização|pós-validação/);
  assert.match(compact.find(s=>s.kind==='study-conclusions').lines.join(' '),/96,61% contra 82,49%/);
});
test('Pedido de grafo/modelos/PDF: ordem e sinalizadores independentes de índices, notas e dados preservados', () => {
  const compact=JSON.parse(fs.readFileSync(new URL('../compacta/deck.json',import.meta.url)));
  const plan=JSON.parse(fs.readFileSync(new URL('../compacta/roteiro.json',import.meta.url)));
  assert.deepEqual(compact.filter(s=>s.hiddenInPdf).map(s=>[s.id,s.kind]),[[13,'document-tree'],[14,'construction'],[15,'attributes']]);
  assert.equal(compact.find(s=>s.kind==='scope').id+1,compact.find(s=>s.kind==='faucet-worked-example').id);
  assert.deepEqual(plan.slides.filter(s=>s.hiddenInPdf).map(s=>s.source),[13,14,21]);
  assert.equal(compact.filter(s=>!s.hiddenInPdf).length,36);
  assert.match(compact.find(s=>s.kind==='pipeline-overview').lines[3],/SINAPI \(RDF\).*GraphDB/);
  const models=compact.find(s=>s.kind==='model-configuration');
  assert.equal(models.id,22);
  assert.match(models.lines.join(' '),/reasoning_effort=low/);
  assert.match(models.lines.join(' '),/Janela de contexto.*não informados/);
  assert.match(compact.find(s=>s.kind==='scope').lines.join(' '),/2 classes SINAPI, 12 grupos funcionais e 500 componentes originais/);
  assert.match(compact.find(s=>s.kind==='retrieval').lines[7],/Corte estrito.*código textual/);
  assert.equal(compact.find(s=>s.kind==='trace').title,'Diagnóstico: dificuldades e local da perda');
  const ui=fs.readFileSync(new URL('../src/EvaluationExamples.tsx',import.meta.url),'utf8');
  assert.match(ui,/<th>Descrição \+ item<\/th>/);
  assert.doesNotMatch(ui,/<th>Item<\/th>/);
  assert.match(ui,/row\.description.*row\.item/);
});
test('Ponte antes da pergunta: termos preparados, esclarecimentos ENIAC e original da dissertação preservados', () => {
  const compact=JSON.parse(fs.readFileSync(new URL('../compacta/deck.json',import.meta.url)));
  const plan=JSON.parse(fs.readFileSync(new URL('../compacta/roteiro.json',import.meta.url)));
  const intro=fs.readFileSync(new URL('../../../dissertacao-nova-versao-template-ufsc/textos/introducao.tex',import.meta.url),'utf8');
  const question=intro.match(/A questão central[^\n]*\\textit\{([^}]+)\}/)[1];
  assert.equal(slides[5].kind,'linking-motivation');
  assert.equal(slides[6].lines[0],question);
  assert.equal(compact.length,39);
  assert.deepEqual(compact.slice(3,7).map(s=>s.kind),['faucet-context','linking-rationale','question','related-overview']);
  assert.equal(compact[5].lines[0], 'em que medida um método em etapas, combinando modelos de linguagem e um grafo de conhecimento, melhora a vinculação de descrições de serviços a itens do catálogo SINAPI, em comparação com recuperação híbrida (busca semântica e por termos) seguida de desambiguação por modelo de linguagem?');
  assert.equal(compact[5].lines[0].replace('do catálogo SINAPI', 'SINAPI').replace(' (busca semântica e por termos)', ''), question);
  assert.match(compact[5].notes, /similaridade semântica e correspondência de termos/);
  assert.match(compact[6].lines[0], /Classificação de descrições de serviços e extração de informações \[Gatto/);
  assert.doesNotMatch(compact.map(s => [s.notes, ...s.lines].join(' ')).join(' '), /descrições de custos/);
  assert.equal(compact[5].lines.length,4);
  assert.match(compact[4].notes,/vinculação de entidades/);
  assert.equal(compact[4].title,'Da linguagem ao conhecimento técnico');
  assert.equal(compact[4].lines[1],'Grandes modelos de linguagem (LLMs)');
  assert.match(compact[4].notes,/fornecemos opções do grafo/);
  assert.match(compact[4].notes,/não assegura compatibilidade/);
  assert.match(compact[4].notes,/alucinação \[Pan et al\., 2024\]/);
  const representationReferences=compact.find(s=>s.sourceId===53);
  assert.deepEqual(representationReferences.lines.slice(0,-1),slides[52].lines);
  assert.match(representationReferences.lines.at(-1),/PAN, S\..*2306\.08302v3/);
  assert.doesNotMatch(compact[4].notes,/semântica e termos|desambiguação/);
  assert.doesNotMatch(compact[4].lines.join(' '),/Qwen3|FastEmbed|recuperação híbrida/);
  assert.equal(compact.reduce((n,s)=>n+s.seconds,0),700);
  assert.equal(plan.transition_reserve_seconds,20);
  assert.equal(compact.find(s=>s.kind==='pipeline-overview').id,8);
  assert.equal(compact.find(s=>s.kind==='baseline-overview').id,17);
});
test('Organização ENIAC: visão geral antes da construção, duas fases, modelos e agradecimento sem apagar a completa', () => {
  const compact=JSON.parse(fs.readFileSync(new URL('../compacta/deck.json',import.meta.url)));
  assert.deepEqual(compact.slice(6,14).map(s=>s.kind),['related-overview','pipeline-overview','ontology','faucet-tbox-abox','scope','faucet-worked-example','document-tree','construction']);
  assert.ok(compact.filter(s=>['ontology','faucet-tbox-abox','document-tree','construction','scope'].includes(s.kind)).every(s=>s.section==='PROPOSTA · 01 CONSTRUÇÃO DO GRAFO'));
  assert.deepEqual(compact.slice(14,16).map(s=>s.kind),['attributes','retrieval']);
  assert.match(compact[4].lines[0],/Vinculação de entidades \(Entity Linking\)/);
  assert.match(compact.find(s=>s.kind==='protocol').lines[6],/^Entity Linking:/);
  assert.deepEqual(compact.slice(17,24).map(s=>s.kind),['dataset','spreadsheet-examples','gold','gold-record-example','model-configuration','protocol','metrics']);
  assert.ok(compact.slice(17,24).every(s=>s.section.startsWith('AVALIAÇÃO')));
  assert.ok(compact.slice(24,31).every(s=>s.section==='RESULTADOS E DIAGNÓSTICOS'));
  for(const id of [42,43,46,48]) assert.equal(compact.find(s=>s.sourceId===id).omitNotice,true);
  assert.equal(compact.some(s=>s.kind==='limitations'),false);
  assert.equal(slides.find(s=>s.kind==='limitations').id,47);
  assert.equal(compact.find(s=>s.sourceId===49&&!s.supplemental).kind,'thanks');
  assert.equal(slides[48].kind,'closing');
  assert.equal(slides[48].lines.length,6);
  assert.match(slides.find(s=>s.kind==='gold').lines[5],/354.*autor, engenheiro civil/);
  const models=JSON.parse(fs.readFileSync(new URL('../src/content/baseline-models.json',import.meta.url)));
  assert.deepEqual(models.models.map(m=>m.model),['qwen3-embedding:0.6b','Qdrant/bm25 · FastEmbed']);
  assert.match(compact.find(s=>s.kind==='baseline-overview').notes,/qwen3-embedding:0.6b/);
  assert.doesNotMatch(slides.find(s=>s.kind==='attributes').lines.join(' '),/limpeza de nulos/);
  const oral=fs.readFileSync(new URL('../compacta/ROTEIRO-ORAL-SEM-LIMITE.md',import.meta.url),'utf8');
  assert.deepEqual([...oral.matchAll(/^## \d{2} — (.+)$/gm)].map(m=>m[1]),compact.map(s=>s.title));
  assert.match(oral,/não substitui o roteiro cronometrado nem as notas abertas pela tecla N/);
});
test('R07/R13: roteiro, todas as falas e saídas correspondem à compilação atual', () => {
  const script = fs.readFileSync(new URL('../planejamento/ROTEIRO-MESTRE.md', import.meta.url),'utf8');
  const parts = [...script.matchAll(/^## Slide (\d+) — (.+)\n([\s\S]*?)(?=^## Slide |$(?![\s\S]))/gm)];
  assert.equal(parts.length,54);
  for (const [index,match] of parts.entries()) {
    const body = /### Tela\n\n([\s\S]*?)\n### Fala\n\n([\s\S]*)/.exec(match[3]);
    assert.ok(body);
    assert.equal(slides[index].title, match[2]);
    assert.equal(slides[index].notes, body[2].trim(), `Fala integral ${index+1}`);
    assert.deepEqual(slides[index].lines,body[1].split('\n').filter(line=>line.startsWith('- ')).map(line=>line.slice(2)));
  }
  const receipt = JSON.parse(fs.readFileSync(new URL('../validacao/compilacao-conteudo.json',import.meta.url)));
  const records = [{path:receipt.source,sha256:receipt.source_sha256},receipt.compiler,receipt.article,...receipt.output_files];
  for (const record of records) assert.equal(createHash('sha256').update(fs.readFileSync(new URL(`../${record.path}`,import.meta.url))).digest('hex'),record.sha256,record.path);
});
test('R01/R07: roteiro mestre com 54 telas completas e sequência prevista', () => {
  assert.equal(slides.length, 54);
  assert.deepEqual(slides.map(s => s.id), Array.from({ length: 54 }, (_, i) => i + 1));
  assert.equal(slides[0].title, 'Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items');
  assert.equal(slides[1].title, 'Renato Ramos');
  assert.equal(slides[2].title, 'Do projeto ao orçamento');
  assert.deepEqual(slides.slice(13,50).map(s=>s.kind), [
    'construction','construction-example','scope','pipeline-overview','input','routing','family','attributes','retrieval','candidate-merge','disambiguation','worked-flow',
    'baseline-overview','indexing','embedding-encoding','representations','lexical-mechanism','lexical-weight','lexical-idf','fusion','dataset','gold','protocol','protocol-rules',
    'metrics','f1','hit-chart','recall-chart','stage-table','attribute-table','noanswers','trace','tokens','limitations','future','closing','cover',
  ]);
  assert.deepEqual(slides.slice(50).map(s => [s.kind,s.title,s.lines.length]), [
    ['references','Referências: domínio e vinculação',6],
    ['references','Referências: trabalhos relacionados',4],
    ['references','Referências: representação',3],
    // R07: Google tokens is the sixth primary reference, added with its definition.
    ['references','Referências: recuperação e código',6],
  ]);
  for (const s of slides) { assert.ok(s.lines.length > 0, s.title); assert.ok(s.notes.length > 30, s.title); }
});
test('R01/R04: tabela comparativa completa publicada, seis condições e denominador', () => {
  assert.equal(data.N, 354);
  assert.deepEqual(data.performance.map(r => [r.k, r.graphHit, r.hybridHit, r.delta, r.graphRecall, r.hybridRecall]), [
    [5,86.72,61.86,24.86,87.01,62.71], [10,87.85,71.47,16.38,88.42,74.01], [15,87.85,77.12,10.73,88.42,82.77],
    [5,95.20,62.43,32.77,96.05,62.99], [10,96.33,72.60,23.73,96.89,73.73], [15,96.61,82.49,14.12,97.46,83.05],
  ]);
  assert.deepEqual(data.tokens.map(r => [r.k,r.hybridTokens,r.graphTokens,r.ratio,r.delta]), [
    [5,'2.9k','14.6k',4.99,24.86], [10,'5.0k','16.2k',3.25,16.38], [15,'7.0k','17.4k',2.49,10.73],
    [5,'2.8k','16.1k',5.66,32.77], [10,'5.1k','17.8k',3.50,23.73], [15,'7.4k','19.4k',2.64,14.12],
  ]);
});

test('Visões gerais adicionais preservam papéis e limites, antes dos detalhamentos', () => {
  const overview = slides.find(s => s.kind === 'pipeline-overview');
  const baseline = slides.find(s => s.kind === 'baseline-overview');
  assert.equal(overview.id, 17);
  assert.equal(baseline.id, 26);
  assert.deepEqual(baseline.lines.slice(9, 15), [
    'Busca densa', 'Vetores do texto', 'Busca lexical', 'Termos e pesos', 'Fusão RRF', 'Posições nas listas',
  ]);
  assert.match(baseline.notes, /códigos ausentes da lista e duplicados/);
  assert.match(baseline.notes, /não demonstra que a seleção é tecnicamente adequada/);
  assert.match(baseline.notes, /\[Cormack et al\., 2009\]/);
  assert.equal(slides[baseline.id].kind, 'indexing');
  assert.match(slides.find(s => s.kind === 'protocol-rules').notes, /híbrido também confere pertencimento à lista/);
});
