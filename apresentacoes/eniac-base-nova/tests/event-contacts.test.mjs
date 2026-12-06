import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read=file=>fs.readFileSync(new URL(`../${file}`,import.meta.url),'utf8');
const slides=JSON.parse(read('src/content/deck.json'));
const links=JSON.parse(read('src/content/presentation-links.json'));

test('As duas capas compartilham composição sem o fluxo visual removido pelo autor',()=>{
 const source=read('src/SlideView.tsx');
 const cover=source.slice(source.indexOf("if (slide.kind === 'cover')"), source.indexOf("if (slide.kind === 'profile')"));
 assert.ok(cover.includes('cover-title'));
 assert.ok(cover.includes('cover-authors'));
 assert.ok(cover.includes('cover-logos'));
 assert.ok(cover.includes('cover-event'));
 assert.match(cover, /className="cover-ufsc"><img[^>]+ufsc\.svg[^>]+\/><span>UFSC<\/span>/);
 assert.doesNotMatch(cover,/cover-motif|DocumentIllustration|GraphMotif|LLM \+ grafo|Serviços SINAPI/);
});

test('Ajuste PUC: marca oficial ampliada sem alterar arquivo, afiliação ou outras marcas',()=>{
 const source=read('src/SlideView.tsx');
 assert.match(source,/className="cover-uc" src="\.\/assets\/uc-chile\.jpg" alt="Pontificia Universidad Católica de Chile"/);
 assert.match(read('src/styles.css'),/\.cover-logos img\.cover-uc \{ width: 164px; height: 112px; \}/);
 assert.match(read('eniac-12min.html'),/<body class="eniac-deck">/);
 assert.doesNotMatch(read('index.html'),/eniac-deck/);
 assert.match(read('src/styles.css'),/\.eniac-deck \.cover-logos img\.cover-uc \{ width: 184px; height: 126px; \}/);
 assert.match(read('src/styles.css'),/\.cover-logos img \{ object-fit: contain; \}/);
});

test('Capa reaparece imediatamente antes das referências, com os mesmos dados visíveis',()=>{
 const covers=slides.filter(s=>s.kind==='cover');
 assert.equal(covers.length,2);
 assert.equal(covers[1].id,50);
 assert.deepEqual(covers.map(({title,accent,lines})=>({title,accent,lines}))[0],
                  covers.map(({title,accent,lines})=>({title,accent,lines}))[1]);
 assert.equal(slides[50].kind,'references');
 assert.equal(slides[49].kind,'cover');
});

test('Contato é o informado pelo autor e repositório é o declarado no artigo, não o remoto privado',()=>{
 assert.equal(links.linkedin,'https://www.linkedin.com/in/rrdls/');
 assert.equal(links.repository,'https://github.com/rrdls/sinapi-kg-entity-linking');
 const article=fs.readFileSync(new URL('../../../artefatos-artigo/template-latex/sbc-template.tex',import.meta.url),'utf8');
 assert.ok(article.includes(`\\url{${links.repository}}`));
 assert.ok(slides[1].lines.some(line=>line.includes(links.linkedin)));
 assert.ok(slides.find(slide=>slide.kind==='closing').lines.some(line=>line.includes(links.repository)));
});

test('Identificação do evento e QR usam recursos locais existentes, sem serviço remoto em runtime',()=>{
 assert.equal(links.event.name,'Encontro Nacional de Inteligência Artificial e Computacional');
 for(const relative of [links.event.host_logo,links.repository_qr]){
  assert.match(relative,/^\.\/assets\//);
  assert.ok(fs.statSync(new URL(`../public/${relative.slice(2)}`,import.meta.url)).size>100);
 }
 assert.ok(slides[0].lines.some(line=>line.includes(links.event.name)));
});
