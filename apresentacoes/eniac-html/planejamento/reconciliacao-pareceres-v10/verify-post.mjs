// Reproduce the applied bytes without modifying the canonical review.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {directory,project,repository,target,baseline,sha,spliceDelta,checkBindings} from './helper.mjs';

const read=file=>JSON.parse(fs.readFileSync(file));
const packet=read(path.join(directory,'correspondencia.json')),receipt=read(path.join(directory,'aplicacao.json'));
// target_before_sha256 is a historical precondition. The current target is
// checked against the applied receipt and independently reconstructed instead.
checkBindings(packet.bindings.filter(b=>b.path!==target));checkBindings(receipt.evidence);
assert.equal(sha(fs.readFileSync(target)),receipt.review.sha256);assert.equal(receipt.review.path,target);
const original=execFileSync('git',['show',`${baseline}:apresentacoes/eniac-html/validacao/slides-review-v7.json`],{cwd:repository,encoding:'utf8'});
assert.equal(sha(original),packet.target_before_sha256);
const catalog=read(path.join(repository,'.agents/skills/create-html-slides/references/review-criteria.json'));
assert.equal(spliceDelta(original,packet.delta,catalog),fs.readFileSync(target,'utf8'));
const judgments=read(target).judgments,states=judgments.reduce((a,j)=>(a[j.status]=(a[j.status]??0)+1,a),{});
assert.deepEqual(states,{PASS:208,NA:23,UNKNOWN:326});assert.equal(judgments.find(j=>j.unit==='S015'&&j.criterion==='C04').status,'UNKNOWN');
const result={state:'APPLIED_REVIEW_REPRODUCED_EXACTLY_NOT_DECK_APPROVAL',created_at:new Date().toISOString(),review:receipt.review,checked_input_bindings:packet.bindings.length-1,changed_pairs:231,untouched_literal_objects:326,states,script:{path:new URL(import.meta.url).pathname,sha256:sha(fs.readFileSync(new URL(import.meta.url)))},limits:['Verificação pós-aplicação: os dez testes anteriores usaram o snapshot de entrada antes de aplicar.','Sem aprovação de C01/F21, demais visuais, critérios de conjunto ou pendência C04/15.']};
if(!process.argv.includes('--check-only'))fs.writeFileSync(path.join(directory,'pos-aplicacao.json'),JSON.stringify(result,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify(result));
