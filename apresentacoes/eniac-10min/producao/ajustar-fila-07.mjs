const id='20261015231124-eniac-sinapi-vers-o-replanejada-h53x',endpoint=`http://127.0.0.1:4311/api/projects/${id}`;
const project=await(await fetch(endpoint)).json(),queue=project.workflow?.queuedRequests??[];
const target=queue.find(q=>q.id==='1fca87a0-12a0-482b-a72c-45f1d6517b21');
if(project.id!==id||!target?.message.includes('somente da tela7'))throw new Error('Pedido localizado de07não está mais na fila; não alterar outro pedido.');
if(!target.message.includes('Crédito local obrigatório'))target.message+=' Crédito local obrigatório: imprimir[CAIXA,2023]na legenda do excerto de códigos, junto à ressalva didática; a fonte sustenta a identidade institucional dos serviços, não uma recuperação observada.';
const response=await fetch(endpoint,{method:'PATCH',headers:{'content-type':'application/json'},body:JSON.stringify({workflow:{queuedRequests:queue}})});
if(!response.ok)throw new Error(`Fila:${response.status}`);
const after=await response.json();if(after.workflow.queuedRequests.length!==queue.length||after.workflow.queuedRequests.find(q=>q.id===target.id)?.message!==target.message)throw new Error('Atualização divergente.');
console.log(JSON.stringify({projectId:id,changedQueuedRequest:target.id,queueLength:queue.length,change:'CréditoCAIXAlocal no excerto didático; demais pedidos/ordem preservados.'}));
