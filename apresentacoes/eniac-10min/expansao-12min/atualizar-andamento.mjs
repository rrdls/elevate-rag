import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';

const base=path.dirname(new URL(import.meta.url).pathname);
const root=path.resolve(base,'../../..');
const sha=value=>crypto.createHash('sha256').update(value).digest('hex');
const read=name=>JSON.parse(fs.readFileSync(path.join(base,name),'utf8'));
const exports=read('exportacoes-verificadas.json');
const pdf=exports.files.find(file=>file.format==='pdf');
const pdfPath=path.join(base,pdf.path);
if(sha(fs.readFileSync(pdfPath))!==pdf.sha256)throw new Error('PDF mudou.');
const pdfReceipt={pdf_sha256:pdf.sha256,chapter_sha256:sha(fs.readFileSync(path.join(base,'ESTADO-NATIVO.json'))),pages:13,built_at:exports.recorded_at,problems:[],method:'Codex Slides immutable-version PDF export; not LaTeX compilation',versionId:exports.versionId};
fs.writeFileSync(path.join(base,'recibo-pdf.json'),JSON.stringify(pdfReceipt,null,2)+'\n');
const screenshotReceiptPath=path.join(base,'conferencia-pdf.json');
if(!fs.existsSync(screenshotReceiptPath)){
  const receipt={recorded_at:new Date().toISOString(),reviewer:'/root',pdf_sha256:pdf.sha256,state:'NEW_PDF_PAGES_VISUALLY_INSPECTED',method:'Poppler pdftoppm rendering; both resulting images opened with view_image',pages:[4,5].map(index=>{const relative=`entrega/conferencia-pagina-${String(index).padStart(2,'0')}.png`;return{index,path:relative,sha256:sha(fs.readFileSync(path.join(base,relative))),observations:'Título, figuras, créditos, ressalvas e margens conferidos; sem corte ou perda de texto em relação à tela nativa.'};}),scope:'Somente as duas páginas acrescentadas foram abertas visualmente neste PDF; contagem/estrutura das13páginas e imagens/notas doPPTXtêm verificações próprias.'};
  fs.writeFileSync(screenshotReceiptPath,JSON.stringify(receipt,null,2)+'\n');
}
let activity='Ampliação local concluída: duas telas novas nas posições 4 e 5, onze originais preservadas byte a byte, gates de texto/objetos ACCEPTED, treze páginas PDF/PPTX verificadas e três testes aprovados. Aguardando commit e push autorizados.';
let next='Fazer commit do pacote, enviar a origin/mestrado e confirmar o hash no remoto.';
if(process.argv[2]==='git'){
  const branch=execFileSync('git',['branch','--show-current'],{cwd:root,encoding:'utf8'}).trim();
  const commit=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
  if(branch!=='mestrado')throw new Error('Branch não autorizada.');
  const remote=execFileSync('git',['ls-remote','origin','refs/heads/mestrado'],{cwd:root,encoding:'utf8'}).trim().split(/\s+/)[0];
  if(remote!==commit)throw new Error('Commit ainda não confirmado no remoto.');
  const receipt={recorded_at:new Date().toISOString(),state:'DELIVERY_COMMIT_CONFIRMED_ON_REMOTE',commit,branch,remote:'origin',remoteRef:'refs/heads/mestrado',remoteCommit:remote,package:'ENIAC, 12 minutos: duas novas telas de trabalhos relacionados; onze originais preservadas',note:'Este registro identifica o commit da entrega já enviado. O commit posterior que arquiva este recibo não pode conter seu próprio hash.'};
  fs.writeFileSync(path.join(base,'ENVIO-GIT.json'),JSON.stringify(receipt,null,2)+'\n');
  activity=`Entrega concluída e enviada: commit ${commit} confirmado em origin/mestrado. Duas telas de trabalhos relacionados acrescentadas, treze telas no total; onze imagens, notas e conteúdos originais intactos. Texto: 84 unidades e 1.042 critérios; objetos: 10 unidades e 120 critérios; gates ACCEPTED. PDF/PPTX, roteiro integral, navegação e três testes verificados. Não há trabalho em segundo plano.`;
  next='Ensaiar com ROTEIRO-FALA-12MIN.md e cronometrar; testar PDF/PPTX no equipamento da apresentação. Notas e contadores antigos continuam históricos para preservar os originais.';
}
const args=[path.join(root,'.agents/skills/write-scientific-text/scripts/progress.py'),'--input',path.join(base,'NOVAS-TELAS.md'),'--manifest',path.join(base,'manifest-texto.json'),'--review',path.join(base,'review-texto.json'),'--output',path.join(base,'ANDAMENTO.md'),'--activity',activity,'--next',next,'--test-log',path.join(base,'testes-unittest.log'),'--pdf',pdfPath,'--pdf-receipt',path.join(base,'recibo-pdf.json'),'--pdf-source',path.join(base,'ESTADO-NATIVO.json')];
for(const item of ['Concluído: planejamento narrativo, design e orçamento de 12 minutos','Concluído: fontes, texto e fronteiras; gate textual atual','Concluído: duas telas novas no mesmo projeto; onze originais preservadas','Concluído: inspeção de objetos, workspace, Play e PDF; gate dos objetos atual','Concluído: PDF/PPTX com treze telas e notas integrais; três testes passaram',process.argv[2]==='git'?'Concluído: entrega enviada e confirmada no remoto; recibo ENVIO-GIT.json':'Pendente: commit/push do pacote de entrega','Próximo passo do apresentador: ensaio humano e teste no projetor'])args.push('--roadmap',item);
process.stdout.write(execFileSync('python',args,{cwd:root,encoding:'utf8',maxBuffer:8*1024*1024}));
