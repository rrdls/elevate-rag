import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';

const base = path.dirname(new URL(import.meta.url).pathname);
const root = path.resolve(base,'../../..');
const sha = value=>crypto.createHash('sha256').update(value).digest('hex');
const read = name=>JSON.parse(fs.readFileSync(path.join(base,name),'utf8'));
const results = [];
for (const [input,manifest,review,report] of [
  ['NOVAS-TELAS.md','manifest-texto.json','review-texto.json','gate-texto.json'],
  ['OBJETOS-NOVOS.md','manifest-objetos.json','review-objetos.json','gate-objetos.json']
]) {
  const output=execFileSync('python',[path.join(root,'.agents/skills/write-scientific-text/scripts/audit_text.py'),'gate','--input',path.join(base,input),'--manifest',path.join(base,manifest),'--review',path.join(base,review),'--report',path.join(base,report)],{encoding:'utf8',maxBuffer:8*1024*1024});
  const gate=JSON.parse(output);
  if(gate.state!=='ACCEPTED')throw new Error(`Gate rejeitado:${input}`);
  results.push({test:'SCIENTIFIC_GATE_CURRENT',input,state:'PASS',scope:gate.scope,units:gate.units,checks:gate.required_semantic_checks,sha256:gate.document_sha256});
}
const preservation=JSON.parse(execFileSync(process.execPath,[path.join(base,'preservar-originais.mjs'),'verify'],{encoding:'utf8'}));
if(preservation.checks.length!==11||!preservation.oldDeliveriesIdentical)throw new Error('Originais não preservados.');
results.push({test:'ELEVEN_ORIGINAL_IMAGES_NOTES_CONTENT_AND_OLD_DELIVERIES_IDENTICAL',state:'PASS',originals:11});
const frozen=read('ESTADO-NATIVO.json');
const endpoint=`http://127.0.0.1:4311/api/projects/${frozen.projectId}`;
const project=await(await fetch(endpoint)).json();
const {versions}=await(await fetch(endpoint+'/versions')).json();
if(project.pages.length!==13||versions.find(version=>version.current)?.id!==frozen.currentVersion.id)throw new Error('Estado nativo divergiu.');
const runtime=`/home/rrdls/codex-slides-eniac-piloto/data/projects/${frozen.projectId}`;
for (const page of project.pages) {
  const expected=frozen.pages[page.index-1];
  if(page.index!==project.pages.indexOf(page)+1||page.title!==expected.title||sha(fs.readFileSync(path.join(runtime,page.image)))!==expected.image_sha256||sha(page.speakerNotes??'')!==expected.notes_sha256)throw new Error(`Estado nativo alterado:${page.index}`);
}
results.push({test:'EXACT_FROZEN_THIRTEEN_PAGE_NATIVE_VERSION',state:'PASS',versionId:frozen.currentVersion.id});
const newText=fs.readFileSync(path.join(base,'NOVAS-TELAS.md'),'utf8');
const sections=[...newText.matchAll(/^## Tela ([45]) — (.+)\n\n### Texto visível\n\n([\s\S]+?)\n\n### Fala — 60 segundos\n\n([\s\S]+?)(?=\n## Tela|(?![\s\S]))/gm)];
for (const match of sections) {
  const index=Number(match[1]),page=project.pages[index-1];
  const expectedLines=[match[2],...match[3].trim().split('\n\n')];
  const actualLines=page.description.split('\n');
  for(const line of expectedLines)if(!actualLines.includes(line))throw new Error(`Texto visível não corresponde:${index}:${line}`);
  const noteBody=page.speakerNotes.slice(page.speakerNotes.indexOf('\n\n')+2);
  if(noteBody!==match[4].trim())throw new Error(`Nota nova incompleta:${index}`);
}
if(sections.length!==2)throw new Error('Duas novas falas necessárias.');
results.push({test:'NEW_VISIBLE_COPY_AND_ALL_NEW_SPOKEN_PARAGRAPHS_EXACT',state:'PASS',indices:[4,5]});
const timing=read('roteiro-integrado-verificado.json');
const integrated=fs.readFileSync(path.join(base,'ROTEIRO-FALA-12MIN.md'),'utf8');
if(sha(integrated)!==timing.integrated_sha256||timing.plannedSeconds!==660||timing.marginSeconds!==60||timing.totalSlotSeconds!==720)throw new Error('Roteiro/tempos divergentes.');
const scriptSections=[...integrated.matchAll(/^## Slide (\d+) — (.+)\n\nTempo-alvo: (\d+) segundos\. Acumulado: [\d:]+\.\n\n([\s\S]*?)(?=\n## Slide|(?![\s\S]))/gm)];
if(scriptSections.length!==13)throw new Error('Roteiro sem treze falas integrais.');
for(const match of scriptSections){const note=project.pages[Number(match[1])-1].speakerNotes;const body=note.slice(note.indexOf('\n\n')+2).trim();if(body!==match[4].trim())throw new Error(`Roteiro/nota nativa divergentes:${match[1]}`);}
results.push({test:'INTEGRATED_STUDY_SCRIPT_ALL_THIRTEEN_FULL_BODIES_MATCH_NATIVE_NOTES',state:'PASS',plannedSeconds:660,marginSeconds:60,slotSeconds:720});
const exports=read('exportacoes-verificadas.json');
if(exports.pdfPages!==13||exports.pptxSlides!==13||exports.pptxNotes!==13||exports.checked.length!==13||exports.checked.some(page=>!page.notes_integral_match))throw new Error('Exportações incompletas.');
for(const file of exports.files)if(sha(fs.readFileSync(path.join(base,file.path)))!==file.sha256)throw new Error(`Exportação alterada:${file.path}`);
results.push({test:'THIRTEEN_PAGE_EXPORTS_EXACT_IMAGES_AND_FULL_NATIVE_NOTES',state:'PASS',files:exports.files.map(file=>({path:file.path,sha256:file.sha256}))});
for(const [name,state]of[['navegador-verificado.json','EXACT_SLIDES_VISIBLE_IN_INDEPENDENT_CHROMIUM'],['play-verificado.json','PLAY_INSERTION_SEQUENCE_VERIFIED']])if(read(name).state!==state)throw new Error(`Browser não conferido:${name}`);
results.push({test:'WORKSPACE_FOCUS_AND_PLAY_SEQUENCE_VERIFIED_IN_INDEPENDENT_CHROMIUM',state:'PASS',internalBrowser:false});
const receipt={recorded_at:new Date().toISOString(),state:'PASS',scope:'Integração técnica da ampliação12min; gates científicos locais reexecutados, sem reaprovar o conteúdo das11telas preservadas.',results,limitations:['Ensaio humano cronometrado e teste no projetor não executados.','Contadores e acumulados antigos são deliberadamente preservados.']};
fs.writeFileSync(path.join(base,'testes-pacote.json'),JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify({state:receipt.state,tests:results.length,slides:13,originalsPreserved:11,slotSeconds:720}));
