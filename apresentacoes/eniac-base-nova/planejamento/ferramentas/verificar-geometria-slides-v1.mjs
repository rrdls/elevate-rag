// T01 only. Geometry/layout correspondence cannot approve clarity or science.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {PDFDocument} from 'pdf-lib';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
const hash=file=>digest(fs.readFileSync(file));
const unit=id=>`S${String(id).padStart(3,'0')}`;
const key=judgment=>`${judgment.unit}/${judgment.criterion}`;

export function pngSize(bytes){
 assert.ok(bytes.length>=33);
 assert.ok(bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])),'PNG inválido.');
 assert.equal(bytes.toString('ascii',12,16),'IHDR');
 return {width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20)};
}

export function inspectGeometry(inventory,browser,exported,comparison,pdfPages,expectedSlides){
 assert.ok(Number.isInteger(expectedSlides)&&expectedSlides>0);
 for(const rows of [inventory.slides,browser.slides,exported.pages,exported.raster_pages,exported.print_dom.slides,comparison.slides,pdfPages])assert.equal(rows.length,expectedSlides,'Contagem contratada divergente.');
 assert.equal(inventory.pdf.page_count,expectedSlides);
 assert.equal(exported.pdf.page_count,expectedSlides);
 assert.equal(browser.status,'COMPLETED');assert.equal(browser.test_failure,null);
 assert.equal(exported.status,'TECHNICAL_EXPORT_VERIFIED_DRAFT');
 assert.equal(comparison.status,'LAYOUT_TOPOLOGY_AND_FONTS_MATCH_WITHIN_DECLARED_ZOOM_BUDGET');
 assert.deepEqual(comparison.issues,[]);
 return inventory.slides.map((slide,i)=>{
  const id=i+1,b=browser.slides[i],page=exported.pages[i],raster=exported.raster_pages[i],printed=exported.print_dom.slides[i],c=comparison.slides[i],actual=pdfPages[i];
  for(const item of [slide,b,page,printed,c])assert.equal(item.id,id,'Ordem/identidade divergente.');
  assert.equal(page.page,id);assert.equal(raster.page,id);
  for(const item of [b,page,c])assert.equal(item.title,slide.title,'Título divergente.');
  assert.equal(page.title_found,true);
  assert.deepEqual([b.width,b.height],[1600,900]);
  assert.deepEqual(printed.logical,{width:1600,height:900});
  assert.deepEqual(printed.box,{width:1280,height:720});
  assert.deepEqual(printed.slot,{width:1280,height:720});
  assert.equal(printed.visible,true);assert.equal(printed.pending_layout,false);
  assert.deepEqual([raster.width,raster.height],[1600,900]);
  assert.deepEqual(c.screen.logical_canvas,{width:1600,height:900});
  assert.deepEqual(c.print.logical_canvas,{width:1600,height:900});
  assert.equal(c.screen.scale,1);assert.equal(c.print.scale,.8);
  assert.equal(c.comparison.equal_within_tolerance,true);assert.deepEqual(c.comparison.issues,[]);
  assert.equal(c.comparison.geometry_policy.blocking_geometry_budget_canvas_px,2.25);
  for(const diagnostic of c.comparison.diagnostics){
   assert.equal(diagnostic.kind,'NORMALIZED_GEOMETRY_DRIFT');
   assert.equal(diagnostic.exceeds_zoom_budget,false);
   assert.ok(Object.values(diagnostic.delta).every(value=>Number.isFinite(value)&&Math.abs(value)<=2.25+1e-6),'Desvio acima do orçamento.');
  }
  assert.equal(actual.rotation,0);assert.equal(page.rotation,actual.rotation);
  assert.deepEqual(page.media_box,actual.media_box,'Metadado diverge do PDF real.');
  assert.equal(actual.media_box.x,0);assert.equal(actual.media_box.y,0);
  assert.ok(Math.abs(actual.media_box.width-960)<=1&&Math.abs(actual.media_box.height-540)<=1,'Página fora de widescreen contratado.');
  return {id,title:slide.title,logical_canvas:{width:b.width,height:b.height},print_box:printed.box,
   actual_pdf:actual,raster:{width:raster.width,height:raster.height},
   layout_topology_matches:true,blocking_geometry_budget_canvas_px:2.25,
   strict_geometry_matches:c.comparison.strict_geometry_matches,
   smaller_diagnostics:c.comparison.diagnostics.length};
 });
}

export function mergeT01(review,judgments,expectedSlides){
 assert.ok(Number.isInteger(expectedSlides)&&expectedSlides>0);
 const expected=Array.from({length:expectedSlides},(_,i)=>`${unit(i+1)}/T01`);
 assert.deepEqual(judgments.map(key),expected,'Pares T01 incompletos, duplicados ou fora de ordem.');
 const result=structuredClone(review);
 for(const incoming of judgments){
  assert.equal(incoming.status,'PASS');assert.ok(incoming.reason&&incoming.evidence.length);
  const matches=result.judgments.filter(j=>key(j)===key(incoming));assert.equal(matches.length,1);
  const current=matches[0];assert.equal(current.status,'UNKNOWN');assert.equal(current.reason,'');assert.deepEqual(current.evidence,[]);
  Object.assign(current,incoming);
 }
 return result;
}

export async function registerT01(expectedReviewHash,{version,expectedSlides,receiptPath}){
 assert.match(expectedReviewHash,/^[a-f0-9]{64}$/);assert.match(version,/^v[1-9]\d*$/);
 const reviewPath=path.join(root,`validacao/slides-review-${version}.json`),output=path.resolve(root,receiptPath);
 assert.ok(output.startsWith(root+path.sep));assert.ok(!fs.existsSync(output),'Não sobrescrever recibo.');
 assert.equal(hash(reviewPath),expectedReviewHash,'Revisão concorrente alterada.');
 const frozen=new Map(),freeze=(file,expected)=>{
  file=path.resolve(file);const actual=hash(file);if(expected)assert.equal(actual,expected,`Arquivo alterado: ${file}`);
  if(frozen.has(file))assert.equal(frozen.get(file),actual);frozen.set(file,actual);return {path:file,sha256:actual};
 };
 const files={inventory:path.join(root,`validacao/slides-inventory-${version}.json`),browser:path.join(root,'validacao/navegador.json'),export:path.join(root,'validacao/exportacao-pdf.json'),comparison:path.join(root,'validacao/comparacao-screen-print.json'),implementation:fileURLToPath(import.meta.url)};
 const values={};for(const[name,file]of Object.entries(files)){freeze(file);if(name!=='implementation')values[name]=JSON.parse(fs.readFileSync(file));}
 const {inventory,browser,export:exported,comparison}=values,review=JSON.parse(fs.readFileSync(reviewPath));
 assert.equal(review.inventory_sha256,hash(files.inventory));
 for(const item of inventory.source_files)freeze(path.resolve(path.dirname(files.inventory),item.path),item.sha256);
 for(const item of comparison.source_files)freeze(path.resolve(path.dirname(files.comparison),item.path),item.sha256);
 const pdf=freeze(path.resolve(path.dirname(files.inventory),inventory.pdf.path),inventory.pdf.sha256);
 assert.equal(exported.pdf.sha256,pdf.sha256);assert.equal(comparison.pdf_font_check.file.sha256,pdf.sha256);
 const document=await PDFDocument.load(fs.readFileSync(pdf.path));
 const actual=document.getPages().map(p=>({media_box:p.getMediaBox(),rotation:p.getRotation().angle}));
 const pages=inspectGeometry(inventory,browser,exported,comparison,actual,expectedSlides);
 for(const page of pages){
  const slide=inventory.slides[page.id-1];page.images={};
  for(const medium of ['image','pdf_image']){
   const record=slide[medium],file=path.resolve(path.dirname(files.inventory),record.path);freeze(file,record.sha256);
   assert.deepEqual(pngSize(fs.readFileSync(file)),{width:1600,height:900});page.images[medium]={path:file,sha256:record.sha256};
  }
 }
 const sources=Object.fromEntries(Object.entries(files).map(([name,file])=>[name,freeze(file)]));
 const receipt={state:'T01_ACTUAL_PDF_AND_CURRENT_RECEIPTS_CHECKED_NOT_DECK_APPROVAL',recorded_at:new Date().toISOString(),
  reviewer:'/root',selected_inputs:{version,expected_slides:expectedSlides,review_before_sha256:expectedReviewHash},pdf,sources,pages,
  frozen_inputs:[...frozen].map(([path,sha256])=>({path,sha256})),
  limits:['Geometria real do PDF e IHDR dos PNGs relidos; metadados não substituem o arquivo.',
   'Correspondência de topologia/layout está limitada ao orçamento declarado de 2,25 px; diagnósticos menores são preservados. Não é igualdade de pixels ou de pintura.',
   'Não aprova cortes/colisões, legibilidade, estética ou ciência; esses critérios permanecem separados.']};
 const receiptBytes=JSON.stringify(receipt,null,2)+'\n',evidence=(file,locator)=>({path:file,sha256:file===output?digest(receiptBytes):hash(file),locator});
 const judgments=pages.map(p=>({unit:unit(p.id),criterion:'T01',status:'PASS',reason:`«${p.title}»: tela ${p.id}, canvas real 1600×900; DOM de impressão 1280×720 por escala uniforme .8; página PDF real ${p.actual_pdf.media_box.width}×${p.actual_pdf.media_box.height} pt, rotação ${p.actual_pdf.rotation}; dois PNGs 1600×900 conferidos no IHDR. Ordem/título e topologia textual correspondem; ${p.smaller_diagnostics} diagnósticos menores preservados no orçamento de 2,25 px, sem alegar igualdade de pintura.`,na_condition:null,
  evidence:[evidence(output,`/pages/${p.id-1}; PDF real, PNGs e geometria`),evidence(files.browser,`/slides/${p.id-1}/width,height,title`),evidence(files.export,`/pages/${p.id-1}; /raster_pages/${p.id-1}; /print_dom/slides/${p.id-1}`),evidence(files.comparison,`/slides/${p.id-1}/screen,print,comparison`)]}));
 const merged=mergeT01(review,judgments,expectedSlides);
 for(const[file,h]of frozen)assert.equal(hash(file),h);assert.equal(hash(reviewPath),expectedReviewHash);
 fs.writeFileSync(output,receiptBytes,{flag:'wx'});fs.writeFileSync(reviewPath,JSON.stringify(merged,null,2)+'\n');
 return {recorded:pages.length,actual_pdf_pages:actual.length,output,output_sha256:hash(output),review_sha256:hash(reviewPath)};
}
