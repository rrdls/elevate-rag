import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { pdfSlides, pdfPageMap } from '../src/pdf-visibility.mjs';
import { launchBrowser } from '../scripts/browser.mjs';
import { validatePdfGeometry, validateExtractedText, validateRasterPages } from '../scripts/export-pdf.mjs';

const slides = [
  { id: 1, title: 'First fixture visible slide' },
  { id: 2, title: 'Second fixture omitted slide', hiddenInPdf: true },
  { id: 3, title: 'Third fixture visible slide', hiddenInPdf: false },
];

test('PDF visibility: explicit flags, stable web IDs and page mapping, without mutating the deck', () => {
  const original = structuredClone(slides);
  assert.deepEqual(pdfSlides(slides).map(slide => slide.id), [1, 3]);
  assert.deepEqual(pdfPageMap(slides), [
    { id: 1, title: slides[0].title, hidden_in_pdf: false, pdf_page: 1 },
    { id: 2, title: slides[1].title, hidden_in_pdf: true, pdf_page: null },
    { id: 3, title: slides[2].title, hidden_in_pdf: false, pdf_page: 2 },
  ]);
  assert.deepEqual(slides, original);
  assert.equal(pdfSlides([{ hiddenInPdf: 'true' }, {}, { hiddenInPdf: true }]).length, 2, 'Only boolean true hides a slide.');
  assert.deepEqual(pdfSlides(slides.toReversed()).map(slide => slide.id), [3, 1], 'Selection follows deck order, not numerical ID ranges.');
  assert.equal(pdfSlides(slides.map(({ hiddenInPdf, ...slide }) => slide)).length, 3, 'Decks without flags, including the full presentation, retain every slide.');
});

test('PDF visibility: current hidden slide stays on web, query print and browser PDF exclude it without a blank page', async t => {
  const browser = await launchBrowser();
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  const visibilityCss = fs.readFileSync(new URL('../src/pdf-visibility.css', import.meta.url), 'utf8');
  await page.setContent(`<style>
    body{margin:0}.slide-slot{display:none}.slide-slot.current{display:block}
    .slide{width:1600px;height:900px;box-sizing:border-box;border:2px solid #0f766e;padding:56px;font:30px Arial}
    @page{size:13.333333in 7.5in;margin:0}
    @media print{.slide-slot{display:block!important;width:1280px;height:720px;break-after:page}.slide{zoom:.8}.no-print{display:none!important}}
    ${visibilityCss}
    </style><main class="stage">${slides.map(slide => `<div class="slide-slot ${slide.id === 2 ? 'current' : ''}" data-hidden-in-pdf="${slide.hiddenInPdf === true}" data-last-pdf-slide="${slide.id === 3}"><article class="slide" data-slide="${slide.id}"><h1>${slide.title}</h1><p>Native content is preserved on the visible fixture page.</p>${slide.hiddenInPdf ? '<span class="no-print">Oculto no PDF</span>' : ''}</article></div>`).join('')}</main>`);
  assert.equal(await page.locator('[data-slide="2"]').isVisible(), true);
  await page.evaluate(() => document.body.classList.add('print-view'));
  assert.equal(await page.locator('[data-slide="2"]').isVisible(), false, 'The print-query view uses the same explicit flag.');
  await page.evaluate(() => document.body.classList.remove('print-view'));
  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('[data-slide="2"]').isVisible(), false);
  assert.equal(await page.locator('[data-slide="1"]').isVisible(), true);
  assert.equal(await page.locator('[data-slide="3"]').isVisible(), true);
  const bytes = await page.pdf({ preferCSSPageSize: true, printBackground: true });
  assert.equal((await validatePdfGeometry(bytes, 2)).length, 2);
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'eniac-pdf-visibility-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const pdf = path.join(directory, 'fixture.pdf');
  fs.writeFileSync(pdf, bytes);
  const text = execFileSync('pdftotext', ['-layout', pdf, '-'], { encoding: 'utf8' });
  assert.deepEqual(validateExtractedText(text, pdfSlides(slides)).map(slide => slide.id), [1, 3]);
  assert.doesNotMatch(text, /Second fixture|Oculto no PDF/);
  await page.evaluate(() => {
    document.querySelector('[data-slide="3"]').parentElement.dataset.hiddenInPdf = 'true';
    document.querySelector('[data-slide="3"]').parentElement.dataset.lastPdfSlide = 'false';
    document.querySelector('[data-slide="1"]').parentElement.dataset.lastPdfSlide = 'true';
  });
  assert.equal((await validatePdfGeometry(await page.pdf({ preferCSSPageSize: true, printBackground: true }), 1)).length, 1, 'Hiding the final slide must not leave a trailing blank page.');
});

test('PDF visibility: raster IDs track the web slide, not the sequential PDF page', t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'eniac-pdf-raster-ids-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const png = Buffer.alloc(24);
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]).copy(png);
  png.writeUInt32BE(1600, 16); png.writeUInt32BE(900, 20);
  for (const id of ['01', '03']) fs.writeFileSync(path.join(directory, `slide-${id}.png`), png);
  const rasters = validateRasterPages(directory, 2, [1, 3]);
  assert.deepEqual(rasters.map(item => [item.page, item.id]), [[1, 1], [2, 3]]);
  assert.throws(() => validateRasterPages(directory, 2), /ausentes\/duplicadas/);
});
