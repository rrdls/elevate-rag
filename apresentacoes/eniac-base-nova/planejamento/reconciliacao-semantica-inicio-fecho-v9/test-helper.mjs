import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {directory,project,sha,key,pins,stable,compareStable,validateDelta,spliceDelta} from './helper.mjs';
import {judgmentSpans} from '../integracao-visual-v4/helper.mjs';
const read=file=>JSON.parse(fs.readFileSync(file));
const packet=read(path.join(directory,'correspondencia.json'));
const catalog=read(path.resolve(project,'../../.agents/skills/create-html-slides/references/review-criteria.json'));
const capture=v=>read(path.join(project,`validacao/cientifica/extracao-material-v${v}.json`));
const v4=capture(4),v9=capture(9);
const baseline=execFileSync('git',['show','b363000b8792a817c6cf2afa9a86d894e3045d9c:apresentacoes/eniac-html/validacao/slides-review-v6.json'],{cwd:project,encoding:'utf8'});
test('54 pares, 33 correspondências e 21 novos exames; fontes atuais íntegras',()=>{
 assert.equal(sha(baseline),pins.target);validateDelta(packet.delta,catalog);assert.equal(packet.fresh_pairs.length,21);assert.equal(packet.images.length,18);
 for(const id of stable)compareStable(v4.slides[id-1],v9.slides[id-1]);
 for(const e of packet.bindings)assert.equal(sha(e.path===path.join(project,'validacao/slides-review-v6.json')?baseline:fs.readFileSync(e.path)),e.sha256,e.path);
 const states={};for(const j of packet.delta)states[j.status]=(states[j.status]??0)+1;assert.deepEqual(states,{PASS:42,NA:11,UNKNOWN:1});
});
test('pendência 15 não pode desaparecer, virar PASS ou NA',()=>{
 for(const status of ['PASS','NA']){const d=structuredClone(packet.delta),j=d.find(x=>key(x)==='S015/C04');j.status=status;j.na_condition=status==='NA'?catalog.slide.find(c=>c.id==='C04').na_condition:null;assert.throws(()=>validateDelta(d,catalog));}
 const d=structuredClone(packet.delta);d.find(j=>key(j)==='S015/C04').reason='';assert.throws(()=>validateDelta(d,catalog));
});
test('omissão, duplicação, troca de slide e critério fora do escopo bloqueiam',()=>{
 assert.throws(()=>validateDelta(packet.delta.slice(1),catalog));
 for(const mutate of [d=>d[0]=d[1],d=>d[0].unit='S017',d=>d[0].criterion='C01']){const d=structuredClone(packet.delta);mutate(d);assert.throws(()=>validateDelta(d,catalog));}
});
test('os 21 novos juízos não são promoção automática ou motivo genérico',()=>{
 for(const mutate of [j=>j.status='UNKNOWN',j=>j.reason='Aprovado por igualdade de ID',j=>j.basis='LITERAL_CONTENT_AND_CONTEXT_RECONCILIATION']){const d=structuredClone(packet.delta);mutate(d.find(j=>key(j)==='S015/C03'));assert.throws(()=>validateDelta(d,catalog));}
 assert.equal(packet.delta.find(j=>key(j)==='S015/C03').import_origin.status,'NA');
 assert.equal(packet.delta.find(j=>key(j)==='S001/C03').import_origin.status,'FAIL');
});
test('alteração de conteúdo estável, fala ou seta exige novo exame',()=>{
 for(const mutate of [s=>s.html_blocks[0].text+='!',s=>s.canonical_speech.notes+='!',s=>s.objects[2].outer_html+='!',s=>s.svg_texts[0].text_content='999']){const s=structuredClone(v9.slides[10]);mutate(s);assert.throws(()=>compareStable(v4.slides[10],s));}
 assert.throws(()=>compareStable(v4.slides[14],v9.slides[14]),'15 não pode usar correspondência literal.');
});
test('NA literal e evidências são obrigatórios, inclusive na tela institucional',()=>{
 const d=structuredClone(packet.delta);d.find(j=>key(j)==='S002/C02').na_condition='Tela sem necessidade de revisão';assert.throws(()=>validateDelta(d,catalog));
 const e=structuredClone(packet.delta);e.find(j=>key(j)==='S002/C03').evidence=[];assert.throws(()=>validateDelta(e,catalog));
});
test('capas atuais iguais por bytes nas duas mídias; QR conserva vínculo primário',()=>{
 for(const field of ['image','pdf_image']){const a=packet.images.find(s=>s.id===1)[field],b=packet.images.find(s=>s.id===42)[field];assert.ok(fs.readFileSync(a.path).equals(fs.readFileSync(b.path)));}
 const proof=read(path.join(project,'validacao/evento-contatos-v2.json'));
 for(const qr of proof.qr){assert.equal(sha(fs.readFileSync(path.join(project,qr.image.path))),qr.image.sha256);assert.equal(qr.decoded,'https://github.com/rrdls/sinapi-kg-entity-linking');}
});
test('aplicação preserva literalmente 503 objetos, não aprova C01/deck e conserva UNKNOWN informado',()=>{
 const candidate=spliceDelta(baseline,packet.delta,catalog),scope=new Set(packet.delta.map(key));
 const raw=text=>judgmentSpans(text).filter(s=>!scope.has(key(s.value))).map(s=>[key(s.value),text.slice(s.start,s.end)]);
 assert.equal(raw(candidate).length,503);assert.deepEqual(raw(candidate),raw(baseline));const j=JSON.parse(candidate);
 const pending=j.judgments.find(x=>key(x)==='S015/C04');assert.equal(pending.status,'UNKNOWN');assert.ok(pending.reason&&pending.evidence.length);
 assert.ok(j.judgments.filter(x=>x.criterion==='C01'||x.unit==='deck').every(x=>x.status==='UNKNOWN'));
 assert.throws(()=>spliceDelta(candidate,packet.delta,catalog));
});
