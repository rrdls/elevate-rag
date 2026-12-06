import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';

const base=path.dirname(new URL(import.meta.url).pathname);
const result=spawnSync('python',[path.join(base,'test_pacote.py')],{encoding:'utf8'});
const output=(result.stdout??'')+(result.stderr??'');
fs.writeFileSync(path.join(base,'testes-unittest.log'),output);
process.stdout.write(output);
if(result.error)throw result.error;
process.exitCode=result.status??1;
