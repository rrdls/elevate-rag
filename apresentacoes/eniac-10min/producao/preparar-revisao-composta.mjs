import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';

const root=process.cwd(),base=path.join(root,'apresentacoes/eniac-10min/producao');
const tag=process.argv[2];if(!/^v\d+$/.test(tag??''))throw new Error('Informar congelamento vN.');
const dir=path.join(base,`congelamento-${tag}`),project=JSON.parse(fs.readFileSync(path.join(dir,'project.json'),'utf8'));
const observationsPath=path.join(base,`objetos-observados-${tag}.json`);
const observations=JSON.parse(fs.readFileSync(observationsPath,'utf8'));
const receipt=JSON.parse(fs.readFileSync(path.join(dir,'recibo.json'),'utf8'));
if(observations.length!==11)throw new Error('Onze objetos observados necessários.');
let text='# Apresentação ENIAC — texto visível e objetos\n\nRepresentação para revisão da versão congelada. O texto de fala é examinado separadamente no roteiro aceito e conferido literalmente nas onze notas. As descrições de objetos abaixo documentam o que foi visto nas imagens, não são conteúdo adicional para pronunciar.\n';
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const escape=s=>s.replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>');
for(const page of project.pages){
 const observed=observations.find(o=>o.index===page.index),image=receipt.images.find(o=>o.index===page.index);
 if(!observed||observed.png_sha256!==image.sha256)throw new Error(`Objeto de outra imagem:${page.index}`);
 text+=`\n## Tela ${String(page.index).padStart(2,'0')} — ${page.title}\n\n`;
 let lines;
 if(page.index===9){lines=['N = 354 descrições por condição · até 3 códigos finais','Proposta com grafo · Comparador híbrido','Gemini · k = 15: 96,61% e 342/354 na proposta; 82,49% e 292/354 no comparador híbrido.','+14,12 pontos percentuais · Mesmos modelo, k e conjunto.','Comparação descritiva de sistemas completos; não isola o efeito causal da ontologia.'];}
 else lines=(page.description??'').split('\n');
 lines=lines.filter(l=>l.trim()&&l!==page.title&&!/^\d{2} \/ 11$/.test(l)&&l!=='ENIAC · Vinculação de serviços SINAPI');
 if(page.index===3)lines=lines.map(l=>l==='Esquema didático, sem escala; códigos de serviços de fornecimento e instalação, não do tubo isolado.'?l.slice(0,-1)+' [CAIXA, 2023].':l);
 // O crédito da lista é partilhado pelo objeto visual. A representação
 // mantém a lista inteira com sua atribuição, sem criar cópias isoladas
 // artificiais sem o crédito que está na mesma legenda da imagem.
 if(page.index===7)lines=lines.filter(l=>!['89714 (ramal)','89800 (prumada)','89848 (subcoletor aéreo)','Excerto didático, não retorno observado'].includes(l));
 const unique=[...new Set([...lines,...(observed.additional_visible_text??[])])];
 text+=unique.join('\n\n')+'\n\n';
 text+='```text\n'+observed.structure+'\n```\n';
}
const input=path.join(dir,'ESCOPO-VISUAL.md');if(fs.existsSync(input))throw new Error('Escopo já existe; preservar a versão.');
fs.writeFileSync(input,text);
const manifest=path.join(dir,'manifest-visual.json'),reviewPath=path.join(dir,'review-visual.json');
const resume=process.argv[3];
const resumeArgs=resume?['--resume-review',path.resolve(resume)]:[];
execFileSync('python',[path.join(root,'.agents/skills/write-scientific-text/scripts/audit_text.py'),'scan','--input',input,'--format','markdown','--scope','document','--profile',path.join(root,'perfil-escrita.json'),...resumeArgs,'--manifest',manifest,'--review-template',reviewPath],{encoding:'utf8',maxBuffer:16*1024*1024});
const review=JSON.parse(fs.readFileSync(reviewPath,'utf8')),spoken=JSON.parse(fs.readFileSync(path.join(root,'apresentacoes/eniac-10min/replanejamento/review-fala-v6.json'),'utf8'));
review.contract=structuredClone(spoken.contract);
review.contract.operation='review';
review.contract.purpose='Revisar integralmente o texto visível e os onze objetos da apresentação nativa ENIAC, usando imagens congeladas e fala contextual aceita. Confirmar fontes, relações, correspondência visual e conexões antes de exportar. Não declarar ensaio humano ou validação em projetor; texto de fala tem gate próprio e notas idênticas verificadas.';
review.contract.permitted_sources.push('Imagens e estado do projeto nativo congelado, SVG/dados exatos do gráfico e observações visuais localizadas; fontes do roteiro aceito para reexame pertinente.');
review.contract.excluded_sources.push('Fila de correções abortada e versões superadas como comprovação de correção atual; arquivos .env/credenciais e serviços de produção.');
review.profile_overrides=structuredClone(spoken.profile_overrides);
review.reviewer={id:'/root',kind:'agent',independent:false};
review.sources=structuredClone(spoken.sources);
review.references=structuredClone(spoken.references);
for(const [id,p,role]of[
 ['TALK',path.join(root,'apresentacoes/eniac-10min/replanejamento/ROTEIRO-FALA.md'),'evidence'],
 ['NATIVE',path.join(dir,'project.json'),'rendered'],
 ['VISUAL_OBJECTS',observationsPath,'rendered'],
 ['CHART_DATA',path.join(base,'dados-grafico-exato.json'),'evidence'],
 ['CHART_RENDER',path.join(base,'render-grafico-exato.json'),'rendered']
])review.sources.push({id,path:p,sha256:sha(p),role});
for(const source of review.sources)if(sha(source.path)!==source.sha256)throw new Error(`Fonte alterada:${source.id}`);
review.progress={activity:'Escopo composto congelado; aguardando revisão semântica das partes e integração.',next_action:'Conferir todas as unidades, objetos e fronteiras; depois executar checkpoints e gate.',roadmap:['Fala integral aceita e salva','Onze telas nativas produzidas','Reparos visuais e congelamento','Gate composto da versão atual','Exportação e verificação PDF/PPTX']};
fs.writeFileSync(reviewPath,JSON.stringify(review,null,2)+'\n');
const m=JSON.parse(fs.readFileSync(manifest,'utf8'));
console.log(JSON.stringify({input:path.relative(root,input),sha256:sha(input),units:m.units.length,checks:review.checks.length,risks:review.risk_reviews.length,references:review.references.length,sources:review.sources.length}));
