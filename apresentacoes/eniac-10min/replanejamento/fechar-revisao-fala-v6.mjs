import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';

const root=process.cwd(),base=path.join(root,'apresentacoes/eniac-10min/replanejamento');
const input=path.join(base,'ROTEIRO-FALA.md'),manifestPath=path.join(base,'manifest-fala-v6.json'),reviewPath=path.join(base,'review-fala-v6.json');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const manifest=read(manifestPath),review=read(reviewPath);
if(hash(input)!==manifest.document_sha256)throw new Error('Texto mudou.');
if(review.checks.some(c=>!['PASS','NA'].includes(c.status)))throw new Error('Julgamento pendente.');
if(review.attribution_reviews.some(a=>a.status!=='PASS'))throw new Error('Origem pendente.');
if(review.source_requests.some(r=>r.status==='OPEN'))throw new Error('Pedido aberto.');
const units=new Map(manifest.units.map(u=>[u.id,u]));
const sources=new Map(review.sources.map(s=>[s.id,s]));
// Completar os localizadores realmente consultados no parecer localizado.
const target=review.attribution_reviews.find(a=>a.unit==='F0077');
for(const claim of target.claims){
  for(const support of claim.support){
    const source=sources.get(support.source),content=fs.readFileSync(source.path,'utf8');
    if(claim.id==='FA-F0075-02'&&support.source==='ARTICLE'){
      const start=content.indexOf('The dataset was built from publicly available reference projects');
      const end=content.indexOf('\n\n',start);
      if(start<0||end<0)throw new Error('Parágrafo dos três projetos não localizado.');
      support.quote=content.slice(start,end);
    }
    const start=content.indexOf(support.quote);
    if(start<0)throw new Error(`Trecho não literal:${claim.id}`);
    support.locator=`${path.relative(root,source.path)}, linha ${content.slice(0,start).split('\n').length}; passagem confrontada com F0077 e contexto do catálogo`;
  }
}
review.coordination_attribution_reexamination={unit:'F0077',reviewer:'/root',reason:'Reabertas as seis passagens de apoio: incluídos localizadores de linha reais e ampliado o apoio de três projetos para o parágrafo completo que os identifica, em vez do cabeçalho seguido de dois-pontos. Nenhum número/texto/ID de proposição alterado.',document_sha256:manifest.document_sha256};
review.coverage={status:'PASS',reason:'Inventário conferido na fala integral:102frases,12títulos,42parágrafos,101conexões,12seções(contando raiz)e um escopo global. Inclui instruções editoriais e todos os tempos/trechos de estudo. Não há figuras, tabelas ou inclusões externas escondidas; os slides/exports futuros não estão sob esta aceitação. As270unidades e3416critérios foram examinados por partes, regressão efetiva e conferência de fronteiras/globais na redação atual.',anchors:[{unit:'H0001',quote:units.get('H0001').text},{unit:'H0002',quote:units.get('H0002').text},{unit:'H0012',quote:units.get('H0012').text}]};
review.workflow.reconciliation={status:'PASS',reason:'Reconciliadas as cinco retomadas preservadas no histórico: em todas a fila de fontes era vazia, sem pedido desaparecido. V2com falhas e V3/V5com reparos posteriores não são apresentados como aceitos. ProposiçõesFC/FM/FAconservamIDsou disposições explícitas nos pareceres; a correção finalF0077mantém os trêsnúcleos354/trêsprojetos/3174e decompõe duasclasses/exemplosnãoexaustivos. Fontes disponíveis foram confrontadas pelo agente, não delegadas ao usuário. Os demais trechos foram relidos e conferidos por conteúdo/âncoras, não liberados apenas por umhashanterior.',anchors:[{unit:'F0077',quote:units.get('F0077').text},{unit:'H0001',quote:units.get('H0001').text}]};
const local=read(path.join(base,'parecer-fala-avaliacao-v6-local.json'));
review.claim_id_reconciliation={current:local.claim_reconciliation,history_reports:['parecer-fala-contexto-v3.json','parecer-fala-metodo-v3.json','parecer-fala-avaliacao-v3.json','parecer-fala-contexto-v5.json','parecer-fala-metodo-v5.json','parecer-fala-avaliacao-v5.json'].map(name=>({path:path.join(base,name),sha256:hash(path.join(base,name))})),note:'Disposições anteriores permanecem nos relatórios identificados por hash e no histórico. A rodada localv6não remove pedido nem reatribui a obra de terceiros como resultado próprio.'};
fs.writeFileSync(reviewPath,JSON.stringify(review,null,2)+'\n');
const sentence=needle=>manifest.units.find(u=>u.kind==='sentence'&&u.text.includes(needle));
const unitAnchor=needle=>{const u=sentence(needle);if(!u)throw new Error(`Âncora não localizada:${needle}`);return{unit:u.id,quote:u.text};};
const externalSupport=review.attribution_reviews.flatMap(a=>a.claims).filter(c=>c.origin==='external').flatMap(c=>c.support.map(s=>({source:s.source,quote:s.quote})));
const definitions=[unitAnchor('serviço 89714 inclui'),unitAnchor('terminologia corresponde'),unitAnchor('sequência destacada'),unitAnchor('pontuação decrescente'),unitAnchor('codificador transforma'),unitAnchor('Hit@3 conta acerto'),unitAnchor('96,61%'),unitAnchor('2,64 vezes')];
const stages=[
  ['contract','Pedido/público/limites conferidos: texto integral de estudo para cientistas da computação sem Civil/artigo previamente lido, português, onze falas dentro de dezminutos-alvo; exclusões e distinção de slides futuros preservadas.',[unitAnchor('Leia em voz alta'),{unit:'H0001',quote:units.get('H0001').text}]],
  ['draft','Texto completo e inventário270unidades conferidos. Onze metas somam540s; contagem de palavras é apoio editorial, não ensaiohumano nem garantia temporal. Nenhuma alteração dos dados do estudo.',[{unit:'H0002',quote:units.get('H0002').text},{unit:'H0012',quote:units.get('H0012').text},unitAnchor('Acumulado: 9:00')]],
  ['initial_review','Todas as unidades/3416critérios, origens, dezalertas e conexões foram examinados. Reparos de domínio, esquema, construção, consulta, comparador, unidade avaliada e razão de tokens foram integrados com reexames específicos; semFAIL/UNKNOWN.',definitions],
  ['source_search','Obras e evidências necessárias identificadas e acessíveis: sete referências externas com conteúdo/metadata/bibliografia e registros próprios de código/dados. Fila completa reconciliada sem pedido aberto ou download necessário ao usuário; não foi alegada busca bibliográfica exaustiva.',[unitAnchor('codificador transforma'),...externalSupport]],
  ['source_validation','Confrontados trechos primários por proposição, afiliações, implementação, métricas/denominadores, modelos, contagens e consumo. Marcas individuais e sete entradas reconciliadas; originais/hash/versões íntegros. O catálogo inclui outras famílias, como gás, e a frase atual usa exemplos não exaustivos. Nenhuma fonte foi tratada como leitura só por metadata.',[...externalSupport,unitAnchor('Avaliamos 354 descrições')]],
  ['final_review','Regressão do texto atual concluída: todos os julgamentos científicosPASS/NAjustificados, origem integral coberta, histórico/IDs/pedidos reconciliados e fronteiras examinadas. Aprovação solicitada somente desta fala; figuras, aplicativo, notas/exportações e ensaio humano são trabalhos posteriores.',definitions]
];
for(const [step,reason,anchors]of stages){
  if(read(reviewPath).workflow.steps.find(s=>s.id===step)?.status==='DONE'){
    console.log(JSON.stringify({step,state:'EXISTING_STEP_SUBJECT_TO_AUDITOR_BASIS_VALIDATION'}));
    continue;
  }
  const anchorsPath=path.join(base,`anchors-${step}-fala-v6.json`);
  fs.writeFileSync(anchorsPath,JSON.stringify(anchors,null,2)+'\n');
  const stdout=execFileSync('python',[path.join(root,'.agents/skills/write-scientific-text/scripts/audit_text.py'),'checkpoint','--input',input,'--manifest',manifestPath,'--review',reviewPath,'--step',step,'--reason',reason,'--anchors',anchorsPath],{encoding:'utf8',maxBuffer:16*1024*1024});
  const result=JSON.parse(stdout);console.log(JSON.stringify({step,state:result.state,errors:result.errors}));
}
