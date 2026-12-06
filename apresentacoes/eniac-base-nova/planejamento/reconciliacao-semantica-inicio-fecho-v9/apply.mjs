import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {directory,project,repository,target,sha,key,spliceDelta} from './helper.mjs';
const packet=JSON.parse(fs.readFileSync(path.join(directory,'correspondencia.json')));
const catalog=path.join(repository,'.agents/skills/create-html-slides/references/review-criteria.json'),inventory=path.join(project,'validacao/slides-inventory-v6.json'),receiptPath=path.join(directory,'aplicacao.json');
assert.ok(!fs.existsSync(receiptPath));const original=fs.readFileSync(target,'utf8');assert.equal(sha(original),packet.target_before_sha256);
const verify=()=>{for(const e of packet.bindings)assert.equal(sha(fs.readFileSync(e.path)),e.sha256,e.path);};verify();
const candidate=spliceDelta(original,packet.delta,JSON.parse(fs.readFileSync(catalog)));
const preflight=JSON.parse(execFileSync('python3',['-c',`
import sys,json,tempfile,importlib.util
from pathlib import Path
spec=importlib.util.spec_from_file_location('slides_gate',sys.argv[1]);gate=importlib.util.module_from_spec(spec);spec.loader.exec_module(gate)
p=None
try:
 with tempfile.NamedTemporaryFile(mode='w',encoding='utf8',dir=Path(sys.argv[2]).parent,suffix='.json',delete=False) as f:
  f.write(sys.stdin.read());p=Path(f.name)
 report=gate.evaluate(Path(sys.argv[2]),p,Path(sys.argv[3]));expected=[]
 for j in json.loads(p.read_text())['judgments']:
  if j['status']=='UNKNOWN':
   k=j['unit']+'/'+j['criterion'];expected.append(k+': julgamento bloqueante UNKNOWN')
   if not j['reason'].strip():expected.append(k+': reason localizada obrigatória')
   if not j['evidence']:expected.append(k+': evidência obrigatória, inclusive para NA')
 assert sorted(report['errors'])==sorted(expected),report['errors'][:5]
 assert report['coverage']['statuses']=={'NA':23,'PASS':207,'UNKNOWN':327}
 assert len(report['errors'])==979
 print(json.dumps({'decision':report['decision'],'coverage':report['coverage'],'expected_incomplete_errors':len(report['errors'])}))
finally:
 if p is not None:p.unlink()
`,path.join(repository,'.agents/skills/create-html-slides/scripts/review_slides.py'),inventory,catalog],{input:candidate,encoding:'utf8',maxBuffer:8*1024*1024}));
verify();fs.writeFileSync(target,candidate);assert.equal(sha(fs.readFileSync(target)),sha(candidate));
const binding=file=>({path:file,sha256:sha(fs.readFileSync(file))});
const receipt={status:'SCOPED_INITIAL_AND_CLOSING_REVIEW_APPLIED_ONE_QUANTITATIVE_PENDING',created_at:new Date().toISOString(),coordinator:'/root',baseline_commit:'b363000b8792a817c6cf2afa9a86d894e3045d9c',review_before_sha256:packet.target_before_sha256,review:binding(target),changed_pairs:packet.delta.map(key),delta_statuses:{PASS:42,NA:11,UNKNOWN:1},resolved_pairs:53,informed_pending_pair:'S015/C04',other_judgments_preserved_literal_bytes:503,tests:{passed:8,failed:0},preflight,evidence:['PLANO.md','REEXAME.md','parecer-atual.mjs','helper.mjs','test-helper.mjs','testes.txt','correspondencia.json','apply.mjs'].map(f=>binding(path.join(directory,f))),limits:['C04/15 permanece UNKNOWN com motivo e evidências, sem promover a hipótese 133/1.227 a origem demonstrada.','C01, F21, deck e revisão científica integral não foram aprovados.','Não houve mudança de conteúdo, PDF, dados, artigo ou dissertação neste pacote.']};
fs.writeFileSync(receiptPath,JSON.stringify(receipt,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify({status:receipt.status,changed:54,resolved:53,untouched:503,preflight}));
