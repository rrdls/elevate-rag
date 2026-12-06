import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const full = JSON.parse(fs.readFileSync(path.join(root, 'src/content/deck.json'), 'utf8'));
const plan = JSON.parse(fs.readFileSync(path.join(root, 'compacta/roteiro.json'), 'utf8'));
const motivation = JSON.parse(fs.readFileSync(path.join(root, 'compacta/motivacao.json'), 'utf8'));
const related = JSON.parse(fs.readFileSync(path.join(root, 'compacta/relacionados.json'), 'utf8'));
// The article reports Gemini/k15 here; the preserved reports cover all six runs.
const reportsRoot = path.resolve(root, '../../src/chain_kg/results');
const modelConfigs = [
  { model: 'GPT-5.4 nano', slug: 'gpt-5.4-nano-openai' },
  { model: 'Gemini 3.1 Flash Lite', slug: 'gemini-3.1-flash-lite' },
];
const stageDefinitions = [
  { label: 'Classe SINAPI', metric: 'F1', key: 'sinapi_class', value: 'avg_f1' },
  { label: 'Grupo funcional', metric: 'Hit', key: 'functional_group_hit', value: 'avg_hit_rate' },
  { label: 'Documentação', metric: 'Hit', key: 'caderno_hit', value: 'avg_hit_rate' },
  { label: 'Componente normalizado', metric: 'Hit', key: 'component_hit', value: 'avg_hit_rate' },
];
const runs = modelConfigs.flatMap(({ model, slug }) => [5, 10, 15].map(k => {
  const folders = fs.readdirSync(reportsRoot).filter(name => name.startsWith(`consolidated-${slug}-chain-kg-`) && name.includes('consolidated-spreadsheet-fgtop3-cadtop3-ctop3-distop3-reasoning-low-') && name.endsWith(`-k${k}`));
  assert.equal(folders.length, 1, `Um relatório por modelo/k: ${model}/${k}.`);
  const file = path.join(reportsRoot, folders[0], 'report.json');
  const summary = JSON.parse(fs.readFileSync(file, 'utf8')).summary;
  const metric = (key, value) => {
    const item = summary[key];
    assert.ok(Number.isFinite(item?.[value]) && item[value] >= 0 && item[value] <= 1, `Medida inválida: ${model}/${k}/${key}.`);
    assert.ok(Number.isInteger(item.evaluated) && item.evaluated > 0);
    return { score: item[value], n: item.evaluated };
  };
  return {
    model, k,
    stages: stageDefinitions.map(stage => metric(stage.key, stage.value)),
    attributes: { general: metric('extraction', 'avg_f1'), conditional: metric('extraction_component_top1', 'avg_f1') },
    source: path.relative(root, file),
  };
}));
for (const { model } of modelConfigs) {
  const modelRuns = runs.filter(run => run.model === model);
  assert.ok(modelRuns.every(run => run.stages.every(stage => stage.n === 354)), 'Base comum das quatro etapas: 354 descrições.');
  for (const run of modelRuns) assert.deepEqual(run.stages, modelRuns[0].stages, `Consolidar k somente com igualdade verificada: ${model}.`);
}
const stageResults = { models: modelConfigs.map(({ model }) => model), stages: stageDefinitions.map(({ label, metric }) => ({ label, metric })), runs };
const supplementalVariants = new Map([
  ['faucet-worked-example',{source:17,seconds:0}],['faucet-tbox-abox',{source:11,seconds:0}],
  ['spreadsheet-examples',{source:34,seconds:15}],['gold-record-example',{source:35,seconds:25}],
  ['study-conclusions',{source:49,seconds:20}],
  ['model-configuration',{source:36,seconds:20}],
]);
for (const item of plan.slides.filter(s => s.supplemental)) {
  const expected=supplementalVariants.get(item.variant);
  assert.ok(expected && item.seconds===expected.seconds && item.source===expected.source, 'Tela adicional deve corresponder ao exemplo/conclusão e tempo planejados.');
}
assert.equal(new Set(plan.slides.filter(s => s.supplemental).map(s => s.variant)).size, plan.slides.filter(s => s.supplemental).length, 'Não duplicar um exemplo opcional.');
const ids = plan.slides.filter(s => !s.supplemental).flatMap(s => [s.source, ...(s.merge ?? [])]);
assert.equal(new Set(ids).size, ids.length, 'Não duplicar uma tela na seleção.');
for (const id of [1,2,6,7,8,9,17,21,22,26,...Array.from({length:15},(_,i)=>40+i).filter(id=>id!==47)]) {
  assert.ok(ids.includes(id), `Tela essencial ${id} não pode desaparecer.`);
}
const slides = plan.slides.map((item, index) => {
  const source = full.find(s => s.id === item.source);
  assert.ok(source && item.notes.trim(), `Tela/fala ausente: ${item.source}`);
  assert.ok(Number.isInteger(item.seconds) && item.seconds >= 0);
  let merged = {};
  if (item.variant === 'linking-rationale') {
    assert.equal(source.kind, 'linking-motivation');
    const { reference, ...content } = motivation;
    merged = content;
  }
  if (source.id === 53) merged.lines = [...source.lines, motivation.reference];
  if (source.id === 52) merged.lines = [...source.lines, related.reference];
  if (source.id === 7) merged.lines = source.lines.map((line, index) => index === 0 ? line.replace('a itens SINAPI', 'a itens do catálogo SINAPI').replace('recuperação híbrida seguida', 'recuperação híbrida (busca semântica e por termos) seguida') : line);
  if (source.id === 38) merged = {title:'Métricas da avaliação',accent:'avaliação',lines:[
    'Candidate Recall@k: ao menos um código aceitável entre até k candidatos.',
    'Hit@3: ao menos um código aceitável entre até três serviços finais.',
    ...source.lines.slice(2,5),
    'Hit de roteamento: grupo, caderno e componente: ao menos um rótulo compatível em cada etapa.',
    'F1 de classes e pares de atributos: média harmônica de precisão e revocação [Manning et al., 2008].',
    'Saídas vazias: descrições sem código final.',
    'Chamadas: média por descrição.',
    'Tokens: média por descrição, em milhares.',
    'Razão: tokens da proposta ÷ tokens do híbrido.',
  ]};
  if (source.id === 42) merged.lines = [
    'n = 354 descrições por modelo · k = 5, 10 e 15.',
    'Os quatro indicadores são iguais nos três valores de k de cada modelo.',
    'Hit: ao menos uma alternativa compatível. F1 de classes: lista de rótulos, não primeira opção.',
  ];
  if (source.id === 43) merged.lines = [
    'Geral: atributos na referência · Condicional: primeira opção de componente correta.',
    'F1 médio por descrição. Os subconjuntos condicionais diferem entre modelos; não demonstram efeito causal.',
    'Resultados preservados da proposta: dois modelos × três valores de k.',
  ];
  if (source.id === 16) merged.lines = source.lines.map(line => line.replace('unidades de documentação', 'cadernos técnicos'));
  if (source.id === 16) merged.lines = [
    'Recorte INHI/INEL: 2 classes SINAPI, 12 grupos funcionais e 500 componentes originais.',
    '3.174 serviços · 35 cadernos técnicos · 307 grupos normalizados de componentes.',
    '133 tipos de atributos · 1.227 valores de atributos: contagens publicadas.',
    'Classes, grupos e componentes originais conferidos nos artefatos do estudo.',
    'Caracterização do estudo, não recontagem do RDF atual nem de todo o SINAPI.',
  ];
  if (source.id === 11 && !item.variant) merged.lines = source.lines.map((line,index)=> index===3 ? 'Entrega: documentação técnica convertida em relações consultáveis para identificar serviços da construção civil.' : line);
  if (source.id === 26) merged.lines = source.lines.map(line => line.replace('RRF: [Cormack', 'RRF (Reciprocal Rank Fusion): [Cormack'));
  if (source.id === 17) merged.lines = source.lines.map((line, index) => index === 3 ? 'Grafo SINAPI (RDF) · GraphDB' : index === 16 ? 'Grafo: expansão e recuperação via SPARQL.' : line);
  if (source.id === 22) merged.lines=source.lines.map((line,index)=>index===7 ? 'Corte estrito em k. Desempate global: coincidências, ordem do ramo, código textual e descrição.' : line);
  if (source.id === 45) merged={title:'Diagnóstico: dificuldades e local da perda',accent:'local da perda',lines:[
    'O registro intermediário ajuda a localizar onde a alternativa aceitável deixa de estar disponível.',
    'Dificuldades relatadas: descrição pouco específica, atributos ausentes ou divergentes e confusões de contexto ou serviços semelhantes.',
    'Confrontar ramos, candidatos e seleção com as alternativas da referência.',
    'Local da perda não é causa comprovada; esta síntese não apresenta frequências por motivo.',
  ]};
  if (source.id === 21) merged = {title:'Extração de atributos da descrição',accent:'da descrição'};
  if (source.id === 48) merged.lines=source.lines.filter(line=>!['Aperfeiçoar normalização e mapeamentos.','Investigar pós-validação simbólica dos serviços selecionados.'].includes(line));
  if (item.variant === 'spreadsheet-examples') merged={kind:'spreadsheet-examples',title:'Exemplos reais das planilhas',accent:'reais das planilhas',section:'AVALIAÇÃO · DADOS DE ENTRADA',lines:[
    'UBS Porte I: recortes reais de listas de materiais hidrossanitárias e elétricas.',
    'Vista preparada: Nº, Descrição + item, Quantidade e Unidade; origens e linhas identificadas.',
    'Seção, subseção, descrição e item compõem o texto; quantidade e unidade são metadados.',
    'Não são códigos SINAPI já vinculados.',
  ]};
  if (item.variant === 'model-configuration') merged={kind:'model-configuration',title:'Modelos e configuração experimental',accent:'configuração experimental',section:'AVALIAÇÃO EXPERIMENTAL',lines:[
    'LLMs orientados a custo de provedores distintos: openai/gpt-5.4-nano e google/gemini-3.1-flash-lite.',
    'Artigo: temperatura 0 e saídas estruturadas quando suportadas.',
    'Registros preservados: reasoning_effort=low; denso via Ollama com dimensão configurada 1.024.',
    'Busca densa qwen3-embedding:0.6b; busca lexical Qdrant/bm25 via FastEmbed; coleção densa configurada com cosseno.',
    'Janela de contexto e limite de saída em tokens não informados no artigo; nenhum limite específico identificado nos registros consultados.',
    'Não se atribui uma versão histórica ao FastEmbed a partir da documentação consultada.',
  ]};
  if (item.variant === 'gold-record-example') merged={kind:'gold-record-example',title:'Exemplo do padrão de referência',accent:'padrão de referência',section:'AVALIAÇÃO · GOLD STANDARD',lines:[
    'Registro anotado real: consolidated-spreadsheet-chunk-0523.',
    'PVC ACESSÓRIOS - PVC ESGOTO - TUBO PVC PONTA-BOLSA C/ VIROLA - 100 MM - 4"',
    'gold_classification: INHI, grupo funcional de esgoto, caderno de instalações prediais de esgoto, componente TUBO.',
    'gold_extraction: DIMENSAO_NOMINAL = 100 MM.',
    'gold_disambiguation: 89714, 89800 e 89848; um item com três alternativas.',
    'As aplicações dos serviços diferem na posição de instalação [CAIXA, 2023]; o texto não especifica essa posição.',
  ]};
  if (item.variant === 'study-conclusions') merged={kind:'study-conclusions',title:'Conclusões do trabalho',accent:'Conclusões',section:'CONCLUSÕES',lines:[
    'Entity Linking a serviços SINAPI com interpretação por LLM, opções do grafo e registro das decisões intermediárias.',
    'Maior Hit@3 nos seis pares modelo × k avaliados, no recorte INHI/INEL.',
    'Gemini 3.1 Flash Lite, k = 15, N = 354: 96,61% contra 82,49%; +14,12 pontos percentuais.',
    'Mais chamadas e tokens: razão de tokens proposta/híbrido de 2,49 a 5,66 nos seis pares.',
    'O registro permite localizar perdas; a comparação de sistemas completos não isola o efeito causal da ontologia.',
  ]};
  if (item.variant === 'faucet-worked-example') merged = {kind:'faucet-worked-example',title:'Fluxo de vinculação no exemplo da torneira',accent:'exemplo da torneira',section:'PROPOSTA · EXEMPLO OPCIONAL',lines:[
    'Dados reais do grafo; escolhas do LLM ilustradas.',
    'Torneira cromada, de mesa, para lavatório, com sensor de presença.',
    'INHI · APARELHOS_SANITARIOS_METAIS_VALVULAS_E_REGISTROS · SINAPI-CT-LOUCAS-E-METAIS · TORNEIRA.',
    'ACABAMENTO=CROMADA; INSTALACAO=MESA; TIPO=LAVATORIO; ACIONAMENTO=SENSOR DE PRESENÇA.',
    'Consulta local conferida: 12 candidatos; o serviço 100854 recebe quatro coincidências.',
    'Saída ilustrada 100854, não resposta histórica observada do LLM.',
    'Atributos pontuam; não exigem coincidência integral para um serviço ser candidato.',
  ]};
  if (item.variant === 'faucet-tbox-abox') merged = {kind:'faucet-tbox-abox',title:'TBox e ABox no exemplo da torneira',accent:'exemplo da torneira',section:'PROPOSTA · 01 CONSTRUÇÃO DO GRAFO',lines:[
    'TBox: terminologia; ABox: asserções sobre instâncias [Herman, 2005].',
    'Tipos: ServicoSinapi, Componente e ValorAtributo; propriedades: COMPONENTE e ACIONAMENTO.',
    'Serviço 100854: tipo ServicoSinapi, componente TORNEIRA e acionamento SENSOR DE PRESENÇA.',
    'TORNEIRA é instância de Componente; SENSOR DE PRESENÇA é instância de ValorAtributo.',
    'INHI é uma categoria do catálogo, instância de ClasseSinapi, não o tipo ontológico do serviço.',
  ]};
  if (item.merge) {
    assert.deepEqual([item.source,...item.merge],[8,9], 'Mescla planejada: trabalhos relacionados08/09.');
    merged = {kind:'related-overview',title:'Trabalhos relacionados',accent:'relacionados',lines:related.lines};
  }
  if (item.variant === 'faucet-context') merged = {kind:'faucet-context',title:'Uma torneira, serviços diferentes',accent:'serviços diferentes',lines:[
    'Torneira cromada, de mesa, para lavatório, com sensor de presença.',
    'Serviços e acionamentos: [CAIXA, 2026]. Ilustrações por IA, sem escala; lavatório apenas como contexto.',
  ]};
  if (item.variant === 'thanks') merged = {kind:'thanks',title:'Obrigado!',accent:'Obrigado!',section:'AGRADECIMENTO',lines:['Renato Ramos · Renato Fileto — UFSC','Diego Calvetti — UC Chile','Código e dados']};
  if (item.additional_lines) {
    assert.ok(source.kind === 'future' && Array.isArray(item.additional_lines) && item.additional_lines.every(line => typeof line === 'string' && line.trim()), 'Acréscimos de agenda devem ser textos de trabalhos futuros.');
    const lines=merged.lines??source.lines;
    merged.lines = [...lines.slice(0,-1), ...item.additional_lines, lines.at(-1)];
  }
  assert.ok(item.hiddenInPdf === undefined || typeof item.hiddenInPdf === 'boolean', 'hiddenInPdf deve ser booleano, nunca índice ou texto.');
  return { ...source, ...merged, ...([42,43,46,47,48].includes(source.id)?{omitNotice:true}:{}), ...(item.supplemental ? {supplemental:true} : {}), ...(item.hiddenInPdf ? {hiddenInPdf:true} : {}), id:index+1, sourceId:source.id, sourceIds:[source.id,...(item.merge??[])], seconds:item.seconds, notes:item.notes };
});
const seconds = slides.reduce((sum,s)=>sum+s.seconds,0);
assert.equal(seconds + plan.transition_reserve_seconds, plan.duration_seconds);
const time = n => `${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;
let cursor = 0;
let output = `# ${plan.title}\n\nVersão separada da completa. ${slides.length} telas; ${time(seconds)} de fala planejada e ${time(plan.transition_reserve_seconds)} para pausas e transições. Duração estimada: confirme em ensaio. As citações são apoio de estudo e não precisam ser pronunciadas.\n\n`;
output += '| Tela | Original | Tempo | Acumulado | Título |\n| --- | --- | --- | --- | --- |\n';
if (slides.some(s => s.supplemental&&s.seconds===0)) output = output.replace('\n\n| Tela', '\n\nSomente os exemplos opcionais com tempo zero reservado devem ser pulados para manter este orçamento. As novas telas de planilhas, gold e conclusão têm tempo de fala atribuído. A redistribuição exige novo ensaio; tempo zero não significa explicação gratuita.\n\n| Tela');
for (const s of slides) {
  cursor += s.seconds;
  output += `| ${s.id} | ${s.sourceIds.join(', ')} | ${time(s.seconds)} | ${time(cursor)} | ${s.title} |\n`;
}
for (const s of slides) output += `\n## ${String(s.id).padStart(2,'0')} — ${s.title}\n\nOriginal: ${s.sourceIds.join(', ')}. Fala planejada: ${time(s.seconds)}.\n\n${s.notes}\n`;
fs.writeFileSync(path.join(root,'compacta/deck.json'),JSON.stringify(slides,null,2)+'\n');
fs.writeFileSync(path.join(root,'src/content/stage-results.json'),JSON.stringify(stageResults,null,2)+'\n');
fs.writeFileSync(path.join(root,'compacta/ROTEIRO-12MIN.md'),output);
const words = slides.filter(s=>s.seconds>0).map(s=>s.notes.replace(/\[[^\]]+\]/g,'')).join(' ').split(/\s+/).length;
console.log(`${slides.length} telas; fala ${time(seconds)} + reserva ${time(plan.transition_reserve_seconds)}; ${words} palavras (~${Math.round(words/(seconds/60))}/min de fala).`);
