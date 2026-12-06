import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slides = JSON.parse(fs.readFileSync(path.join(root, 'src/content/slides.json')));
const origin = JSON.parse(fs.readFileSync(path.join(root, 'validacao/origem.json')));
const prior = JSON.parse(fs.readFileSync(path.resolve(root, '../eniac-10min/analise-pente-fino/ESTADO-ANALISADO.json')));
test('R01/R07: quinze telas, quatorze títulos/descrições/falas preservados em ordem', () => {
  assert.equal(slides.length, 15);
  assert.deepEqual(slides.map(s => s.id), Array.from({ length: 15 }, (_, i) => i + 1));
  assert.equal(slides[0].title, 'Knowledge Graph-Guided Entity Linking with LLMs for the Identification of Construction Cost Items');
  assert.equal(slides[1].title, 'Renato Ramos');
  assert.equal(slides[1].description, 'Mestrando no PPGCC/UFSC\nBolsista FAPESC');
  assert.equal(slides[1].notes, 'Sou mestrando no PPGCC da UFSC e bolsista da FAPESC.');
  const speeches = [...fs.readFileSync(path.resolve(root, '../eniac-10min/abertura-contextualizacao/ROTEIRO-FALA-COM-CONTEXTO.md'), 'utf8').matchAll(/^## Slide (\d+) — (.+)\n\n([\s\S]*?)(?=^## Slide |$(?![\s\S]))/gm)];
  const migrated = slides.filter(s => s.sourceIndex !== null);
  for (let i = 0; i < 14; i++) {
    assert.equal(migrated[i].sourceIndex, i + 1);
    assert.equal(migrated[i].title, prior.pages[i].title);
    assert.equal(migrated[i].description, prior.pages[i].description);
    assert.equal(migrated[i].notes, speeches[i][3].trim());
  }
});
test('R13: os dois arquivos de origem continuam byte a byte iguais ao snapshot', () => {
  assert.equal(origin.files.length, 2);
  for (const f of origin.files) assert.equal(createHash('sha256').update(fs.readFileSync(path.resolve(root, f.path))).digest('hex'), f.sha256);
});

test('Roteiro oral web: fonte canônica direta, download e estilo separados dos slides', () => {
  const page = fs.readFileSync(path.join(root, 'src/main-oral.tsx'), 'utf8');
  assert.match(page, /import script from '\.\.\/compacta\/ROTEIRO-ORAL-SEM-LIMITE\.md\?raw'/);
  assert.match(page, /import scriptUrl from '\.\.\/compacta\/ROTEIRO-ORAL-SEM-LIMITE\.md\?url'/);
  assert.match(page, /import '\.\/oral-page\.css'/);
  assert.doesNotMatch(page, /import .*['"]\.\/styles\.css['"]/);
  assert.match(fs.readFileSync(path.join(root, 'roteiro-oral.html'), 'utf8'), /src="\/src\/main-oral\.tsx"/);
  assert.match(fs.readFileSync(path.join(root, 'vite.config.ts'), 'utf8'), /'roteiro-oral\.html'/);
});
