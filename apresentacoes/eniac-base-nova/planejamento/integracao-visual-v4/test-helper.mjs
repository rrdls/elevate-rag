import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {CRITERIA,assertExact,assertHash,expectedPairs,judgmentSpans,originFor,reconcileState,spliceCandidate} from './helper.mjs';

const goodPremises={source_pair_exact:true,image_pair_identical_to_origin:true,current_geometry_verified:true,current_typography_equal_to_origin:true,literal_roles_equal_to_origin:true,current_local_resources_verified:true,current_no_overflow:true,current_contrast_verified:true,current_no_independent_overlap:true,speech_equal_or_explicitly_reexamined:true};
const item=(pair,status='PASS')=>{const[unit,criterion]=pair.split('/');return{unit,criterion,status,reason:`Razão localizada de fixture ${pair} com } e [ dentro da string.`,evidence:[{path:'/fixture/immutable.png',sha256:'a'.repeat(64),locator:'fixture region'}],na_condition:null};};

test('origin selection cannot transfer base approval across changed visual pairs or missing V02 reexamination',()=>{
 for(const id of [1,45])for(const c of CRITERIA)assert.equal(originFor(id,c),'repair2');
 for(const id of [19,32,33])for(const c of CRITERIA)assert.equal(originFor(id,c),c==='V02'?'supplement':'repair1');
 for(const id of [17,36])assert.equal(originFor(id,'V05'),'supplement');
 assert.equal(originFor(17,'T02'),'base');assert.throws(()=>originFor(32,'C01'));
});

test('actual artifact-byte tampering blocks; same path and slide ID do not replace content hash',()=>{
 const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'eniac-visual-v4-hash-')),artifact=path.join(temporary,'slide-32.png');
 const digest=()=>createHash('sha256').update(fs.readFileSync(artifact)).digest('hex');
 try{
  fs.writeFileSync(artifact,Buffer.from([137,80,78,71,13,10,26,10,0]));const expected=digest();assertHash(digest(),expected,'unchanged fixture');
  const modified=fs.readFileSync(artifact);modified[modified.length-1]=1;fs.writeFileSync(artifact,modified);
  assert.throws(()=>assertHash(digest(),expected,'same slide-32.png path/ID'),/Hash adulterado/);
 }finally{fs.unlinkSync(artifact);fs.rmdirSync(temporary);}
});

test('exact 360-pair coverage rejects omitted, duplicated and scientific pairs',()=>{
 const records=expectedPairs().map(p=>item(p));assertExact(records);
 assert.throws(()=>assertExact(records.slice(1)),/Par omitido/);
 assert.throws(()=>assertExact([...records,records[0]]),/Par omitido/);
 const changed=structuredClone(records);changed[0].criterion='C01';assert.throws(()=>assertExact(changed),/Par omitido/);
});

test('same pixels do not approve changed typography, roles, geometry, or V05 speech',()=>{
 const original=item('S017/V05');assert.equal(reconcileState(original,'V05',goodPremises).status,'PASS');
 for(const field of ['current_typography_equal_to_origin','literal_roles_equal_to_origin','current_geometry_verified','speech_equal_or_explicitly_reexamined']){
  const result=reconcileState(original,'V05',{...goodPremises,[field]:false});assert.equal(result.status,'UNKNOWN');assert.deepEqual(result.unmet,[field]);
 }
 assert.throws(()=>reconcileState(original,'C01',goodPremises),/ciência/);
});

test('resource/contrast/overlap/clipping assumptions are criterion-specific and a prior FAIL is not promoted',()=>{
 for(const[criterion,field]of[['T03','current_local_resources_verified'],['V03','current_contrast_verified'],['V04','current_no_independent_overlap'],['T02','current_no_overflow']])assert.equal(reconcileState(item(`S019/${criterion}`),criterion,{...goodPremises,[field]:false}).status,'UNKNOWN');
 assert.equal(reconcileState(item('S032/V03','FAIL'),'V03',goodPremises).status,'FAIL');
 assert.equal(reconcileState(item('S001/V05','UNKNOWN'),'V05',goodPremises).status,'UNKNOWN');
});

test('candidate changes only visual objects; all 185 scientific/deck objects retain literal bytes and states',()=>{
 const all=['T01','T02','T03','V01','V02','V03','V04','V05','C01','C02','C03','C04'],judgments=[];
 for(let id=1;id<=45;id++)for(const c of all)judgments.push({unit:`S${String(id).padStart(3,'0')}`,criterion:c,status:'UNKNOWN',reason:'',evidence:[],na_condition:null});
 for(let i=1;i<=5;i++)judgments.push({unit:'deck',criterion:`G0${i}`,status:'UNKNOWN',reason:'',evidence:[],na_condition:null});
 const scientific=judgments.find(j=>j.unit==='S019'&&j.criterion==='C03');scientific.status='FAIL';scientific.reason='Achado científico real preservado literalmente.';
 const original=JSON.stringify({schema_version:1,inventory_sha256:'i',catalog_sha256:'c',judgments},null,4)+'\n';
 const imported=expectedPairs().map(p=>item(p)),candidate=spliceCandidate(original,imported),parsed=JSON.parse(candidate);
 const before=judgmentSpans(original).filter(s=>!CRITERIA.includes(s.value.criterion)).map(s=>original.slice(s.start,s.end));
 const after=judgmentSpans(candidate).filter(s=>!CRITERIA.includes(s.value.criterion)).map(s=>candidate.slice(s.start,s.end));assert.equal(before.length,185);assert.deepEqual(after,before);
 assert.equal(parsed.judgments.find(j=>j.unit==='S019'&&j.criterion==='C03').status,'FAIL');assert.equal(parsed.judgments.filter(j=>j.status==='PASS').length,360);
 assert.throws(()=>spliceCandidate(original,imported.slice(1)),/Par omitido/);
 const occupied=JSON.parse(original);occupied.judgments[0].reason='Revisão concorrente';assert.throws(()=>spliceCandidate(JSON.stringify(occupied,null,2),imported));
});
