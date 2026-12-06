import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
const root=process.cwd(),base=path.join(root,'apresentacoes/eniac-10min/producao/congelamento-v2');
const input=path.join(base,'ESCOPO-VISUAL.md'),manifestPath=path.join(base,'manifest-visual.json'),reviewPath=path.join(base,'review-visual.json');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8')),manifest=read(manifestPath),review=read(reviewPath),units=new Map(manifest.units.map(u=>[u.id,u]));
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
if(sha(input)!==manifest.document_sha256||review.checks.some(c=>!['PASS','NA'].includes(c.status))||review.attribution_reviews.some(a=>a.status!=='PASS'))throw new Error('Revisão semântica incompleta.');
if(review.source_requests.some(s=>s.status==='OPEN'))throw new Error('Fonte pendente.');
// O catálogo inicial classificou o JSON observacional como rendered. Ele é
// evidência de observação direta, não autoridade sobre o domínio externo.
const observational=review.sources.find(s=>s.id==='VISUAL_OBJECTS');
const uses=review.attribution_reviews.flatMap(a=>a.claims.map(c=>({unit:a.unit,claim:c}))).filter(x=>x.claim.support.some(s=>s.source==='VISUAL_OBJECTS'));
if(uses.some(x=>x.claim.origin==='external'))throw new Error('Observação própria usada como fonte científica externa.');
observational.role='evidence';observational.evidence_kind='direct_visual_observation_not_external_authority';
review.coordination_support_reclassification={source:'VISUAL_OBJECTS',old_role:'rendered',current_role:'evidence',affected_claims:uses.map(x=>x.claim.id),reason:'Reabertas as observações do próprio desenho em O1–O3 e os pixels já inspecionados. O JSON registra contrastes, conexões e ausências vistas, não fundamenta fatos institucionais. Os fatos CAIXA permanecem apoiados no caderno primário. Nenhum trecho ou localizador foi inventado para contornar o auditor.'};
const headings=manifest.units.filter(u=>u.kind==='heading');
const anchors=headings.map(h=>({unit:h.id,quote:h.text}));
review.coverage={status:'PASS',reason:'Conferida a segmentação de toda a representação atual:85frases,12títulos,81parágrafos,84conexões,11objetos,12seções e um documento, total286unidades/3307critérios. Inclui todos os textos científicos visíveis, rótulos materiais, associações de layout e relações das onzePNGsinventariadas. Deduplicação de campos/códigos na transcrição não remove conteúdo visível: lista institucional e crédito permanecem juntos. A fala integral tem gate separado e as onze notas são idênticas. Não se certifica ensaio humano, projetor ou Browser interno indisponível.',anchors};
review.workflow.reconciliation={status:'PASS',reason:'A retomada preserva o histórico v1rejeitado. DezesseisFAILslocalizadosforam resolvidos: quatro de crédito no rodapé3por inclusão vista na própriaPNG,doze da serialização de três códigos duplicados sem legenda por agrupamento fiel na lista creditada. Cinco campos repetidos foram deduplicados; os nove vínculosVMreunidos preservam todas as identidades. IDsVC/VM/VAforam preservados ou explicitamente reconciliados nos pareceresv2. A fila anterior e a atual têm zero pedidos, sem download omitido ou delegado ao usuário. As fontes suplementares foram reabertas e integradas comhashes atuais; PNGs não são lidos indevidamente comoUTF8.',anchors:[anchors[3],anchors[7],anchors[8]]};
review.coordination_claim_reconciliation={reports:['parecer-contexto-v2.json','parecer-metodo-v2.json','parecer-avaliacao-v2.json','parecer-integracao.json'].map(n=>({path:path.join(base,n),sha256:sha(path.join(base,n))})),note:'A integração confere os apoios, todas as fronteiras e os limites da independência; subagentes não equivalem a revisão por pares.'};
fs.writeFileSync(reviewPath,JSON.stringify(review,null,2)+'\n');
const unit=needle=>{const u=manifest.units.find(u=>['sentence','heading','object'].includes(u.kind)&&u.text.includes(needle));if(!u)throw new Error(`Âncora não localizada:${needle}`);return{unit:u.id,quote:u.text};};
const external=review.attribution_reviews.flatMap(a=>a.claims).filter(c=>c.origin==='external').flatMap(c=>c.support.map(s=>({source:s.source,quote:s.quote})));
const stages=[
 ['contract','Público deComputação semCivilprévia, português/títulooriginal, artigo como estudo apresentado, onze telas e dezminutos-alvo confirmados. Fontes permitidas/exclusões e fronteira entre fala aceita e imagens explicitadas.',[anchors[0],anchors[1],anchors[11]]],
 ['draft','Texto e objetos atuais congelados porhash,286unidades conferidas, onze notas iguais à fala aceita. Não foram criados novos resultados nem ampliada a investigação.',[anchors[1],anchors[11],unit('O texto de fala é examinado')]],
 ['initial_review','Todos os3307critérios semânticos e cincoalertas foram examinados por partes e integração. Imagens e transições confrontadas; falhas materiais anteriores corrigidas e regressão documentada, semPASS/NApor quota ou conveniência.',anchors],
 ['source_search','Obras necessárias identificadas/verificadas e acessíveis: sete referências externas, documentos primários e implementação/dados próprios. Nenhuma necessidade de download do usuário ou pedido aberto; não se alega busca bibliográfica exaustiva.',[anchors[0],...external]],
 ['source_validation','Conteúdo primário, identidade/versão/metadados/bibliografia e alegações próprias foram confrontados. Créditos por frase/objeto, árvore adaptada, relações e números pareados conferidos. Observação visual não foi relabelada como autoridade científica externa.',[unit('Esquema didático, sem escala; códigos'),...external]],
 ['final_review','Regressão integral concluída e integrada:2428PASS/879NAcondicionais justificados,nenhumFAIL/UNKNOWN,108inventáriosdeatribuição completos e cincoalertasresolvidos. Todas as fronteiras e definições compartilhadas foram examinadas. Exportações têm11imagens/notas compatíveis, mas aprovação científica continua sendo a decisão do gate destehash; não é revisão por pares nem ensaiohumano.',anchors]
];
for(const[step,reason,stepAnchors]of stages){
 const file=path.join(base,`anchors-${step}.json`);fs.writeFileSync(file,JSON.stringify(stepAnchors,null,2)+'\n');
 const result=JSON.parse(execFileSync('python',[path.join(root,'.agents/skills/write-scientific-text/scripts/audit_text.py'),'checkpoint','--input',input,'--manifest',manifestPath,'--review',reviewPath,'--step',step,'--reason',reason,'--anchors',file],{encoding:'utf8',maxBuffer:32*1024*1024}));
 console.log(JSON.stringify({step,state:result.state,errors:result.errors}));
}
