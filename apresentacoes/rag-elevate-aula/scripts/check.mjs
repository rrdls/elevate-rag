import assert from 'node:assert/strict';
import { mkdir, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PDFDocument } from 'pdf-lib';
import { launchBrowser } from './browser.mjs';
import { startServer } from './server.mjs';

const root = new URL('../', import.meta.url);
const screenshots = process.env.RAG_ELEVATE_SCREENSHOTS;
const browser = await launchBrowser();
const server = await startServer();
const errors = [];
const geometries = [];
const viewport = { width: 1664, height: 1088 };

async function configure(page) {
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', res => { if (!res.ok() && res.status() !== 304) errors.push(`${res.status()} ${res.url()}`); });
  await page.route('**/*', route => {
    if (route.request().url().startsWith(server.url + '/')) return route.continue();
    errors.push(`Recurso externo: ${route.request().url()}`);
    return route.abort();
  });
}

async function inspect(locator, id, mode) {
  const out = await locator.evaluate(el => {
    const slide = el.getBoundingClientRect();
    const footer = el.querySelector('footer').getBoundingClientRect();
    return [...el.querySelectorAll('h1, h2, h3, p, pre, th, td, strong, img, svg, .module-opening li, .lab-caption, .lab-checkbox, .lab-range, .quiz-print, .study-track, .retrieval-scroll, .study-card, .study-rows')]
      .filter(node => !node.closest('.chunk-results,.retrieval-scroll'))
      .map(node => ({ text: node.textContent.trim().slice(0, 105), rect: node.getBoundingClientRect(), isFooter: node.closest('footer') !== null }))
      .filter(({ rect, isFooter }) => rect.width > 0 && rect.height > 0 &&
        (rect.left < slide.left - 1 || rect.right > slide.right + 1 || rect.top < slide.top - 1 ||
          rect.bottom > (isFooter ? slide.bottom : footer.top) + 1))
      .map(({ text, rect }) => ({ text, bottom: Math.round(rect.bottom - slide.top), right: Math.round(rect.right - slide.left) }));
  });
  if (out.length) geometries.push({ id, mode, out });
}

try {
  const page = await browser.newPage({ viewport });
  await configure(page);
  await page.goto(server.url + '/');
  await page.evaluate(() => document.fonts.ready);
  const slides = await page.locator('[data-slide]').evaluateAll(nodes => nodes.map(node => ({
    id: Number(node.dataset.slide), kind: node.dataset.kind, module: Number(node.dataset.module),
    section: node.dataset.section, refs: node.dataset.sourceBlocks, title: node.querySelector('h1').textContent.trim(),
  })));
  assert.deepEqual(slides.filter(s => s.kind === 'divider').map(s => s.module), [1, 2, 3, 4]);
  assert.ok(slides.every((s, i) => s.id === i + 1 && s.title && (!s.module || s.kind === 'divider' || (s.refs && s.section))));
  if (screenshots) await mkdir(screenshots, { recursive: true });

  async function go(slide) {
    await page.evaluate(id => { location.hash = 'slide=' + id; }, slide.id);
    const current = page.locator(`.current [data-slide="${slide.id}"]`);
    await current.waitFor();
    return current;
  }
  const byKind = name => slides.find(slide => slide.kind === name);
  for (const slide of slides) {
    const current = await go(slide);
    assert.equal(await current.locator('h1').count(), 1);
    if (slide.module) {
      assert.match(await current.locator('.slide-header').textContent(), new RegExp(`Módulo 0${slide.module}`));
    }
    await current.locator('img').evaluateAll(images => Promise.all(images.map(image => image.decode())));
    await inspect(current, slide.id, 'tela');
    if (screenshots) {
      await current.screenshot({ path: join(screenshots, `slide-${String(slide.id).padStart(3, '0')}.png`) });
    }
  }

  await page.keyboard.press('Home');
  await page.locator('.current [data-slide="1"]').waitFor();
  await page.keyboard.press('ArrowRight');
  await page.locator('.current [data-slide="2"]').waitFor();
  assert.equal(await page.getByRole('link', { name: 'linkedin.com/in/rrdls' }).getAttribute('href'), 'https://www.linkedin.com/in/rrdls/');
  await page.keyboard.press('n');
  assert.ok((await page.getByLabel('Notas do apresentador').locator('p').first().textContent()).trim());
  assert.equal((await page.goto(server.url + '/?roteiro=1')).status(), 200);
  const noteArticles = page.locator('.script-page article');
  await noteArticles.first().waitFor();
  assert.equal(await noteArticles.count(), slides.filter(slide => slide.module).length);
  assert.equal((await page.request.get(server.url + '/roteiro/modulo-1.md')).status(), 200);
  await page.goto(server.url + '/#slide=2');
  await page.locator('.current [data-slide="2"]').waitFor();
  await page.keyboard.press('g');
  await page.getByRole('button', { name: 'Módulo 3 · Indexação' }).click();
  await page.locator('.current [data-kind="divider"][data-module="3"]').waitFor();
  await page.keyboard.press('End');
  await page.locator(`.current [data-slide="${slides.length}"]`).waitFor();

  let current = await go(byKind('grounding'));
  assert.match(await current.locator('.lab-live .grounding-grid').textContent(), /Sem apoio documental/);
  await current.getByRole('button', { name: 'Com contexto' }).click();
  assert.match(await current.locator('.lab-live .grounding-grid').textContent(), /5 segundos/);
  current = await go(byKind('cost'));
  assert.match(await current.locator('.lab-stats').textContent(), /6\.000.*120.*5\.880.*98,0%/);
  const position = page.locator('.current article');
  const middle = slides.find(s => s.title === 'Lost in the Middle');
  await go(middle);
  await position.getByRole('button', {name: 'Fim', exact: true}).click();
  assert.equal(await position.locator('.position-line span.evidence-chunk').textContent(), 'Evidência');
  assert.equal(await position.locator('.position-line span').last().getAttribute('class'), 'evidence-chunk');
  current = await go(byKind('query'));
  await current.getByRole('button', { name: 'Resposta', exact: true }).click();
  assert.match(await current.locator('.query-stage').textContent(), /payment-001.*Timeout.*payment-002.*Retry/);
  await current.getByRole('button', { name: 'Reiniciar', exact: true }).click();
  assert.match(await current.locator('.query-stage').textContent(), /1 · Consulta/);
  current = await go(byKind('chunk'));
  assert.equal(await current.locator('.chunk-results > div').count(), 4);
  assert.match(await current.locator('.lab-caption').textContent(), /34 na origem.*43 palavras/);
  await current.getByLabel('Sobreposição').focus();
  await page.keyboard.press('Home');
  assert.match(await current.locator('.lab-caption').textContent(), /34 palavras ao somar/);
  await current.getByRole('button', { name: 'Restaurar parâmetros' }).click();
  assert.match(await current.locator('.lab-caption').textContent(), /43 palavras/);
  const storageSlide = slides.find(s => s.title === 'Quanto espaço os vetores ocupam?');
  current = await go(storageSlide);
  assert.match(await current.locator('.study-metric').allTextContents().then(a => a.join(' ')), /6 KiB.*6,144 GB/);
  await current.getByLabel('Dimensionalidade').selectOption('384');
  assert.match(await current.locator('.study-metric').allTextContents().then(a => a.join(' ')), /1,5 KiB.*1,536 GB/);
  current = await go(byKind('vector'));
  assert.match(await current.locator('.vector-stats').textContent(), /0,819.*0,601.*0,819/);
  await current.getByRole('checkbox', { name: 'Normalizar vetores' }).check();
  await current.getByLabel('Ângulo entre os vetores').focus();
  await page.keyboard.press('End');
  assert.match(await current.locator('.vector-stats').textContent(), /-1,000.*2,000.*-1,000/);
  current = await go(slides.find(s => s.title === 'Laboratório de BM25 · um termo'));
  assert.match(await current.locator('.bm25-stats').textContent(), /2,520.*1,571.*3,961/);
  await current.getByLabel('Frequência no documento').focus();
  await page.keyboard.press('Home');
  assert.match(await current.locator('.bm25-stats').textContent(), /BM250,000/);
  current = await go(byKind('bm25'));
  assert.match(await current.locator('.bm-ranking').textContent(), /D5.*PAY-042/);
  await current.getByRole('textbox', { name: 'Consulta' }).fill('PAY-043');
  assert.match(await current.locator('.bm-ranking').textContent(), /D6.*PAY-043/);
  current = await go(byKind('topk'));
  assert.match(await current.locator('.lab-stat').first().textContent(), /1\.500 tokens/);
  assert.match(await current.locator('.budget-status').textContent(), /10\.500 tokens restantes/);
  await current.getByLabel('Tokens por trecho').focus();
  await page.keyboard.press('End');
  await current.getByLabel('Top-K · limite de trechos').focus();
  await page.keyboard.press('End');
  assert.match(await current.locator('.budget-status').textContent(), /Excede o orçamento em 28\.000 tokens/);
  await current.getByLabel('Tokens por trecho').focus();
  await page.keyboard.press('Home');
  await current.getByLabel('Top-K · limite de trechos').focus();
  await page.keyboard.press('Home');
  assert.match(await current.locator('.lab-stat').first().textContent(), /100 tokens/);
  current = await go(byKind('retrieval'));
  assert.match(await current.locator('.retrieval-summary').textContent(), /3\/3/);
  assert.deepEqual(await current.locator('.retrieval-hit > code').allTextContents(), ['1º · D1', '2º · D3', '3º · D2']);
  await current.getByLabel('Top-K').focus();
  await page.keyboard.press('End');
  assert.equal(await current.locator('.retrieval-hit').count(), 6);
  await inspect(current, byKind('retrieval').id, 'tela · 5 resultados');
  await current.getByRole('button', { name: 'Reiniciar laboratório' }).click();
  assert.equal(await current.locator('.retrieval-hit').count(), 3);
  await current.getByRole('button', { name: 'Lexical' }).click();
  await current.getByRole('checkbox', { name: 'Somente versão 2.1' }).uncheck();
  assert.match(await current.locator('.retrieval-hit').nth(1).textContent(), /D7/);
  await current.getByLabel('Consulta', { exact: true }).selectOption('1');
  await current.getByLabel('Top-K', { exact: true }).focus();
  await page.keyboard.press('Home');
  assert.match(await current.locator('.retrieval-hit').first().textContent(), /D5.*12,50/);
  await current.getByRole('button', { name: 'Densa', exact: true }).click();
  assert.match(await current.locator('.retrieval-hit').first().textContent(), /D6.*0,94/);
  const quizSlides = slides.filter(s => /^Desafio de arquitetura$|^Teste de/.test(s.title));
  assert.equal(quizSlides.length, 3);
  for (const quiz of quizSlides) {
    current = await go(quiz);
    await current.locator('.quiz-options button').first().click();
    assert.match(await current.locator('.quiz-progress').textContent(), /1\/\d respondidas/);
    await current.getByRole('button', {name: 'Ver respostas'}).click();
    assert.ok((await current.locator('.quiz-feedback').textContent()).trim());
    await current.getByRole('button', {name: 'Próxima', exact:true}).click();
    assert.match(await current.locator('.quiz-progress').textContent(), /Questão 2/);
  }
  await page.close();

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await configure(mobile);
  await mobile.goto(server.url + '/#slide=2');
  await mobile.locator('.current [data-slide="2"]').waitFor();
  assert.ok(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await mobile.close();

  const print = await browser.newPage({ viewport });
  await configure(print);
  await print.emulateMedia({ media: 'print' });
  await print.goto(server.url + '/?print=1');
  await print.locator(`[data-slide="${slides.length}"]`).waitFor();
  await print.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(image => image.decode()));
  });
  assert.equal(await print.locator('[data-slide]:visible').count(), slides.length);
  assert.equal(await print.locator('.no-print:visible').count(), 0);
  for (const slide of slides) await inspect(print.locator(`[data-slide="${slide.id}"]`), slide.id, 'impressão');
  assert.deepEqual(errors, []);
  assert.deepEqual(geometries, []);

  const exporting = process.argv.includes('--pdf');
  const destination = exporting ? new URL('entrega/rag-elevate-aula.pdf', root) : join(await mkdtemp(join(tmpdir(), 'rag-elevate-pdf-')), 'check.pdf');
  if (exporting) await mkdir(new URL('entrega/', root), { recursive: true });
  const pdf = await print.pdf({ path: destination instanceof URL ? destination.pathname : destination, printBackground: true, preferCSSPageSize: true });
  const doc = await PDFDocument.load(pdf);
  assert.equal(doc.getPageCount(), slides.length);
  assert.ok(doc.getPages().every(p => p.getWidth() === 960 && p.getHeight() === 540));
  console.log(`${slides.length} slides · 4 módulos · 14 atividades interativas · ${slides.length} páginas 16:9 · Chromium ${browser.version()}`);
  if (exporting) console.log(destination.pathname);
} finally {
  await browser.close();
  await server.close();
}
