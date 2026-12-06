import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';

const base=path.dirname(new URL(import.meta.url).pathname);
const root=path.resolve(base,'../../..');
const read=name=>JSON.parse(fs.readFileSync(path.join(base,name),'utf8'));
const sha=value=>crypto.createHash('sha256').update(value).digest('hex');
const exports=read('exportacoes-verificadas.json');
const pdf=exports.files.find(file=>file.format==='pdf');
if(sha(fs.readFileSync(path.join(base,pdf.path)))!==pdf.sha256)throw new Error('PDF alterado.');
const textGate=read('gate-texto.json');
const objectGate=read('gate-objeto.json');
const tests=read('testes-verificados.json');
if(textGate.state!=='ACCEPTED'||objectGate.state!=='ACCEPTED'||tests.state!=='TESTS_PASSED')throw new Error('Verificações incompletas.');
fs.writeFileSync(path.join(base,'recibo-pdf.json'),JSON.stringify({pdf_sha256:pdf.sha256,chapter_sha256:sha(fs.readFileSync(path.join(base,'ESTADO-NATIVO.json'))),pages:14,built_at:exports.recorded_at,problems:[],method:'Codex Slides immutable-version export; not LaTeX compilation',versionId:exports.versionId},null,2)+'\n');
let activity=`Abertura inserida na posição 2; 14 telas no total e 13 originais intactas. Gates atuais: texto ${textGate.units} unidades/${textGate.required_semantic_checks} critérios e objeto ${objectGate.units} unidades/${objectGate.required_semantic_checks} critérios. PDF/PPTX, roteiro integral, navegação e três testes verificados. Pendente somente envio Git deste pacote. Duração intencionalmente não reequilibrada.`;
let next='Conferir diff, fazer commit e push do pacote e confirmar o commit no remoto. Depois iniciar a análise separada registrada em ROADMAP.md.';
if(process.argv[2]==='git') {
  const branch=execFileSync('git',['branch','--show-current'],{cwd:root,encoding:'utf8'}).trim();
  const commit=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
  const remote=execFileSync('git',['ls-remote','origin','refs/heads/mestrado'],{cwd:root,encoding:'utf8'}).trim().split(/\s+/)[0];
  if(branch!=='mestrado'||remote!==commit)throw new Error('Entrega não confirmada em origin/mestrado.');
  fs.writeFileSync(path.join(base,'ENVIO-GIT.json'),JSON.stringify({recorded_at:new Date().toISOString(),state:'DELIVERY_COMMIT_CONFIRMED_ON_REMOTE',branch,commit,remote:'origin',remoteCommit:remote,package:'Nova abertura contextual da apresentação ENIAC; 13 telas existentes preservadas',note:'O recibo registra o commit da entrega. O commit posterior que arquiva este recibo não pode conter seu próprio hash.'},null,2)+'\n');
  activity=`Pacote da abertura concluído e enviado: ${commit} confirmado em origin/mestrado. Nova tela 2, 14 telas totais, 13 originais preservadas; gates de texto/objeto, exportações, roteiro, navegação e três testes conferidos. Duração não reequilibrada por pedido do usuário.`;
  next='Iniciar a tarefa separada de pente-fino: analisar os 14 slides e a fala, registrar conclusões por slide em Markdown, sem alterar a apresentação.';
}
const args=[path.join(root,'.agents/skills/write-scientific-text/scripts/progress.py'),'--input',path.join(base,'NOVA-ABERTURA.md'),'--manifest',path.join(base,'manifest-texto.json'),'--review',path.join(base,'review-texto.json'),'--output',path.join(base,'ANDAMENTO.md'),'--activity',activity,'--next',next,'--test-log',path.join(base,'testes-unittest.log'),'--pdf',path.join(base,pdf.path),'--pdf-receipt',path.join(base,'recibo-pdf.json'),'--pdf-source',path.join(base,'ESTADO-NATIVO.json')];
for(const item of ['Concluído: planejamento e design salvos antes da execução','Concluído: uma nova tela antes do exemplo e 13 originais preservadas','Concluído: revisão textual e do objeto renderizado com gates atuais','Concluído: PDF/PPTX, 14 falas integrais, navegador e testes',process.argv[2]==='git'?'Concluído: pacote enviado e commit confirmado no remoto':'Pendente: commit e push do pacote','Próxima tarefa separada: pente-fino orientador, apenas análise por slide','Fora desta rodada: reequilíbrio da duração; não há afirmação de adequação a 10 ou 12 minutos'])args.push('--roadmap',item);
process.stdout.write(execFileSync('python',args,{cwd:root,encoding:'utf8',maxBuffer:8*1024*1024}));
