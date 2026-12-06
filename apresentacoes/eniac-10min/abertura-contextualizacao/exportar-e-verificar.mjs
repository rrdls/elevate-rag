import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';

const base=path.dirname(new URL(import.meta.url).pathname);
const require=createRequire('/home/rrdls/codex-slides-eniac-piloto/app/package.json');
const {PDFDocument}=require('pdf-lib');
const JSZip=require('jszip');
const sha=value=>crypto.createHash('sha256').update(value).digest('hex');
const read=name=>JSON.parse(fs.readFileSync(path.join(base,name),'utf8'));
const frozen=read('ESTADO-NATIVO.json');
for(const [gateName,inputName] of [['gate-texto.json','NOVA-ABERTURA.md'],['gate-objeto.json','OBJETO-ABERTURA.md']]){
  const gate=read(gateName);
  if(gate.state!=='ACCEPTED'||gate.document_sha256!==sha(fs.readFileSync(path.join(base,inputName))))throw new Error(`Gate atual necessário:${gateName}`);
}
execFileSync(process.execPath,[path.join(base,'operar-abertura.mjs'),'verify']);
const endpoint=`http://127.0.0.1:4311/api/projects/${frozen.projectId}`;
const live=await(await fetch(endpoint)).json();
const {versions}=await(await fetch(endpoint+'/versions')).json();
if(versions.find(version=>version.current)?.id!==frozen.currentVersion.id)throw new Error('Versão mudou após revisão.');
for(const page of live.pages) {
  const prior=frozen.pages[page.index-1];
  if(prior.title!==page.title||prior.notes_sha256!==sha(page.speakerNotes??''))throw new Error(`Nota/título divergente:${page.index}`);
}
const out=path.join(base,'entrega');fs.mkdirSync(out,{recursive:true});
const files=[];
for(const format of ['pdf','pptx']) {
  const url=`${endpoint}/versions/${frozen.currentVersion.id}/export?format=${format}`;
  const response=await fetch(url);
  if(!response.ok)throw new Error(`Exportação${format}:HTTP${response.status}`);
  const bytes=Buffer.from(await response.arrayBuffer());
  const filename=`eniac-sinapi-com-contextualizacao.${format}`;
  fs.writeFileSync(path.join(out,filename),bytes);
  files.push({format,path:`entrega/${filename}`,sha256:sha(bytes),bytes:bytes.length,url});
}
const pdf=await PDFDocument.load(fs.readFileSync(path.join(out,'eniac-sinapi-com-contextualizacao.pdf')));
if(pdf.getPageCount()!==14)throw new Error('PDF deve ter14páginas.');
const pdfSizes=pdf.getPages().map(page=>page.getSize());
if(pdfSizes.some(size=>Math.abs(size.width/size.height-16/9)>0.001))throw new Error('Proporção PDF divergente.');
const zip=await JSZip.loadAsync(fs.readFileSync(path.join(out,'eniac-sinapi-com-contextualizacao.pptx')));
const slideNames=Object.keys(zip.files).filter(name=>/^ppt\/slides\/slide\d+\.xml$/.test(name));
const noteNames=Object.keys(zip.files).filter(name=>/^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(name));
if(slideNames.length!==14||noteNames.length!==14)throw new Error('PPTX sem14slides/notas.');
const normalized=text=>text.replace(/\s+/g,' ').trim();
const decode=text=>text.replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&apos;',"'");
const checked=[];
for(const page of frozen.pages) {
  const noteXml=await zip.file(`ppt/notesSlides/notesSlide${page.index}.xml`).async('string');
  const noteRuns=[...noteXml.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map(match=>decode(match[1]));
  if(!normalized(noteRuns.join(' ')).includes(normalized(page.speakerNotes)))throw new Error(`Nota integral divergente:${page.index}`);
  const rels=await zip.file(`ppt/slides/_rels/slide${page.index}.xml.rels`).async('string');
  const relationship=[...rels.matchAll(/<Relationship\b[^>]+>/g)].map(match=>match[0]).find(value=>value.includes('/image"'));
  const target=relationship?.match(/Target="([^"]+)"/)?.[1];
  if(!target)throw new Error(`Imagem ausente:${page.index}`);
  const imageHash=sha(await zip.file(path.posix.normalize(path.posix.join('ppt/slides',target))).async('nodebuffer'));
  if(imageHash!==page.image_sha256)throw new Error(`Imagem divergente:${page.index}`);
  checked.push({index:page.index,image_sha256:imageHash,notesIntegralMatch:true,preserved:page.index!==2});
}
const receipt={recorded_at:new Date().toISOString(),state:'EXPORTS_VERIFIED',projectId:frozen.projectId,versionId:frozen.currentVersion.id,files,pdfPages:14,pdfSizes,pptxSlides:14,pptxNotes:14,checked,timing:'NOT_REBALANCED_AT_USER_REQUEST',limitations:['O visual do PPTX é composto por imagens; as notas são texto nativo.','As notas e contadores antigos preservam referências temporais e posicionais históricas.','Verificação não substitui ensaio humano ou teste no projetor.']};
fs.writeFileSync(path.join(base,'exportacoes-verificadas.json'),JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify({state:receipt.state,versionId:receipt.versionId,pdfPages:14,pptxSlides:14,exactImages:checked.length,fullNotesMatched:checked.length,files}));
