import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {directory,project,repository,target,baseline,ids,key,sha,validateDelta,spliceDelta,compareLayouts,compareCss,contrastProof,checkBindings} from './helper.mjs';
import {judgmentSpans} from '../integracao-visual-v4/helper.mjs';

const read=file=>JSON.parse(fs.readFileSync(file)),packet=read(path.join(directory,'correspondencia.json')),catalog=read(path.join(repository,'.agents/skills/create-html-slides/references/review-criteria.json'));
const before=execFileSync('git',['show',`${baseline}:apresentacoes/eniac-html/validacao/slides-review-v7.json`],{cwd:repository,encoding:'utf8'});
const measure=read(path.join(directory,'medicoes.json')),comparison=read(path.join(project,'validacao/comparacao-screen-print.json'));
const old=id=>read(path.join(project,`planejamento/integracao-visual-v4/candidato/evidencias/pagina-${String(id).padStart(2,'0')}.json`));
test('66 pares correspondem ao parecer aplicado e fontes continuam íntegras',()=>{
 validateDelta(packet.delta,catalog);checkBindings(packet.bindings.filter(b=>b.path!==target));assert.equal(sha(before),packet.target_before_sha256);
 const receiptFile=path.join(directory,'aplicacao.json');assert.equal(sha(fs.readFileSync(target)),fs.existsSync(receiptFile)?read(receiptFile).review.sha256:packet.target_before_sha256);
 assert.deepEqual(measure.facts.map(f=>f.id),ids);assert.ok(packet.delta.every(j=>j.status==='PASS'));
});
test('Omissão, duplicação e inclusão de critério científico ou técnico externo bloqueiam',()=>{
 assert.throws(()=>validateDelta(packet.delta.slice(1),catalog));
 for(const mutate of [d=>d[0]=d[1],d=>d[0].unit='S014',d=>d[0].criterion='C01',d=>d[0].criterion='T03']){const d=structuredClone(packet.delta);mutate(d);assert.throws(()=>validateDelta(d,catalog));}
});
test('Motivo genérico, origem falsa, NA e promoção sem evidência são rejeitados',()=>{
 for(const mutate of [j=>j.reason='Correto',j=>j.import_origin.original_reason='Bom',j=>j.status='NA',j=>j.evidence=[]]){const d=structuredClone(packet.delta);mutate(d[0]);assert.throws(()=>validateDelta(d,catalog));}
});
test('22 comparações mantêm o corpo e registram as diferenças da moldura',()=>{
 const pixels=read(path.join(directory,'pixels.json'));assert.equal(pixels.comparisons.length,22);
 for(const p of pixels.comparisons){assert.equal(p.body_pixel_equal,true);assert.equal(p.full_image_byte_equal,false);assert.deepEqual(p.body_area,[0,76,1600,832]);assert.ok(p.footer_difference_bounds_relative_to_y832);if(p.medium==='render')assert.deepEqual(p.header_difference_bounds,[179,31,192,44]);else assert.equal(p.header_difference_bounds,null);}
});
test('CSS compartilhado não pode mudar sob a exclusão de layouts alheios',()=>{
 const a='.slide-title { color: red; }\n.cover-event { right: 10px; }\n',b='.slide-title { color: red; }\n.cover-event { right: 20px; }\n';compareCss(a,b);assert.throws(()=>compareCss(a,b.replace('color: red','color: white')));
});
test('Texto, tamanho, quebra ou deslocamento não demonstrado invalidam correspondência',()=>{
 const a=old(3).current_measurement.media.screen.layout,b=comparison.slides[2].screen;compareLayouts(a,b,'screen');
 for(const mutate of [n=>n.text+='!',n=>n.css.size=12,n=>n.box.x+=2,n=>n.fragments[0].end+=1]){const changed=structuredClone(b);mutate(changed.nodes.find(n=>n.path==='h1:nth-of-type(1)'));assert.throws(()=>compareLayouts(a,changed,'screen'));}
});
test('Deltas SVG subpixel são preservados, não arredondados para zero',()=>{
 const values=measure.facts.flatMap(f=>f.media.print.subpixel_differences);assert.ok(values.length>0);assert.ok(values.every(v=>Math.abs(v.delta)>0&&Math.abs(v.delta)<.001));
 assert.ok(measure.facts.every(f=>f.media.screen.geometry_exact));assert.ok(values.some(v=>v.text.includes('normalizadoComo')));
});
test('Contraste é recalculado; texto branco no branco ou valor falso falha',()=>{
 const colors=old(3).current_measurement.media.screen.colors;assert.ok(contrastProof(colors,3).min_solid_contrast>=4.5);
 const fake=structuredClone(colors);fake.nodes[0].pairs[0].effective_rgb=[255,255,255];assert.throws(()=>contrastProof(fake,3));
 const falseValue=structuredClone(colors);falseValue.nodes[0].pairs[0].contrast=21;assert.throws(()=>contrastProof(falseValue,3));
});
test('Fundo variável só admite o texto hachurado explicitamente examinado na tela 5',()=>{
 const colors=old(5).current_measurement.media.screen.colors,proof=contrastProof(colors,5);assert.ok(proof.variable_background_texts.includes('continuação enterrada'));assert.ok(proof.hatch_endpoints.slate_hatch>5.1);
 assert.throws(()=>contrastProof(colors,6));const changed=structuredClone(colors);changed.nodes.find(n=>n.pairs.some(p=>p.contrast===null)).text='Resultado experimental';assert.throws(()=>contrastProof(changed,5));
});
test('Adulteração do hash da captura ou medição é bloqueada',()=>{
 const binding=packet.bindings.find(b=>b.path.endsWith('pixels.json'));checkBindings([binding]);assert.throws(()=>checkBindings([{...binding,sha256:'0'.repeat(64)}]));
});
test('Os outros 491 objetos ficam idênticos, inclusive pendência e juízos já integrados',()=>{
 const result=spliceDelta(before,packet.delta,catalog),scope=new Set(packet.delta.map(key)),raw=text=>judgmentSpans(text).filter(s=>!scope.has(key(s.value))).map(s=>[key(s.value),text.slice(s.start,s.end)]);
 assert.equal(raw(result).length,491);assert.deepEqual(raw(result),raw(before));const all=JSON.parse(result).judgments;
 assert.equal(all.find(j=>key(j)==='S015/C04').status,'UNKNOWN');assert.ok(all.find(j=>key(j)==='S015/C04').reason);assert.equal(all.find(j=>key(j)==='S014/V05').status,'PASS');assert.ok(all.filter(j=>j.unit==='deck'||j.criterion==='C01').every(j=>j.status==='UNKNOWN'));assert.throws(()=>spliceDelta(result,packet.delta,catalog));
});
