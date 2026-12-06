import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PDFDocument, StandardFonts, rgb, degrees } from 'pdf-lib';
import { assertUnchanged, GEOMETRY, normalizedText, sha256, sfntTableTags, validateCompiledContent, validateExtractedText, validatePdfGeometry, validatePrintFonts, validateRasterAnchors, validateRasterPages } from '../scripts/export-pdf.mjs';

const fixtureSlides = [{ id: 1, title: 'First fixture page' }, { id: 2, title: 'Second fixture page' }];
async function fixture({ omitLast = false, wrongSecondSize = false, rotateSecond = false, rasterOnlySecond = false } = {}) {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  for (const slide of fixtureSlides.slice(0, omitLast ? 1 : 2)) {
    const page = pdf.addPage(wrongSecondSize && slide.id === 2 ? [842, 595] : [960, 540]);
    if (rotateSecond && slide.id === 2) page.setRotation(degrees(90));
    if (!(rasterOnlySecond && slide.id === 2)) page.drawText(`${slide.title}: native text sufficient for per-page extraction.`, { x: 40, y: 460, font, size: 24 });
    page.drawRectangle({ x: 40, y: 180, width: 300, height: 160, color: rgb(0.05, 0.46, 0.43) });
  }
  return pdf.save();
}

test('R09: MediaBox and native/vector content checked on every PDF page', async () => {
  const result = await validatePdfGeometry(await fixture(), 2);
  assert.equal(result.length, 2);
  assert.ok(result.every(page => page.media_box.width === 960 && page.media_box.height === 540 && page.text_objects > 0 && page.vector_path_operators > 0));
});
test('R09: native/vector content inside invoked Form XObjects is inspected', async () => {
  const source = await PDFDocument.load(await fixture());
  const target = await PDFDocument.create();
  for (const sourcePage of source.getPages()) {
    const form = await target.embedPage(sourcePage);
    target.addPage([960, 540]).drawPage(form);
  }
  const result = await validatePdfGeometry(await target.save(), 2);
  assert.ok(result.every(page => page.text_objects > 0 && page.vector_path_operators > 0));
});
test('R09 discriminator: dropping a PDF page fails', async () => {
  await assert.rejects(validatePdfGeometry(await fixture({ omitLast: true }), 2), /Uma página PDF/);
});
test('R09 discriminator: changing only the second page to A4 fails', async () => {
  await assert.rejects(validatePdfGeometry(await fixture({ wrongSecondSize: true }), 2), /Página 2: MediaBox/);
});
test('R09 discriminator: unexpected rotation fails', async () => {
  await assert.rejects(validatePdfGeometry(await fixture({ rotateSecond: true }), 2), /Página 2: rotação/);
});
test('R09 discriminator: no native text on the second page fails', async () => {
  await assert.rejects(validatePdfGeometry(await fixture({ rasterOnlySecond: true }), 2), /Página 2: sem objetos de texto/);
});
test('R09: extracted titles remain identifiable across line breaks and accents', () => {
  const slides = [{ id: 1, title: 'Construção e representação' }];
  const result = validateExtractedText('Construção e\nrepresentação: conteúdo nativo suficiente e preservado.\f', slides);
  assert.equal(result[0].title_found, true);
  assert.equal(normalizedText('Condição\nnominal'), 'condicaonominal');
});
test('R09 discriminators: blank, missing or reordered text pages fail', () => {
  const pages = fixtureSlides.map(slide => `${slide.title}: native text sufficient for per-page extraction.`);
  assert.equal(validateExtractedText(`${pages.join('\f')}\f`, fixtureSlides).length, 2);
  assert.throws(() => validateExtractedText(`${pages[0]}\f`, fixtureSlides), /exatamente todas/);
  assert.throws(() => validateExtractedText(`${pages[0]}\f\f`, fixtureSlides), /Página 2: texto nativo/);
  assert.throws(() => validateExtractedText(`${pages.toReversed().join('\f')}\f`, fixtureSlides), /Página 1: título ausente/);
});
test('R09: real pdftotext extracts both independently generated fixture pages', async t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'eniac-pdf-text-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const file = path.join(directory, 'fixture.pdf');
  fs.writeFileSync(file, await fixture());
  const text = execFileSync('pdftotext', ['-layout', '-enc', 'UTF-8', file, '-'], { encoding: 'utf8' });
  assert.equal(validateExtractedText(text, fixtureSlides).length, 2);
});
test('R09: real pdftoppm emits every page at the independent 1600x900 target', async t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'eniac-pdf-raster-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const file = path.join(directory, 'fixture.pdf');
  fs.writeFileSync(file, await fixture());
  execFileSync('pdftoppm', ['-png', '-r', '120', file, path.join(directory, 'slide')]);
  assert.equal(validateRasterPages(directory, 2).length, 2);
  assert.deepEqual(GEOMETRY.raster, [1600, 900]);
  fs.unlinkSync(path.join(directory, 'slide-2.png'));
  assert.throws(() => validateRasterPages(directory, 2), /exatamente todas/);
});
test('R09 discriminators: corrupt PNG dimensions and skipped page indices fail', t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'eniac-pdf-invalid-raster-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const bytes = Buffer.alloc(24);
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]).copy(bytes);
  bytes.writeUInt32BE(1000, 16); bytes.writeUInt32BE(900, 20);
  fs.writeFileSync(path.join(directory, 'slide-1.png'), bytes);
  assert.throws(() => validateRasterPages(directory, 1), /raster 1600×900/);
  fs.renameSync(path.join(directory, 'slide-1.png'), path.join(directory, 'slide-2.png'));
  assert.throws(() => validateRasterPages(directory, 1), /ausentes\/duplicadas/);
});
test('R09/R13: any source change invalidates the snapshot receipt', () => {
  const before = [{ path: 'src/content/deck.json', sha256: sha256('original') }];
  assert.doesNotThrow(() => assertUnchanged(before, structuredClone(before)));
  assert.throws(() => assertUnchanged(before, [{ path: before[0].path, sha256: sha256('altered') }]), /mudaram durante/);
  assert.throws(() => assertUnchanged(before, []), /mudaram durante/);
});
test('R09: committed print fonts bind original sources and contain no variable axes', () => {
  const result = validatePrintFonts();
  assert.equal(result.static_font_count, 24);
  assert.deepEqual(result.source_families, ['Inter', 'JetBrains Mono']);
});
test('R09 discriminator: static TrueType table reader identifies fvar without trusting metadata', () => {
  const fixture = Buffer.alloc(28);
  fixture.writeUInt32BE(0x00010000, 0); fixture.writeUInt16BE(1, 4); fixture.write('fvar', 12, 'ascii');
  assert.deepEqual(sfntTableTags(fixture), ['fvar']);
  assert.throws(() => sfntTableTags(fixture.subarray(0, 20)), /incompleto/);
});
test('R07/R09: export rejects stale script, article, compiler or compiled JSON', t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'eniac-pdf-compiled-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const files = {
    'planejamento/ROTEIRO-MESTRE.md': 'Roteiro fixture original.',
    'scripts/compile-deck.mjs': 'fixture compiler',
    'article.tex': 'fixture article',
    'src/content/deck.json': JSON.stringify(fixtureSlides),
    'src/content/results.json': JSON.stringify({ article_sha256: sha256('fixture article') }),
  };
  for (const [name, bytes] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(directory, name)), { recursive: true });
    fs.writeFileSync(path.join(directory, name), bytes);
  }
  const reference = name => ({ path: name, sha256: sha256(files[name]) });
  const receipt = {
    source: 'planejamento/ROTEIRO-MESTRE.md', source_sha256: sha256(files['planejamento/ROTEIRO-MESTRE.md']),
    compiler: reference('scripts/compile-deck.mjs'), article: reference('article.tex'),
    output_files: [reference('src/content/deck.json'), reference('src/content/results.json')], slides: 2,
  };
  fs.mkdirSync(path.join(directory, 'validacao'));
  fs.writeFileSync(path.join(directory, 'validacao/compilacao-conteudo.json'), JSON.stringify(receipt));
  assert.equal(validateCompiledContent(directory).slides, 2);
  for (const [name, original] of Object.entries(files)) {
    fs.writeFileSync(path.join(directory, name), `${original} changed`);
    assert.throws(() => validateCompiledContent(directory), /mudou|mudaram/);
    fs.writeFileSync(path.join(directory, name), original);
    assert.equal(validateCompiledContent(directory).slides, 2);
  }
});
test('R09 discriminator: shifted/clipped printed frame fails actual pixel anchors', () => {
  const image = { width: 20, height: 20, channels: 3, rgb: Buffer.alloc(20 * 20 * 3, 255) };
  const anchors = { header_rule: { x: 5, y: 5, rgb: [15, 118, 110] }, footer_rule: { x: 5, y: 17, rgb: [203, 213, 225] } };
  const paint = (x, y, rgb) => rgb.forEach((value, index) => { image.rgb[(y * image.width + x) * 3 + index] = value; });
  paint(5, 5, anchors.header_rule.rgb); paint(5, 17, anchors.footer_rule.rgb);
  assert.equal(validateRasterAnchors(image, anchors).length, 2);
  paint(5, 5, [255, 255, 255]); paint(5, 10, anchors.header_rule.rgb);
  assert.throws(() => validateRasterAnchors(image, anchors), /header_rule ausente\/deslocada/);
});
