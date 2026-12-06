import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {PDFDocument} from 'pdf-lib';
import {sha,bodyProjection,key} from '../reconciliacao-semantica-resultados-v9/helper.mjs';
import {judgmentSpans} from '../integracao-visual-v4/helper.mjs';
import {inspectGeometry,pngSize} from '../ferramentas/verificar-geometria-slides-v1.mjs';
import {inspectLocalResources} from '../ferramentas/registrar-fontes-locais-v1.mjs';
export {sha,key};
export const directory=path.dirname(fileURLToPath(import.meta.url)),project=path.resolve(directory,'../..'),repository=path.resolve(project,'../..');
export const target=path.join(project,'validacao/slides-review-v7.json');
export const baseline='d2f13f414779a6dce5a2742d354d46970c67b577';
export const expected=[...Array.from({length:46},(_,i)=>['T01','T03','C02','C03','C04'].map(c=>`S${String(i+1).padStart(3,'0')}/${c}`)).flat(),'S015/V05'];
const pins={old:'21758ee86af1f7217b9c439a5e9bc5a15c6c6750aeff367ca6e687fbd0121292',target:'e92233b843ff570d8f206d4bd9cbfebd0d1bb93b6733b123237acddd0a59ac7b',inventory:'8c943ec145162db2d3bc1269319c204220abc16e77be3f6eed29cbf2168c8d47',v9:'2b1b674b9d57156fd94c91a504d6198a2ad1b2316d4dd29bcd2a7b19cf10838b',v10:'06ed9662bccd799004f0e1121237d57c270b4eb1dd4984a3ad587cc49adb82a6'};
const read=file=>JSON.parse(fs.readFileSync(file));
const fresh14={
 C02:'Reexame v10/14: os cinco nomes e parágrafos, a fala e o exemplo permanecem iguais. Os novos ícones só reforçam os rótulos; não há conceito necessário exclusivo neles. Imagem/caminho → associação de código/origem → ajustes/mapeamentos → RDF continua reconstruível. Arquivo com código não acrescenta execução de software; rede não substitui as triplas explicadas. Proveniência permanece distinta de fidelidade.',
 C03:'Reexame v10/14: quatro setas entre fases e duas triplas inferiores conservam direção e papéis. Nenhum dos cinco ícones cria nó, predicado, etapa, condição ou validação adicional. Controles de ajuste não são selo de correção; a ressalva de extração imperfeita continua visível. O código histórico e o serializer atual continuam distinguidos na fala/fontes já confrontadas.',
 C04:'Reexame v10/14: 89714, 100 MM e ordinais 01–05 permanecem idênticos nas duas mídias e na fala. Ícones não introduzem unidade, escala, medição de desempenho ou novo denominador. O código é associado à composição, não deduzido do número na folha; não houve mudança de universo quantitativo.'
};
export function compareBody(a,b){assert.equal(a.id,b.id);assert.deepEqual(bodyProjection(a),bodyProjection(b));}
export function validateDelta(delta,catalog){
 assert.deepEqual(delta.map(key).sort(),[...expected].sort(),'Exatamente 231 pares.');
 const oldFile=path.join(project,'validacao/slides-review-v6.json');assert.equal(sha(fs.readFileSync(oldFile)),pins.old);const origins=new Map(read(oldFile).judgments.map(j=>[key(j),j]));
 const states={};
 for(const j of delta){
  assert.ok(['PASS','NA','UNKNOWN'].includes(j.status));states[j.status]=(states[j.status]??0)+1;
  assert.ok(j.reason.trim()&&j.evidence.length>=5);assert.equal(j.coordinator,'/root');
  const c=catalog.slide.find(c=>c.id===j.criterion);assert.ok(c);assert.equal(j.na_condition,j.status==='NA'?c.na_condition:null);if(j.status==='NA')assert.ok(c.na_condition);
  const origin=origins.get(key(j));assert.ok(origin);assert.deepEqual(j.import_origin,{unit:origin.unit,criterion:origin.criterion,status:origin.status,reason:origin.reason,review_sha256:pins.old});assert.equal(j.status,origin.status);
  if(!['T01','T03'].includes(j.criterion)&&j.unit!=='S014')assert.equal(j.reason,`Correspondência atual v10, ${key(j)}: corpo HTML/SVG, rótulos, fala e duas imagens preservados, fontes e dependências reconferidas. Parecer localizado anterior mantido com seu alcance: ${origin.reason}`);
  assert.equal(j.basis,['T01','T03'].includes(j.criterion)?'NEW_CURRENT_TECHNICAL_CHECK':j.unit==='S014'?'NEW_CURRENT_SEMANTIC_JUDGMENT':'PROVEN_BODY_IMAGE_SOURCE_AND_CONTEXT_CORRESPONDENCE');
  if(j.unit==='S014'&&j.criterion.startsWith('C'))assert.equal(j.reason,fresh14[j.criterion]);
 }
 assert.deepEqual(states,{PASS:207,NA:23,UNKNOWN:1});
 assert.deepEqual(delta.filter(j=>j.status==='UNKNOWN').map(key),['S015/C04']);
 assert.ok(delta.find(j=>key(j)==='S015/C04').reason.includes('convenção original'));
}
export function spliceDelta(original,delta,catalog){
 validateDelta(delta,catalog);const byKey=new Map(delta.map(j=>[key(j),j])),before=judgmentSpans(original);assert.equal(before.length,557);let result=original;
 for(const s of [...before].reverse())if(byKey.has(key(s.value))){
  assert.equal(s.value.status,'UNKNOWN');assert.equal(s.value.reason,'');assert.deepEqual(s.value.evidence,[]);
  const indent=/[^\n]*$/.exec(result.slice(0,s.start))[0];assert.equal(indent.trim(),'');
  result=result.slice(0,s.start)+JSON.stringify(byKey.get(key(s.value)),null,2).replaceAll('\n',`\n${indent}`)+result.slice(s.end);
 }
 const raw=(text,spans)=>spans.filter(s=>!byKey.has(key(s.value))).map(s=>[key(s.value),text.slice(s.start,s.end)]);
 const after=judgmentSpans(result);assert.equal(after.length,557);assert.equal(raw(original,before).length,326);assert.deepEqual(raw(result,after),raw(original,before));
 const expectedDoc=JSON.parse(original);expectedDoc.judgments=expectedDoc.judgments.map(j=>byKey.get(key(j))??j);assert.deepEqual(JSON.parse(result),expectedDoc);return result;
}
export function checkBindings(bindings){for(const b of bindings)assert.equal(sha(fs.readFileSync(b.path)),b.sha256,b.path);}
export async function prepare(){
 const bindings=new Map(),freeze=(file,h)=>{file=path.resolve(file);const actual=sha(fs.readFileSync(file));if(h)assert.equal(actual,h,file);assert.ok(!bindings.has(file)||bindings.get(file)===actual);bindings.set(file,actual);return{path:file,sha256:actual};};
 const docs={},paths={old:'validacao/slides-review-v6.json',target:'validacao/slides-review-v7.json',inventory:'validacao/slides-inventory-v7.json',v9:'validacao/cientifica/extracao-material-v9.json',v10:'validacao/cientifica/extracao-material-v10.json'};
 for(const[n,p]of Object.entries(paths)){freeze(path.join(project,p),pins[n]);docs[n]=read(path.join(project,p));}
 const {old,inventory,v9,v10}=docs;assert.equal(docs.target.inventory_sha256,pins.inventory);assert.equal(v10.slides.length,46);
 for(const s of inventory.source_files)freeze(path.resolve(project,'validacao',s.path),s.sha256);
 const pdf=freeze(path.resolve(project,'validacao',inventory.pdf.path),inventory.pdf.sha256);
 const catalogPath=path.join(repository,'.agents/skills/create-html-slides/references/review-criteria.json'),catalog=read(catalogPath);freeze(catalogPath,docs.target.catalog_sha256);
 const regression=read(path.join(project,'validacao/regressao-icones-construcao-v10.json'));freeze(path.join(project,'validacao/regressao-icones-construcao-v10.json'),'81ce0ba2fe3e50a048cf74ac13b062275d2e1d79a459686c13d50649c3b48939');
 for(const b of regression.bindings)freeze(b.path,b.sha256);
 assert.equal(regression.unchanged_image_count,90);assert.equal(regression.scientific_material_byte_equal,true);
 const previousProduction=new Set(['dist/assets/index-CrpLZiwc.js','dist/assets/index-DpTh96o9.css','dist/index.html','src/SlideBody.tsx','src/styles.css','validacao/exportacao-pdf.json','validacao/navegador.json','validacao/pdf-render/slide-14.png','validacao/render/slide-14.png','validacao/exportacao-draft.pdf'].map(p=>path.join(project,p)));
 const archivalReview=path.join(project,paths.old),renewals=new Map(),packetFiles=[];
 for(const [part,h]of [['resultados','1b3980380de817d9162984be10e42070ff9e0013eaa0662e6e72d05acff36d1e'],['metodo','327c05e77ad4a80f52abd67160cfacb7cd6ee7e7f73ee690f9e44d5f41e51691'],['inicio-fecho','b3787b6a71ba68acd224d5f7cbcd9f6ebc8cf8b12bac818008b7766ee56118d9']]){
  const file=path.join(project,`planejamento/reconciliacao-semantica-${part}-v9/correspondencia.json`);freeze(file,h);packetFiles.push(freeze(file));const packet=read(file);
  for(const j of packet.delta)assert.deepEqual(old.judgments.find(x=>key(x)===key(j)),j,'Delta anterior não coincide com o registro que foi aplicado.');
  for(const b of packet.bindings){
   if(b.path===archivalReview){renewals.set(b.path,{path:b.path,reason:'Hash do agregado entre integrações é histórico; subconjuntos e registro v9 final conferidos.'});continue;}
   if(previousProduction.has(b.path)){renewals.set(b.path,{path:b.path,reason:'Produção/recibo da alteração 14, conferida pelo inventário atual e prova de regressão, não apresentado como arquivo histórico ainda atual.'});continue;}
   freeze(b.path,b.sha256);
  }
 }
 const preserved=[];
 for(let id=1;id<=46;id++){
  const a=v9.slides[id-1],b=v10.slides[id-1];assert.equal(a.canonical_speech.notes,b.canonical_speech.notes);assert.equal(a.whole_rendered_text,b.whole_rendered_text);
  if(id!==14){compareBody(a,b);preserved.push(id);}
  else{assert.deepEqual(a.html_blocks.map(({role,text})=>({role,text})),b.html_blocks.map(({role,text})=>({role,text})));assert.deepEqual(a.svg_texts,b.svg_texts);assert.deepEqual(a.labels,b.labels);}
  for(const medium of ['image','pdf_image'])freeze(path.resolve(project,'validacao',inventory.slides[id-1][medium].path),inventory.slides[id-1][medium].sha256);
 }
 const files={browser:'validacao/navegador.json',exported:'validacao/exportacao-pdf.json',comparison:'validacao/comparacao-screen-print.json'},values={};for(const[n,p]of Object.entries(files)){freeze(path.join(project,p));values[n]=read(path.join(project,p));}
 const actual=(await PDFDocument.load(fs.readFileSync(pdf.path))).getPages().map(p=>({media_box:p.getMediaBox(),rotation:p.getRotation().angle}));
 const geometry=inspectGeometry(inventory,values.browser,values.exported,values.comparison,actual,46),resources=inspectLocalResources(values.browser,values.comparison,46);
 for(const s of inventory.slides)for(const field of ['image','pdf_image'])assert.deepEqual(pngSize(fs.readFileSync(path.resolve(project,'validacao',s[field].path))),{width:1600,height:900});
 const rootExam=freeze(path.join(directory,'REEXAME.md')),localExam=freeze(path.join(project,'planejamento/ICONE-CONSTRUCAO-SLIDE14.md'),'57db0c8a27492342b21a0989d985e0e8bde5c25f8ef47b2157b0ff0ead5119f8');
 const measureFile=path.join(directory,'medicoes.json');assert.ok(!fs.existsSync(measureFile));
 const measure={state:'CURRENT_TECHNICAL_AND_CORRESPONDENCE_CHECKS_NOT_SEMANTIC_INFERENCE',created_at:new Date().toISOString(),geometry,resources,source_renewals:[...renewals.values()],preserved_body_ids:preserved,semantic_packets:packetFiles,verified_inputs:[...bindings].map(([path,sha256])=>({path,sha256}))};
 checkBindings(measure.verified_inputs);fs.writeFileSync(measureFile,JSON.stringify(measure,null,2)+'\n',{flag:'wx'});const measurement=freeze(measureFile);
 const delta=[];
 for(const pair of expected){
  const origin=old.judgments.find(j=>key(j)===pair);assert.ok(origin&&origin.reason);const id=Number(origin.unit.slice(1)),s=inventory.slides[id-1],g=geometry[id-1],r=resources[id-1];
  const technical=origin.criterion==='T01'||origin.criterion==='T03';
  let reason=origin.unit==='S014'&&fresh14[origin.criterion]?fresh14[origin.criterion]:`Correspondência atual v10, ${pair}: corpo HTML/SVG, rótulos, fala e duas imagens preservados, fontes e dependências reconferidas. Parecer localizado anterior mantido com seu alcance: ${origin.reason}`;
  if(origin.criterion==='T01')reason=`Novo exame T01 v10, «${s.title}»: canvas 1600×900; impressão 1280×720 por escala .8; página PDF real ${g.actual_pdf.media_box.width}×${g.actual_pdf.media_box.height} pt, rotação zero, dois PNGs reais 1600×900. Ordem, título e topologia conferidos; ${g.smaller_diagnostics} diagnósticos menores preservados no orçamento de 2,25 px, sem alegar igualdade de pintura.`;
  if(origin.criterion==='T03')reason=`Novo exame T03 v10, «${s.title}»: ${r.media.screen.visible_text_nodes} nós visíveis em tela e ${r.media.print.visible_text_nodes} na impressão conferidos com CDP por elemento/papel; ${r.media.screen.mono_nodes} nós monoespaçados em tela. Inter na prosa e JetBrains Mono nos papéis de código, com derivados estáticos na impressão; ${r.images.length} imagens locais decodificadas. Fontes PDF embutidas/Unicode, sem fallback, requisição externa ou falha nos recibos atuais.`;
  delta.push({unit:origin.unit,criterion:origin.criterion,status:origin.status,reason,na_condition:origin.status==='NA'?catalog.slide.find(c=>c.id===origin.criterion).na_condition:null,coordinator:'/root',basis:technical?'NEW_CURRENT_TECHNICAL_CHECK':id===14?'NEW_CURRENT_SEMANTIC_JUDGMENT':'PROVEN_BODY_IMAGE_SOURCE_AND_CONTEXT_CORRESPONDENCE',import_origin:{unit:origin.unit,criterion:origin.criterion,status:origin.status,reason:origin.reason,review_sha256:pins.old},evidence:[
   {...freeze(path.resolve(project,'validacao',s.image.path),s.image.sha256),locator:`Tela ${id}; bytes iguais à examinada na v9, salvo 14 com reexame explícito.`},
   {...freeze(path.resolve(project,'validacao',s.pdf_image.path),s.pdf_image.sha256),locator:`Página ${id} do PDF atual; mesmo limite de correspondência.`},
   {path:path.join(project,paths.v10),sha256:pins.v10,locator:`/slides/${id-1}; texto/fala/objetos atuais`},
   {path:archivalReview,sha256:pins.old,locator:`/judgments; ${pair}; origem efetivamente aplicada, não aprovação da v10 por ID`},
   {...measurement,locator:technical?`/${origin.criterion==='T01'?'geometry':'resources'}/${id-1}`:'/preserved_body_ids; /semantic_packets; /source_renewals; /verified_inputs'},
   {...rootExam,locator:id===14?'Tabela C02/C03/C04 da tela 14':'Material, dependências, fontes e limites'},
   ...(id===14?[{...localExam,locator:'Decisão visual e exame das duas imagens atuais'}]:[])
  ]});
 }
 validateDelta(delta,catalog);freeze(fileURLToPath(import.meta.url));return{state:'PREPARED_NOT_APPLIED',created_at:new Date().toISOString(),target_before_sha256:pins.target,inventory_sha256:pins.inventory,delta,bindings:[...bindings].map(([path,sha256])=>({path,sha256})),scope:{pairs:231,untouched:326,not_approved:['C01','F21','deck','outros visuais'],informed_pending:'S015/C04'}};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){const packet=await prepare();fs.writeFileSync(path.join(directory,'correspondencia.json'),JSON.stringify(packet,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify({state:packet.state,pairs:packet.delta.length,bindings:packet.bindings.length}));}
