import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {sha256} from '../../scripts/prepare-audit-input.mjs';

const directory=path.dirname(fileURLToPath(import.meta.url));
const project=path.resolve(directory,'../..');
const hash=file=>sha256(fs.readFileSync(file));
const peerPath=path.join(project,'planejamento/revisao-hierarquia-contraste-funcao-v1.json');
const peer=JSON.parse(fs.readFileSync(peerPath));
const expected=new Set(Array.from({length:45},(_,i)=>['V01','V03','V05'].map(criterion=>`S${String(i+1).padStart(3,'0')}/${criterion}`)).flat());
const observed=new Set();
let evidenceCount=0;
for(const judgment of peer.judgments){
 const key=`${judgment.unit}/${judgment.criterion}`;
 assert.ok(expected.has(key)&&!observed.has(key),`Par ausente do escopo ou duplicado: ${key}`);
 observed.add(key);
 assert.ok(['PASS','FAIL','UNKNOWN'].includes(judgment.status));
 assert.ok(judgment.reason.trim().length>30);
 assert.equal(judgment.na_condition,null);
 assert.ok(judgment.evidence.length>=5);
 for(const ref of judgment.evidence){
  assert.ok(ref.locator.trim());
  assert.equal(hash(ref.path),ref.sha256,`Evidência alterada: ${ref.path}`);
  evidenceCount++;
 }
}
assert.deepEqual(observed,expected);
assert.equal(peer.counts.expected,135);
assert.equal(peer.counts.recorded,135);
assert.equal(peer.counts.PASS,132);
assert.equal(peer.counts.FAIL,2);
assert.equal(peer.counts.UNKNOWN,1);
assert.deepEqual(peer.judgments.filter(j=>j.status==='UNKNOWN').map(j=>`${j.unit}/${j.criterion}`),['S001/V05']);
assert.deepEqual(peer.judgments.filter(j=>j.status==='FAIL').map(j=>`${j.unit}/${j.criterion}`),['S032/V03','S033/V03']);
for(const ref of [peer.pdf,peer.inventory,peer.catalog,peer.measurements,...peer.manual_sources,peer.special_background.source])assert.equal(hash(ref.path),ref.sha256);
const measured=JSON.parse(fs.readFileSync(peer.measurements.path));
for(const file of measured.source_files)assert.equal(hash(file.path),file.sha256,`Insumo alterado: ${file.path}`);
assert.equal(measured.slides.length,45);
assert.equal(measured.slides.flatMap(slide=>slide.nodes.flatMap(node=>node.pairs)).length,1199);
assert.equal(measured.errors.length,0);
assert.equal(measured.external.length,0);
const failures=measured.slides.flatMap(slide=>slide.nodes.flatMap(node=>node.pairs.filter(pair=>pair.contrast!==null&&pair.contrast<4.5).map(pair=>({slide:slide.id,text:node.text,path:node.path,ratio:pair.contrast}))));
assert.deepEqual(failures.map(f=>[f.slide,f.text.trim()]),[[32,'82,49%'],[33,'83,05%']]);
// Recalcular independentemente o par bloqueante, sem arredondamento de decisão.
const luminance=rgb=>rgb.map(c=>c/255).map(c=>c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4).reduce((sum,c,i)=>sum+c*[0.2126,0.7152,0.0722][i],0);
const a=luminance([37,99,235]),b=luminance([231,241,241]);
const ratio=(Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
assert.ok(ratio<4.5&&Math.abs(ratio-4.4917401865512)<1e-12);
for(const failure of failures)assert.ok(Math.abs(failure.ratio-ratio)<1e-12);
const mdPath=peerPath.replace(/\.json$/,'.md');
const receipt={created_at:new Date().toISOString(),status:'INTEGRITY_CHECK_PASSED_NOT_VISUAL_OR_SCIENTIFIC_APPROVAL',review:{path:peerPath,sha256:hash(peerPath)},markdown:{path:mdPath,sha256:hash(mdPath)},measurements:peer.measurements,counts:peer.counts,evidence_references_checked:evidenceCount,source_files_checked:measured.source_files.length,images_bound_to_inventory:90,contrast_pairs_recorded:1199,contrast_failures:failures,independently_recomputed_blocking_ratio:ratio,limits:['Este comando verifica integridade e cobertura dos juízos escritos; não decide a qualidade visual.','Nenhum registro canônico foi aberto para escrita; o gate integral continuará rejeitado enquanto houver FAIL/UNKNOWN.']};
const out=path.join(directory,'verificacao-integridade.json');
fs.writeFileSync(out,JSON.stringify(receipt,null,2)+'\n',{flag:'wx'});
console.log(JSON.stringify(receipt,null,2));
