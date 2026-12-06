// Reconcile examined visual judgments only; never infer scientific approval.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {sha256} from '../../scripts/prepare-audit-input.mjs';
import {CRITERIA, reconcileState, spliceCandidate} from '../integracao-visual-v4/helper.mjs';

const project=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const repository=path.resolve(project,'../..');
const historicalCommit='731f929aa4b5a2fd6de620ed48415c33842d5254';
const key=j=>`${j.unit}/${j.criterion}`;
const hash=file=>sha256(fs.readFileSync(file));
const bytes=value=>JSON.stringify(value,null,2)+'\n';
const normalized=layout=>layout.nodes.filter(n=>n.visible&&n.text.trim()).map(({text,path,child_text_index,kind,css})=>({text,path,child_text_index,kind,css}));
const roles=slide=>slide.objects.map(({tag,path,role,aria_label,alt,src})=>({tag,path,role,aria_label,alt,src}));

export function premisesFor(fact,criterion){
 assert.ok(CRITERIA.includes(criterion),'Somente critérios técnicos/visuais.');
 return {source_pair_exact:fact.source_pair_exact,
  image_pair_identical_to_origin:fact.image_pair_identical_to_origin,
  current_geometry_verified:fact.current_geometry_verified,
  current_typography_equal_to_origin:fact.current_typography_equal_to_origin,
  literal_roles_equal_to_origin:fact.literal_roles_equal_to_origin,
  current_local_resources_verified:fact.current_local_resources_verified,
  current_no_overflow:fact.current_no_overflow,
  current_contrast_verified:fact.current_contrast_verified,
  current_no_independent_overlap:fact.current_no_independent_overlap,
  speech_equal_or_explicitly_reexamined:fact.speech_equal};
}

export function reconcileOne(origin,fact){
 assert.equal(origin.unit,`S${String(fact.id).padStart(3,'0')}`,'A origem deve pertencer à mesma tela.');
 return reconcileState(origin,origin.criterion,premisesFor(fact,origin.criterion));
}

export function prepare(){
 const output=path.join(project,'planejamento/reconciliacao-visual-v7');
 assert.ok(!fs.existsSync(output),'Não sobrescrever proposta existente.');
 const frozen=new Map();
 const freeze=(file,expected)=>{
  file=path.resolve(file);const actual=hash(file);
  if(expected)assert.equal(actual,expected,`Arquivo alterado: ${file}`);
  if(frozen.has(file))assert.equal(actual,frozen.get(file));
  frozen.set(file,actual);return {path:file,sha256:actual};
 };
 const read=(relative,expected)=>{const file=path.join(project,relative);freeze(file,expected);return JSON.parse(fs.readFileSync(file));};
 freeze(fileURLToPath(import.meta.url));
 freeze(path.join(project,'planejamento/integracao-visual-v4/helper.mjs'));
 const oldInventory=read('validacao/slides-inventory-v4.json','12e486092d04465250b6378bc10681d92827b2d0ff1a51e6f0c692aaac4089fc');
 const oldReview=read('validacao/slides-review-v4.json','e2d81d54b2f1578217f325c8eef374d54b8709536600ffccfb6bd5b24893bb43');
 const oldMeasurements=read('planejamento/integracao-visual-v4/medicoes-atuais.json');
 const inventory=read('validacao/slides-inventory-v5.json');
 const target=path.join(project,'validacao/slides-review-v5.json');
 const targetBytes=fs.readFileSync(target,'utf8');freeze(target);
 assert.equal(JSON.parse(targetBytes).inventory_sha256,hash(path.join(project,'validacao/slides-inventory-v5.json')));
 const browser=read('validacao/navegador.json'),comparison=read('validacao/comparacao-screen-print.json');
 const exporter=read('validacao/exportacao-pdf.json');
 assert.equal(comparison.pdf_font_check.file.sha256,inventory.pdf.sha256);
 assert.deepEqual(comparison.pdf_font_check.issues,[]);
 for(const field of ['issues','external_requests','failed_requests','page_errors'])assert.deepEqual(comparison[field],[]);
 for(const record of inventory.source_files)freeze(path.resolve(path.dirname(target),record.path),record.sha256);
 for(const record of comparison.source_files)freeze(path.resolve(path.dirname(target),record.path),record.sha256);
 const cssAndFonts=oldInventory.source_files.filter(r=>/\.css$|assets\/.*(?:\.(?:ttf|woff2)|fonts\/manifest\.json)$/.test(r.path));
 assert.ok(cssAndFonts.length>10);
 for(const record of cssAndFonts)freeze(path.resolve(path.dirname(target),record.path),record.sha256);
 assert.deepEqual(inventory.slides.map(s=>s.id),Array.from({length:45},(_,i)=>i+1));
 const originals=new Map(oldReview.judgments.map(j=>[key(j),j]));
 assert.equal(originals.size,545);
 const facts=[];
 for(const slide of inventory.slides){
  const i=slide.id-1,old=oldInventory.slides[i],measured=oldMeasurements.slides[i],current=comparison.slides[i],check=browser.slides[i];
  assert.equal(slide.id,old.id);assert.equal(slide.id,current.id);assert.equal(slide.id,check.id);
  const imageProof={};
  for(const medium of ['image','pdf_image']){
   const file=path.resolve(path.dirname(target),slide[medium].path);freeze(file,slide[medium].sha256);
   const git=spawnSync('git',['show',`${historicalCommit}:${path.relative(repository,file)}`],{cwd:repository,maxBuffer:8*1024*1024});
   assert.equal(git.status,0,git.stderr.toString());
   assert.equal(sha256(git.stdout),old[medium].sha256,'Imagem histórica não corresponde ao inventário examinado.');
   imageProof[medium]={...slide[medium],historical_sha256:sha256(git.stdout),byte_equal:git.stdout.equals(fs.readFileSync(file))};
  }
  const currentFonts=[];
  for(const medium of ['screen','print']){
   const fonts=new Map(current[`${medium}_fonts`].map(f=>[f.id,f.fonts]));
   assert.deepEqual(current.font_issues,[]);
   for(const node of current[medium].nodes.filter(n=>n.visible&&n.text.trim())){
    const used=fonts.get(node.parent_id)?.filter(f=>f.glyphCount>0);assert.ok(used?.length);
    const mono=/Mono/.test(node.css.family),families=used.map(f=>f.familyName);
    assert.ok(used.every(f=>f.isCustomFont&&comparison.allowed_fonts[medium].includes(f.familyName)));
    assert.ok(families.some(f=>medium==='screen'?f===(mono?'JetBrains Mono':'Inter Variable'):f.startsWith(mono?'Scientific Mono':'Scientific Sans')));
    currentFonts.push({medium,path:node.path,text:node.text,role:mono?'mono':'sans',families});
   }
  }
  const equalImages=Object.values(imageProof).every(p=>p.byte_equal);
  const equalStyles=['screen','print'].every(m=>JSON.stringify(normalized(current[m]))===JSON.stringify(normalized(measured.media[m].layout)));
  const equalRoles=JSON.stringify(roles(slide))===JSON.stringify(roles(old))&&slide.title===old.title&&JSON.stringify(slide.narrative_role)===JSON.stringify(old.narrative_role)&&JSON.stringify(slide.visible_lines_from_deck)===JSON.stringify(old.visible_lines_from_deck);
  const page=exporter.pages[i];
  facts.push({id:slide.id,source_pair_exact:old.unit===slide.unit,image_pair_identical_to_origin:equalImages,image_proof:imageProof,
   current_geometry_verified:check.width===1600&&check.height===900&&page.media_box.width===960&&page.media_box.height===540&&page.rotation===0&&page.page===slide.id,
   current_typography_equal_to_origin:equalStyles,literal_roles_equal_to_origin:equalRoles,
   current_local_resources_verified:check.interLoaded===true&&check.monoLoaded===true&&check.images.every(m=>m.loaded&&m.src.startsWith('./assets/')&&m.intrinsic.every(v=>v>0)),
   current_no_overflow:check.overflow.length===0,current_no_independent_overlap:check.overlaps.length===0,
   current_contrast_verified:equalImages&&equalStyles,
   contrast_basis:'Somente preservação do exame anterior: duas imagens byte a byte iguais, CSS/fontes locais iguais e mesmos papéis tipográficos. Não é medição nova de cores.',
   speech_equal:slide.speech.text===old.speech.text,current_speech_sha256:slide.speech.sha256,current_fonts:currentFonts});
 }
 assert.deepEqual(facts.filter(f=>!f.image_pair_identical_to_origin).map(f=>f.id),[7,28,31]);
 assert.deepEqual(facts.filter(f=>!f.current_typography_equal_to_origin).map(f=>f.id),[7,28,31]);
 assert.deepEqual(facts.filter(f=>!f.speech_equal).map(f=>f.id),[7,14]);
 for(const[file,expected]of frozen)assert.equal(hash(file),expected,'Insumo mudou durante o preparo.');
 const receipt={schema_version:1,state:'CORRESPONDENCE_ONLY_NOT_A_NEW_VISUAL_OR_SCIENTIFIC_REVIEW',historical_commit:historicalCommit,
  current_inventory:freeze(path.join(project,'validacao/slides-inventory-v5.json')),
  old_review:freeze(path.join(project,'validacao/slides-review-v4.json')),facts,
  source_files:[...frozen].map(([path,sha256])=>({path,sha256})),
  limits:['Somente oito critérios técnicos/visuais; C*/G* são preservados literalmente.',
   'Três telas alteradas e a relação figura/fala 14 exigem novo exame; não recebem aprovação automática.',
   'Igualdade de imagens não basta: também são confrontados estilos, papéis, recursos, geometria, falas e origem de cada par.']};
 const receiptPath=path.join(output,'correspondencia.json'),receiptHash=sha256(bytes(receipt));
 const evidence=(file,locator)=>({...freeze(file),locator});
 const imported=facts.flatMap(fact=>CRITERIA.map(criterion=>{
  const unit=`S${String(fact.id).padStart(3,'0')}`,origin=originals.get(`${unit}/${criterion}`);assert.equal(origin.status,'PASS');
  const result=reconcileOne(origin,fact),slide=inventory.slides[fact.id-1];
  return {unit,criterion,status:result.status,na_condition:null,
   reason:result.unmet.length?`Produção v7, tela ${fact.id}/${criterion}: novo exame necessário; premissas não demonstradas: ${result.unmet.join(', ')}. O parecer histórico não foi transferido.`:
    `Correspondência delimitada com o exame v6, tela ${fact.id}/${criterion}: duas imagens idênticas por bytes, estilos/papéis e premissas atuais conferidos. Observação histórica conservada no seu escopo: ${origin.reason}`,
   evidence:[evidence(path.resolve(path.dirname(target),slide.image.path),`Tela ${fact.id} atual`),
    evidence(path.resolve(path.dirname(target),slide.pdf_image.path),`Página ${fact.id} do PDF ${inventory.pdf.sha256}`),
    evidence(path.join(project,'validacao/slides-review-v4.json'),`/judgments/${oldReview.judgments.indexOf(origin)}; parecer histórico ${unit}/${criterion}`),
    {path:receiptPath,sha256:receiptHash,locator:`/facts/${fact.id-1}; premissas e limites`}],
   import_origin:{unit,criterion,original_status:origin.status,unmet:result.unmet,premises:premisesFor(fact,criterion)}};
 }));
 const candidate=spliceCandidate(targetBytes,imported);
 assert.equal(imported.filter(j=>j.status==='PASS').length,335);
 assert.equal(imported.filter(j=>j.status==='UNKNOWN').length,25);
 for(const[file,expected]of frozen)assert.equal(hash(file),expected);
 fs.mkdirSync(output);
 fs.writeFileSync(receiptPath,bytes(receipt),{flag:'wx'});
 fs.writeFileSync(path.join(output,'proposta-review.json'),candidate,{flag:'wx'});
 assert.equal(fs.readFileSync(target,'utf8'),targetBytes,'Registro canônico não deve ser alterado pelo preparo.');
 return {state:'CANDIDATE_ONLY_NOT_APPLIED',candidate:path.join(output,'proposta-review.json'),correspondence:receiptPath,
  visual_statuses:{PASS:335,UNKNOWN:25},preserved_scientific_and_deck_objects:185};
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 assert.deepEqual(process.argv.slice(2),['--prepare'],'Uso: node reconciliar-visual-v7.mjs --prepare; não aplica ao canônico.');
 console.log(JSON.stringify(prepare(),null,2));
}
