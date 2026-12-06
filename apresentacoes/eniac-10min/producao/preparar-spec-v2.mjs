import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const base=path.dirname(new URL(import.meta.url).pathname);
const source=path.join(base,'slides-v1.json');
const spec=JSON.parse(fs.readFileSync(source,'utf8'));
spec.previous_spec_sha256=crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex');
spec.slides[6].design+=' FREEZE THE DIDACTIC CONTENT: show interpretation fields category=instalações hidrossanitárias, functional group=esgoto, technical document=caderno de esgoto, normalized component=TUBO, nominal dimension=100 MM. Candidate-list excerpt may show ONLY the documented examples89714(ramal),89800(prumada),89848(subcoletor aéreo), explicitly captioned EXCERTO DIDÁTICO — NÃO É RETORNO OBSERVADO. Do not invent scores, ranks, confidence, actual returned candidates or observed final selections. Final block says only PEDIDO: ATÉ3CÓDIGOS DA LISTA; no specific code is asserted to have been selected. This illustration teaches the contract, not a recorded execution.';
spec.slides[7].points[1]=spec.slides[7].points[1].replace('fusão das posições','fusão por posições');
spec.slides[7].design+=' Say fusão POR posições, never sum the rank numbers themselves. If separating the three operations into visual boxes, keep[Qwen3-Embedding] with vector comparison,[FastEmbed0.8.0] with lexical weights,[Qdrant,s.d.] with rank fusion. The existential-hit example must be purely symbolic (target A, outputs A/B/C), explicitly didactic, with only A marked acceptable; never claim all outputs are correct.';
spec.change_notes=['Conteúdo ilustrativo da tela7congelado, sem retorno/seleção/escore inventados.','Tela8: fusão por posições; referências locais preservadas por operação.'];
fs.writeFileSync(path.join(base,'slides-v2.json'),JSON.stringify(spec,null,2)+'\n');
console.log(JSON.stringify({created:'slides-v2.json',previous_sha256:spec.previous_spec_sha256}));
