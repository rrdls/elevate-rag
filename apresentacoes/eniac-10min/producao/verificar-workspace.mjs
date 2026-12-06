import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {chromium} from '/home/rrdls/codex-slides-eniac-piloto/browser-tools/node_modules/playwright-core/index.mjs';

const [url,label='workspace']=process.argv.slice(2);
if(!url)throw new Error('Informar browserHandoff exato.');
if(!/^[a-z0-9-]+$/.test(label))throw new Error('Rótulo de saída inválido.');
const base=path.dirname(new URL(import.meta.url).pathname);
const browser=await chromium.launch({executablePath:'/home/rrdls/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome',headless:true,args:['--no-sandbox']});
try{
  const page=await browser.newPage({viewport:{width:1600,height:1000}});
  await page.addInitScript(()=>localStorage.setItem('codex-slides-setup-seen','1'));
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));
  await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
  await page.waitForFunction(()=>document.body.innerText.trim().length>80,{timeout:15000});
  await page.waitForTimeout(700);
  const id=new URL(url).pathname.match(/\/project\/([^/]+)/)?.[1];
  let project=null;
  if(id){const response=await page.request.get(`http://127.0.0.1:4311/api/projects/${id}`);if(!response.ok())throw new Error(`Estado:${response.status()}`);project=await response.json();}
  const visible=await page.evaluate(()=>({url:location.href,title:document.title,text:document.body.innerText,images:[...document.images].map(x=>({src:x.src,width:x.width,height:x.height,naturalWidth:x.naturalWidth,complete:x.complete,alt:x.alt})),buttons:[...document.querySelectorAll('button')].map(x=>({text:x.innerText,aria:x.getAttribute('aria-label'),title:x.getAttribute('title')}))}));
  const screenshot=path.join(base,`${label}.png`);await page.screenshot({path:screenshot,fullPage:false});
  const summary=project?{id:project.id,title:project.title,status:project.status,workflow:project.workflow?.stage,pages:project.pages?.map(s=>({index:s.index,title:s.title,status:s.status,image:s.image,speakerNoteCharacters:s.speakerNotes?.length??0})),activeRun:project.activeRun}:null;
  const receipt={recorded_at:new Date().toISOString(),requested:url,actual:visible.url,inEditorBrowserAvailable:false,verificationMode:'Independent headless Chromium; not Codex in-editor Browser',project:summary,errors,screenshot,screenshot_sha256:crypto.createHash('sha256').update(fs.readFileSync(screenshot)).digest('hex'),visible};
  fs.writeFileSync(path.join(base,`${label}.json`),JSON.stringify(receipt,null,2)+'\n');
  console.log(JSON.stringify({requested:url,actual:visible.url,project:summary,errors,screenshot,text:visible.text.slice(0,1000)}));
  if(errors.length)process.exitCode=1;
}finally{await browser.close();}
