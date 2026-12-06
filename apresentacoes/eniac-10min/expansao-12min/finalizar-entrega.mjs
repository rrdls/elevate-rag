import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';

const base = path.dirname(new URL(import.meta.url).pathname);
const parent = path.dirname(base);
const sha = value=>crypto.createHash('sha256').update(value).digest('hex');
const read = name=>JSON.parse(fs.readFileSync(path.join(base,name),'utf8'));
const state = read('ESTADO-NATIVO.json');
const exports = read('exportacoes-verificadas.json');
const timing = read('roteiro-integrado-verificado.json');
const browser = read('navegador-verificado.json');
const play = read('play-verificado.json');
const text = read('gate-texto.json');
const objects = read('gate-objetos.json');
if (text.state!=='ACCEPTED' || objects.state!=='ACCEPTED' || exports.versionId!==state.currentVersion.id || timing.totalSlotSeconds!==720 || timing.oldSpokenBodiesIdentical!==11 || browser.state!=='EXACT_SLIDES_VISIBLE_IN_INDEPENDENT_CHROMIUM' || play.state!=='PLAY_INSERTION_SEQUENCE_VERIFIED') throw new Error('Pacote incompleto.');
const preservation = JSON.parse(execFileSync(process.execPath,[path.join(base,'preservar-originais.mjs'),'verify'],{encoding:'utf8'}));
const currentPath = path.join(parent,'VERSAO-ATUAL.json');
const previousPath = path.join(base,'VERSAO-10MIN-ANTERIOR.json');
if (!fs.existsSync(previousPath)) {
  const previous = JSON.parse(fs.readFileSync(currentPath,'utf8'));
  if (previous.mainSlides!==11) throw new Error('Não substituir o ponteiro histórico errado.');
  fs.copyFileSync(currentPath,previousPath);
}
for(const file of exports.files)if(sha(fs.readFileSync(path.join(base,file.path)))!==file.sha256)throw new Error(`Exportação alterada:${file.path}`);
if(sha(fs.readFileSync(path.join(base,'ROTEIRO-FALA-12MIN.md')))!==timing.integrated_sha256)throw new Error('Roteiro integrado alterado.');
const current = {
  recorded_at:new Date().toISOString(),projectId:state.projectId,
  url:`http://127.0.0.1:4311/project/${state.projectId}`,
  newSlidesUrl:`http://127.0.0.1:4311/project/${state.projectId}?slide=4`,
  playUrl:`http://127.0.0.1:4311/project/${state.projectId}?slide=1&mode=play`,
  currentNativeVersion:state.currentVersion.id,reviewedExportVersion:state.currentVersion.id,
  currentVisualsAndNotesMatchReviewedVersion:true,nativeStatus:state.status,
  mainSlides:13,plannedSeconds:660,marginSeconds:60,totalSlotSeconds:720,
  newSlides:[4,5],originalSlidesPreserved:11,originalsByteIdentical:preservation.checks.every(check=>check.image_identical&&check.notes_identical&&check.content_identical),
  acceptanceScope:'Acréscimos de texto, dois objetos renderizados e conexões com o contexto; onze páginas anteriores preservadas byte a byte, sem certificação científica nova de seu conteúdo.',
  newTextGate:{state:text.state,sha256:text.document_sha256,units:text.units,checks:text.required_semantic_checks,path:'expansao-12min/gate-texto.json'},
  newObjectsGate:{state:objects.state,sha256:objects.document_sha256,units:objects.units,checks:objects.required_semantic_checks,path:'expansao-12min/gate-objetos.json'},
  previousDelivery:'expansao-12min/VERSAO-10MIN-ANTERIOR.json',
  files:{pdf:'expansao-12min/entrega/eniac-sinapi-12min.pdf',pptx:'expansao-12min/entrega/eniac-sinapi-12min.pptx',spokenText:'expansao-12min/ROTEIRO-FALA-12MIN.md',newReferences:'expansao-12min/BIBLIOGRAFIA-TEXTO.md',unchangedReferences:'entrega/FONTES-ROTEIRO.md',storyboard:'expansao-12min/PLANEJAMENTO-12MIN.md',progress:'expansao-12min/ANDAMENTO.md',designSystem:'../padroes/renato-scientific-web/'},
  exports:exports.files.map(file=>({...file,path:`expansao-12min/${file.path}`})),
  verification:{pdfPages:exports.pdfPages,pptxSlides:exports.pptxSlides,pptxNotes:exports.pptxNotes,exactExportedImages:exports.checked.length,oldImagesNotesContent:11,newWorkspaceSlidesVisible:[4,5],playSequence:[3,4,5,6],inEditorBrowserAvailable:false},
  limitations:[
    'Tempo é meta editorial; ainda é necessário ensaio humano cronometrado e teste no equipamento da apresentação.',
    'Contadores impressos e acumulados das onze notas antigas permanecem históricos por determinação de preservação. O aplicativo navega13posições; o roteiro12mincontém os acumulados atuais.',
    'PPTX contém o conteúdo visual como imagens e as notas como texto nativo.',
    'Browser interno indisponível; imagens e superfície real verificadas em Chromium independente.',
    'Quatro antecedentes selecionados entre as referências do artigo; não é revisão exaustiva nem o capítulo de trabalhos relacionados da dissertação.',
    'Gate verifica integridade do registro; aceitação é localizada, não aprovação institucional, revisão por pares ou garantia universal contra plágio.'
  ]
};
fs.writeFileSync(currentPath,JSON.stringify(current,null,2)+'\n');
fs.writeFileSync(path.join(base,'RECIBO-ENTREGA.json'),JSON.stringify({...current,previousPointerSha256:sha(fs.readFileSync(previousPath)),integratedScriptSha256:timing.integrated_sha256},null,2)+'\n');
console.log(JSON.stringify({state:'TWELVE_MINUTE_DELIVERY_CURRENT',slides:13,preserved:11,newSlides:[4,5],slotSeconds:720,versionId:state.currentVersion.id}));
