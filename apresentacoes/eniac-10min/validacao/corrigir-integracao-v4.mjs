import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const dir=path.dirname(new URL(import.meta.url).pathname),read=f=>JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));
const r=read('review-v4.json');
const refs=read('metodo-referencias-corrigidas-v4.json'),attr=read('avaliacao-correcao-atribuicao-v4.json');
for(const bundle of [refs,attr]){
 for(const key of ['sources','references'])for(const item of bundle[key]||[]){const i=r[key].findIndex(x=>x.id===item.id);if(i<0)r[key].push(item);else r[key][i]=item;}
 for(const item of bundle.attribution_reviews||[]){const i=r.attribution_reviews.findIndex(x=>x.unit===item.unit);if(i<0)throw Error(item.unit);r.attribution_reviews[i]=item;}
 for(const item of bundle.checks||[]){const i=r.checks.findIndex(x=>x.unit===item.unit&&x.criterion===item.criterion);if(i<0)throw Error(item.unit);r.checks[i]=item;}
}
const catalogOld=new Map();
for(const f of ['revisor-metodo-v2.json','revisor-avaliacao-v2.json','revisor-sintese-v2.json']){
 const p=read(f);for(const u of p.attribution_reviews)for(const c of u.claims){const key=c.quote+'|'+c.origin;if(!catalogOld.has(key))catalogOld.set(key,[]);catalogOld.get(key).push(c.id);}
}
const used=new Set(),claimMap=[];
for(const u of r.attribution_reviews)for(const c of u.claims){const prev=catalogOld.get(c.quote+'|'+c.origin)?.find(id=>!used.has(id));if(prev&&prev!==c.id){claimMap.push({old:c.id,stable:prev,quote:c.quote});c.id=prev;}if(used.has(c.id))throw Error('Duplicated claim '+c.id);used.add(c.id);}
r.claim_id_reconciliation={reason:'Para as mesmas proposições com texto e estatuto idênticos, IDsv2 são preservados após confronto do novo contexto. Proposições realmente divididas/corrigidas mantêm IDsnovos vinculados às unidades e motivo das correções. Não há pedidos anteriores perdidos: fila vazia em todas versões de rascunho; créditos incorretos foram FAIL sem uma necessidade de download inacessível.',same_claim_ids_restored:claimMap};
for(const ref of r.references)if(ref.id==='R_QHY')ref.citation_key='Qdrant';
fs.writeFileSync(path.join(dir,'review-v4.json'),JSON.stringify(r,null,2)+'\n');
console.log(JSON.stringify({references:r.references.length,stableIDs:claimMap.length,sources:r.sources.length}));
