import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const base=path.dirname(new URL(import.meta.url).pathname);
const projectId='20261015231124-eniac-sinapi-vers-o-replanejada-h53x';
const endpoint=`http://127.0.0.1:4311/api/projects/${projectId}`;
const runtime=`/home/rrdls/codex-slides-eniac-piloto/data/projects/${projectId}`;
const sha=value=>crypto.createHash('sha256').update(value).digest('hex');
const project=await(await fetch(endpoint)).json();
const {versions}=await(await fetch(endpoint+'/versions')).json();
const current=versions.find(version=>version.current);
const file=path.join(base,'ESTADO-ANALISADO.json');
const delivered=JSON.parse(fs.readFileSync(path.join(base,'../VERSAO-ATUAL.json'),'utf8'));
const files=[delivered.files.pdf,delivered.files.pptx,delivered.files.spokenText].map(relative=>({path:relative,sha256:sha(fs.readFileSync(path.join(base,'..',relative)))}));
const pages=project.pages.map(page=>({index:page.index,title:page.title,imagePath:path.join(runtime,page.image),image_sha256:sha(fs.readFileSync(path.join(runtime,page.image))),notes_sha256:sha(page.speakerNotes??''),page_sha256:sha(JSON.stringify(page)),description:page.description,speakerNotes:page.speakerNotes}));
if(current.id!=='0557356a-881d-406f-aeb0-a0e1babee00b'||project.pages.length!==14||project.status!=='ready')throw new Error('A versão mudou antes da auditoria; não analisar outra silenciosamente.');
if(process.argv[2]==='capture') {
  if(fs.existsSync(file))throw new Error('Não sobrescrever baseline da análise.');
  fs.writeFileSync(file,JSON.stringify({captured_at:new Date().toISOString(),projectId,versionId:current.id,status:project.status,config_sha256:sha(JSON.stringify(project.config)),agent_sha256:sha(JSON.stringify(project.agent)),files,pages},null,2)+'\n');
  console.log(JSON.stringify({state:'ANALYSIS_BASELINE_CAPTURED',slides:14,versionId:current.id,images:pages.map(p=>({index:p.index,path:p.imagePath,sha256:p.image_sha256}))}));
} else if(process.argv[2]==='verify') {
  const prior=JSON.parse(fs.readFileSync(file,'utf8'));
  if(prior.config_sha256!==sha(JSON.stringify(project.config))||prior.agent_sha256!==sha(JSON.stringify(project.agent))||JSON.stringify(prior.files)!==JSON.stringify(files))throw new Error('Configuração ou entregas alteradas durante análise.');
  for(const page of pages)if(page.page_sha256!==prior.pages[page.index-1].page_sha256||page.image_sha256!==prior.pages[page.index-1].image_sha256)throw new Error(`Página alterada:${page.index}`);
  const receipt={verified_at:new Date().toISOString(),state:'ANALYSIS_ONLY_ALL_14_SLIDES_AND_DELIVERIES_UNCHANGED',projectId,versionId:current.id,slides:14,notes:14,configUnchanged:true,files,checks:pages.map(p=>({index:p.index,image_sha256:p.image_sha256,notes_sha256:p.notes_sha256,page_sha256:p.page_sha256,unchanged:true}))};
  const receiptPath=path.join(base,'preservacao-da-analise.json');
  const substantive=value=>JSON.stringify(Object.fromEntries(Object.entries(value).filter(([key])=>key!=='verified_at')));
  const previous=fs.existsSync(receiptPath)?JSON.parse(fs.readFileSync(receiptPath,'utf8')):null;
  // Every call above rechecks live bytes. Keep an unchanged evidence artifact
  // stable so a fresh observation does not invalidate source hashes by clock only.
  if(!previous||substantive(previous)!==substantive(receipt))fs.writeFileSync(receiptPath,JSON.stringify(receipt,null,2)+'\n');
  console.log(JSON.stringify({state:receipt.state,versionId:current.id,slides:14}));
}else throw new Error('capture|verify');
