import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {sha256} from '../../scripts/prepare-audit-input.mjs';

const directory=path.dirname(fileURLToPath(import.meta.url)),project=path.resolve(directory,'../..'),repository=path.resolve(project,'../..');
const baseCommit='ff728ee21cce3bb322dfa09a235768d71a60169c';
const v5Commit='2845e49dfa1f10bac469dde3c2e6d9efff2ce1d8';
const targetPath=path.join(project,'validacao/slides-review-v4.json');
const currentInventoryPath=path.join(project,'validacao/slides-inventory-v4.json');
export const CRITERIA=Object.freeze(['T01','T02','T03','V01','V02','V03','V04','V05']);
export const EXPECTED_TARGET='7bdfe45d489f3154cdbd9e92c2a8464fab9ab430625820cc91d2e59a5350a7ee';
const inventoryHash='12e486092d04465250b6378bc10681d92827b2d0ff1a51e6f0c692aaac4089fc';
const pdfHash='bd95efaa3ba019b286b6354d3090a5448309a8f4e01607906e38b1ccea34ae88';
const pin={base:'4fa54bd0739500f2c30ca745181d8fbf2e4af18a48181b96a7c146c9237f5d22',repair1:'14b9164d0be44521e5c9a9cc348a41838cf3ba188829e745c77b683e256c5f31',repair2:'1790c2d76355cd5deb7ac59cb848b0dd843d03f0264cb4e653d3493d265c00e3',measurement:'71373f952090a1c60f8ca58bcbb6b3e4ce2476f318452b9ba0adc757b5f9d250'};
const hash=file=>sha256(fs.readFileSync(file));
const key=j=>`${j.unit}/${j.criterion}`;
const jsonBytes=value=>JSON.stringify(value,null,2)+'\n';
export const expectedPairs=()=>Array.from({length:45},(_,i)=>CRITERIA.map(c=>`S${String(i+1).padStart(3,'0')}/${c}`)).flat();
const supplemental=new Set(['S019/V02','S032/V02','S033/V02','S017/V05','S036/V05']);

export function originFor(id,criterion){
 assert.ok(Number.isInteger(id)&&id>=1&&id<=45&&CRITERIA.includes(criterion));
 const pair=`S${String(id).padStart(3,'0')}/${criterion}`;
 return supplemental.has(pair)?'supplement':[1,45].includes(id)?'repair2':[19,32,33].includes(id)?'repair1':'base';
}

export function assertExact(judgments,expected=expectedPairs()){
 assert.deepEqual(judgments.map(key).sort(),[...expected].sort(),'Par omitido, duplicado ou fora do escopo.');
 for(const j of judgments){assert.ok(['PASS','FAIL','UNKNOWN'].includes(j.status));assert.ok(j.reason.trim());assert.ok(j.evidence?.length>0);}
}

export function assertHash(actual,expected,context){assert.equal(actual,expected,`Hash adulterado/divergente: ${context}`);}

export function reconcileState(origin,criterion,premises){
 assert.ok(CRITERIA.includes(criterion),'Não transpor aprovação para ciência ou conjunto.');
 const common=['source_pair_exact','image_pair_identical_to_origin','current_geometry_verified','current_typography_equal_to_origin','literal_roles_equal_to_origin'];
 const required=[...common,...(criterion==='T03'?['current_local_resources_verified']:[]),...(criterion==='T02'?['current_no_overflow']:[]),...(criterion==='V03'?['current_contrast_verified']:[]),...(criterion==='V04'?['current_no_independent_overlap']:[]),...(criterion==='V05'?['speech_equal_or_explicitly_reexamined']:[])];
 const unmet=required.filter(name=>premises[name]!==true);
 return{status:origin.status==='PASS'&&unmet.length?'UNKNOWN':origin.status,unmet};
}

// Preserve the literal bytes of the other 185 objects, not just their values.
export function judgmentSpans(text){
 const marker=/"judgments"\s*:\s*\[/.exec(text);assert.ok(marker);
 let i=marker.index+marker[0].length;const spans=[];
 while(true){while(/[\s,]/.test(text[i]??''))i++;if(text[i]===']')break;assert.equal(text[i],'{');const start=i;let depth=0,quoted=false,escaped=false;
  for(;i<text.length;i++){const c=text[i];if(quoted){if(escaped)escaped=false;else if(c==='\\')escaped=true;else if(c==='"')quoted=false;}else if(c==='"')quoted=true;else if(c==='{'||c==='[')depth++;else if(c==='}'||c===']'){depth--;if(depth===0){i++;break;}}}
  spans.push({start,end:i,value:JSON.parse(text.slice(start,i))});
 }return spans;
}

export function spliceCandidate(original,imported){
 assertExact(imported);const transfers=new Map(imported.map(j=>[key(j),j])),parsed=JSON.parse(original);assert.equal(parsed.judgments.length,545);
 const expected=structuredClone(parsed),spans=judgmentSpans(original);assert.equal(spans.length,545);
 for(const[i,j]of parsed.judgments.entries())if(transfers.has(key(j))){assert.equal(j.status,'UNKNOWN');assert.equal(j.reason,'');assert.deepEqual(j.evidence,[]);expected.judgments[i]=structuredClone(transfers.get(key(j)));}
 let text=original;
 for(const s of [...spans].reverse())if(transfers.has(key(s.value))){const indentation=/[^\n]*$/.exec(text.slice(0,s.start))[0];assert.equal(indentation.trim(),'');text=text.slice(0,s.start)+JSON.stringify(transfers.get(key(s.value)),null,2).replaceAll('\n',`\n${indentation}`)+text.slice(s.end);}
 assert.deepEqual(JSON.parse(text),expected);
 const rawUntouched=(value,items)=>items.filter(s=>!transfers.has(key(s.value))).map(s=>({key:key(s.value),raw:value.slice(s.start,s.end)}));
 const before=rawUntouched(original,spans),after=rawUntouched(text,judgmentSpans(text));assert.equal(before.length,185);assert.deepEqual(after,before);
 return text;
}

function run(command,args){const r=spawnSync(command,args,{cwd:repository,maxBuffer:128*1024*1024});assert.equal(r.status,0,r.stderr?.toString());assert.equal(r.stderr?.toString().trim()??'','');return r.stdout;}
const gitBytes=(commit,file)=>run('git',['show',`${commit}:${path.relative(repository,file).split(path.sep).join('/')}`]);
const normalizeNodes=layout=>layout.nodes.filter(n=>n.visible&&n.text.trim()).map(n=>({text:n.text,path:n.path,child_text_index:n.child_text_index,kind:n.kind,css:n.css}));
const objectRoles=slide=>slide.objects.map(({tag,path,role,aria_label,alt,src})=>({tag,path,role,aria_label,alt,src}));

function localResources(page,allowed){
 const proof={};
 assert.equal(page.browser_receipt.interLoaded,true);assert.equal(page.browser_receipt.monoLoaded,true);
 for(const image of page.browser_receipt.images){assert.match(image.src,/^\.\/assets\//);assert.equal(image.loaded,true);assert.ok(image.intrinsic.every(v=>v>0));}
 for(const medium of ['screen','print']){
  const m=page.media[medium],byParent=new Map(m.fonts.map(f=>[f.id,f]));assert.deepEqual(m.font_issues,[]);
  proof[medium]=m.layout.nodes.filter(n=>n.visible&&n.text.trim()).map(n=>{
   const mono=/Mono/.test(n.css.family),used=byParent.get(n.parent_id)?.fonts.filter(f=>f.glyphCount>0);assert.ok(used?.length);
   for(const font of used){assert.equal(font.isCustomFont,true);assert.ok(allowed[medium].includes(font.familyName));}
   const matching=used.filter(f=>medium==='screen'?f.familyName===(mono?'JetBrains Mono':'Inter Variable'):f.familyName.startsWith(mono?'Scientific Mono':'Scientific Sans'));assert.ok(matching.length);
   return{text:n.text,path:n.path,role:mono?'mono':'sans',actual_families:matching.map(f=>f.familyName)};
  });
 }return proof;
}

export async function prepare(expectedTarget=EXPECTED_TARGET){
 const out=path.join(directory,'candidato');assert.ok(!fs.existsSync(out),'Não sobrescrever proposta existente.');
 const frozen=new Map(),freeze=(file,expected)=>{file=path.resolve(file);const actual=hash(file);assert.ok(!frozen.has(file)||frozen.get(file)===actual);if(expected)assertHash(actual,expected,file);frozen.set(file,actual);return{path:file,sha256:actual};};
 const read=file=>{freeze(file);return JSON.parse(fs.readFileSync(file,'utf8'));};
 const verify=()=>{for(const[file,h]of frozen)assertHash(hash(file),h,file);};
 freeze(fileURLToPath(import.meta.url));freeze(targetPath,expectedTarget);freeze(currentInventoryPath,inventoryHash);
 const target=read(targetPath),inventory=read(currentInventoryPath);assert.equal(target.inventory_sha256,inventoryHash);assert.equal(inventory.pdf.sha256,pdfHash);
 for(const source of inventory.source_files)freeze(path.resolve(path.dirname(currentInventoryPath),source.path),source.sha256);
 const pdf=freeze(path.resolve(path.dirname(currentInventoryPath),inventory.pdf.path),pdfHash);
 const paths={base:path.join(project,'validacao/slides-review-v2.json'),repair1:path.join(project,'planejamento/revisao-reparos-visuais-v1.json'),repair2:path.join(project,'planejamento/revisao-reparos-visuais-v2.json'),supplement:path.join(directory,'parecer-complementar.json'),measurement:path.join(directory,'medicoes-atuais.json'),oldInventory:path.join(project,'validacao/slides-inventory-v2.json'),browser:path.join(project,'validacao/navegador.json'),export:path.join(project,'validacao/exportacao-pdf.json'),regression5:path.join(project,'planejamento/regressao-reparos-v5.json'),regression6:path.join(project,'planejamento/regressao-reparos-v6.json')};
 const documents=Object.fromEntries(Object.entries(paths).map(([name,file])=>[name,read(file)]));
 for(const[name,h]of Object.entries(pin))freeze(paths[name],h);
 const{base,repair1,repair2,supplement,measurement,oldInventory,browser,regression5,regression6}=documents;
 assert.equal(supplement.inventory_sha256,inventoryHash);assert.equal(measurement.inventory.sha256,inventoryHash);assert.equal(measurement.pdf.sha256,pdfHash);
 assert.deepEqual(measurement.slides.map(s=>s.id),Array.from({length:45},(_,i)=>i+1));
 for(const source of measurement.source_files)freeze(source.path,source.sha256);
 for(const key of ['external','failed','errors'])assert.deepEqual(measurement[key],[]);
 assert.deepEqual(supplement.judgments.map(key).sort(),[...supplemental].sort());
 const oldComparisonFile=path.join(project,'validacao/comparacao-screen-print.json'),oldComparisonBytes=gitBytes(baseCommit,oldComparisonFile);
 assertHash(sha256(oldComparisonBytes),'f2eb901cf935832d9c3ed3568a5a6048cec7d83d7bc3f7a16e2619d798a76d81','comparação histórica');
 const oldComparison=JSON.parse(oldComparisonBytes.toString());
 assert.equal(regression5.baseline_commit,baseCommit);assert.equal(regression6.baseline_commit,v5Commit);assert.equal(regression5.entries.length,90);assert.equal(regression6.entries.length,90);
 const reg5=new Map(regression5.entries.map(r=>[r.path,r])),reg6=new Map(regression6.entries.map(r=>[r.path,r]));
 const maps=Object.fromEntries(['base','repair1','repair2','supplement'].map(name=>[name,new Map(documents[name].judgments.map((j,index)=>[key(j),{j,index}]))]));
 assert.equal(maps.base.size,545);assert.equal(maps.repair1.size,35);assert.equal(maps.repair2.size,16);assert.equal(maps.supplement.size,5);
 const facts=[];
 for(const slide of inventory.slides){
  const id=slide.id,current=measurement.slides[id-1],old=oldInventory.slides[id-1];assert.equal(slide.title,current.title);assert.equal(browser.slides[id-1].title,slide.title);
  const images={};
  for(const media of ['image','pdf_image']){
   const file=path.resolve(path.dirname(currentInventoryPath),slide[media].path),record=freeze(file,slide[media].sha256),relative=path.relative(repository,file).split(path.sep).join('/');
   assert.equal(record.sha256,current[media].sha256);
   const before=gitBytes(baseCommit,file),intermediate=gitBytes(v5Commit,file),now=fs.readFileSync(file),a=reg5.get(relative),b=reg6.get(relative);assert.ok(a&&b);
   assertHash(sha256(before),a.before_sha256,`regressão v5 antes ${relative}`);assertHash(sha256(intermediate),a.after_sha256,`regressão v5 depois ${relative}`);assert.equal(a.byte_equal,before.equals(intermediate));
   assertHash(sha256(intermediate),b.before_sha256,`regressão v6 antes ${relative}`);assertHash(record.sha256,b.after_sha256,`regressão v6 depois ${relative}`);assert.equal(b.byte_equal,intermediate.equals(now));
   images[media]={...record,baseline_sha256:sha256(before),same_bytes_as_base:before.equals(now),same_bytes_as_v5:intermediate.equals(now)};
  }
  assert.equal(current.media_box.width,960);assert.equal(current.media_box.height,540);assert.equal(current.browser_receipt.width,1600);assert.equal(current.browser_receipt.height,900);
  const roleProof=localResources(current,measurement.allowed_fonts);
  const oldFontAssets=oldInventory.source_files.filter(r=>/assets\/.*(?:\.(?:ttf|woff2)|fonts\/manifest\.json)$/.test(r.path));
  for(const r of oldFontAssets){const absolute=path.resolve(path.dirname(paths.oldInventory),r.path);freeze(absolute,r.sha256);}
  const cssEqual=['screen','print'].every(media=>JSON.stringify(normalizeNodes(oldComparison.slides[id-1][media]))===JSON.stringify(normalizeNodes(current.media[media].layout)));
  const contrast=current.media.screen.colors.nodes.flatMap(n=>n.pairs.map(p=>({text:n.text,...p}))).concat(current.media.print.colors.nodes.flatMap(n=>n.pairs.map(p=>({text:n.text,...p}))));
  const unresolved=contrast.filter(p=>p.contrast===null);let hatchVerified=false;
  if(unresolved.length){assert.equal(id,5);assert.ok(unresolved.every(p=>p.text==='continuação enterrada'&&p.foreground==='rgb(71, 85, 105)'));const oldDiagram=oldInventory.source_files.find(r=>r.path.endsWith('/src/diagrams.tsx'));freeze(path.join(project,'src/diagrams.tsx'),oldDiagram.sha256);hatchVerified=true;}
  facts.push({id,title:slide.title,images,media_box:current.media_box,geometry_verified:true,role_proof:roleProof,font_assets_equal_to_base:true,typography_equal_to_base:cssEqual,literal_roles_equal_to_base:JSON.stringify(objectRoles(old))===JSON.stringify(objectRoles(slide))&&JSON.stringify(old.narrative_role)===JSON.stringify(slide.narrative_role),visible_lines_equal_to_base:JSON.stringify(old.visible_lines_from_deck)===JSON.stringify(slide.visible_lines_from_deck),speech_equal_to_base:old.speech.text===slide.speech.text,speech_sha256:slide.speech.sha256,current_speech:slide.speech.text,current_no_overflow:current.browser_receipt.overflow.length===0,current_no_independent_overlap:current.browser_receipt.overlaps.length===0,current_contrast_verified:contrast.every(p=>p.contrast===null?p.text==='continuação enterrada'&&hatchVerified:p.contrast>=4.5),hatch_endpoints:id===5?{slate_white:7.577663953533317,slate_hatch:5.103827476683451,pattern_source_unchanged:true}:null});
 }
 assert.deepEqual(facts.filter(f=>!f.images.image.same_bytes_as_base||!f.images.pdf_image.same_bytes_as_base).map(f=>f.id),[1,19,32,33,45]);
 verify();
 fs.mkdirSync(path.join(out,'evidencias'),{recursive:true});
 const durable={};
 for(const[name,file]of Object.entries(paths)){const dest=path.join(out,'evidencias',`${name}.json`);fs.copyFileSync(file,dest,fs.constants.COPYFILE_EXCL);assertHash(hash(dest),hash(file),dest);durable[name]=freeze(dest);}
 const comparisonCopy=path.join(out,'evidencias/comparacao-base.json');fs.writeFileSync(comparisonCopy,oldComparisonBytes,{flag:'wx'});durable.oldComparison=freeze(comparisonCopy);
 const pageFiles=facts.map((fact,index)=>{const file=path.join(out,'evidencias',`pagina-${String(fact.id).padStart(2,'0')}.json`);fs.writeFileSync(file,jsonBytes({capture:{...durable.measurement,locator:`/slides/${index}`},fact,current_measurement:measurement.slides[index]}),{flag:'wx'});return freeze(file);});
 const reconciliation={schema_version:1,created_at:new Date().toISOString(),state:'PREMISES_ONLY_NOT_AUTOMATIC_APPROVAL',inventory:freeze(currentInventoryPath),pdf,baseline_commit:baseCommit,v5_commit:v5Commit,sources:durable,pages:facts,limits:['Igualdade de PNG é correspondência, não julgamento visual novo. Os juízos vêm das origens declaradas por par.','Só os oito critérios visuais/técnicos são reconciliados; C*/G* não são aprovados.','A hachura da tela 5 conserva os extremos examinados e fonte de desenho idêntica, sem assumir fundo uniforme.']};
 const receiptFile=path.join(out,'reconciliacao.json');fs.writeFileSync(receiptFile,jsonBytes(reconciliation),{flag:'wx'});const receiptRef=freeze(receiptFile);
 const imported=[];
 for(const fact of facts)for(const criterion of CRITERIA){
  const id=fact.id,pair=`S${String(id).padStart(3,'0')}/${criterion}`,origin=originFor(id,criterion),entry=maps[origin].get(pair);assert.ok(entry,`Origem ausente: ${pair}`);assert.equal(key(entry.j),pair);
  let originImages,typographyEqual,speechEqual,rolesEqual;
  if(origin==='base'){originImages={image:oldInventory.slides[id-1].image.sha256,pdf_image:oldInventory.slides[id-1].pdf_image.sha256};typographyEqual=fact.typography_equal_to_base;speechEqual=fact.speech_equal_to_base;rolesEqual=fact.literal_roles_equal_to_base&&fact.visible_lines_equal_to_base;}
  else if(origin==='supplement'){originImages={image:inventory.slides[id-1].image.sha256,pdf_image:inventory.slides[id-1].pdf_image.sha256};typographyEqual=true;speechEqual=true;rolesEqual=true;}
  else{
   const images=entry.j.evidence.filter(e=>/\/(?:render|pdf-render)\/slide-\d+\.png$/.test(e.path));assert.equal(images.length,2);
   originImages={image:images.find(e=>e.path.includes('/render/')).sha256,pdf_image:images.find(e=>e.path.includes('/pdf-render/')).sha256};
   const originalMeasurement=JSON.parse(fs.readFileSync(documents[origin].measurements.path));freeze(documents[origin].measurements.path,documents[origin].measurements.sha256);const m=originalMeasurement.slides.find(s=>s.id===id);assert.ok(m);
   typographyEqual=['screen','print'].every(media=>JSON.stringify(normalizeNodes(m.media[media].layout))===JSON.stringify(normalizeNodes(measurement.slides[id-1].media[media].layout)));
   speechEqual=m.notes===inventory.slides[id-1].speech.text;
   const originInventoryPath=documents[origin].inventory.path;freeze(originInventoryPath,documents[origin].inventory.sha256);const originSlide=JSON.parse(fs.readFileSync(originInventoryPath)).slides[id-1];
   rolesEqual=JSON.stringify(objectRoles(originSlide))===JSON.stringify(objectRoles(inventory.slides[id-1]))&&JSON.stringify(originSlide.narrative_role)===JSON.stringify(inventory.slides[id-1].narrative_role)&&JSON.stringify(originSlide.visible_lines_from_deck)===JSON.stringify(inventory.slides[id-1].visible_lines_from_deck);
  }
  const premises={source_pair_exact:key(entry.j)===pair,image_pair_identical_to_origin:fact.images.image.sha256===originImages.image&&fact.images.pdf_image.sha256===originImages.pdf_image,current_geometry_verified:fact.geometry_verified,current_typography_equal_to_origin:typographyEqual,literal_roles_equal_to_origin:rolesEqual,current_local_resources_verified:true,current_no_overflow:fact.current_no_overflow,current_contrast_verified:fact.current_contrast_verified,current_no_independent_overlap:fact.current_no_independent_overlap,speech_equal_or_explicitly_reexamined:speechEqual};
  const state=reconcileState(entry.j,criterion,premises),prefix=`Reconciliação v6, tela ${id}, ${criterion}: origem ${origin}; imagens confrontadas por bytes/hashes, fontes/papéis e geometria atuais conferidos.`;
  const reason=state.unmet.length?`${prefix} UNKNOWN: premissas não demonstradas: ${state.unmet.join(', ')}. Observação histórica: ${entry.j.reason}`:`${prefix} Observação localizada da origem, conservada com seu escopo: ${entry.j.reason}`;
  const ev=(r,locator)=>({...r,locator});
  imported.push({unit:entry.j.unit,criterion,status:state.status,reason,na_condition:null,evidence:[ev(fact.images.image,`Tela ${id}, imagem atual; confronto com a origem descrito no recibo`),ev(fact.images.pdf_image,`Página ${id}, raster atual do PDF ${pdfHash}`),ev(durable[origin],`/judgments/${entry.index}; ${pair}; estado e razão originais`),ev(pageFiles[id-1],'/fact; /current_measurement/media; fontes efetivas, cores, CSS, geometria e fala atuais'),ev(receiptRef,`/pages/${id-1}; /sources; limites e cadeia de reconciliação`)],import_origin:{source:ev(durable[origin],`/judgments/${entry.index}; ${pair}`),original_status:entry.j.status,original_reason:entry.j.reason,original_reason_sha256:sha256(entry.j.reason),mode:origin==='supplement'?'EXPLICIT_CURRENT_LOCAL_REEXAMINATION':'RECONCILIATION_OF_PREVIOUS_EXAMINED_JUDGMENT',premises,unmet:state.unmet}});
 }
 assertExact(imported);
 const original=fs.readFileSync(targetPath,'utf8'),candidate=spliceCandidate(original,imported),candidateFile=path.join(out,'proposta-review.json');
 fs.writeFileSync(path.join(out,'review-original.json'),original,{flag:'wx'});fs.writeFileSync(path.join(out,'pares-reconciliados.json'),jsonBytes(imported),{flag:'wx'});fs.writeFileSync(candidateFile,candidate,{flag:'wx'});
 verify();assert.equal(fs.readFileSync(targetPath,'utf8'),original);
 const gateFile=path.join(out,'gate-diagnostico.json'),gateScript=path.join(repository,'.agents/skills/create-html-slides/scripts/review_slides.py');
 const command=['python3',gateScript,'gate','--inventory',currentInventoryPath,'--review',candidateFile,'--report',gateFile];const gateRun=spawnSync(command[0],command.slice(1),{encoding:'utf8',maxBuffer:32*1024*1024});assert.equal(gateRun.status,1);assert.equal(gateRun.stderr.trim(),'');
 const gate=JSON.parse(fs.readFileSync(gateFile));assert.equal(gate.decision,'REJECTED_RECORD');
 const allowed=/^(?:S\d{3}\/C0[1-4]|deck\/G0[1-5]): (?:julgamento bloqueante UNKNOWN|reason localizada obrigatória|evidência obrigatória, inclusive para NA)$|^S\d{3}\/(?:T0[1-3]|V0[1-5]): julgamento bloqueante (?:FAIL|UNKNOWN)$/;
 assert.ok(gate.errors.every(e=>allowed.test(e)),`Falha de integridade: ${gate.errors.find(e=>!allowed.test(e))}`);
 verify();assertHash(hash(targetPath),expectedTarget,'Canônico preservado');
 const final={state:'CANDIDATE_ONLY_NOT_APPLIED_NOT_DECK_APPROVAL',candidate:freeze(candidateFile),gate:{path:gateFile,sha256:hash(gateFile),decision:gate.decision,statuses:gate.coverage.statuses,errors:gate.errors.length},reconciliation:receiptRef,original_target_sha256:expectedTarget,canonical_after_sha256:hash(targetPath),preserved_other_pairs_exact_bytes:185,command,origin_counts:Object.fromEntries(['base','repair1','repair2','supplement'].map(o=>[o,imported.filter(j=>j.import_origin.source.path===durable[o].path).length])),unresolved:imported.filter(j=>j.status!=='PASS').map(j=>({pair:key(j),status:j.status,unmet:j.import_origin.unmet})),source_snapshot:[...frozen].map(([path,sha256])=>({path,sha256}))};
 const finalFile=path.join(out,'execucao.json');fs.writeFileSync(finalFile,jsonBytes(final),{flag:'wx'});
 return{...final,execution_sha256:hash(finalFile)};
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const args=process.argv.slice(2);
 if(args.length!==2||args[0]!=='--expected-target-sha256'||!/^[a-f0-9]{64}$/.test(args[1])){console.error('Uso: node helper.mjs --expected-target-sha256 HASH. Só prepara proposta; não existe operação apply.');process.exitCode=2;}
 else prepare(args[1]).then(r=>console.log(JSON.stringify({candidate:r.candidate,gate:r.gate,origin_counts:r.origin_counts,unresolved:r.unresolved,execution_sha256:r.execution_sha256},null,2))).catch(e=>{console.error(e.stack);process.exitCode=1;});
}
