import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';

const base=path.dirname(new URL(import.meta.url).pathname);
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'eniac-pdf-preservacao-'));
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const oldPdf=path.join(base,'../expansao-12min/entrega/eniac-sinapi-12min.pdf');
const newPdf=path.join(base,'entrega/eniac-sinapi-com-contextualizacao.pdf');
for(const [label,file]of [['antes',oldPdf],['depois',newPdf]])execFileSync('pdftoppm',['-scale-to','1200','-png',file,path.join(temp,label)],{maxBuffer:4*1024*1024});
const checks=[];
for(let index=1;index<=13;index++) {
  const oldPath=path.join(temp,`antes-${String(index).padStart(2,'0')}.png`);
  const currentIndex=index===1?1:index+1;
  const newPath=path.join(temp,`depois-${String(currentIndex).padStart(2,'0')}.png`);
  const oldHash=sha(fs.readFileSync(oldPath));
  const newHash=sha(fs.readFileSync(newPath));
  if(oldHash!==newHash)throw new Error(`Página PDF alterada:${index}→${currentIndex}`);
  checks.push({oldIndex:index,currentIndex,renderedPNG_sha256:newHash,identical:true});
}
const newPage=fs.readFileSync(path.join(temp,'depois-02.png'));
fs.writeFileSync(path.join(base,'entrega/conferencia-pagina-02.png'),newPage);
const receipt={recorded_at:new Date().toISOString(),state:'ALL_13_EXISTING_PDF_PAGES_RENDER_IDENTICALLY',method:'Poppler pdftoppm; same1200pixel scale; exact PNG byte comparison for every preserved page',oldPdf_sha256:sha(fs.readFileSync(oldPdf)),newPdf_sha256:sha(fs.readFileSync(newPdf)),checks,newPage:{index:2,path:'entrega/conferencia-pagina-02.png',sha256:sha(newPage)}};
fs.writeFileSync(path.join(base,'pdf-preservacao-verificada.json'),JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify({state:receipt.state,matchedPages:checks.length,newPage:receipt.newPage,tempDirectory:temp}));
