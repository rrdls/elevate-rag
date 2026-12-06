import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const base=path.dirname(new URL(import.meta.url).pathname);
const root=path.resolve(base,'../../..');
const git=args=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const commit=git(['rev-parse','HEAD']);
const branch=git(['branch','--show-current']);
const remote=git(['ls-remote','origin','refs/heads/mestrado']).split(/\s+/)[0];
if(branch!=='mestrado'||remote!==commit)throw new Error('Commit da análise não confirmado no remoto.');
const receipt={recorded_at:new Date().toISOString(),state:'ANALYSIS_DELIVERY_CONFIRMED_ON_REMOTE',branch,commit,remote:'origin',remoteCommit:remote,scope:'Análise slide por slide, sem alteração das14imagens/falas/entregas',report:'ANALISE-SLIDE-A-SLIDE.md',note:'Identifica o commit que entregou o diagnóstico. Um commit posterior arquiva este recibo e não pode conter o próprio hash.'};
fs.writeFileSync(path.join(base,'ENVIO-GIT.json'),JSON.stringify(receipt,null,2)+'\n');
const args=[path.join(root,'.agents/skills/write-scientific-text/scripts/progress.py'),'--input',path.join(base,'../abertura-contextualizacao/ROTEIRO-FALA-COM-CONTEXTO.md'),'--manifest',path.join(base,'manifest-roteiro.json'),'--review',path.join(base,'review.json'),'--output',path.join(base,'ANDAMENTO.md'),'--activity',`Diagnóstico concluído e enviado: ${commit} confirmado em origin/mestrado. Foram examinadas 14 imagens e falas, integrados três pareceres e recontados 4.248 registros; sete verificações técnicas passaram. Os slides, notas e entregas continuam intactos. Não foi concedida aprovação científica integral. Não há trabalho em segundo plano.`,'--next','Ler ANALISE-SLIDE-A-SLIDE.md e discutir os pontos prioritários. Não executar nenhuma correção sem nova orientação do autor.'];
for(const item of ['Concluído: inspeção dos 14 PNGs e leitura das 14 falas','Concluído: três pareceres e relatório integrado por slide','Concluído: recontagem direta dos registros e sete verificações técnicas','Concluído: preservação integral dos slides, notas, configuração e entregas','Concluído: diagnóstico entregue e commit confirmado no remoto; ENVIO-GIT.json','Próxima decisão do autor: discutir clareza das telas 10 e 11 e demais sugestões','Não realizado nem autorizado: correções de slides/fala ou recertificação integral do roteiro'])args.push('--roadmap',item);
process.stdout.write(execFileSync('python',args,{cwd:root,encoding:'utf8',maxBuffer:8*1024*1024}));
