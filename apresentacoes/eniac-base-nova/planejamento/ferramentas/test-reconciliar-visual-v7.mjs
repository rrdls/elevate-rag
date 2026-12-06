import test from 'node:test';
import assert from 'node:assert/strict';
import {premisesFor,reconcileOne} from './reconciliar-visual-v7.mjs';

const fact={id:14,source_pair_exact:true,image_pair_identical_to_origin:true,
 current_geometry_verified:true,current_typography_equal_to_origin:true,
 literal_roles_equal_to_origin:true,current_local_resources_verified:true,
 current_no_overflow:true,current_contrast_verified:true,
 current_no_independent_overlap:true,speech_equal:true};
const origin=criterion=>({unit:'S014',criterion,status:'PASS'});

test('Identidade de tela e par não substitui imagem, estilo, papéis ou geometria',()=>{
 assert.equal(reconcileOne(origin('V01'),fact).status,'PASS');
 for(const field of ['source_pair_exact','image_pair_identical_to_origin','current_geometry_verified','current_typography_equal_to_origin','literal_roles_equal_to_origin']){
  const result=reconcileOne(origin('V01'),{...fact,[field]:false});
  assert.equal(result.status,'UNKNOWN');assert.deepEqual(result.unmet,[field]);
 }
 assert.throws(()=>reconcileOne({...origin('V01'),unit:'S013'},fact));
 assert.throws(()=>premisesFor(fact,'C01'));
});

test('Mudança de fala invalida V05 sem invalidar artificialmente a geometria igual',()=>{
 assert.equal(reconcileOne(origin('V05'),{...fact,speech_equal:false}).status,'UNKNOWN');
 assert.equal(reconcileOne(origin('T01'),{...fact,speech_equal:false}).status,'PASS');
 for(const [criterion,field]of [['T03','current_local_resources_verified'],['T02','current_no_overflow'],['V03','current_contrast_verified'],['V04','current_no_independent_overlap']]){
  assert.equal(reconcileOne(origin(criterion),{...fact,[field]:false}).status,'UNKNOWN');
 }
});

test('Premissas verdadeiras não promovem achado ou pendência histórica',()=>{
 for(const status of ['FAIL','UNKNOWN'])assert.equal(reconcileOne({...origin('V01'),status},fact).status,status);
});
