import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';

const base=path.dirname(new URL(import.meta.url).pathname);
const root=path.resolve(base,'../../..');
const read=name=>JSON.parse(fs.readFileSync(path.join(base,name),'utf8'));
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const baseline=read('ESTADO-ANALISADO.json');
const report=fs.readFileSync(path.join(base,'ANALISE-SLIDE-A-SLIDE.md'),'utf8');
const headings=[...report.matchAll(/^### Slide (\d+) — (.+)$/gm)];
if(JSON.stringify(headings.map(h=>Number(h[1])))!==JSON.stringify(Array.from({length:14},(_,i)=>i+1)))throw new Error('Relatório não cobre14telas em ordem.');
const a=read('parecer-01-06.json'),b=read('parecer-07-10.json'),c=read('parecer-11-14.json');
const indices=[...a.slides,...b.slides].map(s=>s.index).concat([11,12,13,14]).sort((x,y)=>x-y);
if(JSON.stringify(indices)!==JSON.stringify(Array.from({length:14},(_,i)=>i+1))||a.slides.some(s=>!s.view_image_opened)||![11,12,13,14].every(i=>c.rendered_images_opened.includes(i)))throw new Error('Pareceres não cobrem14imagens.');
for(const slide of [...a.slides,...b.slides])if(slide.image_sha256!==baseline.pages[slide.index-1].image_sha256)throw new Error('Parecer de outra imagem.');
const preservation=JSON.parse(execFileSync(process.execPath,[path.join(base,'congelar-e-verificar.mjs'),'verify'],{encoding:'utf8'}));
if(preservation.slides!==14)throw new Error('Preservação incompleta.');
const rawChecks=[];
let total=0;
let expectedNames;
const tokens={};
for(const item of c.quantitative_recount.report_hashes) {
  const reportPath=path.join(root,item.path);
  if(sha(fs.readFileSync(reportPath))!==item.sha256)throw new Error(`Resumo alterado:${item.path}`);
  const directory=path.dirname(reportPath);
  const names=fs.readdirSync(directory).filter(name=>/^consolidated-spreadsheet-chunk-.*\.json$/.test(name)).sort();
  if(names.length!==354)throw new Error('Condição sem354registros.');
  if(expectedNames&&JSON.stringify(expectedNames)!==JSON.stringify(names))throw new Error('Descrições diferentes entre condições.');
  expectedNames=names;
  const model=item.path.includes('gpt-5.4-nano')?'GPT-5.4 nano':'Gemini 3.1 Flash Lite';
  const k=Number(item.path.match(/-k(\d+)\/report\.json$/)?.[1]);
  const method=item.path.startsWith('src/chain_kg/')?'graph':'hybrid';
  let hits=0,tokenTotal=0;
  for(const name of names) {
    const data=JSON.parse(fs.readFileSync(path.join(directory,name),'utf8'));
    const gold=new Set((data.gold_items??[]).flatMap(x=>x.gold_disambiguation??[]).map(x=>String(x.code)));
    const predicted=(data.pipeline_result??[]).flatMap(x=>x.disambiguation?.candidates??[]).map(x=>String(x.code));
    if(predicted.some(code=>gold.has(code)))hits++;
    tokenTotal+=Number(data.token_usage?.totals?.total_tokens??0);
  }
  const expected=c.quantitative_recount.conditions.find(x=>x.model===model&&x.k===k);
  if(!expected||hits!==expected[`${method}_hits`])throw new Error(`Recontagem divergente:${model}/${k}/${method}`);
  if(Math.abs(Number((100*hits/354).toFixed(2))-expected[`${method}_percent`])>1e-9)throw new Error('Percentual divergente.');
  if(model==='Gemini 3.1 Flash Lite'&&k===15)tokens[method]=tokenTotal;
  total+=names.length;
  rawChecks.push({model,k,method,records:354,hits,tokenTotal});
}
if(total!==4248||tokens.graph!==6875714||tokens.hybrid!==2608078||Number((tokens.graph/tokens.hybrid).toFixed(2))!==2.64)throw new Error('Recontagem/tokens incompatíveis.');
const review=read('review.json');
const gate=read('gate-diagnostico.json');
if(review.diagnostic_review.status!=='COMPLETED_WITH_FINDINGS_NOT_DECK_APPROVAL'||review.diagnostic_review.changesToSlidesAuthorized!==false||gate.state!=='REJECTED')throw new Error('Diagnóstico confundido com aprovação.');
for(const source of review.sources)if(sha(fs.readFileSync(source.path))!==source.sha256)throw new Error(`Fonte do registro alterada:${source.id}`);
const result={recorded_at:new Date().toISOString(),state:'DIAGNOSTIC_PACKAGE_VERIFIED_NO_DECK_APPROVAL',versionId:baseline.versionId,report_sha256:sha(report),checks:{fourteenSlideSectionsInOrder:true,threePeerScopesCoverAll14Images:true,peerImagesMatchBaseline:true,live14ImagesNotesConfigAndDeliveriesUnchanged:true,raw4248RecordsAnd12ConditionsRecounted:true,numericPercentagesAndTokenRatioMatch:true,diagnosisNotApprovalAndSourcesIntact:true},rawChecks,tokenRatio:tokens.graph/tokens.hybrid,formalGate:'REJECTED_AS_EXPECTED_NOT_FULL_SCIENTIFIC_APPROVAL'};
fs.writeFileSync(path.join(base,'verificacao-final.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({state:result.state,checks:Object.keys(result.checks).length,slides:14,rawRecords:total,conditions:rawChecks.length,report_sha256:result.report_sha256}));
