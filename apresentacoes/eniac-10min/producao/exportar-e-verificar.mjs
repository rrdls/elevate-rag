import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
const require=createRequire('/home/rrdls/codex-slides-eniac-piloto/app/package.json');
const {PDFDocument}=require('pdf-lib'),JSZip=require('jszip');
const root=process.cwd(),base=path.join(root,'apresentacoes/eniac-10min'),frozen=path.join(base,'producao/congelamento-v2');
const receipt=JSON.parse(fs.readFileSync(path.join(frozen,'recibo.json'),'utf8'));
const project=JSON.parse(fs.readFileSync(path.join(frozen,'project.json'),'utf8'));
const id=receipt.projectId,version=receipt.currentVersion.id;
const out=path.join(base,'entrega');fs.mkdirSync(out,{recursive:true});
const hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const files=[];
for(const format of['pdf','pptx']){
 const url=`http://127.0.0.1:4311/api/projects/${id}/versions/${version}/export?format=${format}`;
 const response=await fetch(url);if(!response.ok)throw new Error(`${format}:${response.status}`);
 const bytes=Buffer.from(await response.arrayBuffer()),file=path.join(out,`eniac-sinapi-10min.${format}`);
 if(fs.existsSync(file)&&hash(fs.readFileSync(file))!==hash(bytes))throw new Error(`Exportação já existe e diverge:${file}`);
 fs.writeFileSync(file,bytes);files.push({format,file:path.relative(root,file),sha256:hash(bytes),bytes:bytes.length,url});
}
const pdf=await PDFDocument.load(fs.readFileSync(path.join(out,'eniac-sinapi-10min.pdf')));
if(pdf.getPageCount()!==11)throw new Error('PDF sem onze páginas.');
const sizes=pdf.getPages().map(p=>p.getSize());
const zip=await JSZip.loadAsync(fs.readFileSync(path.join(out,'eniac-sinapi-10min.pptx')));
const slides=Object.keys(zip.files).filter(n=>/^ppt\/slides\/slide\d+\.xml$/.test(n));
const notes=Object.keys(zip.files).filter(n=>/^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(n));
if(slides.length!==11||notes.length!==11)throw new Error('PPTX sem onze slides/notas.');
const media=Object.keys(zip.files).filter(n=>/^ppt\/media\/[^/]+\.png$/.test(n));
const mediaHashes=await Promise.all(media.map(async n=>({name:n,sha256:hash(await zip.file(n).async('nodebuffer'))})));
const decode=s=>s.replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&apos;',"'");
const normalized=s=>s.replace(/\s+/g,' ').trim();
const checked=[];
for(const page of project.pages){
 const xml=await zip.file(`ppt/notesSlides/notesSlide${page.index}.xml`).async('string');
 const runs=[...xml.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map(m=>decode(m[1]));
 const expected=normalized(page.speakerNotes);
 if(!normalized(runs.join(' ')).includes(expected))throw new Error(`Notas PPTX divergentes:${page.index}`);
 const rels=await zip.file(`ppt/slides/_rels/slide${page.index}.xml.rels`).async('string');
 const target=[...rels.matchAll(/<Relationship\b[^>]+>/g)].map(m=>m[0]).find(s=>s.includes('/image"'))?.match(/Target="([^"]+)"/)?.[1];
 if(!target)throw new Error(`Sem imagem vinculada:${page.index}`);
 const mediaPath=path.posix.normalize(path.posix.join('ppt/slides',target));
 const actual=hash(await zip.file(mediaPath).async('nodebuffer'));
 if(actual!==receipt.images.find(i=>i.index===page.index).sha256)throw new Error(`Imagem PPTX divergente:${page.index}`);
 checked.push({slide:page.index,image_sha256:actual,note_matches:true});
}
const result={recorded_at:new Date().toISOString(),state:'EXPORTS_STRUCTURALLY_VERIFIED_NOT_SCIENTIFIC_APPROVAL',projectId:id,versionId:version,files,pdf_pages:11,pdf_sizes:sizes,pptx_slides:slides.length,pptx_notes:notes.length,checked,mediaHashes,limitations:['Slides são imagens no PPTX; notas são texto nativo.','Verificação estrutural não substitui revisão científica, inspeção visual ou ensaio humano.']};
fs.writeFileSync(path.join(base,'producao/exportacoes-verificadas.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({versionId:version,files,pdfPages:11,pptxSlides:slides.length,exactImages:checked.length,matchingNotes:checked.filter(c=>c.note_matches).length}));
