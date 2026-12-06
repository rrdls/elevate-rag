import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';

const base = path.dirname(new URL(import.meta.url).pathname);
const require = createRequire('/home/rrdls/codex-slides-eniac-piloto/app/package.json');
const {PDFDocument} = require('pdf-lib');
const JSZip = require('jszip');
const sha = value => crypto.createHash('sha256').update(value).digest('hex');
const read = name => JSON.parse(fs.readFileSync(path.join(base,name),'utf8'));
const frozen = read('ESTADO-NATIVO.json');
for (const [gateName,inputName] of [['gate-texto.json','NOVAS-TELAS.md'],['gate-objetos.json','OBJETOS-NOVOS.md']]) {
  const gate = read(gateName);
  if (gate.state !== 'ACCEPTED' || gate.document_sha256 !== sha(fs.readFileSync(path.join(base,inputName)))) throw new Error(`Gate atual necessário:${gateName}`);
}
execFileSync(process.execPath,[path.join(base,'preservar-originais.mjs'),'verify']);
const endpoint = `http://127.0.0.1:4311/api/projects/${frozen.projectId}`;
const live = await (await fetch(endpoint)).json();
const {versions} = await (await fetch(endpoint + '/versions')).json();
if (versions.find(version=>version.current)?.id !== frozen.currentVersion.id) throw new Error('Estado nativo mudou após o congelamento.');
for (const page of live.pages) {
  const prior = frozen.pages[page.index - 1];
  if (prior.title !== page.title || prior.notes_sha256 !== sha(page.speakerNotes ?? '')) throw new Error(`Notas/título divergentes:${page.index}`);
}
const out = path.join(base,'entrega');
fs.mkdirSync(out,{recursive:true});
const files = [];
for (const format of ['pdf','pptx']) {
  const url = `${endpoint}/versions/${frozen.currentVersion.id}/export?format=${format}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Exportação${format}:HTTP${response.status}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  const filename = `eniac-sinapi-12min.${format}`;
  fs.writeFileSync(path.join(out,filename),bytes);
  files.push({format,path:`entrega/${filename}`,sha256:sha(bytes),bytes:bytes.length,url});
}
const pdf = await PDFDocument.load(fs.readFileSync(path.join(out,'eniac-sinapi-12min.pdf')));
if (pdf.getPageCount() !== 13) throw new Error('PDF não tem treze páginas.');
const pdfSizes = pdf.getPages().map(page=>page.getSize());
if (pdfSizes.some(size=>Math.abs(size.width/size.height-16/9)>0.001)) throw new Error('Proporção divergente no PDF.');
const zip = await JSZip.loadAsync(fs.readFileSync(path.join(out,'eniac-sinapi-12min.pptx')));
const slideNames = Object.keys(zip.files).filter(name=>/^ppt\/slides\/slide\d+\.xml$/.test(name));
const noteNames = Object.keys(zip.files).filter(name=>/^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(name));
if (slideNames.length !== 13 || noteNames.length !== 13) throw new Error('PPTX sem treze slides e notas.');
const normalized = text=>text.replace(/\s+/g,' ').trim();
const decode = text=>text.replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&apos;',"'");
const checked = [];
for (const page of frozen.pages) {
  const noteXml = await zip.file(`ppt/notesSlides/notesSlide${page.index}.xml`).async('string');
  const noteRuns = [...noteXml.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map(match=>decode(match[1]));
  if (!normalized(noteRuns.join(' ')).includes(normalized(page.speakerNotes))) throw new Error(`Nota integral divergente no PPTX:${page.index}`);
  const rels = await zip.file(`ppt/slides/_rels/slide${page.index}.xml.rels`).async('string');
  const relationship = [...rels.matchAll(/<Relationship\b[^>]+>/g)].map(match=>match[0]).find(value=>value.includes('/image"'));
  const target = relationship?.match(/Target="([^"]+)"/)?.[1];
  if (!target) throw new Error(`PPTX sem imagem:${page.index}`);
  const imagePath = path.posix.normalize(path.posix.join('ppt/slides',target));
  const imageHash = sha(await zip.file(imagePath).async('nodebuffer'));
  if (imageHash !== page.image_sha256) throw new Error(`Imagem exportada alterada:${page.index}`);
  checked.push({index:page.index,title:page.title,image_sha256:imageHash,notes_integral_match:true,original:![4,5].includes(page.index)});
}
const receipt = {recorded_at:new Date().toISOString(),state:'EXPORTS_STRUCTURALLY_VERIFIED',projectId:frozen.projectId,versionId:frozen.currentVersion.id,files,pdfPages:pdf.getPageCount(),pdfSizes,pptxSlides:slideNames.length,pptxNotes:noteNames.length,checked,limitations:['PPTX usa imagens para o conteúdo visual e texto nativo nas notas.','As11notas antigas e contadores impressos mantêm os acumulados/índices históricos por determinação de preservação. O roteiro12mintraz os tempos atuais.','Verificação estrutural não equivale a ensaio humano ou teste em projetor.']};
fs.writeFileSync(path.join(base,'exportacoes-verificadas.json'),JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify({state:receipt.state,versionId:receipt.versionId,pdfPages:13,pptxSlides:13,exactImages:checked.length,fullNotesMatched:checked.filter(page=>page.notes_integral_match).length,files}));
