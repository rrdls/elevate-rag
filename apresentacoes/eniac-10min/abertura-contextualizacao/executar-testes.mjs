import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

const base=path.dirname(new URL(import.meta.url).pathname);
const result=spawnSync('python',[path.join(base,'test_pacote.py')],{encoding:'utf8',maxBuffer:8*1024*1024});
const log=(result.stdout??'')+(result.stderr??'');
fs.writeFileSync(path.join(base,'testes-unittest.log'),log);
const count=Number(log.match(/Ran (\d+) tests? in/)?.[1]??0);
const accepted=result.status===0&&count===3&&/\nOK\s*$/.test(log);
fs.writeFileSync(path.join(base,'testes-verificados.json'),JSON.stringify({recorded_at:new Date().toISOString(),command:'python apresentacoes/eniac-10min/abertura-contextualizacao/test_pacote.py',exitCode:result.status,tests:count,state:accepted?'TESTS_PASSED':'TESTS_FAILED',log:'testes-unittest.log'},null,2)+'\n');
process.stdout.write(log);
if(!accepted)process.exit(result.status||1);
