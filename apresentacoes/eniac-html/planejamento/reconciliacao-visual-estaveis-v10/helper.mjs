import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {sha,bodyProjection,key} from '../reconciliacao-semantica-resultados-v9/helper.mjs';
import {judgmentSpans} from '../integracao-visual-v4/helper.mjs';
export {sha,key};
export const directory=path.dirname(fileURLToPath(import.meta.url)),project=path.resolve(directory,'../..'),repository=path.resolve(project,'../..');
export const baseline='ac0a3b295cb8a8e3967944b0323da8aa788429b8',historical='731f929aa4b5a2fd6de620ed48415c33842d5254';
export const target=path.join(project,'validacao/slides-review-v7.json');
export const ids=[3,4,5,6,8,9,10,11,12,13,16],criteria=['T02','V01','V02','V03','V04','V05'];
export const expected=ids.flatMap(id=>criteria.map(c=>`S${String(id).padStart(3,'0')}/${c}`));
const pins={target:'65acb1379bfd6c9aa5c291acdfb831e55d96e2964cdf12c09891e113144ec43b',old:'e2d81d54b2f1578217f325c8eef374d54b8709536600ffccfb6bd5b24893bb43',oldInventory:'12e486092d04465250b6378bc10681d92827b2d0ff1a51e6f0c692aaac4089fc',inventory:'8c943ec145162db2d3bc1269319c204220abc16e77be3f6eed29cbf2168c8d47',v6:'df3ed3b1c58d7a5fa1f9519ba7dbd4d4375b1224c4ba4f57829c4d530b22c9b1',v10:'06ed9662bccd799004f0e1121237d57c270b4eb1dd4984a3ad587cc49adb82a6'};
const read=file=>JSON.parse(fs.readFileSync(file));
export const cssExceptions=['.cover-event','.cover-event img','.profile-linkedin','.construction-step-heading','.construction-step-icon','.scope-classes svg','.closing-thanks > strong','.closing-signoff','.closing-signoff > strong','.closing-thanks > span','.closing-signoff > span','.closing-repository','.closing-repository > img','.closing-repository > span','.closing-repository b','.closing-repository span > span'];
export function compareCss(old,current){
 const remove=css=>css.split('\n').filter(line=>!cssExceptions.some(selector=>line.startsWith(selector+' {'))).join('\n');assert.equal(remove(old),remove(current),'Regra fora dos layouts explicitamente excluídos mudou.');
 return{unchanged_applicable_rules:true,excluded_selectors:cssExceptions,old_excluded_lines:old.split('\n').filter(l=>cssExceptions.some(s=>l.startsWith(s+' {'))),current_excluded_lines:current.split('\n').filter(l=>cssExceptions.some(s=>l.startsWith(s+' {')))};
}
const contentNodes=layout=>layout.nodes.filter(n=>n.visible&&n.text.trim()&&!n.path.startsWith('footer')&&!n.path.startsWith('div:nth-of-type(1)'));
export function compareLayouts(old,current,medium){
 const a=contentNodes(old),b=contentNodes(current);assert.ok(a.length&&a.length===b.length);
 const style=n=>{assert.ok(n.path&&n.text&&n.kind&&n.css&&n.box&&Array.isArray(n.fragments));return{path:n.path,text:n.text,kind:n.kind,child_text_index:n.child_text_index,css:n.css,fragments:n.fragments.map(({box,...f})=>f)};};
 assert.deepEqual(a.map(style),b.map(style),'Texto, tamanho, estilo ou quebra mudou.');const differences=[];
 for(let i=0;i<a.length;i++){
  const pairs=[['box',a[i].box,b[i].box],...a[i].fragments.map((f,j)=>[`fragments/${j}/box`,f.box,b[i].fragments[j].box])];
  for(const[field,x,y]of pairs)for(const axis of ['x','y','width','height']){assert.ok(Number.isFinite(x[axis])&&Number.isFinite(y[axis]));const delta=y[axis]-x[axis];if(delta!==0){assert.equal(medium,'print','Tela deveria coincidir exatamente.');assert.ok(Math.abs(delta)<.001,'Deslocamento não explicado pela correspondência.');differences.push({text:a[i].text,path:a[i].path,field,axis,before:x[axis],current:y[axis],delta});}}
 }
 return{visible_body_nodes:a.length,styles_and_wrap_exact:true,geometry_exact:differences.length===0,subpixel_differences:differences,maximum_absolute_delta:Math.max(0,...differences.map(d=>Math.abs(d.delta)))};
}
export const contrast=(a,b)=>{const lum=rgb=>rgb.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0),x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
export function contrastProof(colors,id){
 assert.ok(colors.nodes.length);const values=[],unresolved=[];
 for(const n of colors.nodes)for(const p of n.pairs){
  if(p.contrast===null){assert.equal(id,5);assert.equal(n.text,'continuação enterrada');unresolved.push(n.text);continue;}
  const recalculated=contrast(p.effective_rgb,p.background.rgb);assert.ok(Math.abs(recalculated-p.contrast)<1e-10);assert.ok(recalculated>=4.5,`${id}: ${n.text}`);values.push(recalculated);
 }
 const hatch=id===5?{slate_white:contrast([71,85,105],[255,255,255]),slate_hatch:contrast([71,85,105],[203,213,225])}:null;
 if(hatch)assert.ok(hatch.slate_white>=4.5&&hatch.slate_hatch>=4.5);
 return{solid_pairs:values.length,min_solid_contrast:Math.min(...values),variable_background_texts:unresolved,hatch_endpoints:hatch,method:'Preservação do exame de cores após prova de pixels/estilos; não nova medição no navegador.'};
}
const localized=j=>j.import_origin.original_reason.split('Observação previamente examinada: ').at(-1);
const reasonFor=(j,id)=>`Reexame visual v10, tela ${id}/${j.criterion}: corpo preservado por pixels nas duas mídias, conteúdo/fala/estilos/tamanhos e moldura atuais conferidos. Observação localizada anterior mantida no seu alcance: ${localized(j)}${j.criterion==='V02'?' Exceções e rótulos por função estão individualizados na tabela do reexame atual; não são autorização geral para reduzir conteúdo necessário.':''}`;
export function validateDelta(delta,catalog){
 assert.deepEqual(delta.map(key).sort(),[...expected].sort(),'Somente 66 pares exatos.');const oldFile=path.join(project,'validacao/slides-review-v4.json');assert.equal(sha(fs.readFileSync(oldFile)),pins.old);const origins=new Map(read(oldFile).judgments.map(j=>[key(j),j]));
 for(const j of delta){const o=origins.get(key(j)),id=Number(j.unit.slice(1));assert.equal(j.status,'PASS');assert.equal(o.status,'PASS');assert.equal(j.reason,reasonFor(o,id));assert.equal(j.na_condition,null);assert.equal(catalog.slide.find(c=>c.id===j.criterion).na_condition,null);assert.ok(j.evidence.length>=7);assert.equal(j.coordinator,'/root');assert.deepEqual(j.import_origin,{unit:o.unit,criterion:o.criterion,status:o.status,original_reason:o.import_origin.original_reason,review_sha256:pins.old});}
}
export function spliceDelta(original,delta,catalog){
 validateDelta(delta,catalog);const byKey=new Map(delta.map(j=>[key(j),j])),before=judgmentSpans(original);assert.equal(before.length,557);let result=original;
 for(const s of [...before].reverse())if(byKey.has(key(s.value))){assert.equal(s.value.status,'UNKNOWN');assert.equal(s.value.reason,'');assert.deepEqual(s.value.evidence,[]);const indent=/[^\n]*$/.exec(result.slice(0,s.start))[0];assert.equal(indent.trim(),'');result=result.slice(0,s.start)+JSON.stringify(byKey.get(key(s.value)),null,2).replaceAll('\n',`\n${indent}`)+result.slice(s.end);}
 const raw=(text,spans)=>spans.filter(s=>!byKey.has(key(s.value))).map(s=>[key(s.value),text.slice(s.start,s.end)]),after=judgmentSpans(result);assert.equal(after.length,557);assert.equal(raw(original,before).length,491);assert.deepEqual(raw(result,after),raw(original,before));
 const doc=JSON.parse(original);doc.judgments=doc.judgments.map(j=>byKey.get(key(j))??j);assert.deepEqual(JSON.parse(result),doc);return result;
}
export function checkBindings(bindings){for(const b of bindings)assert.equal(sha(fs.readFileSync(b.path)),b.sha256,b.path);}
export function prepare(){
 const bindings=new Map(),freeze=(file,h)=>{file=path.resolve(file);const value=sha(fs.readFileSync(file));if(h)assert.equal(value,h,file);assert.ok(!bindings.has(file)||bindings.get(file)===value);bindings.set(file,value);return{path:file,sha256:value};};
 const paths={target:'validacao/slides-review-v7.json',old:'validacao/slides-review-v4.json',oldInventory:'validacao/slides-inventory-v4.json',inventory:'validacao/slides-inventory-v7.json',v6:'validacao/cientifica/extracao-material-v6.json',v10:'validacao/cientifica/extracao-material-v10.json'},docs={};for(const[n,p]of Object.entries(paths)){freeze(path.join(project,p),pins[n]);docs[n]=read(path.join(project,p));}
 const {old,inventory,v6,v10}=docs;for(const s of inventory.source_files)freeze(path.resolve(project,'validacao',s.path),s.sha256);freeze(path.resolve(project,'validacao',inventory.pdf.path),inventory.pdf.sha256);
 const catalogFile=path.join(repository,'.agents/skills/create-html-slides/references/review-criteria.json'),catalog=read(catalogFile);freeze(catalogFile,docs.target.catalog_sha256);
 const pixel=read(path.join(directory,'pixels.json'));freeze(path.join(directory,'pixels.json'));freeze(pixel.script.path,pixel.script.sha256);assert.deepEqual(pixel.slides,ids);assert.equal(pixel.comparisons.length,22);
 for(const p of pixel.comparisons){assert.equal(p.body_pixel_equal,true);assert.deepEqual(p.body_area,[0,76,1600,832]);assert.deepEqual(p.header_difference_bounds,p.medium==='render'?[179,31,192,44]:null);assert.deepEqual(p.footer_difference_bounds_relative_to_y832,p.medium==='render'?[1534,27,1543,40]:[1534,27,1543,41]);freeze(p.current.path,p.current.sha256);}
 const cssFile=path.join(project,'src/styles.css'),oldCss=execFileSync('git',['show',`${historical}:apresentacoes/eniac-html/src/styles.css`],{cwd:repository,encoding:'utf8'}),currentCss=fs.readFileSync(cssFile,'utf8'),css=compareCss(oldCss,currentCss);freeze(cssFile);
 const browserFile=path.join(project,'validacao/navegador.json'),comparisonFile=path.join(project,'validacao/comparacao-screen-print.json'),browser=read(browserFile),comparison=read(comparisonFile);freeze(browserFile);freeze(comparisonFile);assert.deepEqual(comparison.issues,[]);
 const root=freeze(path.join(directory,'REEXAME.md')),inspection=freeze(path.join(project,'planejamento/reconciliacao-visual-estaveis-v9/REEXAME.md'));
 const facts=[];
 for(const id of ids){
  const a=v6.slides[id-1],b=v10.slides[id-1];assert.deepEqual(bodyProjection(a),bodyProjection(b));for(const cls of ['cover-event','profile-linkedin','construction-step-heading','construction-step-icon','scope-classes','closing-thanks','closing-signoff','closing-repository'])assert.ok(!b.article_outer_html.includes(`class="${cls}`),'Layout excluído aparece no corpo selecionado.');
  const unit=`S${String(id).padStart(3,'0')}`,origin=old.judgments.find(j=>j.unit===unit&&j.criterion==='V02'),oldPageFile=path.join(project,`planejamento/integracao-visual-v4/candidato/evidencias/pagina-${String(id).padStart(2,'0')}.json`),oldEvidence=origin.evidence.find(e=>e.path===oldPageFile);assert.ok(oldEvidence);freeze(oldPageFile,oldEvidence.sha256);const previous=read(oldPageFile),current=comparison.slides[id-1],check=browser.slides[id-1];assert.equal(check.id,id);assert.deepEqual(check.overflow,[]);assert.deepEqual(check.overlaps,[]);assert.deepEqual(check.fonts,previous.current_measurement.browser_receipt.fonts);
  const media={};for(const m of ['screen','print'])media[m]={...compareLayouts(previous.current_measurement.media[m].layout,current[m],m),contrast:contrastProof(previous.current_measurement.media[m].colors,id)};
  facts.push({id,body_and_speech_literal:true,body_images_pixel_equal:true,current_no_overflow:true,current_no_independent_collision:true,effective_font_metrics_equal:true,media,small_body_texts:previous.current_measurement.media.screen.colors.nodes.filter(n=>!n.path.startsWith('div:nth-of-type(1)')&&!n.path.startsWith('footer')&&n.font_effective_px<(n.svg?22:24)).map(n=>({text:n.text,effective_px:n.font_effective_px,path:n.path})),old_measurement:oldEvidence});
 }
 const measureFile=path.join(directory,'medicoes.json'),measure={state:'PROVEN_PRESERVATION_OF_VISUAL_MEASUREMENTS_NOT_GENERIC_APPROVAL',created_at:new Date().toISOString(),css,pixels:freeze(path.join(directory,'pixels.json')),facts,scope:ids,limits:['O corpo é igual por pixels; cabeçalho/contador não são chamados de idênticos.','As razões de cor anteriores foram recalculadas e preservadas sob identidade de corpo/estilos, não medidas novamente.','Diferenças subpixel de caixas SVG são registradas, sem modificar as imagens ou a geometria.']},measureBytes=JSON.stringify(measure,null,2)+'\n',measureBinding={path:measureFile,sha256:sha(measureBytes)};
 const delta=ids.flatMap(id=>criteria.map(criterion=>{const o=old.judgments.find(j=>j.unit===`S${String(id).padStart(3,'0')}`&&j.criterion===criterion),s=inventory.slides[id-1];return{unit:o.unit,criterion,status:'PASS',reason:reasonFor(o,id),na_condition:null,coordinator:'/root',import_origin:{unit:o.unit,criterion,status:o.status,original_reason:o.import_origin.original_reason,review_sha256:pins.old},evidence:[
  {...freeze(path.resolve(project,'validacao',s.image.path),s.image.sha256),locator:`Tela ${id}: imagem inspecionada, corpo preservado e moldura atual conferida`},
  {...freeze(path.resolve(project,'validacao',s.pdf_image.path),s.pdf_image.sha256),locator:`Página PDF ${id}: mesma inspeção e limites`},
  {path:path.join(project,paths.v10),sha256:pins.v10,locator:`/slides/${id-1}; corpo/fala/objetos atuais`},
  {path:path.join(project,paths.old),sha256:pins.old,locator:`/judgments; ${o.unit}/${criterion}; motivo e origem preservados`},
  {...measureBinding,locator:`/facts/${ids.indexOf(id)}; estilos/fontes, contraste e diagnósticos`},
  {...root,locator:`Tabela, tela ${id}; função dos elementos menores, percurso e limites`},
  {...inspection,locator:`Tabela, tela ${id}; inspeção individual nas duas mídias`},
  {...freeze(path.join(directory,'pixels.json')),locator:`/comparisons; tela ${id}, duas mídias, corpo e moldura separados`}
 ]};}));
 validateDelta(delta,catalog);freeze(fileURLToPath(import.meta.url));checkBindings([...bindings].map(([path,sha256])=>({path,sha256})));fs.writeFileSync(measureFile,measureBytes,{flag:'wx'});freeze(measureFile,measureBinding.sha256);
 return{state:'PREPARED_NOT_APPLIED',created_at:new Date().toISOString(),baseline_commit:baseline,target_before_sha256:pins.target,delta,bindings:[...bindings].map(([path,sha256])=>({path,sha256})),scope:{pairs:66,untouched:491,not_approved:['C01','F21','deck','C04/15','outros visuais']}};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){const result=prepare();fs.writeFileSync(path.join(directory,'correspondencia.json'),JSON.stringify(result,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify({state:result.state,pairs:result.delta.length,bindings:result.bindings.length}));}
