import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {directory,project,sha,key,mapping,expected,bodyProjection,verifySlide,verifyDependencies,validateDelta,spliceDelta} from './helper.mjs';
import {judgmentSpans} from '../integracao-visual-v4/helper.mjs';
const read=p=>JSON.parse(fs.readFileSync(p));
const packet=read(path.join(directory,'correspondencia.json'));
const catalog=read(path.resolve(project,'../../.agents/skills/create-html-slides/references/review-criteria.json'));
const capture=v=>read(path.join(project,`validacao/cientifica/extracao-material-v${v}.json`));
const v5=capture(5),v6=capture(6),v9=capture(9);
const baseline=execFileSync('git',['show','f203255733058905e808e42f0c60ce10db2d1f7f:apresentacoes/eniac-html/validacao/slides-review-v6.json'],{cwd:project,encoding:'utf8'});

test('39 pares e 13 correspondências reais; fontes e evidências conservam bytes',()=>{
 assert.equal(sha(baseline),packet.target_before_sha256);
 assert.equal(packet.delta.length,39);assert.equal(packet.correspondence.length,13);assert.equal(packet.primary_sources.length,43);
 validateDelta(packet.delta,catalog);
 for(const [a,b]of mapping)verifySlide((a===36||a===45?v6:v5).slides[a-1],v9.slides[b-1]);
 for(const e of packet.bindings)assert.equal(sha(e.path===path.join(project,'validacao/slides-review-v6.json')?baseline:fs.readFileSync(e.path)),e.sha256,e.path);
 const statuses={};for(const j of packet.delta)statuses[j.status]=(statuses[j.status]??0)+1;
 assert.deepEqual(statuses,{PASS:30,NA:9});
});
test('omissão, duplicação e mapeamento por ID incorreto são rejeitados',()=>{
 assert.throws(()=>validateDelta(packet.delta.slice(1),catalog));
 const d=structuredClone(packet.delta);d[0]=structuredClone(d[1]);assert.throws(()=>validateDelta(d,catalog));
 const e=structuredClone(packet.delta);e[0].unit='S041';assert.throws(()=>validateDelta(e,catalog));
});
test('mudança de texto, rótulo, SVG, fala ou objeto exige reexame',()=>{
 for(const change of [s=>s.html_blocks[0].text+='!',s=>s.svg_texts[0].text_content='99',s=>s.labels[1].text='outro',s=>s.canonical_speech.notes+='!',s=>s.objects[2].outer_html='<div>alterado</div>']){
  const a=structuredClone(v9.slides[31]);change(a);assert.throws(()=>verifySlide(v5.slides[31],a));
 }
 const a=structuredClone(v9.slides[31]);delete a.canonical_speech;assert.throws(()=>bodyProjection(a));
});
test('preparações compartilhadas e correções delimitadas conferem; novo salto é rejeitado',()=>{
 assert.equal(verifyDependencies(v5,v9).length,18);
 const d=structuredClone(v9);d.slides[29].canonical_speech.notes='Definição removida';assert.throws(()=>verifyDependencies(v5,d));
 const e=structuredClone(v9);e.slides[27].html_blocks.at(-1).text+=' outra mudança';assert.throws(()=>verifyDependencies(v5,e));
});
test('NA literal e promoção de FAIL exigem a rechecagem exata',()=>{
 const d=structuredClone(packet.delta);d.find(j=>j.status==='NA').na_condition='Não quero revisar';assert.throws(()=>validateDelta(d,catalog));
 const e=structuredClone(packet.delta);e[0].import_origin.status='FAIL';assert.throws(()=>validateDelta(e,catalog));
 const f=structuredClone(packet.delta);delete f.find(j=>key(j)==='S036/C02').recheck_origin;assert.throws(()=>validateDelta(f,catalog));
});
test('aplicação altera somente 39 pares; preserva literalmente os outros 518',()=>{
 const candidate=spliceDelta(baseline,packet.delta,catalog),a=JSON.parse(candidate);
 assert.equal(a.judgments.length,557);
 const before=judgmentSpans(baseline),after=judgmentSpans(candidate),scope=new Set(expected);
 const raw=(text,spans)=>spans.filter(s=>!scope.has(key(s.value))).map(s=>text.slice(s.start,s.end));
 assert.deepEqual(raw(candidate,after),raw(baseline,before));assert.equal(raw(candidate,after).length,518);
 assert.equal(a.judgments.find(j=>key(j)==='S015/C04').status,'UNKNOWN');
 assert.ok(a.judgments.filter(j=>j.criterion==='C01'||j.unit==='deck').every(j=>j.status==='UNKNOWN'));
 assert.throws(()=>spliceDelta(candidate,packet.delta,catalog),'Não sobrescrever decisão examinada.');
});
test('delta não pode aprovar critério científico/global fora do escopo nem perder evidência',()=>{
 const d=structuredClone(packet.delta);d[0].criterion='C01';assert.throws(()=>validateDelta(d,catalog));
 const e=structuredClone(packet.delta);e[0].unit='deck';assert.throws(()=>validateDelta(e,catalog));
 const f=structuredClone(packet.delta);f[0].evidence=[];assert.throws(()=>validateDelta(f,catalog));
});
