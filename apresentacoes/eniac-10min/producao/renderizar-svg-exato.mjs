import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { chromium } from '/home/rrdls/codex-slides-eniac-piloto/browser-tools/node_modules/playwright-core/index.mjs';

const base=path.dirname(new URL(import.meta.url).pathname);
const browser=await chromium.launch({executablePath:'/home/rrdls/.cache/ms-playwright/chromium-1243/chrome-linux64/chrome',headless:true,args:['--no-sandbox']});
try{
 const page=await browser.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
 const svg=fs.readFileSync(path.join(base,'slide-09-exato.svg'),'utf8');
 await page.setContent('<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>html,body{margin:0;width:1920px;height:1080px;overflow:hidden}</style></head><body>'+svg+'</body></html>');
 await page.evaluate(()=>document.fonts.ready);
 const validation=await page.evaluate(()=>({fonts:document.fonts.check('700 30px Inter'),texts:[...document.querySelectorAll('svg text')].map(n=>({text:n.textContent,box:{x:n.getBBox().x,y:n.getBBox().y,width:n.getBBox().width,height:n.getBBox().height}})),bars:[...document.querySelectorAll('rect[data-rate]')].map(n=>({model:n.dataset.model,k:n.dataset.k,series:n.dataset.series,rate:Number(n.dataset.rate),width:Number(n.getAttribute('width'))}))}));
 if(!validation.fonts||validation.bars.length!==12)throw new Error('Fonte/gráfico incompleto.');
 if(validation.texts.some(t=>t.box.x<0||t.box.y<0||t.box.x+t.box.width>1920||t.box.y+t.box.height>1080))throw new Error('Texto fora da tela.');
 validation.bars.forEach(b=>{if(Math.abs(b.width-870*b.rate/100)>1e-8)throw new Error('Geometria divergente no navegador.');});
 await page.screenshot({path:path.join(base,'slide-09-exato.png')});
 const hash=n=>crypto.createHash('sha256').update(fs.readFileSync(path.join(base,n))).digest('hex');
 fs.writeFileSync(path.join(base,'render-grafico-exato.json'),JSON.stringify({recorded_at:new Date().toISOString(),renderer:'Independent headless Chromium; not Codex in-editor Browser',svg_sha256:hash('slide-09-exato.svg'),png_sha256:hash('slide-09-exato.png'),...validation},null,2)+'\n');
 console.log(JSON.stringify({png:'slide-09-exato.png',png_sha256:hash('slide-09-exato.png'),bars:validation.bars.length,fonts:validation.fonts}));
}finally{await browser.close();}
