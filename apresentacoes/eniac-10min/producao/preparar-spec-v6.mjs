import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const base=path.dirname(new URL(import.meta.url).pathname),source=path.join(base,'slides-v5.json');
const spec=JSON.parse(fs.readFileSync(source,'utf8'));
spec.previous_spec_sha256=crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex');
spec.slides[7].design+=' SCIENTIFIC LABEL CORRECTION in the proposal lane: the interpretation illustration must name the actual sequential decisions categoria → grupo funcional → caderno → componente → atributos. Do not replace them with Material/Diâmetro/Instalação/Outros atributos or imply a parallel feature extractor. Slide7provides their explanation; this compact lane must preserve the same mechanism. Preserve all other lanes, local credits, sample/catalog/model/kand existential-hit example.';
spec.change_notes.push('Tela8: ilustração de interpretação deve preservar decisões estruturais reais, sem substituir por extrator paralelo de características.');
fs.writeFileSync(path.join(base,'slides-v6.json'),JSON.stringify(spec,null,2)+'\n');
const id='20261015231124-eniac-sinapi-vers-o-replanejada-h53x',endpoint=`http://127.0.0.1:4311/api/projects/${id}`;
const project=await(await fetch(endpoint)).json(),queue=project.workflow?.queuedRequests??[];
const target=queue.find(q=>q.id==='1fca87a0-12a0-482b-a72c-45f1d6517b21');
if(project.id!==id||!target?.message.includes('Crédito local obrigatório'))throw new Error('Pedido7não disponível para consolidação; não alterar outro.');
if(!target.message.includes('Reparo localizado da tela8')){
 target.message=target.message.replace('somente da tela7 (alvo[7])','somente das telas7e8 (alvos[7,8])');
 target.message+=' Reparo localizado da tela8: na ilustração de interpretação da PROPOSTA, substituir Material/Diâmetro/Instalação/Outros atributos pelas cinco decisões reais, em sequência: categoria→grupo funcional→caderno→componente→atributos. Não desenhar extrator paralelo de características. Preservar integralmente restante de8: duas rotas/entrada/até3, vetores/termos/fusãoPORposições comcréditoemcadacaixa,354descrições/3174serviços/modelos/k e exemplo didático deHit@3. Não alterar fala/notas.';
}
const response=await fetch(endpoint,{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify({workflow:{queuedRequests:queue}})});
if(!response.ok)throw new Error(`Fila:${response.status}`);
const after=await response.json();if(after.workflow.queuedRequests.length!==queue.length||after.workflow.queuedRequests.find(q=>q.id===target.id)?.message!==target.message)throw new Error('Fila divergente.');
console.log(JSON.stringify({created:'slides-v6.json',previous_sha256:spec.previous_spec_sha256,changedQueuedRequest:target.id,targets:[7,8],preservedQueueLength:queue.length}));
