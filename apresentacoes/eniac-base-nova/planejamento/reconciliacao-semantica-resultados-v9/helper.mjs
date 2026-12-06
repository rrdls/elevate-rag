import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {judgmentSpans} from '../integracao-visual-v4/helper.mjs';

export const directory=path.dirname(fileURLToPath(import.meta.url));
export const project=path.resolve(directory,'../..');
const repository=path.resolve(project,'../..');
const unit=id=>`S${String(id).padStart(3,'0')}`;
export const key=j=>`${j.unit}/${j.criterion}`;
export const mapping=Object.freeze([...Array.from({length:9},(_,i)=>[i+32,i+32]),[42,43],[43,44],[44,45],[45,46]]);
export const expected=mapping.flatMap(([,id])=>['C02','C03','C04'].map(c=>`${unit(id)}/${c}`));
export const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const hash=file=>sha(fs.readFileSync(file));
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'));
export const target=path.join(project,'validacao/slides-review-v6.json');
const pins={
 origin:'061526eb78413c55046768f07bbb5a536a76c733e1837aa7b61c2f6eb2a81729',
 recheck:'88fb2a47aaa80a08ef8abd76ebe2bf5adeac2c366ae6e2a64de552e5bf3cb494',
 v5:'7f807366b17906c2b4ab34b8a62d3ca53b5f548c5ed5541f8820a5e678b78c54',
 v6:'df3ed3b1c58d7a5fa1f9519ba7dbd4d4375b1224c4ba4f57829c4d530b22c9b1',
 v9:'2b1b674b9d57156fd94c91a504d6198a2ad1b2316d4dd29bcd2a7b19cf10838b',
 inventory:'b357593297563d83cec6da99da03a477cdf1a5f9966c437479bb42db10d91cc8',
 target:'0e82c7d3af3571b012eddd13be84d781ec3cb20d1d72ee33656c19e929c76675'
};
export function bodyProjection(s){
 assert.ok(s.title&&typeof s.canonical_speech?.notes==='string');
 for(const k of ['html_blocks','html_text_nodes','svg_texts','labels','objects'])assert.ok(Array.isArray(s[k]),k);
 return {
  title:s.title,
  html_blocks:s.html_blocks,
  html_text_nodes:s.html_text_nodes,
  svg_texts:s.svg_texts,
  labels:s.labels.map(l=>l.path==='article'&&l.attribute==='aria-label'?{...l,text:l.text.replace(new RegExp(`^Slide ${s.id}: `),'Slide INDEX: ')}:l),
  // Article includes header/footer; all content-body objects are compared intact.
  objects:s.objects.filter(o=>!['article','footer'].includes(o.tag)).map(({screenshot,...o})=>o),
  notes:s.canonical_speech.notes
 };
}
export function verifySlide(old,current){
 assert.ok(Number.isInteger(old.id)&&Number.isInteger(current.id));
 assert.deepEqual(bodyProjection(current),bodyProjection(old),'Mudança de conteúdo, objeto, rótulo, SVG ou fala exige novo exame.');
}
const notes=s=>s.canonical_speech.notes;
export function verifyDependencies(v5,v9){
 const ids=[11,12,14,15,16,17,18,19,20,21,22,25,26,27,28,29,30,31];
 for(const id of ids){
  const a=v5.slides[id-1],b=v9.slides[id-1];
  const oldNotes=id===14?notes(a).replace('corrigem classificações','aplicam ajustes de classificação declarados'):notes(a);
  assert.equal(notes(b),oldNotes,`Fala dependente ${id}`);
  let oldBlocks=a.html_blocks.map(x=>x.text),newBlocks=b.html_blocks.map(x=>x.text);
  if(id===28)oldBlocks=oldBlocks.map((s,i)=>i===oldBlocks.length-1?s+' Códigos SINAPI: CAIXA (2023). Aceitabilidade: anotação do estudo.':s);
  if(id===31)oldBlocks=oldBlocks.map((s,i)=>i===0?'Como avaliamos os conjuntos de decisões':s);
  assert.deepEqual(newBlocks,oldBlocks,`Texto dependente ${id}`);
  assert.deepEqual(b.svg_texts.map(x=>x.text_content),a.svg_texts.map(x=>x.text_content),`SVG textual dependente ${id}`);
 }
 return ids;
}
export function validateDelta(delta,catalog){
 assert.deepEqual(delta.map(key).sort(),[...expected].sort(),'Cobertura exata de 39 pares.');
 for(const j of delta){
  assert.ok(['PASS','NA'].includes(j.status));assert.ok(j.reason.trim());assert.ok(j.evidence.length>=5);
  const c=catalog.slide.find(c=>c.id===j.criterion);assert.ok(c);
  assert.equal(j.na_condition,j.status==='NA'?c.na_condition:null);if(j.status==='NA')assert.ok(c.na_condition);
  assert.ok(j.import_origin);
  assert.ok(j.import_origin.status===j.status||(j.unit==='S036'&&j.criterion==='C02'&&j.import_origin.status==='FAIL'&&j.recheck_origin?.status==='PASS'&&j.recheck_origin.review_sha256===pins.recheck));
 }
}
export function spliceDelta(original,delta,catalog){
 validateDelta(delta,catalog);const byKey=new Map(delta.map(j=>[key(j),j]));
 const before=judgmentSpans(original);assert.equal(before.length,557);
 let result=original;
 for(const s of [...before].reverse())if(byKey.has(key(s.value))){
  assert.equal(s.value.status,'UNKNOWN');assert.equal(s.value.reason,'');assert.deepEqual(s.value.evidence,[]);
  const indent=/[^\n]*$/.exec(result.slice(0,s.start))[0];assert.equal(indent.trim(),'');
  result=result.slice(0,s.start)+JSON.stringify(byKey.get(key(s.value)),null,2).replaceAll('\n',`\n${indent}`)+result.slice(s.end);
 }
 const untouched=(text,spans)=>spans.filter(s=>!byKey.has(key(s.value))).map(s=>[key(s.value),text.slice(s.start,s.end)]);
 const after=judgmentSpans(result);assert.equal(after.length,557);assert.equal(untouched(original,before).length,518);
 assert.deepEqual(untouched(result,after),untouched(original,before));
 const expectedDocument=JSON.parse(original);expectedDocument.judgments=expectedDocument.judgments.map(j=>byKey.get(key(j))??j);
 assert.deepEqual(JSON.parse(result),expectedDocument);return result;
}
export function prepare(){
 const paths={origin:'planejamento/revisao-semantica-32-45-v1.json',recheck:'planejamento/rechecagem-tokens-36-41-v1.json',v5:'validacao/cientifica/extracao-material-v5.json',v6:'validacao/cientifica/extracao-material-v6.json',v9:'validacao/cientifica/extracao-material-v9.json',inventory:'validacao/slides-inventory-v6.json',target:'validacao/slides-review-v6.json'};
 const bindings=[];
 const freeze=(file,expectedHash)=>{file=path.resolve(file);const actual=hash(file);if(expectedHash)assert.equal(actual,expectedHash,file);bindings.push({path:file,sha256:actual});return{path:file,sha256:actual};};
 const docs={};for(const[n,p]of Object.entries(paths)){freeze(path.join(project,p),pins[n]);docs[n]=read(path.join(project,p));}
 const {origin,recheck,v5,v6,v9,inventory}=docs;
 assert.equal(v9.slides.length,46);assert.equal(inventory.slides.length,46);
 assert.equal(docs.target.inventory_sha256,pins.inventory);
 for(const source of inventory.source_files)freeze(path.resolve(project,'validacao',source.path),source.sha256);
 freeze(path.resolve(project,'validacao',inventory.pdf.path),inventory.pdf.sha256);
 const catalogFile=path.join(repository,'.agents/skills/create-html-slides/references/review-criteria.json');
 const catalog=read(catalogFile);freeze(catalogFile,docs.target.catalog_sha256);
 const primary=[];for(const source of origin.sources)if(source.id!=='HTML'){freeze(source.path,source.sha256);primary.push(source.id);}
 assert.equal(primary.length,43);
 const htmlPath=path.join(project,'src/SlideBodyMore.tsx');const oldHTML=execFileSync('git',['show','2845e49dfa1f10bac469dde3c2e6d9efff2ce1d8:apresentacoes/eniac-html/src/SlideBodyMore.tsx'],{cwd:repository});
 assert.equal(sha(oldHTML),origin.sources.find(s=>s.id==='HTML').sha256);
 const currentHTML=fs.readFileSync(htmlPath,'utf8');freeze(htmlPath);
 const cases=['hit-chart','recall-chart','stage-table','attribute-table','tokens','noanswers','trace','limitations','references'];
 for(const c of cases){const find=s=>s.split('\n').filter(l=>l.trim().startsWith('case ')&&l.includes(`case '${c}':`));assert.equal(find(oldHTML.toString()).length,1,c);assert.deepEqual(find(currentHTML),find(oldHTML.toString()));}
 const functions=s=>s.slice(s.indexOf('function Panel('),s.indexOf('export function SlideBodyMore('));assert.ok(functions(currentHTML).includes('PerformanceChart'));assert.equal(functions(currentHTML),functions(oldHTML.toString()));
 const dependencies=verifyDependencies(v5,v9);
 const master=freeze(path.resolve(project,'validacao/cientifica',v9.master_script.path),v9.master_script.sha256);
 const masterText=fs.readFileSync(master.path,'utf8');
 const correspondence=[];const delta=[];
 for(const[oldId,id]of mapping){
  const baseline=oldId===36||oldId===45?v6:v5;
  verifySlide(baseline.slides[oldId-1],v9.slides[id-1]);
  const oldSlide=origin.slides.find(s=>s.id===oldId);assert.equal(oldSlide.notes,v5.slides[oldId-1].canonical_speech.notes);
  if(oldId===36||oldId===45){const checked=recheck.rendered.find(s=>s.id===oldId);assert.equal(checked.notes,v9.slides[id-1].canonical_speech.notes);}
  const slide=v9.slides[id-1],entry=inventory.slides[id-1];assert.equal(entry.title,slide.title);
  assert.equal(masterText.slice(slide.canonical_speech.source_start_utf16,slide.canonical_speech.source_end_utf16),slide.canonical_speech.notes);
  const image=freeze(path.resolve(project,'validacao',entry.image.path),entry.image.sha256);
  const pdfImage=freeze(path.resolve(project,'validacao',entry.pdf_image.path),entry.pdf_image.sha256);
  correspondence.push({old_id:oldId,current_id:id,baseline:baseline.output_version,title:slide.title,notes_sha256:sha(slide.canonical_speech.notes),html_blocks:slide.html_blocks.length,svg_texts:slide.svg_texts.length,labels:slide.labels.length,body_objects:bodyProjection(slide).objects.length,image,pdf_image:pdfImage});
  for(const criterion of ['C02','C03','C04']){
   const index=origin.judgments.findIndex(j=>j.unit===unit(oldId)&&j.criterion===criterion);assert.ok(index>=0);
   const old=origin.judgments[index];const special=oldId===36&&criterion==='C02';
   const effective=special?recheck.judgments.find(j=>j.unit==='S036'&&j.criterion==='C02'):old;
   assert.ok(['PASS','NA'].includes(effective.status));
   let reason=effective.reason;
   if(oldId===36&&!special)reason=criterion==='C03'?'Razão e contadores continuam relacionados ao mesmo modelo/k, não a preço ou latência. A fala atual define token e metadados antes dos números; a atribuição do prefixo compartilhado permanece distinta de execução física independente.':'Médias de chamadas 2234/354 e 2248/354, médias de tokens em milhares e razões dos totais foram preservadas. A definição de token foi reparada e reexaminada separadamente em C02; não há lacuna conceitual atual a herdar do motivo antigo.';
   if(id===46&&criterion==='C02')reason+=' A sexta entrada Google identifica a fonte conceitual preparada na fala 36, com limite explícito quanto ao tokenizador histórico; não introduz um mecanismo novo nesta lista.';
   const j={unit:unit(id),criterion,status:effective.status,reason:`Reexame v9, tela ${id} («${slide.title}»): ${reason}`,evidence:[
    {...image,locator:`Tela ${id}, imagem inteira aberta pelo coordenador nesta rodada; elementos referidos no motivo.`},
    {...pdfImage,locator:`PDF atual, página ${id}, raster inteiro aberto e confrontado com a tela.`},
    {path:path.join(project,paths.v9),sha256:pins.v9,locator:`/slides/${id-1}; html_blocks, svg_texts, labels, objects e canonical_speech`},
    {...master,locator:`Fala da tela ${id}, linhas ${slide.canonical_speech.source_start_line}–${slide.canonical_speech.source_end_line}`},
    {path:path.join(project,paths.origin),sha256:pins.origin,locator:`/judgments/${index}; /graph_inventory/${unit(oldId)}; /recalculations; origens históricas, não hashes atuais de imagens`},
    ...old.evidence.filter(e=>e.source_id&&e.source_id!=='HTML').map(e=>({...e})),
   ],na_condition:effective.na_condition,import_origin:{unit:old.unit,criterion:old.criterion,status:old.status,reason:old.reason,reviewer:origin.reviewer,review_sha256:pins.origin},coordinator:'/root'};
   if(special){j.recheck_origin={status:effective.status,review_sha256:pins.recheck};j.evidence.push({path:path.join(project,paths.recheck),sha256:pins.recheck,locator:'/judgments/0; /connections; /primary_source_consultation'});}
   // Never preserve a stale primary binding by replacing its hash silently.
   for(const e of j.evidence)freeze(e.path,e.sha256);
   delta.push(j);
  }
 }
 validateDelta(delta,catalog);
 return{delta,catalog,bindings,correspondence,dependencies,primary_sources:primary,composition_cases:cases,target_before_sha256:pins.target,scope:{pairs:39,untouched:518,excluded:[41,42],not_approved:['C01','F21','deck','C04/S015']}};
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const prepared=prepare();const output=path.join(directory,'correspondencia.json');assert.ok(!fs.existsSync(output));
 fs.writeFileSync(output,JSON.stringify({...prepared,catalog:undefined,created_at:new Date().toISOString(),status:'PREPARED_NOT_APPLIED'},null,2)+'\n',{flag:'wx'});
 console.log(JSON.stringify({status:'PREPARED_NOT_APPLIED',pairs:prepared.delta.length,correspondence:prepared.correspondence.length,primary_sources:prepared.primary_sources.length,output}));
}
