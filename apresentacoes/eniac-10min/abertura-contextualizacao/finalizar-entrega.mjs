import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const base=path.dirname(new URL(import.meta.url).pathname);
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const read=name=>JSON.parse(fs.readFileSync(path.join(base,name),'utf8'));
const state=read('ESTADO-NATIVO.json');
const text=read('gate-texto.json');
const object=read('gate-objeto.json');
if(text.state!=='ACCEPTED'||object.state!=='ACCEPTED')throw new Error('Gates incompletos.');
for(const [gate,input]of [[text,'NOVA-ABERTURA.md'],[object,'OBJETO-ABERTURA.md']])if(gate.document_sha256!==sha(fs.readFileSync(path.join(base,input))))throw new Error('Gate de outro texto.');
const exports=read('exportacoes-verificadas.json');
if(exports.versionId!==state.currentVersion.id)throw new Error('Exportação de outra versão.');
const pointer={
  recorded_at:new Date().toISOString(),projectId:state.projectId,
  url:`http://127.0.0.1:4311/project/${state.projectId}`,
  newSlidesUrl:`http://127.0.0.1:4311/project/${state.projectId}?slide=2`,
  playUrl:`http://127.0.0.1:4311/project/${state.projectId}?slide=1&mode=play`,
  currentNativeVersion:state.currentVersion.id,reviewedExportVersion:exports.versionId,
  currentVisualsAndNotesMatchReviewedVersion:true,nativeStatus:state.status,
  mainSlides:14,newSlides:[2],originalSlidesPreserved:13,originalsByteIdentical:true,
  plannedSeconds:null,marginSeconds:null,totalSlotSeconds:null,
  timingStatus:'NOT_REBALANCED_AT_USER_REQUEST',
  timingNote:'Inserção de contexto sem cortes; não se afirma adequação a 10 ou 12 minutos. Os tempos nas notas antigas são históricos.',
  acceptanceScope:'Somente a nova abertura, sua fala, objeto renderizado e conexões. Não é recertificação científica das 13 páginas preservadas.',
  newTextGate:{state:text.state,sha256:text.document_sha256,units:text.units,checks:text.required_semantic_checks,path:'abertura-contextualizacao/gate-texto.json'},
  newObjectsGate:{state:object.state,sha256:object.document_sha256,units:object.units,checks:object.required_semantic_checks,path:'abertura-contextualizacao/gate-objeto.json'},
  files:{pdf:'abertura-contextualizacao/entrega/eniac-sinapi-com-contextualizacao.pdf',pptx:'abertura-contextualizacao/entrega/eniac-sinapi-com-contextualizacao.pptx',spokenText:'abertura-contextualizacao/ROTEIRO-FALA-COM-CONTEXTO.md',storyboard:'abertura-contextualizacao/PLANEJAMENTO.md',progress:'abertura-contextualizacao/ANDAMENTO.md',roadmap:'ROADMAP.md',newReferences:'abertura-contextualizacao/BIBLIOGRAFIA.md',unchangedReferences:'entrega/FONTES-ROTEIRO.md',relatedWorkReferences:'expansao-12min/BIBLIOGRAFIA-TEXTO.md',designSystem:'../padroes/renato-scientific-web/'},
  exports:exports.files,previousDelivery:'abertura-contextualizacao/VERSAO-ANTERIOR-13-TELAS.json',
  verification:{pdfPages:14,pptxSlides:14,pptxNotes:14,exactExportedImages:14,oldImagesNotesContent:13,newWorkspaceSlidesVisible:[2],playSequence:[1,2,3],inEditorBrowserAvailable:false},
  limitations:['Duração não reequilibrada nesta rodada por pedido do usuário.','Contadores impressos e tempos nas notas antigas continuam históricos.','PPTX usa imagens para o conteúdo visual e texto nativo nas notas.','Browser interno indisponível; superfície real inspecionada em Chromium independente.','A nova abertura é contexto conceitual; não acrescenta resultados ao artigo.'],
  nextTask:'Análise separada, somente leitura dos slides/roteiro e relatório Markdown por slide, sem mudanças automáticas.'
};
fs.writeFileSync(path.join(base,'../VERSAO-ATUAL.json'),JSON.stringify(pointer,null,2)+'\n');
console.log(JSON.stringify({state:'CURRENT_POINTER_UPDATED',version:state.currentVersion.id,slides:14,timing:pointer.timingStatus}));
