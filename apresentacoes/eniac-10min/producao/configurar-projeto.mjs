import fs from 'node:fs';
import path from 'node:path';

const base=path.dirname(new URL(import.meta.url).pathname);
const id='20261015231124-eniac-sinapi-vers-o-replanejada-h53x';
const endpoint=`http://127.0.0.1:4311/api/projects/${id}`;
const response=await fetch(endpoint);if(!response.ok)throw new Error(`Estado:${response.status}`);
const before=await response.json();
if(before.id!==id||before.config.projectTemplateId!=='20261015213759865-renato-scientific-web-navy-teal-4qhqa')throw new Error('Projeto/template incorreto.');
const specName=process.argv[2]??'slides-v1.json';
if(!/^slides-v\d+\.json$/.test(specName))throw new Error('Nome de especificação inválido.');
const spec=JSON.parse(fs.readFileSync(path.join(base,specName),'utf8'));
if(before.pages.length!==11)throw new Error('Roteiro incompleto.');
const originalStyle=before.config.style.split('\n<per_slide_visual_direction>')[0];
const style=originalStyle+'\n<per_slide_visual_direction>\nThese are design instructions, NEVER on-slide text. Apply ONLY the entry matching the current slide index; do not mix different slides.\n'+spec.slides.map(s=>`SLIDE ${s.index}: ${s.design}`).join('\n')+'\n</per_slide_visual_direction>';
const patch={config:{style},workflow:{stage:'outline',questions:[],clarifyForm:{answers:{'output-resolution':'2K'},custom:{},images:{}},clarifyAnswerSummary:'Brief confirmado pelo histórico: português; cientistas da computação semCivilprévia; onze telas/nove minutos-alvo+um de margem; cinco minutos de perguntas; título original dominante; Ramos/FiletoUFSC eCalvettiPUCChile; modeloCodex configurado no setup preservado; template nativo e três referências do piloto; foco ontologia/construção/instância/uso. Somente protótipos selecionados antes de renderizar o restante.',inspirationSkipped:true,inspirationSelection:'acad-lab-poster',workspaceMode:'canvas'}};
const specMaterialId=process.argv[3];
if(specMaterialId){
 if(!/^\d+-[a-z0-9]+\.json$/.test(specMaterialId))throw new Error('Material inválido.');
 const staleIds=(before.config.materialContexts??[]).filter(c=>/^slides-v\d+\.json$/.test(c.name)).map(c=>c.id);
 patch.config.materialIds=[...(before.config.materialIds??[]).filter(v=>!staleIds.includes(v)),specMaterialId];
 patch.config.materialContexts=[...(before.config.materialContexts??[]).filter(c=>!staleIds.includes(c.id)),{id:specMaterialId,name:specName,role:'brief — especificação atual; title/points são conteúdo; design é instrução visual, não imprimir. Substitui a v1.'}];
}
// Nunca rebaixar um deck parcial/completo para outline: a fila do produto
// escolhe o tipo do próximo run a partir dessa etapa e pode apagar imagens.
if(before.pages.some(p=>p.image))patch.workflow.stage='deck';
const updated=await fetch(endpoint,{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify(patch)});if(!updated.ok)throw new Error(`Configuração:${updated.status}`);
const project=await updated.json();
if(project.config.designSystem.brand.name.includes('Chain'))throw new Error('Nome interno permaneceu na identidade pública.');
if(project.config.style.length<style.length)throw new Error('Direção visual truncada.');
const receipt={recorded_at:new Date().toISOString(),id:project.id,title:project.title,url:`http://127.0.0.1:4311/project/${id}`,projectTemplateId:project.config.projectTemplateId,scenarioId:project.config.scenarioId,engine:project.config.engine,brand:project.config.designSystem.brand,mainSlides:project.pages.length,stage:project.workflow.stage,styleCharacters:project.config.style.length,materialContexts:project.config.materialContexts,previousProjectPreserved:'20261015215843-eniac-artigo-10-minutos-sk6s',pilotPreserved:'20261015213410-eniac-piloto-visual-de-3-slides-e3dg',sourceSpec:specName};
fs.writeFileSync(path.join(base,'projeto-atual.json'),JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify(receipt));
