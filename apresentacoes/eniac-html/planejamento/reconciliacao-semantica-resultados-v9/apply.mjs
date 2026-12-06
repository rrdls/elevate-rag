// Applies only the already examined delta; does not infer semantic judgments.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {directory,project,target,sha,key,spliceDelta} from './helper.mjs';

const packet=JSON.parse(fs.readFileSync(path.join(directory,'correspondencia.json')));
const repository=path.resolve(project,'../..');
const catalog=path.join(repository,'.agents/skills/create-html-slides/references/review-criteria.json');
const inventory=path.join(project,'validacao/slides-inventory-v6.json');
const receiptPath=path.join(directory,'aplicacao.json');
assert.ok(!fs.existsSync(receiptPath),'Aplicação já registrada; não sobrescrever.');
const original=fs.readFileSync(target,'utf8');assert.equal(sha(original),packet.target_before_sha256);
for(const e of packet.bindings)assert.equal(sha(fs.readFileSync(e.path)),e.sha256,e.path);
const candidate=spliceDelta(original,packet.delta,JSON.parse(fs.readFileSync(catalog)));
const preflight=JSON.parse(execFileSync('python3',['-c',`
import sys, json, tempfile, importlib.util
from pathlib import Path
spec=importlib.util.spec_from_file_location('slides_gate',sys.argv[1])
gate=importlib.util.module_from_spec(spec);spec.loader.exec_module(gate)
p=None
try:
 with tempfile.NamedTemporaryFile(mode='w',encoding='utf8',dir=Path(sys.argv[2]).parent,suffix='.json',delete=False) as f:
  f.write(sys.stdin.read());p=Path(f.name)
 report=gate.evaluate(Path(sys.argv[2]),p,Path(sys.argv[3]))
 # All remaining errors must refer exactly to the untouched UNKNOWN pairs.
 review=json.loads(p.read_text())
 expected=[]
 for j in review['judgments']:
  if j['status']=='UNKNOWN':
   k=j['unit']+'/'+j['criterion']
   expected += [k+': julgamento bloqueante UNKNOWN',k+': reason localizada obrigatória',k+': evidência obrigatória, inclusive para NA']
 assert sorted(report['errors'])==sorted(expected),report['errors'][:5]
 assert report['coverage']['statuses']=={'NA':9,'PASS':123,'UNKNOWN':425}
 print(json.dumps({'decision':report['decision'],'coverage':report['coverage'],'expected_incomplete_errors':len(report['errors'])}))
finally:
 if p is not None:p.unlink()
`,path.join(repository,'.agents/skills/create-html-slides/scripts/review_slides.py'),inventory,catalog],{input:candidate,encoding:'utf8',maxBuffer:8*1024*1024}));
// Recheck the frozen inputs immediately before changing the canonical record.
for(const e of packet.bindings)assert.equal(sha(fs.readFileSync(e.path)),e.sha256,e.path);
fs.writeFileSync(target,candidate);
assert.equal(sha(fs.readFileSync(target)),sha(candidate));
const binding=file=>({path:file,sha256:sha(fs.readFileSync(file))});
const receipt={
 status:'SCOPED_SEMANTIC_DELTA_APPLIED_NOT_DECK_APPROVAL',created_at:new Date().toISOString(),coordinator:'/root',
 baseline_commit:'f203255733058905e808e42f0c60ce10db2d1f7f',review_before_sha256:packet.target_before_sha256,review:binding(target),
 changed_pairs:packet.delta.map(key),statuses_in_delta:{PASS:30,NA:9},other_judgments_preserved_literal_bytes:518,
 evidence:[binding(path.join(directory,'correspondencia.json')),binding(path.join(directory,'REEXAME.md')),binding(path.join(directory,'helper.mjs')),binding(path.join(directory,'test-helper.mjs')),binding(path.join(directory,'testes.txt')),binding(path.join(directory,'apply.mjs'))],
 tests:{passed:7,failed:0},preflight,
 limitations:['C01, F21, deck e C04/15 não foram aprovados por este pacote.','Gate integral permanece rejeitado por 425 critérios ainda sem exame registrado.','Recontagem dos 4.248 arquivos é histórica; não houve novo experimento nem nova recontagem integral.']
};
fs.writeFileSync(receiptPath,JSON.stringify(receipt,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify({status:receipt.status,changed:39,untouched:518,preflight,receipt:receiptPath}));
