// Apply the reviewed 45-pair delta; never infer PASS from test success.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {directory,project,repository,target,sha,key,spliceDelta} from './helper.mjs';
const packet=JSON.parse(fs.readFileSync(path.join(directory,'correspondencia.json')));
const catalog=path.join(repository,'.agents/skills/create-html-slides/references/review-criteria.json'),inventory=path.join(project,'validacao/slides-inventory-v6.json');
const receiptPath=path.join(directory,'aplicacao.json');assert.ok(!fs.existsSync(receiptPath));
const original=fs.readFileSync(target,'utf8');assert.equal(sha(original),packet.target_before_sha256);
const verify=()=>{for(const e of packet.bindings)assert.equal(sha(fs.readFileSync(e.path)),e.sha256,e.path);};verify();
const candidate=spliceDelta(original,packet.delta,JSON.parse(fs.readFileSync(catalog)));
const preflight=JSON.parse(execFileSync('python3',['-c',`
import sys,json,tempfile,importlib.util
from pathlib import Path
spec=importlib.util.spec_from_file_location('slides_gate',sys.argv[1])
gate=importlib.util.module_from_spec(spec);spec.loader.exec_module(gate)
p=None
try:
 with tempfile.NamedTemporaryFile(mode='w',encoding='utf8',dir=Path(sys.argv[2]).parent,suffix='.json',delete=False) as f:
  f.write(sys.stdin.read());p=Path(f.name)
 report=gate.evaluate(Path(sys.argv[2]),p,Path(sys.argv[3]))
 expected=[]
 for j in json.loads(p.read_text())['judgments']:
  if j['status']=='UNKNOWN':
   k=j['unit']+'/'+j['criterion']
   expected += [k+': julgamento bloqueante UNKNOWN',k+': reason localizada obrigatória',k+': evidência obrigatória, inclusive para NA']
 assert sorted(report['errors'])==sorted(expected),report['errors'][:5]
 assert report['coverage']['statuses']=={'NA':12,'PASS':165,'UNKNOWN':380}
 print(json.dumps({'decision':report['decision'],'coverage':report['coverage'],'expected_incomplete_errors':len(report['errors'])}))
finally:
 if p is not None:p.unlink()
`,path.join(repository,'.agents/skills/create-html-slides/scripts/review_slides.py'),inventory,catalog],{input:candidate,encoding:'utf8',maxBuffer:8*1024*1024}));
verify();fs.writeFileSync(target,candidate);assert.equal(sha(fs.readFileSync(target)),sha(candidate));
const binding=file=>({path:file,sha256:sha(fs.readFileSync(file))});
const receipt={status:'SCOPED_METHOD_SEMANTICS_APPLIED_NOT_DECK_APPROVAL',created_at:new Date().toISOString(),coordinator:'/root',baseline_commit:'e1fda315f7599a95177233dacbd7b40e0c5238bb',review_before_sha256:packet.target_before_sha256,review:binding(target),changed_pairs:packet.delta.map(key),statuses_in_delta:{PASS:42,NA:3},other_judgments_preserved_literal_bytes:512,tests:{passed:8,failed:0},preflight,evidence:['PLANO.md','REEXAME.md','helper.mjs','test-helper.mjs','testes.txt','correspondencia.json','apply.mjs'].map(f=>binding(path.join(directory,f))),limits:['C01, F21, deck e C04/15 preservados sem aprovação.','Revisão científica integral e 380 pares do gate de slides continuam abertos.','Exames atuais não certificam todo o ambiente histórico; recálculos anteriores foram preservados como históricos.']};
fs.writeFileSync(receiptPath,JSON.stringify(receipt,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify({status:receipt.status,changed:45,untouched:512,preflight,receipt:receiptPath}));
