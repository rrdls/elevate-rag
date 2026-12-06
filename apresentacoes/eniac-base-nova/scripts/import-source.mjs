import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const old = path.resolve(root, '../eniac-10min');
const statePath = path.join(old, 'analise-pente-fino/ESTADO-ANALISADO.json');
const scriptPath = path.join(old, 'abertura-contextualizacao/ROTEIRO-FALA-COM-CONTEXTO.md');
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
const speech = fs.readFileSync(scriptPath, 'utf8');
const sections = [...speech.matchAll(/^## Slide (\d+) — (.+)\n\n([\s\S]*?)(?=^## Slide |$(?![\s\S]))/gm)];
if (sections.length !== 14 || state.pages.length !== 14) throw Error('A origem deve ter exatamente 14 telas e 14 falas.');
const slides = state.pages.map((p, i) => {
  const s = sections[i];
  if (Number(s[1]) !== p.index || s[2] !== p.title) throw Error(`Título divergente na origem ${p.index}`);
  return { id: i === 0 ? 1 : i + 2, sourceIndex: p.index, title: p.title, description: p.description, notes: s[3].trim() };
});
slides.splice(1, 0, {
  id: 2, sourceIndex: null, title: 'Renato Ramos',
  description: 'Mestrando no PPGCC/UFSC\nBolsista FAPESC',
  notes: 'Sou mestrando no PPGCC da UFSC e bolsista da FAPESC.',
});
const out = path.join(root, 'src/content');
fs.mkdirSync(out, { recursive: true });
fs.mkdirSync(path.join(root, 'validacao'), { recursive: true });
fs.writeFileSync(path.join(out, 'slides.json'), JSON.stringify(slides, null, 2) + '\n');
const receipt = {
  imported_at: new Date().toISOString(), source_version: state.versionId,
  files: [statePath, scriptPath].map(p => ({ path: path.relative(root, p), sha256: sha(fs.readFileSync(p)) })),
  images: state.pages.map(p => ({ sourceIndex: p.index, path: p.imagePath, sha256: p.image_sha256 })),
  slide_count: 15, preserved_speeches: 14,
  notes: 'Migração de conteúdo; não implica aprovação científica herdada. Apresentação pessoal acrescentada com os fatos informados pelo usuário.',
};
fs.writeFileSync(path.join(root, 'validacao/origem.json'), JSON.stringify(receipt, null, 2) + '\n');
console.log('Importadas 14 falas integrais + tela pessoal; 15 telas.');
