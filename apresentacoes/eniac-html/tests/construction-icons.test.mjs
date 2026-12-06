import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read=file=>fs.readFileSync(new URL(`../${file}`,import.meta.url),'utf8');

test('Ícones do fluxo de construção reforçam os cinco rótulos sem substituir conteúdo',()=>{
 const construction=read('src/SlideBody.tsx').split("case 'construction':")[1].split("case 'scope':")[0];
 for(const pair of ["name:'Imagem',Icon:ImageIcon","name:'Caminho',Icon:GitBranch","name:'Código e origem',Icon:FileCode2","name:'Curadoria',Icon:SlidersHorizontal","name:'RDF',Icon:Network"])assert.ok(construction.includes(pair),pair);
 assert.match(construction,/<Icon className="construction-step-icon" size=\{24\} strokeWidth=\{1\.6\} aria-hidden="true" focusable="false"/);
 assert.match(construction,/<h3>\{name\}<\/h3><p>\{l\[i\]\}<\/p>/);
 assert.match(construction,/i<4&&<Arrow\/>/);
 assert.doesNotMatch(construction,/Icon:Check|Icon:Sparkles/);
});

test('Ornamentos ficam na linha do índice e não reduzem fontes de conteúdo',()=>{
 const css=read('src/styles.css');
 assert.match(css,/\.construction-step-heading\s*\{\s*display: flex; align-items: center; justify-content: space-between;\s*\}/);
 assert.match(css,/\.construction-step-icon\s*\{\s*flex-shrink: 0; color: var\(--teal\);\s*\}/);
 assert.match(css,/\.construction-step h3\s*\{\s*font-size: 28px;/);
 assert.match(css,/\.construction-step p\s*\{\s*font-size: 24px;/);
});
