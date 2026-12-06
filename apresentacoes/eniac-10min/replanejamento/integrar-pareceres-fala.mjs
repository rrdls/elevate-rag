import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const [reviewPath,...reports] = process.argv.slice(2);
if(!reviewPath || !reports.length) throw new Error('Informar registro canônico e pareceres atuais.');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const review=read(reviewPath);
const index=new Map(review.checks.map((c,i)=>[`${c.unit}|${c.criterion}`,i]));
const attributionIndex=new Map(review.attribution_reviews.map((a,i)=>[a.unit,i]));
const riskIndex=new Map(review.risk_reviews.map((r,i)=>[r.id,i]));
review.delegation_reviews??=[];
for(const reportPath of reports){
  const report=read(reportPath);
  if(report.document_sha256!==review.document_sha256) throw new Error(`Parecer de outra redação: ${reportPath}`);
  if(report.protocol_sha256 && report.protocol_sha256!==review.protocol_sha256) throw new Error(`Outro protocolo: ${reportPath}`);
  for(const source of report.sources??[]){
    if(hash(source.path)!==source.sha256) throw new Error(`Fonte mudou: ${source.id}`);
    const i=review.sources.findIndex(s=>s.id===source.id);
    if(i<0) review.sources.push(source);
    else {
      const old=review.sources[i];
      if(old.path!==source.path || old.sha256!==source.sha256 || old.role!==source.role) throw new Error(`Conflito de fonte: ${source.id}`);
      review.sources[i]={...old,...source};
    }
  }
  for(const ref of report.references??[]){
    const i=review.references.findIndex(r=>r.id===ref.id);
    if(i<0) review.references.push(ref);
    else {
      if(JSON.stringify(review.references[i].identity)!==JSON.stringify(ref.identity)) throw new Error(`Conflito bibliográfico: ${ref.id}`);
      review.references[i]={...review.references[i],...ref};
    }
  }
  for(const [key,witness] of Object.entries(report.witnesses??{})){
    review.witnesses??={};
    if(review.witnesses[key] && JSON.stringify(review.witnesses[key])!==JSON.stringify(witness)) throw new Error(`Conflito de âncora: ${key}`);
    review.witnesses[key]=witness;
  }
  const seen=new Set();
  for(const check of report.checks??[]){
    const key=`${check.unit}|${check.criterion}`;
    if(seen.has(key)||!index.has(key)) throw new Error(`Par inesperado/duplicado: ${key}`);
    seen.add(key);
    review.checks[index.get(key)]=check;
  }
  for(const attr of report.attribution_reviews??[]){
    const i=attributionIndex.get(attr.unit);
    if(i===undefined || review.attribution_reviews[i].unit_sha256!==attr.unit_sha256) throw new Error(`Atribuição de unidade divergente: ${attr.unit}`);
    review.attribution_reviews[i]=attr;
  }
  for(const risk of report.risk_reviews??[]){
    if(!riskIndex.has(risk.id)) throw new Error(`Risco ausente: ${risk.id}`);
    review.risk_reviews[riskIndex.get(risk.id)]=risk;
  }
  for(const request of report.source_requests??[]){
    const old=review.source_requests.find(r=>r.id===request.id);
    if(old && JSON.stringify(old)!==JSON.stringify(request)) throw new Error(`Reconciliar pedido antes de integrar: ${request.id}`);
    if(!old) review.source_requests.push(request);
  }
  const record={path:path.resolve(reportPath),sha256:hash(reportPath),reviewer:report.reviewer,scope:report.scope,document_sha256:report.document_sha256,checks:report.checks?.length??0,limits:report.limits};
  for(const key of ['reconciliation','claim_mapping','reexamination','context_regression','timing_assessment']) if(report[key]!==undefined) record[key]=report[key];
  const i=review.delegation_reviews.findIndex(r=>r.path===record.path);
  if(i<0) review.delegation_reviews.push(record); else review.delegation_reviews[i]=record;
}
fs.writeFileSync(reviewPath,JSON.stringify(review,null,2)+'\n');
const counts={};
for(const c of review.checks) counts[c.status]=(counts[c.status]??0)+1;
console.log(JSON.stringify({review:reviewPath,counts,attribution_units:review.attribution_reviews.filter(a=>a.status==='PASS').length,reports:reports.length}));
