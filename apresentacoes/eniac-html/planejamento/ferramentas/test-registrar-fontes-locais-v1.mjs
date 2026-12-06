import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { inspectLocalResources, mergeT03 } from './registrar-fontes-locais-v1.mjs';
const browser = JSON.parse(fs.readFileSync(new URL('../../validacao/navegador.json', import.meta.url)));
const comparison = JSON.parse(fs.readFileSync(new URL('../../validacao/comparacao-screen-print.json', import.meta.url)));

test('T03: os recibos atuais demonstram as 46 telas e 2538 nós screen/print', () => {
  const pages = inspectLocalResources(browser, comparison, 46);
  assert.equal(pages.length, 46);
  assert.equal(pages.reduce((sum, page) => sum + page.media.screen.visible_text_nodes + page.media.print.visible_text_nodes, 0), 2538);
  assert.ok(pages[0].images.some(image => image.src === './assets/bracis-2026.png'));
  assert.ok(pages[40].images.some(image => image.src === './assets/repositorio-qr.svg'));
  assert.ok(pages[41].images.some(image => image.src === './assets/bracis-2026.png'));
  assert.throws(() => inspectLocalResources(browser, comparison));
});
test('T03: recurso externo, imagem ausente, fallback ou papel incorreto bloqueiam', () => {
  const external = structuredClone(browser); external.external.push('https://cdn.invalid/font');
  assert.throws(() => inspectLocalResources(external, comparison, 46));
  const missing = structuredClone(browser); missing.slides[0].images[0].loaded = false;
  assert.throws(() => inspectLocalResources(missing, comparison, 46));
  const fallback = structuredClone(comparison); fallback.slides[0].screen_fonts[0].fonts[0].isCustomFont = false;
  assert.throws(() => inspectLocalResources(browser, fallback, 46), /Fallback/);
  const role = structuredClone(comparison);
  const mono = role.slides[5].screen_fonts.find(record => record.fonts.some(font => font.familyName === 'JetBrains Mono'));
  mono.fonts[0].familyName = 'Inter Variable'; // Both allowed; the wrong role still fails.
  assert.throws(() => inspectLocalResources(browser, role, 46), /Papel CSS não corresponde/);
  const noProof = structuredClone(comparison); noProof.slides[0].screen_fonts.shift();
  assert.throws(() => inspectLocalResources(browser, noProof, 46), /Sem prova CDP/);
});

test('T03: contrato explícito inclui a última página e recusa omissão/duplicação em qualquer mídia', () => {
  for (const medium of ['screen','print']) {
    const missing = structuredClone(comparison); missing.slides[45][`${medium}_fonts`].shift();
    assert.throws(() => inspectLocalResources(browser, missing, 46), /Sem prova CDP/);
    const duplicate = structuredClone(comparison); duplicate.slides[45][`${medium}_fonts`].push(duplicate.slides[45][`${medium}_fonts`][0]);
    assert.throws(() => inspectLocalResources(browser, duplicate, 46), /IDs CDP duplicados/);
  }
  const short = structuredClone(browser); short.slides.pop();
  assert.throws(() => inspectLocalResources(short, comparison, 46));
  const judgments = Array.from({length:46},(_,i)=>({unit:`S${String(i+1).padStart(3,'0')}`,criterion:'T03',status:'UNKNOWN',reason:'',evidence:[]}));
  const other = {unit:'S015',criterion:'V05',status:'PASS',reason:'Novo exame independente de T03',evidence:['unchanged']};
  const incoming = judgments.map(j=>({...j,status:'PASS',reason:`Recurso local ${j.unit}`,evidence:['proof']}));
  const result = mergeT03({judgments:[...judgments,other]},incoming,46);
  assert.deepEqual(result.judgments.at(-1),other);
  assert.equal(result.judgments.filter(j=>j.criterion==='T03'&&j.status==='PASS').length,46);
  assert.throws(()=>mergeT03({judgments},incoming.slice(1),46));
  assert.throws(()=>mergeT03({judgments},incoming));
});
test('T03: somente os 45 pares alvo mudam, sem substituir parecer concorrente', () => {
  const judgments = Array.from({ length: 45 }, (_, i) => ({ unit: `S${String(i + 1).padStart(3, '0')}`, criterion: 'T03', status: 'UNKNOWN', reason: '', evidence: [] }));
  const other = { unit: 'S001', criterion: 'V03', status: 'FAIL', reason: 'Contraste a reparar', evidence: ['existing'] };
  const review = { judgments: [...judgments, other] };
  const incoming = judgments.map(item => ({ ...item, status: 'PASS', reason: `Inspeção ${item.unit}`, evidence: ['proof'] }));
  const result = mergeT03(review, incoming);
  assert.deepEqual(result.judgments.at(-1), other);
  assert.equal(review.judgments[0].status, 'UNKNOWN');
  const concurrent = structuredClone(review); concurrent.judgments[0].status = 'FAIL';
  assert.throws(() => mergeT03(concurrent, incoming));
  assert.throws(() => mergeT03(review, incoming.slice(1)));
  assert.throws(() => mergeT03(review, [...incoming.slice(1), incoming[1]]));
});
