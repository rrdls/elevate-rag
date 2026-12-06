import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const dir=path.dirname(new URL(import.meta.url).pathname);
const read=p=>JSON.parse(fs.readFileSync(path.join(dir,p),'utf8'));
const r=read('review-v4.json'),m=read('manifest-v4.json');
const parts=['revisor-metodo-v4.json','revisor-avaliacao-v4.json','revisor-sintese-v4.json'];
const checks=new Map(r.checks.map(c=>[c.unit+'|'+c.criterion,c]));
const attrs=new Map(r.attribution_reviews.map(c=>[c.unit,c]));
const risks=new Map(r.risk_reviews.map(c=>[c.id,c]));
const sources=new Map(r.sources.map(c=>[c.id,c]));
const refs=new Map((r.references||[]).map(c=>[c.id,c]));
r.delegation_reviews=[];
for(const file of parts){
 const p=read(file);if(p.document_sha256!==m.document_sha256||p.protocol_sha256!==m.protocol_sha256)throw Error('Version '+file);
 if(p.checks.some(c=>!['PASS','NA'].includes(c.status)))throw Error('Pending '+file);
 for(const c of p.checks){const k=c.unit+'|'+c.criterion;if(!checks.has(k))throw Error('Unexpected '+k);checks.set(k,c);}
 for(const c of p.attribution_reviews){if(!attrs.has(c.unit))throw Error('Unexpected attribution '+c.unit);attrs.set(c.unit,c);}
 for(const c of p.risk_reviews){if(!risks.has(c.id))throw Error('Unexpected risk '+c.id);risks.set(c.id,c);}
 for(const c of p.sources){const old=sources.get(c.id);if(old&&JSON.stringify(old)!==JSON.stringify(c))throw Error('Source collision '+c.id);sources.set(c.id,c);}
 for(const c of p.references||[]){if(c.id==='R_QHY')c.citation_key='Qdrant';const old=refs.get(c.id);if(old&&JSON.stringify(old)!==JSON.stringify(c))throw Error('Reference collision '+c.id);refs.set(c.id,c);}
 r.delegation_reviews.push({reviewer:p.reviewer,file,sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,file))).digest('hex'),scope:p.scope,limits:'Revisores de agentes separados da redação; não é revisão por pares ou aprovação institucional. Coordenação confere integração e fronteiras.'});
}
r.checks=[...checks.values()];r.attribution_reviews=[...attrs.values()];r.risk_reviews=[...risks.values()];r.sources=[...sources.values()];r.references=[...refs.values()];
fs.writeFileSync(path.join(dir,'review-v4.json'),JSON.stringify(r,null,2)+'\n');
console.log(JSON.stringify({checks:r.checks.length,remaining:r.checks.filter(c=>!['PASS','NA'].includes(c.status)).map(c=>({unit:c.unit,criterion:c.criterion})),attributionPending:r.attribution_reviews.filter(c=>c.status!=='PASS').map(c=>c.unit),riskPending:r.risk_reviews.filter(c=>c.status!=='PASS').map(c=>c.id),sources:r.sources.length,references:r.references.map(c=>({id:c.id,key:c.citation_key}))},null,2));
