import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {chromium} from '/home/rrdls/codex-slides-eniac-piloto/browser-tools/node_modules/playwright-core/index.mjs';

const base = path.dirname(new URL(import.meta.url).pathname);
const projectId = '20261015231124-eniac-sinapi-vers-o-replanejada-h53x';
const url = `http://127.0.0.1:4311/project/${projectId}?slide=3&mode=play`;
const browser = await chromium.launch({executablePath:'/home/rrdls/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome',headless:true,args:['--no-sandbox']});
try {
  const page = await browser.newPage({viewport:{width:1920,height:1080}});
  await page.addInitScript(()=>localStorage.setItem('codex-slides-setup-seen','1'));
  const errors = [];
  page.on('pageerror',error=>errors.push(String(error)));
  await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
  const state = await (await page.request.get(`http://127.0.0.1:4311/api/projects/${projectId}`)).json();
  const traversed = [];
  for (const index of [3,4,5,6]) {
    await page.waitForFunction(title=>{
      const image=document.querySelector('.playmode-slide');
      return image && image.alt===title && image.complete && image.naturalWidth>1000;
    },state.pages[index-1].title,{timeout:30000});
    const observed = await page.locator('.playmode-slide').evaluate(image=>({alt:image.alt,src:image.src,naturalWidth:image.naturalWidth,naturalHeight:image.naturalHeight,complete:image.complete}));
    const counter = await page.locator('.playmode-meta strong').innerText();
    if (counter !== `${index} / 13`) throw new Error(`Contador/ordem divergente:${counter}`);
    const record = {index,counter,...observed};
    if ([4,5].includes(index)) {
      const screenshot=path.join(base,`play-tela-${index}.png`);
      await page.screenshot({path:screenshot});
      record.screenshot=path.basename(screenshot);
      record.screenshot_sha256=crypto.createHash('sha256').update(fs.readFileSync(screenshot)).digest('hex');
    }
    traversed.push(record);
    if(index<6) await page.keyboard.press('ArrowRight');
  }
  if(errors.length)throw new Error(JSON.stringify(errors));
  const receipt={recorded_at:new Date().toISOString(),state:'PLAY_INSERTION_SEQUENCE_VERIFIED',projectId,requested:url,actual:page.url(),sequence:[3,4,5,6],traversed,errors,inEditorBrowserAvailable:false,verificationMode:'Independent headless Chromium; not Codex in-editor Browser'};
  fs.writeFileSync(path.join(base,'play-verificado.json'),JSON.stringify(receipt,null,2)+'\n');
  console.log(JSON.stringify({state:receipt.state,sequence:receipt.sequence,errors}));
} finally {await browser.close();}
