import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {directory,project,repository,target,baseline,sha,key,spliceDelta,checkBindings} from './helper.mjs';

const packetFile=path.join(directory,'correspondencia.json'),packet=JSON.parse(fs.readFileSync(packetFile)),packetHash=sha(fs.readFileSync(packetFile)),receiptFile=path.join(directory,'aplicacao.json');assert.ok(!fs.existsSync(receiptFile));
const catalogFile=path.join(repository,'.agents/skills/create-html-slides/references/review-criteria.json'),inventory=path.join(project,'validacao/slides-inventory-v7.json'),original=fs.readFileSync(target,'utf8');assert.equal(sha(original),packet.target_before_sha256);
const verify=()=>{checkBindings(packet.bindings);assert.equal(sha(fs.readFileSync(packetFile)),packetHash);assert.equal(sha(fs.readFileSync(target)),packet.target_before_sha256);};verify();
const candidate=spliceDelta(original,packet.delta,JSON.parse(fs.readFileSync(catalogFile)));
const preflight=JSON.parse(execFileSync('python3',['-c',`
import sys,json,tempfile,importlib.util
from pathlib import Path
spec=importlib.util.spec_from_file_location('slide_gate',sys.argv[1]);gate=importlib.util.module_from_spec(spec);spec.loader.exec_module(gate)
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
 assert sorted(report['errors'])==sorted(expected),report['errors'][:4]
 assert report['coverage']['statuses']=={'NA':23,'PASS':274,'UNKNOWN':260}
 assert len(report['errors'])==778
 print(json.dumps({'decision':report['decision'],'coverage':report['coverage'],'expected_incomplete_errors':len(report['errors'])}))
finally:
 if p is not None:p.unlink()
`,path.join(repository,'.agents/skills/create-html-slides/scripts/review_slides.py'),inventory,catalogFile],{input:candidate,encoding:'utf8',maxBuffer:8*1024*1024}));
verify();fs.writeFileSync(target,candidate);const bind=file=>({path:file,sha256:sha(fs.readFileSync(file))});
const receipt={state:'66_LOCAL_VISUAL_JUDGMENTS_APPLIED_NOT_DECK_APPROVAL',created_at:new Date().toISOString(),coordinator:'/root',baseline_commit:baseline,review_before_sha256:packet.target_before_sha256,review:bind(target),changed_pairs:packet.delta.map(key),untouched_literal_objects:491,tests:{passed:11,failed:0},preflight,evidence:['PLANO.md','REEXAME.md','helper.mjs','test-helper.mjs','apply.mjs','testes.txt','pixels.py','pixels.json','medicoes.json','correspondencia.json'].map(f=>bind(path.join(directory,f))),limits:['66 verificações localizadas, não aprovação científica ou integral.','C04/15 continua UNKNOWN informado; C01/F21, demais visuais e conjunto permanecem abertos.','Nenhuma alteração da produção, roteiro, PDF, dados, artigo ou dissertação.']};
fs.writeFileSync(receiptFile,JSON.stringify(receipt,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify({state:receipt.state,changed:66,untouched:491,preflight}));
