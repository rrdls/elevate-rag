import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';

const base = path.dirname(new URL(import.meta.url).pathname);
const projectId = '20261015231124-eniac-sinapi-vers-o-replanejada-h53x';
const runtime = `/home/rrdls/codex-slides-eniac-piloto/data/projects/${projectId}`;
const endpoint = `http://127.0.0.1:4311/api/projects/${projectId}`;
const sha = value => crypto.createHash('sha256').update(value).digest('hex');
if (['ESTADO-NATIVO.json','OBJETOS-NOVOS.md'].some(name => fs.existsSync(path.join(base,name)))) throw new Error('Congelamento já existe. Preservar as fontes auditadas; uma revisão futura exige novos arquivos/versionamento.');
execFileSync(process.execPath, [path.join(base, 'preservar-originais.mjs'), 'verify']);
const project = await (await fetch(endpoint)).json();
const {versions} = await (await fetch(endpoint + '/versions')).json();
const current = versions.find(version => version.current);
if (!current || current.renderedCount !== 13 || project.pages.length !== 13) throw new Error('Versão integral ainda não pronta.');
fs.mkdirSync(path.join(base, 'slides'), {recursive: true});
const pages = project.pages.map(page => ({
  index: page.index, title: page.title, image: page.image,
  image_sha256: sha(fs.readFileSync(path.join(runtime, page.image))),
  speakerNotes: page.speakerNotes,
  notes_sha256: sha(page.speakerNotes ?? ''),
  ...(page.index === 4 || page.index === 5 ? {description: page.description} : {}),
}));
for (const index of [4,5]) fs.copyFileSync(path.join(runtime, project.pages[index - 1].image), path.join(base, 'slides', `slide-${index}.png`));
const state = {recorded_at: new Date().toISOString(), projectId, currentVersion: current, status: project.status, stage: project.workflow?.stage, pages};
fs.writeFileSync(path.join(base, 'ESTADO-NATIVO.json'), JSON.stringify(state, null, 2) + '\n');
const descriptions = {
  4: 'Faixa superior ENIAC e marcador Trabalhos relacionados1/2. Título navy/teal em duas linhas. Duas faixas horizontais: Gatto associa documentos a árvore de três níveis e campos; Sousa associa documentos e uma ramificação sintética a linhas com múltiplos rótulos. Nós, campos e rótulos não têm valores de amostras publicadas. A faixa inferior explicita nosso alvo, descrição para códigos SINAPI. Citações Gatto/Sousa ficam junto às afirmações. Rodapé identifica síntese autoral, não amostras reproduzidas. Nenhuma métrica ou garantia de superioridade é desenhada.',
  5: 'Faixa superior ENIAC e marcador Trabalhos relacionados2/2. Título navy/teal. Duas zonas de antecedentes: Boscariol tem edificação, documentos e rede, com proposta destacada; Iranmanesh tem pergunta, edificação e entidades relacionadas. A faixa inferior mais ampla mostra descrição, decisões intermediárias/consultas, candidatos e códigos SINAPI. Não há nomes de propriedades, dados observados ou restrições exclusivas inventados. Citações Boscariol/Iranmanesh acompanham as afirmações. Rodapé delimita comparação de tarefas, não desempenho, e identifica síntese autoral.'
};
let representation = '# Objetos novos — apresentação ENIAC\n';
for (const index of [4,5]) {
  const page = pages[index - 1];
  representation += `\n## Objeto ${index === 4 ? 'A' : 'B'}\n\n\`\`\`text\nImagem: slides/slide-${index}.png\nSHA256: ${page.image_sha256}\nTexto visível confrontado com a imagem:\n${page.description}\nObservação visual localizada:\n${descriptions[index]}\n\`\`\`\n`;
}
fs.writeFileSync(path.join(base, 'OBJETOS-NOVOS.md'), representation);
console.log(JSON.stringify({state:'THIRTEEN_PAGE_STATE_FROZEN', versionId:current.id, pages:pages.length, originalsPreserved:11, newImageHashes:pages.filter(page=>[4,5].includes(page.index)).map(page=>({index:page.index,sha256:page.image_sha256}))}));
