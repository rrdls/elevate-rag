import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const root = path.dirname(new URL(import.meta.url).pathname);
const data = JSON.parse(fs.readFileSync(path.join(root, 'conteudo.json'), 'utf8'));
const digest = crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'conteudo.json'))).digest('hex');
const blocks = data.slides.map(s => {
  const figure = {section:s.section, labels:s.labels, ...(s.paper_title?{paper_title:s.paper_title,authors:data.authors,affiliations:data.affiliations}:{}), ...(s.data?{data:s.data}:{}), source:s.source};
  return `## Slide ${s.id} — ${s.title}\n\n${s.subtitle}\n\n\`\`\`json\n${JSON.stringify(figure,null,2)}\n\`\`\`\n\n${s.notes}\n`;
});
fs.writeFileSync(path.join(root,'escopo-cientifico.md'), blocks.join('\n'));
fs.writeFileSync(path.join(root,'roteiro.md'), '# Roteiro de fala · ENIAC\n\nEstimativa editorial: 9 minutos, com 1 minuto de margem. Slides 11–12 apenas para perguntas; não avançar automaticamente para eles. Não substitui ensaio cronometrado.\n\n'+data.slides.map(s=>`## ${s.id}. ${s.title} · ${s.seconds?s.seconds+'s':'apoio'}\n\n${s.notes}\n`).join('\n'));
fs.writeFileSync(path.join(root,'integridade-conteudo.json'), JSON.stringify({source:'conteudo.json',sha256:digest,mainSlides:10,backupSlides:2,seconds:data.slides.reduce((n,s)=>n+s.seconds,0),noteWords:data.slides.filter(s=>s.seconds).map(s=>({slide:s.id,words:s.notes.split(/\s+/).length}))},null,2)+'\n');
console.log(JSON.stringify({sha256:digest,seconds:data.slides.reduce((n,s)=>n+s.seconds,0),mainNoteWords:data.slides.filter(s=>s.seconds).reduce((n,s)=>n+s.notes.split(/\s+/).length,0)}));
