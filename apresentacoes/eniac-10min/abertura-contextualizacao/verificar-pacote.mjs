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
const preservation=JSON.parse(execFileSync(process.execPath,[path.join(base,'operar-abertura.mjs'),'verify'],{encoding:'utf8'}));
if(preservation.pageCount!==14||preservation.checks.length!==13)throw new Error('Preservação incompleta.');
const endpoint=`http://127.0.0.1:4311/api/projects/${frozen.projectId}`;
const project=await(await fetch(endpoint)).json();
const {versions}=await(await fetch(endpoint+'/versions')).json();
if(project.status!=='ready'||versions.find(v=>v.current)?.id!==frozen.currentVersion.id)throw new Error('Nativo divergente do snapshot revisado.');
if(sha(fs.readFileSync(path.join(base,'NOVA-ABERTURA.md')))!==frozen.source_sha256)throw new Error('Texto de outra versão.');
for(const page of project.pages)if(sha(fs.readFileSync(`/home/rrdls/codex-slides-eniac-piloto/data/projects/${frozen.projectId}/${page.image}`))!==frozen.pages[page.index-1].image_sha256)throw new Error(`Imagem nativa divergente:${page.index}`);
const script=fs.readFileSync(path.join(base,'ROTEIRO-FALA-COM-CONTEXTO.md'),'utf8');
const bodies=[...script.matchAll(/^## Slide (\d+) — (.+)\n\n([\s\S]*?)(?=\n## Slide|(?![\s\S]))/gm)];
if(bodies.length!==14)throw new Error('Roteiro incompleto.');
for(const [i,match]of bodies.entries()) {
  const page=project.pages[i];
  const fullBody=i===1?page.speakerNotes:page.speakerNotes.slice(page.speakerNotes.indexOf('\n\n')+2).trim();
  if(Number(match[1])!==i+1||match[2]!==page.title||match[3].trim()!==fullBody||sha(page.speakerNotes)!==frozen.pages[i].notes_sha256)throw new Error(`Roteiro/nota divergente:${i+1}`);
}
const output=read('exportacoes-verificadas.json');
for(const file of output.files)if(sha(fs.readFileSync(path.join(base,file.path)))!==file.sha256)throw new Error('Exportação alterada.');
const pdf=await PDFDocument.load(fs.readFileSync(path.join(base,output.files.find(x=>x.format==='pdf').path)));
if(pdf.getPageCount()!==14)throw new Error('Contagem PDF inválida.');
const pdfPreservation=read('pdf-preservacao-verificada.json');
if(pdfPreservation.state!=='ALL_13_EXISTING_PDF_PAGES_RENDER_IDENTICALLY'||pdfPreservation.checks.length!==13||pdfPreservation.checks.some(x=>!x.identical)||pdfPreservation.newPdf_sha256!==output.files.find(x=>x.format==='pdf').sha256)throw new Error('Preservação visual PDF não comprovada.');
if(sha(fs.readFileSync(path.join(base,pdfPreservation.newPage.path)))!==pdfPreservation.newPage.sha256)throw new Error('Página2 do PDF alterada.');
const zip=await JSZip.loadAsync(fs.readFileSync(path.join(base,output.files.find(x=>x.format==='pptx').path)));
const normalize=text=>text.replace(/\s+/g,' ').trim();
const decode=text=>text.replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&apos;',"'");
for(const page of frozen.pages) {
  const note=await zip.file(`ppt/notesSlides/notesSlide${page.index}.xml`).async('string');
  if(!normalize([...note.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map(x=>decode(x[1])).join(' ')).includes(normalize(page.speakerNotes)))throw new Error(`Nota PPTX incompleta:${page.index}`);
  const relationships=await zip.file(`ppt/slides/_rels/slide${page.index}.xml.rels`).async('string');
  const imageRel=[...relationships.matchAll(/<Relationship\b[^>]+>/g)].find(x=>x[0].includes('/image"'))?.[0];
  const target=imageRel?.match(/Target="([^"]+)"/)?.[1];
  if(!target||sha(await zip.file(path.posix.normalize(path.posix.join('ppt/slides',target))).async('nodebuffer'))!==page.image_sha256)throw new Error(`Imagem PPTX divergente:${page.index}`);
}
const browser=read('navegador-verificado.json');
if(browser.state!=='OPENING_SEQUENCE_AND_WORKSPACE_VERIFIED'||JSON.stringify(browser.sequence)!=='[1,2,3]'||browser.errors.length)throw new Error('Navegação sem comprovação.');
for(const page of browser.traversed)if(sha(fs.readFileSync(path.join(base,page.screenshot)))!==page.screenshot_sha256)throw new Error('Captura do navegador alterada.');
const pointer=JSON.parse(fs.readFileSync(path.join(base,'../VERSAO-ATUAL.json'),'utf8'));
if(pointer.currentNativeVersion!==frozen.currentVersion.id||pointer.mainSlides!==14||pointer.timingStatus!=='NOT_REBALANCED_AT_USER_REQUEST')throw new Error('Ponteiro vigente inválido.');
const result={recorded_at:new Date().toISOString(),state:'PACKAGE_VERIFIED',requirements:{existing13ImagesNotesContentsPreserved:true,onlyNewPage2:true,nativeReadyExactVersion:true,all14LiveImageHashesMatchSnapshot:true,full14SpeechBodiesMatch:true,pdf14PagesAnd13ExistingPageRendersIdentical:true,pptx14ExactImagesAndFullNotes:true,openingBrowserSequence:true,approvedVersionPointer:true,timingDeliberatelyDeferred:true},versionId:frozen.currentVersion.id};
fs.writeFileSync(path.join(base,'pacote-verificado.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result));
