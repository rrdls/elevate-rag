import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {PDFDocument} from 'pdf-lib';
import {startServer} from '../../scripts/server.mjs';
import {launchBrowser} from '../../scripts/browser.mjs';
import {sha256} from '../../scripts/prepare-audit-input.mjs';
import {captureTextLayout, collectPlatformFonts, inspectPlatformFonts, compareTextLayouts, inspectPdfFonts} from '../../scripts/check-print-layout.mjs';

const directory=path.dirname(fileURLToPath(import.meta.url)),project=path.resolve(directory,'../..');
const output=path.join(directory,'medicoes-atuais.json'), inventoryPath=path.join(project,'validacao/slides-inventory-v4.json');
const inventory=JSON.parse(fs.readFileSync(inventoryPath));
const hash=file=>sha256(fs.readFileSync(file));
assert.equal(hash(inventoryPath),'12e486092d04465250b6378bc10681d92827b2d0ff1a51e6f0c692aaac4089fc');
assert.equal(inventory.pdf.sha256,'bd95efaa3ba019b286b6354d3090a5448309a8f4e01607906e38b1ccea34ae88');
assert.ok(!fs.existsSync(output));
const files=new Map();
const freeze=(file,expected)=>{file=path.resolve(file);const actual=hash(file);assert.ok(!expected||actual===expected,`Hash mudou: ${file}`);assert.ok(!files.has(file)||files.get(file)===actual);files.set(file,actual);return{path:file,sha256:actual};};
const input=(record,base=path.dirname(inventoryPath))=>freeze(path.resolve(base,record.path),record.sha256);
freeze(inventoryPath);
for(const file of inventory.source_files)input(file);
const pdf=input(inventory.pdf);
const browserReceiptPath=path.join(project,'validacao/navegador.json'),exportReceiptPath=path.join(project,'validacao/exportacao-pdf.json');
const receipts={browser:freeze(browserReceiptPath),export:freeze(exportReceiptPath)};
const recordedBrowser=JSON.parse(fs.readFileSync(browserReceiptPath)),recordedExport=JSON.parse(fs.readFileSync(exportReceiptPath));
assert.equal(recordedExport.pdf.sha256,pdf.sha256);
const ids=Array.from({length:45},(_,index)=>index+1),deck=JSON.parse(fs.readFileSync(path.join(project,'src/content/deck.json')));
const manifest=JSON.parse(fs.readFileSync(path.join(project,'public/assets/fonts/manifest.json')));
const allowed={screen:['Inter Variable','JetBrains Mono'],print:[...new Set(manifest.fonts.map(f=>f.family))],pdf:[...new Set(manifest.fonts.map(f=>`${f.family.replace(/\s+/g,'')}-${f.axes_pinned.wght}`))]};
const pdfDocument=await PDFDocument.load(fs.readFileSync(pdf.path));
assert.equal(pdfDocument.getPageCount(),45);
const pdfFonts=spawnSync('pdffonts',[pdf.path],{encoding:'utf8'});
assert.equal(pdfFonts.status,0);assert.equal(pdfFonts.stderr.trim(),'');
const fontInventory=inspectPdfFonts(pdfFonts.stdout,allowed.pdf);
assert.deepEqual(fontInventory.issues,[]);
const receipt={created_at:new Date().toISOString(),state:'MEASURED_NOT_A_VISUAL_OR_SCIENTIFIC_JUDGMENT',inventory:freeze(inventoryPath),pdf,receipts,allowed_fonts:allowed,pdf_fonts:{...fontInventory,raw_output:pdfFonts.stdout},slides:[],external:[],errors:[],failed:[]};

function measureColors(article){
 const canvas=article.getBoundingClientRect(),scale=canvas.width/1600;
 const locator=element=>{const parts=[];for(let e=element;e&&e!==article;e=e.parentElement){const siblings=[...e.parentElement?.children??[]].filter(s=>s.tagName===e.tagName);parts.unshift(`${e.tagName.toLowerCase()}:nth-of-type(${siblings.indexOf(e)+1})`);}return parts.join(' > ');};
 const rgba=value=>{const m=/^rgba?\(([^)]+)\)$/.exec(value);if(!m)return null;const c=m[1].split(/[,\s/]+/).filter(Boolean).map(Number);return c.length>=3?[...c.slice(0,3),c[3]??1]:null;};
 const over=(front,back)=>front.slice(0,3).map((c,i)=>c*front[3]+back[i]*(1-front[3]));
 const luminance=rgb=>rgb.map(c=>c/255).map(c=>c<=0.04045?c/12.92:((c+.055)/1.055)**2.4).reduce((sum,c,i)=>sum+c*[.2126,.7152,.0722][i],0);
 function background(x,y){
  for(const e of document.elementsFromPoint(x,y)){
   if(!article.contains(e)||e.closest('svg text'))continue;
   const s=getComputedStyle(e),shape=e instanceof SVGGeometryElement&&!['line','polyline'].includes(e.tagName),color=rgba(shape?s.fill:s.backgroundColor);
   if((shape&&s.fill.startsWith('url('))||(!shape&&s.backgroundImage!=='none'))return{variable:true,path:locator(e)};
   if(color&&color[3]>0){let opacity=shape?Number(s.fillOpacity):1;for(let a=e;a&&article.contains(a);a=a.parentElement)opacity*=Number(getComputedStyle(a).opacity);return{rgb:over([color[0],color[1],color[2],color[3]*opacity],[255,255,255]),css:shape?s.fill:s.backgroundColor,opacity,path:locator(e)};}
  }
  return{rgb:[255,255,255],css:'rgb(255, 255, 255)',opacity:1,path:'article'};
 }
 const nodes=[],walker=document.createTreeWalker(article,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
  const node=walker.currentNode,e=node.parentElement,s=getComputedStyle(e);
  if(!node.textContent.trim()||e.closest('svg defs,svg title,svg desc,script,style')||s.visibility!=='visible')continue;
  const range=document.createRange();range.selectNodeContents(node);const rectangles=[...range.getClientRects()].filter(r=>r.width&&r.height);if(!rectangles.length)continue;
  const svg=!!e.closest('svg'),foreground=svg?s.fill:s.color,color=rgba(foreground),pairs=[];let opacity=svg?Number(s.fillOpacity):1;
  for(let a=e;a&&article.contains(a);a=a.parentElement)opacity*=Number(getComputedStyle(a).opacity);
  for(const r of rectangles)for(const f of [.25,.5,.75]){
   const bg=background(r.left+r.width*f,r.top+r.height/2);if(pairs.some(p=>JSON.stringify(p.background)===JSON.stringify(bg)))continue;
   const effective=color&&bg.rgb?over([color[0],color[1],color[2],color[3]*opacity],bg.rgb):null,a=effective&&luminance(effective),b=bg.rgb&&luminance(bg.rgb);
   pairs.push({foreground,opacity,background:bg,effective_rgb:effective,contrast:effective?(Math.max(a,b)+.05)/(Math.min(a,b)+.05):null});
  }
  nodes.push({text:node.textContent,path:locator(e),svg,font_family:s.fontFamily,font_px:parseFloat(s.fontSize),font_effective_px:svg?parseFloat(s.fontSize)*Math.hypot(e.getScreenCTM().c,e.getScreenCTM().d)/scale:parseFloat(s.fontSize),weight:s.fontWeight,pairs,fragments:rectangles.map(r=>({x:(r.left-canvas.left)/scale,y:(r.top-canvas.top)/scale,width:r.width/scale,height:r.height/scale}))});
 }
 return{canvas:{width:canvas.width/scale,height:canvas.height/scale,scale},nodes};
}

let server,browser;
try{
 server=await startServer();browser=await launchBrowser();receipt.browser=browser.version();
 const page=await browser.newPage({viewport:{width:1664,height:1096},deviceScaleFactor:1});
 page.on('pageerror',e=>receipt.errors.push(e.message));page.on('requestfailed',r=>receipt.failed.push({url:r.url(),error:r.failure()?.errorText}));
 await page.route('**/*',route=>{const u=new URL(route.request().url());if(u.protocol.startsWith('http')&&u.origin!==server.url){receipt.external.push(u.href);return route.abort();}return route.continue();});
 await page.goto(`${server.url}/#slide=1`,{waitUntil:'networkidle'});
 const cdp=await page.context().newCDPSession(page);await cdp.send('DOM.enable');await cdp.send('CSS.enable');
 for(const id of ids){
  const slide=inventory.slides[id-1],entry={id,title:slide.title,image:input(slide.image),pdf_image:input(slide.pdf_image),notes:deck[id-1].notes,browser_receipt:recordedBrowser.slides[id-1],pdf_page:recordedExport.pages[id-1],media:{}};
  assert.equal(slide.image.sha256,recordedBrowser.slides[id-1].image.sha256);assert.equal(slide.pdf_image.sha256,recordedExport.raster_pages[id-1].image.sha256);
  const box=pdfDocument.getPage(id-1).getMediaBox();assert.equal(box.width,960);assert.equal(box.height,540);entry.media_box=box;
  await page.emulateMedia({media:'screen'});await page.evaluate(id=>{location.hash=`slide=${id}`;},id);
  const selector=`.current article[data-slide="${id}"]`,article=page.locator(selector);await article.waitFor({state:'visible'});
  for(const media of ['screen','print']){
   await page.emulateMedia({media});await page.evaluate(async()=>{document.documentElement.getBoundingClientRect();await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));});
   if(media==='screen')assert.equal(sha256(await article.screenshot()),slide.image.sha256,`Navegador atual diverge: ${id}`);
   await article.evaluate(e=>e.scrollIntoView({block:'center',inline:'center'}));
   const layout=await article.evaluate(captureTextLayout),fonts=await collectPlatformFonts(cdp,layout,selector),colors=await article.evaluate(measureColors);
   const fontIssues=inspectPlatformFonts(fonts,allowed[media]);assert.deepEqual(fontIssues,[]);
   entry.media[media]={layout,fonts,font_issues:fontIssues,colors};
  }
  entry.comparison=compareTextLayouts(entry.media.screen.layout,entry.media.print.layout);assert.deepEqual(entry.comparison.issues,[]);
  receipt.slides.push(entry);
 }
 for(const [file,expected]of files)assert.equal(hash(file),expected,`Insumo mudou: ${file}`);
 assert.deepEqual(receipt.external,[]);assert.deepEqual(receipt.errors,[]);assert.deepEqual(receipt.failed,[]);
 receipt.source_files=[...files].map(([path,sha256])=>({path,sha256}));receipt.finished_at=new Date().toISOString();
 receipt.limits=['Cores nominais e fundos por hit test; antialias nas bordas não é tratado como a cor do texto.','Comparação de layout preserva diagnósticos tipográficos e orçamento de zoom do projeto; não prova pintura ou beleza.','Nenhum estado PASS é gerado por este coletor; o exame visual e os juízos são registrados separadamente.'];
 fs.writeFileSync(output,JSON.stringify(receipt,null,2)+'\n',{flag:'wx'});
 const pairs=receipt.slides.flatMap(s=>Object.entries(s.media).flatMap(([media,data])=>data.colors.nodes.flatMap(n=>n.pairs.map(p=>({slide:s.id,media,text:n.text,...p})))));
 console.log(JSON.stringify({output,sha256:hash(output),slides:ids,below_4_5:pairs.filter(p=>p.contrast!==null&&p.contrast<4.5),unresolved:pairs.filter(p=>p.contrast===null),pairs:pairs.length},null,2));
}finally{if(browser)await browser.close();if(server)await server.close();}
