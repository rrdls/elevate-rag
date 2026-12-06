// Read-only production check; no scientific or general aesthetic approval.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {startServer} from '../../scripts/server.mjs';
import {launchBrowser} from '../../scripts/browser.mjs';
import {sha,bodyProjection} from '../reconciliacao-semantica-resultados-v9/helper.mjs';

export const base='aad84d8374d751a1f0a5d86f44e7a2a329bd4ee1';
export const project=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const repository=path.resolve(project,'../..');
const oldBytes=file=>execFileSync('git',['show',`${base}:${path.relative(repository,file)}`],{cwd:repository,maxBuffer:32*1024*1024});
const read=file=>JSON.parse(fs.readFileSync(file));
export function validateIcons(cards){
 assert.deepEqual(cards.map(c=>c.title),['Imagem','Caminho','Código e origem','Curadoria','RDF']);
 const names=['lucide-image','lucide-git-branch','lucide-file-code-2','lucide-sliders-horizontal','lucide-network'];
 for(const [i,c]of cards.entries()){
  assert.equal(c.index,`0${i+1}`);assert.equal(c.icons,1);assert.ok(c.icon.classes.includes(names[i]));
  assert.equal(c.icon.hidden,'true');assert.equal(c.icon.focusable,'false');assert.equal(c.icon.stroke,1.6);
  assert.ok(Math.abs(c.icon.width-24)<0.05&&Math.abs(c.icon.height-24)<0.05);
  assert.equal(c.icon.color,'rgb(15, 118, 110)');assert.equal(c.titleSize,28);assert.equal(c.paragraphSize,24);
  assert.ok(c.icon.left>=c.indexRight+8);assert.ok(c.icon.right<=c.right-14);assert.ok(c.icon.top>=c.top+14);
  assert.ok(c.icon.bottom<c.titleTop);assert.equal(c.outgoingArrows,i<4?1:0);
 }
}
export async function verify(){
 const files=new Map();const bind=(file,h)=>{file=path.resolve(file);const actual=sha(fs.readFileSync(file));if(h)assert.equal(actual,h,file);files.set(file,actual);return{path:file,sha256:actual};};
 const extractionPath=path.join(project,'validacao/cientifica/extracao-material-v10.json');
 const old=read(path.join(project,'validacao/cientifica/extracao-material-v9.json')),current=read(extractionPath);bind(extractionPath);
 assert.equal(current.slides.length,46);assert.equal(old.slides.length,46);
 for(const f of current.source_files)bind(path.resolve(path.dirname(extractionPath),f.path),f.sha256);
 const unchangedContent=[],images=[];
 for(let id=1;id<=46;id++){
  const a=old.slides[id-1],b=current.slides[id-1];
  assert.equal(a.whole_rendered_text,b.whole_rendered_text,`Texto da tela ${id}`);
  assert.equal(a.canonical_speech.notes,b.canonical_speech.notes,`Fala ${id}`);
  if(id!==14){assert.deepEqual(bodyProjection(a),bodyProjection(b));unchangedContent.push(id);}
  for(const medium of ['render','pdf-render']){
   const file=path.join(project,`validacao/${medium}/slide-${String(id).padStart(2,'0')}.png`),before=oldBytes(file),now=fs.readFileSync(file),equal=before.equals(now);
   assert.equal(equal,id!==14,`${medium}/${id}`);images.push({id,medium,previous_sha256:sha(before),current:bind(file),byte_equal:equal});
  }
 }
 const preservedFiles=['planejamento/ROTEIRO-MESTRE.md','src/content/deck.json','src/content/results.json','src/illustrations.tsx','src/diagrams.tsx','src/SlideBodyMore.tsx'].map(p=>{const file=path.join(project,p);assert.ok(oldBytes(file).equals(fs.readFileSync(file)),p);return bind(file);});
 const material=path.join(project,'validacao/cientifica/material-composto-v10.md');assert.ok(fs.readFileSync(material).equals(fs.readFileSync(path.join(project,'validacao/cientifica/material-composto-v9.md'))));bind(material);
 const browserReceipt=read(path.join(project,'validacao/navegador.json')),exporter=read(path.join(project,'validacao/exportacao-pdf.json')),comparison=read(path.join(project,'validacao/comparacao-screen-print.json'));
 assert.equal(browserReceipt.status,'COMPLETED');assert.deepEqual(browserReceipt.overflow_slides,[]);assert.deepEqual(browserReceipt.overlap_slides,[]);assert.equal(exporter.pdf.page_count,46);assert.deepEqual(comparison.issues,[]);
 for(const p of ['validacao/navegador.json','validacao/exportacao-pdf.json','validacao/comparacao-screen-print.json','validacao/exportacao-draft.pdf'])bind(path.join(project,p));
 let server,browser;const media=[],external=[];
 try{
  server=await startServer();browser=await launchBrowser();const page=await browser.newPage({viewport:{width:1664,height:1096},deviceScaleFactor:1});
  await page.route('**/*',route=>{const u=new URL(route.request().url());if(u.protocol.startsWith('http')&&u.origin!==server.url){external.push(u.href);return route.abort();}return route.continue();});
  await page.goto(`${server.url}/#slide=14`,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
  for(const medium of ['screen','print']){
   await page.emulateMedia({media:medium});const article=page.locator('.current article[data-slide="14"]');await article.evaluate(e=>e.scrollIntoView({block:'center'}));
   const cards=await article.locator('.construction-step').evaluateAll(elements=>elements.map(e=>{
    const article=e.closest('article').getBoundingClientRect(),scale=article.width/1600,box=e.getBoundingClientRect(),icon=e.querySelector('.construction-step-icon'),ib=icon.getBoundingClientRect(),index=e.querySelector('.step-index'),title=e.querySelector('h3'),paragraph=e.querySelector('p'),css=getComputedStyle(icon);
    return{title:title.textContent,index:index.textContent,icons:e.querySelectorAll('.construction-step-icon').length,outgoingArrows:e.querySelectorAll(':scope > .flow-arrow').length,titleSize:parseFloat(getComputedStyle(title).fontSize),paragraphSize:parseFloat(getComputedStyle(paragraph).fontSize),top:box.top/scale,right:box.right/scale,indexRight:index.getBoundingClientRect().right/scale,titleTop:title.getBoundingClientRect().top/scale,icon:{classes:[...icon.classList],hidden:icon.getAttribute('aria-hidden'),focusable:icon.getAttribute('focusable'),stroke:Number(icon.getAttribute('stroke-width')),color:css.color,width:ib.width/scale,height:ib.height/scale,left:ib.left/scale,right:ib.right/scale,top:ib.top/scale,bottom:ib.bottom/scale}};
   }));validateIcons(cards);media.push({medium,cards});
  }
  assert.deepEqual(external,[]);
 }finally{if(browser)await browser.close();if(server)await server.close();}
 bind(fileURLToPath(import.meta.url));for(const[file,h]of files)assert.equal(sha(fs.readFileSync(file)),h,file);
 return{state:'LOCAL_ICONS_AND_PRESERVATION_VERIFIED_NOT_INTEGRAL_APPROVAL',created_at:new Date().toISOString(),baseline_commit:base,changed_slide:14,unchanged_content_ids:unchangedContent,images,unchanged_image_count:90,preserved_files:preservedFiles,scientific_material_byte_equal:true,media,external_requests:external,bindings:[...files].map(([path,sha256])=>({path,sha256})),limits:['Ícones decorativos com rótulos preservados, não novas etapas ou garantia de curadoria.','Abertas as duas imagens 14 atuais; o exame geral dos slides e os gates científicos permanecem pendentes.','As outras 90 imagens são byte a byte iguais à base; isso preserva exames, mas não os aprova por si só.']};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const result=await verify(),output=path.join(project,'validacao/regressao-icones-construcao-v10.json');fs.writeFileSync(output,JSON.stringify(result,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify({state:result.state,changed:14,unchanged_images:90,unchanged_bodies:45,icons_per_medium:5,scientific_material_byte_equal:true}));
}
