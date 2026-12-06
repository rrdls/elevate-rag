import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {sha,bodyProjection,key} from '../reconciliacao-semantica-resultados-v9/helper.mjs';
import {judgmentSpans} from '../integracao-visual-v4/helper.mjs';
export {sha,key};
export const directory=path.dirname(fileURLToPath(import.meta.url));
export const project=path.resolve(directory,'../..'),repository=path.resolve(project,'../..');
export const target=path.join(project,'validacao/slides-review-v6.json');
export const ids=Array.from({length:15},(_,i)=>i+17);
export const expected=ids.flatMap(i=>['C02','C03','C04'].map(c=>`S${String(i).padStart(3,'0')}/${c}`));
export const pins={origin:'3bd9f8068adf09cd7128cb4ff6cc8df094f6e6abf8aafc34d07be022a6b52aae',repair:'3873df8a1a61d11959ba9809f4923a5de8c30570c5a113d69b2f9ad29a779290',c02:'18ae0ad9fb680f950c4aa1adf8bf8b25f5cfeae2e1fd5d66fef26346f93913f5',v4:'94888174e10d555ccb66d72b80212dabc1a30a404e4ac98d3d14ec47687d0f78',v6:'df3ed3b1c58d7a5fa1f9519ba7dbd4d4375b1224c4ba4f57829c4d530b22c9b1',v9:'2b1b674b9d57156fd94c91a504d6198a2ad1b2316d4dd29bcd2a7b19cf10838b',target:'7164a35149f376d64f1d45cbe6e51c7707c359116bbd4fda652856fa4fe2848b',inventory:'b357593297563d83cec6da99da03a477cdf1a5f9966c437479bb42db10d91cc8'};
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
export function normalizeSvgBindings(html){
 const definitions=[...html.matchAll(/\bid="(_r_[a-z0-9]+_-[a-zA-Z0-9_-]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(definitions).size,definitions.length,'Definição SVG duplicada.');
 const map=new Map(definitions.map((id,i)=>[id,`LOCAL_SVG_${i}`]));
 const normalized=html.replace(/\bid="(_r_[a-z0-9]+_-[a-zA-Z0-9_-]+)"/g,(_,id)=>`id="${map.get(id)}"`).replace(/url\(#(_r_[a-z0-9]+_-[a-zA-Z0-9_-]+)\)/g,(_,id)=>{assert.ok(map.has(id),'Referência SVG sem definição local.');return `url(#${map.get(id)})`;});
 assert.ok(!/_r_[a-z0-9]+_-/.test(normalized),'ID React fora das posições autorizadas.');return normalized;
}
function normalizeObjects(p){
 p.objects=p.objects.map(o=>{const html=normalizeSvgBindings(o.outer_html);return{...o,outer_html:html,outer_html_sha256:sha(html)};});return p;
}
const credit=' Códigos SINAPI: CAIXA (2023). Aceitabilidade: anotação do estudo.';
export function projectSlide(s,current=false){
 const p=structuredClone(bodyProjection(s));
 if(s.id===28&&current){
  const node=p.html_text_nodes.at(-1);assert.equal(node.raw_text,credit);assert.equal(node.path,p.html_blocks.at(-1).path);
  p.html_text_nodes.pop();const block=p.html_blocks.at(-1);assert.ok(block.text.endsWith(credit));block.text=block.text.slice(0,-credit.length);assert.equal(block.text_node_ids.at(-1),node.id);block.text_node_ids.pop();
  p.objects=p.objects.map(o=>{if(!o.outer_html.includes(credit))return o;assert.equal(o.outer_html.split(credit).length,2);const html=o.outer_html.replace(credit,'');return{...o,outer_html:html,outer_html_sha256:sha(html)};});
 }
 if(s.id===31){
  assert.equal(s.title,current?'Como avaliamos os conjuntos de decisões':'Precisão, revocação e F1 medem conjuntos de decisões');
  delete p.title;p.html_blocks=p.html_blocks.filter(x=>x.role!=='title');p.html_text_nodes=p.html_text_nodes.filter(x=>!x.path.startsWith('h1:'));
  p.labels=p.labels.filter(x=>x.path!=='article');p.objects=p.objects.filter(x=>x.tag!=='h1');
  const boxes=current?[[56,181.953125,1488,642.046875],[485,454.921875,24,24],[989,454.921875,24,24],[989,545.015625,24,24]]:[[56,251.90625,1488,572.09375],[485,489.90625,24,24],[989,489.90625,24,24],[989,580,24,24]];
  assert.deepEqual(p.objects.map(o=>[o.box.x,o.box.y,o.box.width,o.box.height]),boxes,'Realocação 31 diferente da inspecionada.');
  p.objects=p.objects.map(({box,...o})=>o);
 }
 return normalizeObjects(p);
}
export function compareSlide(old,current){assert.equal(old.id,current.id);assert.deepEqual(projectSlide(current,true),projectSlide(old,false),'Mudança material fora dos reparos delimitados.');}
export function validateDelta(delta,catalog){
 assert.deepEqual(delta.map(key).sort(),[...expected].sort(),'Exatamente 45 pares.');
 for(const j of delta){
  assert.ok(['PASS','NA'].includes(j.status));assert.ok(j.reason.trim());assert.ok(j.evidence.length>=6);
  const c=catalog.slide.find(x=>x.id===j.criterion);assert.ok(c);assert.equal(j.na_condition,j.status==='NA'?c.na_condition:null);if(j.status==='NA')assert.ok(c.na_condition);
  assert.ok(j.import_origin);
  if(j.import_origin.status!==j.status)assert.ok(['S017/C03','S019/C03','S019/C04'].includes(key(j))&&j.import_origin.status==='FAIL'&&j.status==='PASS'&&j.recheck_origin?.sha256===pins.repair);
  if(key(j)==='S017/C02')assert.equal(j.recheck_origin?.sha256,pins.c02,'C02/17 exige motivo novo próprio.');
 }
}
export function spliceDelta(original,delta,catalog){
 validateDelta(delta,catalog);const byKey=new Map(delta.map(j=>[key(j),j])),before=judgmentSpans(original);assert.equal(before.length,557);let result=original;
 for(const s of [...before].reverse())if(byKey.has(key(s.value))){assert.equal(s.value.status,'UNKNOWN');assert.equal(s.value.reason,'');assert.deepEqual(s.value.evidence,[]);const indent=/[^\n]*$/.exec(result.slice(0,s.start))[0];assert.equal(indent.trim(),'');result=result.slice(0,s.start)+JSON.stringify(byKey.get(key(s.value)),null,2).replaceAll('\n',`\n${indent}`)+result.slice(s.end);}
 const raw=(text,spans)=>spans.filter(s=>!byKey.has(key(s.value))).map(s=>[key(s.value),text.slice(s.start,s.end)]);
 const after=judgmentSpans(result);assert.equal(after.length,557);assert.equal(raw(original,before).length,512);assert.deepEqual(raw(result,after),raw(original,before));
 const expectedDocument=JSON.parse(original);expectedDocument.judgments=expectedDocument.judgments.map(j=>byKey.get(key(j))??j);assert.deepEqual(JSON.parse(result),expectedDocument);return result;
}
export function prepare(){
 const paths={origin:'planejamento/revisao-semantica-17-31-v1.json',repair:'planejamento/rechecagem-semantica-reparos-1-17-19-v1.json',c02:'planejamento/rechecagem-c02-slide-17-v1.json',v4:'validacao/cientifica/extracao-material-v4.json',v6:'validacao/cientifica/extracao-material-v6.json',v9:'validacao/cientifica/extracao-material-v9.json',target:'validacao/slides-review-v6.json',inventory:'validacao/slides-inventory-v6.json'};
 const bindings=new Map(),freeze=(file,expectedHash)=>{file=path.resolve(file);const h=sha(fs.readFileSync(file));if(expectedHash)assert.equal(h,expectedHash,file);assert.ok(!bindings.has(file)||bindings.get(file)===h);bindings.set(file,h);return{path:file,sha256:h};};
 const docs={};for(const[n,p]of Object.entries(paths)){freeze(path.join(project,p),pins[n]);docs[n]=read(path.join(project,p));}
 const{origin,repair,c02,v4,v6,v9,inventory}=docs;assert.equal(v9.slides.length,46);assert.equal(inventory.slides.length,46);assert.equal(docs.target.inventory_sha256,pins.inventory);
 for(const s of inventory.source_files)freeze(path.resolve(project,'validacao',s.path),s.sha256);
 freeze(path.resolve(project,'validacao',inventory.pdf.path),inventory.pdf.sha256);
 const catalogPath=path.join(repository,'.agents/skills/create-html-slides/references/review-criteria.json'),catalog=read(catalogPath);freeze(catalogPath,docs.target.catalog_sha256);
 const sources=origin.sources.filter(s=>!['HTML_BODY','HTML_MORE'].includes(s.id));for(const s of sources)freeze(s.path,s.sha256);
 // Historical composition bytes, then exact current cases; only the repaired
 // sample label and the independently examined credit are omitted here.
 const composition=[];
 for(const[file,commit,cases]of [['SlideBody.tsx','d8c6ec4ecc9409be1c79d2fce098f067046fefad',['routing','family','retrieval','disambiguation']],['SlideBodyMore.tsx','2845e49dfa1f10bac469dde3c2e6d9efff2ce1d8',['worked-flow','indexing','representations','lexical-mechanism','fusion','dataset','protocol','metrics','f1']]]){
  const currentPath=path.join(project,'src',file),old=execFileSync('git',['show',`${commit}:apresentacoes/eniac-html/src/${file}`],{cwd:repository,encoding:'utf8'}),now=fs.readFileSync(currentPath,'utf8');
  assert.equal(sha(old),origin.sources.find(s=>s.id===(file==='SlideBody.tsx'?'HTML_BODY':'HTML_MORE')).sha256);
  for(const c of cases){const get=s=>s.split('\n').filter(l=>l.trim().startsWith('case ')&&l.includes(`case '${c}':`));assert.equal(get(old).length,1,c);assert.deepEqual(get(now),get(old));}
  freeze(currentPath);composition.push({file,commit,cases});
 }
 const master=freeze(path.resolve(project,'validacao/cientifica',v9.master_script.path),v9.master_script.sha256),masterText=fs.readFileSync(master.path,'utf8');
 assert.equal(c02.snapshot.speech_paragraph.text,v9.slides[16].canonical_speech.notes);assert.equal(sha(c02.snapshot.speech_paragraph.text),c02.snapshot.speech_paragraph_sha256);
 const dependencies=[];
 for(const id of [5,11,12,13,14,15,16,34,35]){
  const a=v4.slides[id-1],b=v9.slides[id-1];assert.equal(b.canonical_speech.notes,id===14?a.canonical_speech.notes.replace('corrigem classificações','aplicam ajustes de classificação declarados'):a.canonical_speech.notes,`Preparação/fala ${id}`);
  assert.deepEqual(b.html_blocks.map(x=>x.text),a.html_blocks.map(x=>x.text),`Preparação/texto ${id}`);dependencies.push({id,title:b.title,notes_sha256:sha(b.canonical_speech.notes)});
 }
 const delta=[],correspondence=[];
 const rootExam=freeze(path.join(directory,'REEXAME.md'));
 const originalCompound=freeze(origin.versions.compound.path,origin.versions.compound.sha256),originalCompoundText=fs.readFileSync(originalCompound.path,'utf8');
 for(const id of ids){const current=v9.slides[id-1],baseline=[17,19].includes(id)?v6:v4;compareSlide(baseline.slides[id-1],current);
  const historical=origin.slides.find(s=>s.id===id);assert.equal(historical.evidence.markup.sha256,pins.v4);assert.ok(originalCompoundText.includes(v4.slides[id-1].canonical_speech.notes));
  assert.equal(masterText.slice(current.canonical_speech.source_start_utf16,current.canonical_speech.source_end_utf16),current.canonical_speech.notes);
  const entry=inventory.slides[id-1];assert.equal(entry.title,current.title);const image=freeze(path.resolve(project,'validacao',entry.image.path),entry.image.sha256),pdfImage=freeze(path.resolve(project,'validacao',entry.pdf_image.path),entry.pdf_image.sha256);
  correspondence.push({id,title:current.title,baseline:baseline.output_version,image,pdf_image:pdfImage,notes_sha256:sha(current.canonical_speech.notes),special_review:[17,19,28,31].includes(id),svg_binding_rename_only:[18,23,27].includes(id)});
  for(const criterion of ['C02','C03','C04']){
   const pair=`S${String(id).padStart(3,'0')}/${criterion}`,index=origin.judgments.findIndex(j=>key(j)===pair);assert.ok(index>=0);const old=origin.judgments[index];let effective=old,recheck=null;
   if(pair==='S017/C02'){effective=c02.judgments[0];recheck={path:path.join(project,paths.c02),sha256:pins.c02,locator:'/judgments/0; /concept_dependencies; /snapshot/speech_paragraph'};}
   else if(['S017/C03','S019/C03','S019/C04'].includes(pair)){effective=repair.judgments.find(j=>key(j)===pair);recheck={path:path.join(project,paths.repair),sha256:pins.repair,locator:`/judgments; ${pair}; /branch_option_probe; /dependencies`};}
   assert.ok(['PASS','NA'].includes(effective.status));let reason=effective.reason;
   if(id===19&&criterion==='C02')reason+=' O rótulo atual Amostra de opções e a frase correspondente da fala delimitam o subconjunto, sem esconder o mecanismo de preparo/recepção.';
   if(id===28)reason+=' O crédito atual separa a origem dos códigos CAIXA da aceitabilidade anotada, sem alterar conjunto, fala ou procedimento.';
   if(id===31)reason+=' O título atual é organizacional; as definições, a notação, a conta e a fala examinadas foram preservadas.';
   const j={unit:old.unit,criterion,status:effective.status,reason:`Reexame v9, tela ${id} («${current.title}»): ${reason}`,na_condition:effective.na_condition,coordinator:'/root',import_origin:{unit:old.unit,criterion:old.criterion,status:old.status,reason:old.reason,reviewer:origin.reviewer,sha256:pins.origin},evidence:[
    {...image,locator:`Tela ${id}, aberta individualmente pelo coordenador; relações/valores referidos no motivo.`},
    {...pdfImage,locator:`Página PDF ${id}, aberta individualmente e confrontada com a tela.`},
    {path:path.join(project,paths.v9),sha256:pins.v9,locator:`/slides/${id-1}; canonical_speech, html_blocks, svg_texts, labels, objects`},
    {...master,locator:`Fala ${id}, linhas ${current.canonical_speech.source_start_line}–${current.canonical_speech.source_end_line}`},
    {path:path.join(project,paths.origin),sha256:pins.origin,locator:`/judgments/${index}; /graph_inventory; /recalculations; origem histórica preservada`},
    {...rootExam,locator:`Tabela, tela ${id}; mudanças e dependências delimitadas`},
    ...old.evidence.filter(e=>e.source_id&&!['HTML_BODY','HTML_MORE'].includes(e.source_id)).map(e=>({...e}))
   ]};if(recheck){j.recheck_origin=recheck;j.evidence.push(recheck);}for(const e of j.evidence)freeze(e.path,e.sha256);delta.push(j);
  }
 }
 validateDelta(delta,catalog);return{status:'PREPARED_NOT_APPLIED',created_at:new Date().toISOString(),target_before_sha256:pins.target,delta,correspondence,dependencies,composition,primary_sources:sources.map(s=>s.id),bindings:[...bindings].map(([path,sha256])=>({path,sha256})),scope:{pairs:45,untouched:512,not_approved:['C01','F21','deck','C04/S015']}};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){const p=prepare(),out=path.join(directory,'correspondencia.json');fs.writeFileSync(out,JSON.stringify(p,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify({status:p.status,pairs:p.delta.length,slides:p.correspondence.length,primary_sources:p.primary_sources.length,bindings:p.bindings.length}));}
