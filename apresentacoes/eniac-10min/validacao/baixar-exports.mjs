import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const dir=path.dirname(new URL(import.meta.url).pathname),root=path.resolve(dir,'..');
const id='20261015215843-eniac-artigo-10-minutos-sk6s',base='http://127.0.0.1:4311',sha=x=>crypto.createHash('sha256').update(x).digest('hex');
const res=await fetch(`${base}/api/projects/${id}`);if(!res.ok)throw Error(res.status);const p=await res.json();
if(p.status!=='ready'||p.workflow.stage!=='deck'||p.pages.length!==12||p.pages.some(s=>s.status!=='rendered'||!s.speakerNotes))throw Error('Incomplete nativeproject');
function secrets(obj){if(!obj||typeof obj!=='object')return false;return Object.entries(obj).some(([k,v])=>/api.?key|password|access.?token|refresh.?token|credential|secret/i.test(k)||secrets(v));}
if(secrets(p.config))throw Error('Config cannot be saved safely');
const receipt={at:new Date().toISOString(),projectId:id,status:p.status,workflow:p.workflow.stage,content_sha256:sha(fs.readFileSync(path.join(root,'conteudo.json'))),files:[],images:[]};
for(const page of p.pages){const n=String(page.index).padStart(2,'0')+'.png';const r=await fetch(`${base}/api/files/${id}/${n}`);if(!r.ok)throw Error('Image '+n);const bytes=Buffer.from(await r.arrayBuffer()),local=fs.readFileSync(path.join(root,'slides',n));if(sha(bytes)!==sha(local))throw Error('Native image mismatch '+n);receipt.images.push({slide:page.index,sha256:sha(bytes),matchesLocal:true});}
const vs=await fetch(`${base}/api/projects/${id}/versions`);if(!vs.ok)throw Error(vs.status);const versions=await vs.json();receipt.version=versions.versions[0];
// The backup deliberately excludes chats and runtime/user credentials; content materials are references, not copied third-party PDFs.
const native={projectId:id,title:p.title,status:p.status,config:p.config,pages:p.pages,workflow:p.workflow,version:receipt.version};
fs.writeFileSync(path.join(root,'projeto-codex-slides.json'),JSON.stringify(native,null,2)+'\n');
for(const format of ['pdf','pptx']){const url=`${base}/api/projects/${id}/export?format=${format}`,r=await fetch(url);if(!r.ok)throw Error(`Export ${format}: ${r.status} ${await r.text()}`);const bytes=Buffer.from(await r.arrayBuffer());const file=`eniac-chain-kg-10min.${format}`;fs.writeFileSync(path.join(root,file),bytes);receipt.files.push({format,file,bytes:bytes.length,sha256:sha(bytes),url,contentType:r.headers.get('content-type')});}
fs.writeFileSync(path.join(dir,'recibo-exportacao.json'),JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify({projectId:id,status:p.status,pages:p.pages.length,version:receipt.version?.id,files:receipt.files}));
