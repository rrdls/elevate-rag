import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {directory,project,repository,baseline,validateDelta,spliceDelta,checkBindings,compareBody,key,sha} from './helper.mjs';
import {judgmentSpans} from '../integracao-visual-v4/helper.mjs';
import {inspectGeometry} from '../ferramentas/verificar-geometria-slides-v1.mjs';
import {inspectLocalResources} from '../ferramentas/registrar-fontes-locais-v1.mjs';

const read=file=>JSON.parse(fs.readFileSync(file));
const packet=read(path.join(directory,'correspondencia.json')),catalog=read(path.join(repository,'.agents/skills/create-html-slides/references/review-criteria.json'));
const before=execFileSync('git',['show',`${baseline}:apresentacoes/eniac-html/validacao/slides-review-v7.json`],{cwd:repository,encoding:'utf8'});
const inventory=read(path.join(project,'validacao/slides-inventory-v7.json')),browser=read(path.join(project,'validacao/navegador.json')),exported=read(path.join(project,'validacao/exportacao-pdf.json')),comparison=read(path.join(project,'validacao/comparacao-screen-print.json'));
const measured=read(path.join(directory,'medicoes.json'));
test('231 registros com origem efetivamente aplicada, 207 PASS/23 NA/1 UNKNOWN',()=>{
 validateDelta(packet.delta,catalog);checkBindings(packet.bindings);
 assert.equal(sha(before),packet.target_before_sha256);assert.equal(measured.geometry.length,46);assert.equal(measured.resources.length,46);
});
test('Omissão, duplicação, troca de tela e critério não solicitado bloqueiam',()=>{
 assert.throws(()=>validateDelta(packet.delta.slice(1),catalog));
 for(const mutate of [d=>d[0]=d[1],d=>d[0].unit='S047',d=>d[0].criterion='C01']){const d=structuredClone(packet.delta);mutate(d);assert.throws(()=>validateDelta(d,catalog));}
});
test('Pendência quantitativa não pode ser promovida nem desaparecer',()=>{
 for(const status of ['PASS','NA']){const d=structuredClone(packet.delta);d.find(j=>key(j)==='S015/C04').status=status;assert.throws(()=>validateDelta(d,catalog));}
 const d=structuredClone(packet.delta);d.find(j=>key(j)==='S015/C04').reason='';assert.throws(()=>validateDelta(d,catalog));
});
test('Origem falsa, genérica ou troca silenciosa de NA são rejeitadas',()=>{
 for(const mutate of [j=>j.import_origin.reason='correto',j=>j.reason='aprovado pelo ID',j=>j.import_origin.review_sha256='0'.repeat(64)]){
  const d=structuredClone(packet.delta);mutate(d.find(j=>key(j)==='S011/C03'));assert.throws(()=>validateDelta(d,catalog));
 }
 const d=structuredClone(packet.delta);d.find(j=>j.status==='NA').na_condition='Não há fonte';assert.throws(()=>validateDelta(d,catalog));
});
test('Três juízos 14 têm motivos novos, não correspondência literal ou evidência vazia',()=>{
 for(const c of ['C02','C03','C04']){
  const j=packet.delta.find(j=>key(j)===`S014/${c}`);assert.equal(j.basis,'NEW_CURRENT_SEMANTIC_JUDGMENT');assert.notEqual(j.reason,j.import_origin.reason);
  const d=structuredClone(packet.delta);d.find(j=>key(j)===`S014/${c}`).reason='Ícones iguais';assert.throws(()=>validateDelta(d,catalog));
 }
 const d=structuredClone(packet.delta);d[0].evidence=[];assert.throws(()=>validateDelta(d,catalog));
});
test('Corpo preservado exige texto, SVG e fala efetivamente iguais',()=>{
 const a=read(path.join(project,'validacao/cientifica/extracao-material-v9.json')).slides[10],b=read(path.join(project,'validacao/cientifica/extracao-material-v10.json')).slides[10];compareBody(a,b);
 for(const mutate of [s=>s.html_blocks[0].text+='!',s=>s.objects[2].outer_html+='!',s=>s.canonical_speech.notes+='!',s=>s.svg_texts[0].text_content+='!']){const changed=structuredClone(b);mutate(changed);assert.throws(()=>compareBody(a,changed));}
});
test('Fonte ou captura adulterada impede aplicação',()=>{
 const b=packet.bindings.find(b=>b.path.endsWith('extracao-material-v10.json'));checkBindings([b]);assert.throws(()=>checkBindings([{...b,sha256:'0'.repeat(64)}]));
});
test('Geometria atual rejeita página extra, rotação e escala divergente',()=>{
 const actual=measured.geometry.map(g=>g.actual_pdf);assert.equal(inspectGeometry(inventory,browser,exported,comparison,actual,46).length,46);
 assert.throws(()=>inspectGeometry(inventory,browser,exported,comparison,actual.slice(1),46));
 const rotated=structuredClone(actual);rotated[0].rotation=90;assert.throws(()=>inspectGeometry(inventory,browser,exported,comparison,rotated,46));
 const bad=structuredClone(comparison);bad.slides[0].print.scale=1;assert.throws(()=>inspectGeometry(inventory,browser,exported,bad,actual,46));
});
test('Prova de fontes rejeita fallback e recurso externo mesmo com loaded verdadeiro',()=>{
 assert.equal(inspectLocalResources(browser,comparison,46).length,46);
 const fallback=structuredClone(comparison);fallback.slides[0].screen_fonts[0].fonts[0].isCustomFont=false;assert.throws(()=>inspectLocalResources(browser,fallback,46));
 const external=structuredClone(browser);external.slides[1].images[0].src='https://example.org/foto.jpg';assert.throws(()=>inspectLocalResources(external,comparison,46));
});
test('Aplicação preserva literalmente outros 326 registros, inclusive V05/14',()=>{
 const candidate=spliceDelta(before,packet.delta,catalog),scope=new Set(packet.delta.map(key)),raw=text=>judgmentSpans(text).filter(s=>!scope.has(key(s.value))).map(s=>[key(s.value),text.slice(s.start,s.end)]);
 assert.equal(raw(candidate).length,326);assert.deepEqual(raw(candidate),raw(before));
 const j=JSON.parse(candidate).judgments;assert.equal(j.find(j=>key(j)==='S014/V05').status,'PASS');assert.ok(j.filter(j=>j.criterion==='C01'||j.unit==='deck').every(j=>j.status==='UNKNOWN'));
 assert.throws(()=>spliceDelta(candidate,packet.delta,catalog));
});
