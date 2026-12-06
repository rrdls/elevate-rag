import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {chromium} from '/home/rrdls/codex-slides-eniac-piloto/browser-tools/node_modules/playwright-core/index.mjs';

const base = path.dirname(new URL(import.meta.url).pathname);
const projectId = '20261015231124-eniac-sinapi-vers-o-replanejada-h53x';
const browser = await chromium.launch({executablePath:'/home/rrdls/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome',headless:true,args:['--no-sandbox']});
const results = [];
try {
  for (const index of [4,5]) {
    const url = `http://127.0.0.1:4311/project/${projectId}?slide=${index}`;
    const page = await browser.newPage({viewport:{width:1600,height:1000}});
    await page.addInitScript(() => localStorage.setItem('codex-slides-setup-seen','1'));
    const errors = [];
    page.on('pageerror', error => errors.push(String(error)));
    await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
    await page.waitForFunction(() => document.images.length > 1 && [...document.images].some(image => image.complete && image.naturalWidth > 1000), {timeout:30000});
    const state = await (await page.request.get(`http://127.0.0.1:4311/api/projects/${projectId}`)).json();
    const observed = await page.evaluate(() => ({url:location.href, text:document.body.innerText, images:[...document.images].map(image => ({src:image.src,alt:image.alt,width:image.width,height:image.height,naturalWidth:image.naturalWidth,complete:image.complete})),buttons:[...document.querySelectorAll('button')].map(button => ({text:button.innerText,aria:button.getAttribute('aria-label'),title:button.getAttribute('title')}))}));
    const expected = state.pages[index - 1];
    const hero = observed.images.find(image => image.alt === expected.title && image.width > 500 && image.complete && image.naturalWidth > 1000);
    if (state.pages.length !== 13 || !hero || errors.length) throw new Error(`Tela${index}não comprovada: ${JSON.stringify({hero,errors})}`);
    const screenshot = path.join(base, `navegador-tela-${index}.png`);
    await page.screenshot({path:screenshot});
    results.push({index,requested:url,actual:observed.url,hero,errors,screenshot:path.basename(screenshot),screenshot_sha256:crypto.createHash('sha256').update(fs.readFileSync(screenshot)).digest('hex'),observed});
    await page.close();
  }
  const receipt = {recorded_at:new Date().toISOString(),state:'EXACT_SLIDES_VISIBLE_IN_INDEPENDENT_CHROMIUM',projectId,pageCount:13,inEditorBrowserAvailable:false,verificationMode:'Independent headless Chromium; not Codex in-editor Browser',results};
  fs.writeFileSync(path.join(base,'navegador-verificado.json'),JSON.stringify(receipt,null,2)+'\n');
  console.log(JSON.stringify({state:receipt.state,pages:13,visibleNewSlides:results.map(result=>result.index),pageErrors:results.flatMap(result=>result.errors)}));
} finally {await browser.close();}
