import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {sha,bodyProjection,key} from '../reconciliacao-semantica-resultados-v9/helper.mjs';
import {judgmentSpans} from '../integracao-visual-v4/helper.mjs';
import {fresh} from './parecer-atual.mjs';
export {sha,key};
export const directory=path.dirname(fileURLToPath(import.meta.url));
export const project=path.resolve(directory,'../..'),repository=path.resolve(project,'../..');
export const target=path.join(project,'validacao/slides-review-v6.json');
export const ids=[...Array.from({length:16},(_,i)=>i+1),41,42];
export const stable=[3,4,5,6,8,9,10,11,12,13,16];
export const expected=ids.flatMap(id=>['C02','C03','C04'].map(c=>`S${String(id).padStart(3,'0')}/${c}`));
export const pins={initial:'f955039f714acd181f1029d3c51c1e86e54d5c36cff524b1645f47aa7217ef33',results:'061526eb78413c55046768f07bbb5a536a76c733e1837aa7b61c2f6eb2a81729',v4:'94888174e10d555ccb66d72b80212dabc1a30a404e4ac98d3d14ec47687d0f78',v9:'2b1b674b9d57156fd94c91a504d6198a2ad1b2316d4dd29bcd2a7b19cf10838b',inventory:'b357593297563d83cec6da99da03a477cdf1a5f9966c437479bb42db10d91cc8',target:'1fb6b6367559e1769667910ee43b93739f4261ea2a1535e4a44402af569fbcac'};
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
export function compareStable(old,current){assert.ok(stable.includes(old.id));assert.equal(old.id,current.id);assert.deepEqual(bodyProjection(current),bodyProjection(old),'Trecho estável mudou materialmente.');}
export function validateDelta(delta,catalog){
 assert.deepEqual(delta.map(key).sort(),[...expected].sort(),'Exatamente 54 pares, sem omissão/duplicação.');
 const newByKey=new Map(fresh.map(j=>[key(j),j]));assert.equal(newByKey.size,21);
 for(const j of delta){
  assert.ok(['PASS','NA','UNKNOWN'].includes(j.status));assert.ok(j.reason.trim());assert.ok(j.evidence.length>=6);
  const c=catalog.slide.find(c=>c.id===j.criterion);assert.ok(c);assert.equal(j.na_condition,j.status==='NA'?c.na_condition:null);if(j.status==='NA')assert.ok(c.na_condition);
  const current=newByKey.get(key(j));
  if(current){assert.equal(j.status,current.status);assert.equal(j.reason,`Reexame v9, ${j.unit}: ${current.reason}`);assert.equal(j.basis,'NEW_CURRENT_COORDINATOR_JUDGMENT');}
  else{assert.ok(stable.includes(Number(j.unit.slice(1))));assert.equal(j.status,j.import_origin.status);assert.equal(j.basis,'LITERAL_CONTENT_AND_CONTEXT_RECONCILIATION');}
 }
 const pending=delta.filter(j=>j.status==='UNKNOWN');assert.deepEqual(pending.map(key),['S015/C04']);
}
export function spliceDelta(original,delta,catalog){
 validateDelta(delta,catalog);const byKey=new Map(delta.map(j=>[key(j),j])),before=judgmentSpans(original);assert.equal(before.length,557);let result=original;
 for(const s of [...before].reverse())if(byKey.has(key(s.value))){assert.equal(s.value.status,'UNKNOWN');assert.equal(s.value.reason,'');assert.deepEqual(s.value.evidence,[]);const indent=/[^\n]*$/.exec(result.slice(0,s.start))[0];assert.equal(indent.trim(),'');result=result.slice(0,s.start)+JSON.stringify(byKey.get(key(s.value)),null,2).replaceAll('\n',`\n${indent}`)+result.slice(s.end);}
 const raw=(text,spans)=>spans.filter(s=>!byKey.has(key(s.value))).map(s=>[key(s.value),text.slice(s.start,s.end)]);const after=judgmentSpans(result);assert.equal(after.length,557);assert.equal(raw(original,before).length,503);assert.deepEqual(raw(result,after),raw(original,before));
 const expectedDocument=JSON.parse(original);expectedDocument.judgments=expectedDocument.judgments.map(j=>byKey.get(key(j))??j);assert.deepEqual(JSON.parse(result),expectedDocument);return result;
}
export function prepare(){
 const paths={initial:'planejamento/revisao-semantica-01-16-v1.json',results:'planejamento/revisao-semantica-32-45-v1.json',v4:'validacao/cientifica/extracao-material-v4.json',v9:'validacao/cientifica/extracao-material-v9.json',inventory:'validacao/slides-inventory-v6.json',target:'validacao/slides-review-v6.json'};
 const bindings=new Map(),freeze=(file,expectedHash)=>{file=path.resolve(file);const h=sha(fs.readFileSync(file));if(expectedHash)assert.equal(h,expectedHash,file);assert.ok(!bindings.has(file)||bindings.get(file)===h);bindings.set(file,h);return{path:file,sha256:h};};
 const docs={};for(const[n,p]of Object.entries(paths)){freeze(path.join(project,p),pins[n]);docs[n]=read(path.join(project,p));}
 const{initial,results,v4,v9,inventory}=docs;assert.equal(v9.slides.length,46);assert.equal(inventory.slides.length,46);assert.equal(docs.target.inventory_sha256,pins.inventory);
 for(const s of inventory.source_files)freeze(path.resolve(project,'validacao',s.path),s.sha256);freeze(path.resolve(project,'validacao',inventory.pdf.path),inventory.pdf.sha256);
 const catalogPath=path.join(repository,'.agents/skills/create-html-slides/references/review-criteria.json'),catalog=read(catalogPath);freeze(catalogPath,docs.target.catalog_sha256);
 assert.equal(initial.source_files.length,32);for(const s of initial.source_files)freeze(s.path,s.sha256);for(const s of results.sources.filter(s=>s.id!=='HTML'))freeze(s.path,s.sha256);
 const supports=[['planejamento/rechecagem-semantica-reparos-1-17-19-v1.json','3873df8a1a61d11959ba9809f4923a5de8c30570c5a113d69b2f9ad29a779290'],['planejamento/rechecagem-tokens-36-41-v1.json','88fb2a47aaa80a08ef8abd76ebe2bf5adeac2c366ae6e2a64de552e5bf3cb494'],['planejamento/reconciliacao-quantitativos-grafo-v1.json','e729f55f1ec357caad1f137ddf767b07364b875881cd814362b940483489a34e'],['planejamento/revisao-ilustracoes-inhi-inel-v1.md','1c26b5f73d1b5e76789bfda9e10bb1cb3793ce25c8be8f078ea8e6aa1ea5cb9a'],['validacao/evento-contatos-v2.json','778a75987e7e5f76c6eef1f85d50bd35adbea6e9eb61661dda722dd609c4b265']].map(([p,h])=>freeze(path.join(project,p),h));
 const dependencyPackets=[];
 for(const[p,h]of [['planejamento/reconciliacao-semantica-resultados-v9/correspondencia.json','1b3980380de817d9162984be10e42070ff9e0013eaa0662e6e72d05acff36d1e'],['planejamento/reconciliacao-semantica-metodo-v9/correspondencia.json','327c05e77ad4a80f52abd67160cfacb7cd6ee7e7f73ee690f9e44d5f41e51691']]){
  const packet=freeze(path.join(project,p),h),data=read(packet.path);for(const j of data.delta)assert.deepEqual(docs.target.judgments.find(x=>key(x)===key(j)),j,'Parecer dependente mudou.');dependencyPackets.push(packet);
 }
 // Exact v9 capture plus current inventory binds all dependency speech/content;
 // do not treat old aggregate review hashes as current approval.
 const tokenRecheck=read(supports[1].path);assert.equal(tokenRecheck.rendered.find(s=>s.id===36).notes,v9.slides[35].canonical_speech.notes);
 const linkPath=path.join(project,'src/content/presentation-links.json'),links=read(linkPath);freeze(linkPath);assert.equal(links.linkedin,'https://www.linkedin.com/in/rrdls/');assert.equal(links.repository,'https://github.com/rrdls/sinapi-kg-entity-linking');
 const article=initial.source_files.find(s=>s.path.endsWith('/sbc-template.tex'));assert.ok(fs.readFileSync(article.path,'utf8').includes(links.repository));
 const eventProof=read(supports[4].path);for(const r of eventProof.qr){freeze(path.resolve(project,r.image.path),r.image.sha256);assert.equal(r.decoded,links.repository);}
 const imageRecords=[];for(const id of ids){const s=inventory.slides[id-1];imageRecords.push({id,image:freeze(path.resolve(project,'validacao',s.image.path),s.image.sha256),pdf_image:freeze(path.resolve(project,'validacao',s.pdf_image.path),s.pdf_image.sha256)});}
 for(const field of ['image','pdf_image'])assert.equal(imageRecords.find(x=>x.id===1)[field].sha256,imageRecords.find(x=>x.id===42)[field].sha256,'Reprise não é a mesma capa.');
 for(const id of stable){compareStable(v4.slides[id-1],v9.slides[id-1]);const frozen=initial.freeze.slides.find(s=>s.id===id);assert.equal(sha(v4.slides[id-1].canonical_speech.notes),frozen.notes_sha256);}
 const master=freeze(path.resolve(project,'validacao/cientifica',v9.master_script.path),v9.master_script.sha256),masterText=fs.readFileSync(master.path,'utf8');
 const newByKey=new Map(fresh.map(j=>[key(j),j])),newSource=freeze(path.join(directory,'parecer-atual.mjs')),rootExam=freeze(path.join(directory,'REEXAME.md')),delta=[];
 for(const id of ids){const s=v9.slides[id-1],images=imageRecords.find(r=>r.id===id);assert.equal(s.title,inventory.slides[id-1].title);assert.equal(masterText.slice(s.canonical_speech.source_start_utf16,s.canonical_speech.source_end_utf16),s.canonical_speech.notes);
  for(const criterion of ['C02','C03','C04']){const unit=`S${String(id).padStart(3,'0')}`,pair=`${unit}/${criterion}`,freshJudgment=newByKey.get(pair);const origin=id<=16?initial:id===41?results:null,originPath=id<=16?paths.initial:paths.results,originHash=id<=16?pins.initial:pins.results;const prior=origin?.judgments.find(j=>key(j)===pair);
   const status=freshJudgment?.status??prior.status,reason=freshJudgment?.reason??prior.reason;
   const j={unit,criterion,status,reason:`Reexame v9, ${unit}: ${reason}`,na_condition:status==='NA'?catalog.slide.find(c=>c.id===criterion).na_condition:null,coordinator:'/root',basis:freshJudgment?'NEW_CURRENT_COORDINATOR_JUDGMENT':'LITERAL_CONTENT_AND_CONTEXT_RECONCILIATION',import_origin:prior?{unit,criterion,status:prior.status,reason:prior.reason,sha256:originHash}:null,evidence:[
    {...images.image,locator:`Tela ${id}, aberta individualmente nesta rodada; objetos/relações/valores descritos no motivo.`},
    {...images.pdf_image,locator:`Página PDF ${id}, aberta individualmente e confrontada com a tela.`},
    {path:path.join(project,paths.v9),sha256:pins.v9,locator:`/slides/${id-1}; objetos, SVG, rótulos, texto e fala atuais`},
    {...master,locator:`Fala ${id}, linhas ${s.canonical_speech.source_start_line}–${s.canonical_speech.source_end_line}`},
    {...rootExam,locator:`Tabela, tela ${id}; fontes, mudanças e conexões`},
    ...(freshJudgment?[{...newSource,locator:`fresh, ${pair}; novo exame localizado`}]:[{path:path.join(project,originPath),sha256:originHash,locator:`/judgments; ${pair}; /relationship_inventory; /trace_slides13_14`}]),
   ]};
   const primaryPaths=new Set(initial.source_files.map(s=>s.path));if(prior)j.evidence.push(...prior.evidence.filter(e=>primaryPaths.has(e.path)).map(e=>({...e})));
   if(id===15&&criterion==='C04')j.evidence.push({...supports[2],locator:'/summary; /historical_results; /mixed_relation_probe; pendência da definição histórica'});
   if(id===15)j.evidence.push({...supports[3],locator:'Substituições e limites dos desenhos atuais'});
   if([1,42].includes(id))j.evidence.push({...supports[0],locator:'/judgments, S001/C03; reparo dos papéis nomeados, não aprovação automática da capa atual'});
   if(id===41)j.evidence.push({...supports[1],locator:'/judgments, S041/C02; /connections; preparação na 36'},{...supports[4],locator:'/qr; mesmo hash atual, destino decodificado'});
   for(const e of j.evidence)freeze(e.path,e.sha256);delta.push(j);
  }
 }
 validateDelta(delta,catalog);return{status:'PREPARED_NOT_APPLIED',created_at:new Date().toISOString(),target_before_sha256:pins.target,delta,images:imageRecords,stable_ids:stable,fresh_pairs:fresh.map(key),initial_source_files:32,dependency_packets:dependencyPackets,bindings:[...bindings].map(([path,sha256])=>({path,sha256})),scope:{pairs:54,untouched:503,quantitative_pending:'S015/C04',not_approved:['C01','F21','deck']}};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){const packet=prepare();fs.writeFileSync(path.join(directory,'correspondencia.json'),JSON.stringify(packet,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify({status:packet.status,pairs:packet.delta.length,fresh:packet.fresh_pairs.length,bindings:packet.bindings.length}));}
