import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {directory,project,sha,key,ids,pins,normalizeSvgBindings,compareSlide,validateDelta,spliceDelta} from './helper.mjs';
import {judgmentSpans} from '../integracao-visual-v4/helper.mjs';
const read=file=>JSON.parse(fs.readFileSync(file));
const packet=read(path.join(directory,'correspondencia.json'));
const catalog=read(path.resolve(project,'../../.agents/skills/create-html-slides/references/review-criteria.json'));
const capture=v=>read(path.join(project,`validacao/cientifica/extracao-material-v${v}.json`));
const v4=capture(4),v6=capture(6),v9=capture(9);
const baseline=execFileSync('git',['show','e1fda315f7599a95177233dacbd7b40e0c5238bb:apresentacoes/eniac-html/validacao/slides-review-v6.json'],{cwd:project,encoding:'utf8'});
test('45 pares, 15 confrontos e 34 fontes atuais; vínculos íntegros',()=>{
 assert.equal(sha(baseline),pins.target);validateDelta(packet.delta,catalog);assert.equal(packet.correspondence.length,15);assert.equal(packet.primary_sources.length,34);
 for(const id of ids)compareSlide(([17,19].includes(id)?v6:v4).slides[id-1],v9.slides[id-1]);
 for(const e of packet.bindings)assert.equal(sha(e.path===path.join(project,'validacao/slides-review-v6.json')?baseline:fs.readFileSync(e.path)),e.sha256,e.path);
 const states={};for(const j of packet.delta)states[j.status]=(states[j.status]??0)+1;assert.deepEqual(states,{PASS:42,NA:3});
});
test('omissão, duplicação, par fora do escopo e evidência removida bloqueiam',()=>{
 assert.throws(()=>validateDelta(packet.delta.slice(1),catalog));
 for(const mutate of [d=>d[0]=d[1],d=>d[0].unit='S016',d=>d[0].criterion='C01',d=>d[0].evidence=[]]){const d=structuredClone(packet.delta);mutate(d);assert.throws(()=>validateDelta(d,catalog));}
});
test('FAIL só é substituído pelos três reexames exatos; C02/17 tem parecer próprio',()=>{
 for(const pair of ['S017/C02','S017/C03','S019/C03','S019/C04']){const d=structuredClone(packet.delta);delete d.find(j=>key(j)===pair).recheck_origin;assert.throws(()=>validateDelta(d,catalog));}
 const d=structuredClone(packet.delta);d.find(j=>key(j)==='S020/C03').import_origin.status='FAIL';assert.throws(()=>validateDelta(d,catalog));
});
test('NA exige a condição literal do catálogo',()=>{
 const d=structuredClone(packet.delta);d.find(j=>j.status==='NA').na_condition='Sem tempo para examinar';assert.throws(()=>validateDelta(d,catalog));
});
test('mudança de valor, fala, seta, rótulo ou geometria não autorizada é detectada',()=>{
 for(const mutate of [s=>s.html_blocks[1].text+='!',s=>s.canonical_speech.notes+='!',s=>s.objects[2].outer_html+='!',s=>s.labels[0].text+='!',s=>s.objects[2].box.x+=5]){
  const s=structuredClone(v9.slides[19]);mutate(s);assert.throws(()=>compareSlide(v4.slides[19],s));
 }
});
test('renomeação SVG preserva definições/destinos; referência trocada ou faltante não passa',()=>{
 const a='<svg><defs><linearGradient id="_r_a_-x"></linearGradient><linearGradient id="_r_a_-y"></linearGradient></defs><path fill="url(#_r_a_-x)"></path></svg>';
 const b=a.replaceAll('_r_a_','_r_z_');assert.equal(normalizeSvgBindings(a),normalizeSvgBindings(b));
 assert.notEqual(normalizeSvgBindings(a),normalizeSvgBindings(b.replace('fill="url(#_r_z_-x)"','fill="url(#_r_z_-y)"')));
 assert.throws(()=>normalizeSvgBindings(a.replace('fill="url(#_r_a_-x)"','fill="url(#_r_a_-missing)"')));
 assert.throws(()=>normalizeSvgBindings(a.replace('id="_r_a_-y"','id="_r_a_-x"')));
});
test('crédito 28 e título/realocação 31 são delimitados; outras mudanças falham',()=>{
 const a=structuredClone(v9.slides[27]);a.html_text_nodes.at(-1).raw_text+='!';assert.throws(()=>compareSlide(v4.slides[27],a));
 const b=structuredClone(v9.slides[30]);b.title='Outro título';assert.throws(()=>compareSlide(v4.slides[30],b));
 const c=structuredClone(v9.slides[30]);c.objects.find(o=>o.id==='O0005').box.y+=1;assert.throws(()=>compareSlide(v4.slides[30],c));
 const d=structuredClone(v9.slides[30]);d.canonical_speech.notes+=' novo resultado';assert.throws(()=>compareSlide(v4.slides[30],d));
});
test('aplicação preserva literalmente os outros 512 objetos e os metadados',()=>{
 const candidate=spliceDelta(baseline,packet.delta,catalog),scope=new Set(packet.delta.map(key));
 const raw=(text)=>judgmentSpans(text).filter(s=>!scope.has(key(s.value))).map(s=>[key(s.value),text.slice(s.start,s.end)]);
 assert.equal(raw(candidate).length,512);assert.deepEqual(raw(candidate),raw(baseline));
 const j=JSON.parse(candidate);assert.equal(j.judgments.find(x=>key(x)==='S015/C04').status,'UNKNOWN');assert.ok(j.judgments.filter(x=>x.criterion==='C01'||x.unit==='deck').every(x=>x.status==='UNKNOWN'));
 assert.throws(()=>spliceDelta(candidate,packet.delta,catalog));
});
