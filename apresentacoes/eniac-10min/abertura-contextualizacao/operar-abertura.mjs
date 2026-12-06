import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const base = path.dirname(new URL(import.meta.url).pathname);
const projectId = '20261015231124-eniac-sinapi-vers-o-replanejada-h53x';
const endpoint = `http://127.0.0.1:4311/api/projects/${projectId}`;
const runtime = `/home/rrdls/codex-slides-eniac-piloto/data/projects/${projectId}`;
const sha = value => crypto.createHash('sha256').update(value).digest('hex');
const read = name => JSON.parse(fs.readFileSync(path.join(base,name),'utf8'));
const save = (name,value) => fs.writeFileSync(path.join(base,name),JSON.stringify(value,null,2)+'\n');
const pageFields = page => Object.fromEntries(Object.entries(page).filter(([key])=>!['index','image'].includes(key)));
const request = async (suffix='',body,method='POST') => {
  const response = await fetch(endpoint+suffix,body===undefined?{}:{method,headers:{'content-type':'application/json'},body:JSON.stringify(body)});
  const data = await response.json();
  if(!response.ok) throw new Error(`HTTP${response.status}: ${JSON.stringify(data)}`);
  return data;
};
const version = async () => (await request('/versions')).versions.find(item=>item.current);
const raw = fs.readFileSync(path.join(base,'NOVA-ABERTURA.md'),'utf8');
const title = raw.match(/^# (.+)/)[1];
const visible = raw.split('## Texto visível\n\n')[1].split('\n\n## Fala')[0].trim();
const talk = raw.split('## Fala\n\n')[1].trim();
const design = `NEW CONTEXTUAL OPENING ONLY. Match the approved existing white/light Scientific Web Navy & Teal design, not a generic card template. Oversized navy Inter title with teal emphasis, thin header rule, generous white space. Public header ENIAC, small section marker CONTEXTO. Four connected illustrated zones: substantial architectural drawing of a small building on a project sheet; a service/quantity document; cost-reference document; a schematic budget spreadsheet. Four exact labels from supplied visible text, arrows show a simplified conceptual workflow, not automatic software execution. Draw original detailed clean civil-engineering line art with subtle blue/teal accents, comparable in quality to the large pipe illustration already in the deck. No actual dimensional drawing or numerical project data. The four zones form a visual journey, not four tiny icons in generic rounded cards. Do not invent prices, quantities, currency, service codes, catalog names, official logos, formulas, headings or guarantees. Spreadsheet may use quiet blank rows, not fake readable data or symbols suggesting observed values. A substantial bottom teal-tint band highlights the EXACT authorial scope description to reference service and its no-complete-budget limitation. Scope must NOT include automatic quantity extraction or cost computation. The visible sentence and diagram credit retain their own TCU attribution, at legible size. Preserve accents. Exact supplied text only, plus ENIAC and CONTEXTO header. Do not display editorial instructions, page counters, duration, old related-work material, old source JSON, internal project name, validation badges or decorative robots. This new general budget context leads into the existing next slide's SINAPI/tube example; do not duplicate that example here.`;

async function verify() {
  const baseline = read('originais-antes.json');
  const project = await request();
  if(![13,14].includes(project.pages.length)) throw new Error('Quantidade inesperada.');
  const shift = project.pages.length-13;
  const checks = baseline.pages.map(old=>{
    const index = old.index===1?1:old.index+shift;
    const page=project.pages[index-1];
    const check={oldIndex:old.index,currentIndex:index,title:page.title,imageIdentical:sha(fs.readFileSync(path.join(runtime,page.image)))===old.image_sha256,notesIdentical:sha(page.speakerNotes??'')===old.notes_sha256,contentIdentical:sha(JSON.stringify(pageFields(page)))===old.content_sha256};
    if(check.title!==old.title || !check.imageIdentical || !check.notesIdentical || !check.contentIdentical) throw new Error(`Original alterado:${JSON.stringify(check)}`);
    return check;
  });
  for(const item of baseline.historicalFiles) if(sha(fs.readFileSync(path.join(base,'..',item.path)))!==item.sha256) throw new Error(`Histórico alterado:${item.path}`);
  if(sha(JSON.stringify(project.config.designSystem))!==baseline.designSystem_sha256 || project.config.projectTemplateId!==baseline.projectTemplateId || project.config.engine!==baseline.engine) throw new Error('Design/modelo/template alterado.');
  const receipt={state:'ALL_13_ORIGINALS_BYTE_IDENTICAL',projectId,pageCount:project.pages.length,newSlide:shift?2:null,checks,historicalDeliveriesIdentical:true,designSystemPreserved:true,enginePreserved:true};
  const previous=fs.existsSync(path.join(base,'preservacao-verificada.json'))?read('preservacao-verificada.json'):null;
  if(JSON.stringify(receipt)!==JSON.stringify(previous)) save('preservacao-verificada.json',receipt);
  return receipt;
}

switch(process.argv[2]) {
case 'capture': {
  if(fs.existsSync(path.join(base,'originais-antes.json'))) throw new Error('Não sobrescrever baseline.');
  const project=await request();
  if(project.pages.length!==13||project.status!=='ready') throw new Error('Esperadas13telas prontas.');
  save('VERSAO-ANTERIOR-13-TELAS.json',JSON.parse(fs.readFileSync(path.join(base,'../VERSAO-ATUAL.json'),'utf8')));
  save('originais-antes.json',{recorded_at:new Date().toISOString(),projectId,currentVersion:await version(),projectTemplateId:project.config.projectTemplateId,engine:project.config.engine,designSystem_sha256:sha(JSON.stringify(project.config.designSystem)),pages:project.pages.map(page=>({index:page.index,title:page.title,image_sha256:sha(fs.readFileSync(path.join(runtime,page.image))),notes_sha256:sha(page.speakerNotes??''),content_sha256:sha(JSON.stringify(pageFields(page)))})),historicalFiles:['expansao-12min/entrega/eniac-sinapi-12min.pdf','expansao-12min/entrega/eniac-sinapi-12min.pptx','expansao-12min/ROTEIRO-FALA-12MIN.md','entrega/eniac-sinapi-10min.pdf','entrega/eniac-sinapi-10min.pptx'].map(relative=>({path:relative,sha256:sha(fs.readFileSync(path.join(base,'..',relative)))}))});
  console.log(JSON.stringify({state:'BASELINE_CAPTURED',originals:13}));break;
}
case 'prepare': {
  const project=await request();
  if(project.pages.length!==13) throw new Error('Preparação só pode ocorrer uma vez.');
  await verify();
  const added=await request('/slides',{action:'add',afterIndex:1,title,versionPrompt:'Inserir somente abertura contextual antes do exemplo; preservar13telas e notas; duração fora do escopo.'});
  await verify();
  const block=project.config.style.match(/<per_slide_visual_direction>\n([\s\S]*?)\n<\/per_slide_visual_direction>/);
  const entries=[...block[1].matchAll(/^SLIDE (\d+): (.+)$/gm)].map(match=>({index:Number(match[1])===1?1:Number(match[1])+1,text:match[2]}));
  if(entries.length!==13) throw new Error('Esperadas13direções.');
  entries.push({index:2,text:design});entries.sort((a,b)=>a.index-b.index);
  const style=`CURRENT AUTHORITATIVE EDIT:14pages. Only NEW page2may be generated. All13preexisting images and notes are immutable. Timing is deliberately NOT rebalanced. Apply only matching current-index direction; older global page numbers and time limits are historical, not instructions for this insertion.\n`+project.config.style.replace(block[0],'<per_slide_visual_direction>\nDirections are editorial, NEVER on-slide copy.\n'+entries.map(item=>`SLIDE ${item.index}: ${item.text}`).join('\n')+'\n</per_slide_visual_direction>').replace(/\nCURRENT EXPANSION:[\s\S]*$/,'')+'\nThe exact_visible_text of the current new opening overrides historical source materials. Never import facts or redraw any other page.';
  await request('',{config:{style},versionPrompt:'Remapear instruçõesvisuais sem redesenhar13páginas.'},'PATCH');
  save('insercao-nativa.json',{recorded_at:new Date().toISOString(),projectId,index:2,title,version:added.version,oldStyle_sha256:sha(project.config.style),style_sha256:sha(style),source_sha256:sha(raw)});
  console.log(JSON.stringify(await verify()));break;
}
case 'render': {
  const project=await request();
  if(project.pages.length!==14||project.pages[1].title!==title) throw new Error('Ordem inválida.');
  await verify();
  const instruction=`Generate ONLY the newly inserted page2, never other pages. This is a local addition into a finished presentation. The latest exact_visible_text block REPLACES all prior copy for this new page. In particular, the diagram line now ends with its own [TCU, 2014] citation and the credit uses páginas rather than p. Preserve the existing attractive four-zone composition if already rendered. All visible text must match the supplied copy EXACTLY; no additions beyond ENIAC/CONTEXTO header. Arrange the four labels of the arrow-line over the four illustrated zones, not as duplicate text; keep its final citation visibly associated with that line. Do not turn these editorial instructions into slide content.\n<exact_visible_text>\n${title}\n${visible}\n</exact_visible_text>\n<editorial_design>\n${design}\n</editorial_design>`;
  const result=await request('/regenerate',{index:2,title,instruction,versionPrompt:'Gerar apenas nova abertura Do projeto ao orçamento;13originais imutáveis.'});
  save('geracao-nativa.json',{recorded_at:new Date().toISOString(),projectId,index:2,terminal:'HTTP_REGENERATION_COMPLETED',source_sha256:sha(raw),page:result.page,version:result.version});
  console.log(JSON.stringify({state:'NEW_OPENING_RENDERED',version:result.version?.id,preservation:await verify()}));break;
}
case 'notes': {
  const project=await request();
  if(project.pages.length!==14||!project.pages[1].image) throw new Error('Imagemnova aindaausente.');
  const result=await request('/speaker-notes',{index:2,note:talk,versionPrompt:'Salvar somente fala da abertura contextual; não mudar notas anteriores nem impor tempo.'},'PUT');
  save('nota-nativa.json',{recorded_at:new Date().toISOString(),sha256:sha(talk),version:result.version});
  console.log(JSON.stringify(await verify()));break;
}
case 'freeze': {
  await verify();
  if(fs.existsSync(path.join(base,'ESTADO-NATIVO.json'))) throw new Error('Snapshot jáexiste; reexaminar antesdesubstituir.');
  const project=await request();
  if(project.status!=='ready'||project.pages.length!==14||project.pages[1].speakerNotes!==talk) throw new Error('Estado/nota divergente.');
  fs.mkdirSync(path.join(base,'slides'),{recursive:true});
  fs.copyFileSync(path.join(runtime,project.pages[1].image),path.join(base,'slides/abertura.png'));
  save('ESTADO-NATIVO.json',{recorded_at:new Date().toISOString(),projectId,status:project.status,currentVersion:await version(),source_sha256:sha(raw),pages:project.pages.map(page=>({index:page.index,title:page.title,image:page.image,image_sha256:sha(fs.readFileSync(path.join(runtime,page.image))),notes_sha256:sha(page.speakerNotes??''),speakerNotes:page.speakerNotes,description:page.index===2?page.description:undefined}))});
  console.log(JSON.stringify({state:'RENDERED_STATE_FROZEN',slides:14}));break;
}
case 'script': {
  await verify();
  const state=read('ESTADO-NATIVO.json');
  let output='# Roteiro integral de fala — ENIAC com contextualização\n\nSequência atual de 14 telas. A abertura contextual ocupa a posição 2; os corpos integrais das 13 falas anteriores são preservados. Não houve ajuste de duração nesta rodada, por pedido do usuário. Os tempos e acumulados nas notas antigas são históricos; não representam o novo percurso. As chamadas bibliográficas servem ao estudo e não precisam ser pronunciadas.\n';
  for(const page of state.pages){const body=page.index===2?page.speakerNotes:page.speakerNotes.slice(page.speakerNotes.indexOf('\n\n')+2).trim();output+=`\n## Slide ${String(page.index).padStart(2,'0')} — ${page.title}\n\n${body}\n`;}
  fs.writeFileSync(path.join(base,'ROTEIRO-FALA-COM-CONTEXTO.md'),output);
  save('roteiro-verificado.json',{recorded_at:new Date().toISOString(),state:'FULL_NATIVE_SPEECH_INTEGRATED',slides:14,originalBodiesIdentical:13,timing:'NOT_REBALANCED_AT_USER_REQUEST',sha256:sha(output),newTalk_sha256:sha(talk)});
  console.log(JSON.stringify({state:'FULL_SCRIPT_SAVED',slides:14}));break;
}
case 'verify':console.log(JSON.stringify(await verify()));break;
default:throw new Error('capture|prepare|render|notes|freeze|script|verify');
}
