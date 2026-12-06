import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { CRITERIA, PROJECT, assertImageIdentity, imageHashesOf, mergeVisualJudgments, parseFinalMarkdown } from './integrar-pareceres-visuais-v2.mjs';

test('Markdown: preserve all 20 literal reasons and fail closed on removed/duplicated or non-PASS judgments', () => {
  const markdown = fs.readFileSync(`${PROJECT}/planejamento/revisao-pdf-41-45-v1.md`, 'utf8');
  const parsed = parseFinalMarkdown(markdown);
  assert.equal(parsed.judgments.length, 20);
  for (const judgment of parsed.judgments) {
    assert.ok(markdown.includes(`PASS: ${judgment.reason}`));
    assert.equal(judgment.status, 'PASS');
    assert.ok(judgment.source_locator.includes(judgment.criterion));
  }
  assert.equal(parsed.images.size, 5);
  assert.throws(() => parseFinalMarkdown(markdown.replace('PASS: título em uma linha', 'FAIL: título em uma linha')), /sem PASS literal/);
  const firstRow = markdown.split('\n').find(line => line.startsWith('| 41 | PASS:'));
  assert.throws(() => parseFinalMarkdown(markdown.replace(firstRow, '')), /exatamente os 20 pares/);
  assert.throws(() => parseFinalMarkdown(`${markdown}\n${firstRow}\n`), /exatamente os 20 pares/);
  assert.throws(() => parseFinalMarkdown(markdown.replace(/`[a-f0-9]{64}` \| `[a-f0-9]{64}`/, '`invalid` | `invalid`')), /Hash Markdown inválido/);
});

test('Hash discriminator: an identical ID/text never compensates for a different actual PNG hash', () => {
  const judgment = { unit: 'S022', criterion: 'T01', evidence: [
    { path: '/tmp/historico/browser/slide-22.png', sha256: 'a'.repeat(64) },
    { path: '/tmp/historico/pdf/slide-22.png', sha256: 'b'.repeat(64) },
  ] };
  const hashes = imageHashesOf(judgment, 22);
  assertImageIdentity(hashes, { browser: 'a'.repeat(64), pdf: 'b'.repeat(64) }, 'matched fixture');
  assert.throws(() => assertImageIdentity(hashes, { browser: 'a'.repeat(64), pdf: 'c'.repeat(64) }, 'same ID'), /não transferir por ID/);
  const duplicate = structuredClone(judgment); duplicate.evidence.push({ ...duplicate.evidence[0] });
  assert.throws(() => imageHashesOf(duplicate, 22), /prova PNG inequívoca/);
  assert.throws(() => imageHashesOf(judgment, 23), /prova PNG inequívoca/);
});

test('Merge: exactly 180 already-declared pairs change; the other 365 stay byte-for-byte UNKNOWN', () => {
  const catalog = ['T01', 'T02', 'T03', 'V01', 'V02', 'V03', 'V04', 'V05', 'C01', 'C02', 'C03', 'C04'];
  const judgments = [];
  for (let id = 1; id <= 45; id++) for (const criterion of catalog) judgments.push({ unit: `S${String(id).padStart(3, '0')}`, criterion, status: 'UNKNOWN', reason: '', evidence: [], na_condition: null });
  for (let index = 1; index <= 5; index++) judgments.push({ unit: 'deck', criterion: `G0${index}`, status: 'UNKNOWN', reason: '', evidence: [], na_condition: null });
  const original = { schema_version: 1, inventory_sha256: 'i', catalog_sha256: 'c', judgments };
  const imported = judgments.filter(judgment => CRITERIA.includes(judgment.criterion)).map(judgment => ({ ...judgment, status: 'PASS', reason: `Razão existente da fixture ${judgment.unit}/${judgment.criterion}.`, evidence: [{ path: '/durable/fixture.png', sha256: 'a'.repeat(64), locator: 'existing fixture evidence' }] }));
  const result = mergeVisualJudgments(original, imported);
  assert.equal(result.judgments.filter(judgment => judgment.status === 'PASS').length, 180);
  assert.equal(result.judgments.filter(judgment => judgment.status === 'UNKNOWN').length, 365);
  for (const [index, judgment] of judgments.entries()) if (!CRITERIA.includes(judgment.criterion)) assert.deepEqual(result.judgments[index], judgment);
  assert.ok(original.judgments.every(judgment => judgment.status === 'UNKNOWN'), 'Não mutar o registro de entrada.');
  assert.throws(() => mergeVisualJudgments(original, imported.slice(1)), /Cobertura visual/);
  assert.throws(() => mergeVisualJudgments(original, [...imported, imported[0]]), /Cobertura visual/);
  const wrongScope = structuredClone(imported); wrongScope[0].criterion = 'T03';
  assert.throws(() => mergeVisualJudgments(original, wrongScope), /Cobertura visual/);
  const nonPass = structuredClone(imported); nonPass[0].status = 'FAIL';
  assert.throws(() => mergeVisualJudgments(original, nonPass), /Não converter estado/);
  const concurrent = structuredClone(original); concurrent.judgments.find(judgment => judgment.criterion === 'T03').status = 'PASS';
  assert.throws(() => mergeVisualJudgments(concurrent, imported), /registro inicial/);
});
