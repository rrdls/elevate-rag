import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { inflateSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { PDFDocument, PDFArray, PDFRawStream, PDFDict, PDFName, decodePDFRawStream } from 'pdf-lib';
import { startServer } from './server.mjs';
import { launchBrowser } from './browser.mjs';
import { pdfSlides, pdfPageMap } from '../src/pdf-visibility.mjs';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const GEOMETRY = Object.freeze({ logical: [1600, 900], printCss: [1280, 720], pdfPoints: [960, 540], raster: [1600, 900] });
const LIMITS = [
  'Exportação técnica DRAFT: não aprova ciência, clareza, legibilidade em projetor ou qualidade estética.',
  'Texto extraído e operadores de desenho comprovam conteúdo PDF não limitado a screenshots integrais; não certificam cada elemento vetorial individualmente.',
  'Screenshots de todas as páginas são fornecidas para inspeção humana; geometria e títulos corretos não provam ausência de colisões ou equivalência visual completa.',
];
export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const hashFile = file => sha256(fs.readFileSync(file));
const relative = file => path.relative(path.join(root, 'validacao'), file);
const reference = file => ({ path: relative(file), sha256: hashFile(file) });

function listFiles(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? listFiles(file) : entry.isFile() ? [file] : [];
  }).sort();
}

export function snapshotSources(base = root) {
  const direct = ['index.html', 'eniac-12min.html', 'compacta/roteiro.json', 'compacta/deck.json', 'compacta/motivacao.json', 'compacta/relacionados.json', 'package.json', 'package-lock.json', 'tsconfig.json', 'vite.config.ts', 'planejamento/ROTEIRO-MESTRE.md', 'validacao/compilacao-conteudo.json'];
  const compilationPath = path.join(base, 'validacao/compilacao-conteudo.json');
  if (fs.existsSync(compilationPath)) {
    const compilation = JSON.parse(fs.readFileSync(compilationPath, 'utf8'));
    if (compilation.article?.path) direct.push(compilation.article.path);
  }
  return [...direct.map(name => path.join(base, name)), ...listFiles(path.join(base, 'src')), ...listFiles(path.join(base, 'public')), ...listFiles(path.join(base, 'scripts'))]
    .filter(file => fs.existsSync(file))
    .sort()
    .map(file => ({ path: path.relative(base, file), sha256: hashFile(file) }));
}

export function validateCompiledContent(base = root) {
  const receiptPath = path.join(base, 'validacao/compilacao-conteudo.json');
  const receipt = JSON.parse(fs.readFileSync(receiptPath, 'utf8'));
  assert.equal(receipt.source, 'planejamento/ROTEIRO-MESTRE.md', 'Compilação deve apontar para o roteiro mestre vigente.');
  assert.equal(hashFile(path.join(base, receipt.source)), receipt.source_sha256, 'Roteiro mudou após compilação: recompilar conteúdo antes de exportar.');
  for (const [label, record] of [['compilador', receipt.compiler], ['artigo', receipt.article]]) {
    assert.ok(record?.path && record?.sha256, `Compilação sem vínculo do ${label}.`);
    assert.equal(hashFile(path.join(base, record.path)), record.sha256, `${label} mudou após compilação.`);
  }
  assert.deepEqual(receipt.output_files?.map(record => record.path).sort(), ['src/content/deck.json', 'src/content/results.json'], 'Recibo deve vincular ambos os JSONs compilados.');
  for (const record of receipt.output_files) assert.equal(hashFile(path.join(base, record.path)), record.sha256, `Conteúdo compilado mudou: ${record.path}`);
  const slides = JSON.parse(fs.readFileSync(path.join(base, 'src/content/deck.json'), 'utf8'));
  const results = JSON.parse(fs.readFileSync(path.join(base, 'src/content/results.json'), 'utf8'));
  assert.equal(slides.length, receipt.slides, 'Contagem do recibo compilado diverge do deck.');
  assert.equal(results.article_sha256, receipt.article.sha256, 'Resultados devem permanecer vinculados ao mesmo artigo.');
  return { ...reference(receiptPath), source_sha256: receipt.source_sha256, article: receipt.article, slides: slides.length };
}

export function assertUnchanged(before, after) {
  assert.deepEqual(after, before, 'Fontes/recursos/scripts mudaram durante a exportação; reconstruir e exportar novamente.');
}

export function sfntTableTags(bytes) {
  assert.ok(bytes.length >= 12 && bytes.readUInt32BE(0) === 0x00010000, 'Fonte deve ser TrueType estática válida.');
  const count = bytes.readUInt16BE(4);
  assert.ok(bytes.length >= 12 + count * 16, 'Diretório de tabelas TrueType incompleto.');
  return Array.from({ length: count }, (_, index) => bytes.toString('ascii', 12 + index * 16, 16 + index * 16));
}

export function validatePrintFonts(base = root) {
  const manifestPath = path.join(base, 'public/assets/fonts/manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.equal(manifest.fonts.length, 24, 'Instâncias locais esperadas: 6 pesos × 4 papéis/subconjuntos.');
  for (const record of [...manifest.fonts, ...manifest.licenses]) {
    assert.equal(hashFile(path.join(base, record.file)), record.sha256, `Fonte/licença adulterada: ${record.file}`);
    assert.equal(hashFile(path.join(base, record.source)), record.source_sha256, `Fonte/licença original mudou: ${record.source}`);
  }
  for (const record of manifest.fonts) {
    assert.ok(!sfntTableTags(fs.readFileSync(path.join(base, record.file))).includes('fvar'), `Fonte ainda variável: ${record.file}`);
  }
  return { ...reference(manifestPath), static_font_count: manifest.fonts.length, source_families: manifest.source_families };
}

export function normalizedText(text) {
  return text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
}

export function validateExtractedText(text, slides) {
  const pages = text.split('\f');
  if (pages.at(-1)?.trim() === '') pages.pop();
  assert.equal(pages.length, slides.length, 'Texto extraído deve abranger exatamente todas as páginas, sem folha em branco.');
  return pages.map((page, index) => {
    const clean = normalizedText(page);
    const title = normalizedText(slides[index].title);
    assert.ok(clean.length > 40, `Página ${index + 1}: texto nativo ausente ou insuficiente.`);
    assert.ok(clean.includes(title), `Página ${index + 1}: título ausente/trocado na extração PDF: ${slides[index].title}`);
    return { id: slides[index].id, title: slides[index].title, characters: page.trim().length, title_found: true, text_sha256: sha256(page) };
  });
}

function contentStreams(page, document) {
  const contents = page.node.Contents();
  const streams = contents instanceof PDFArray
    ? Array.from({ length: contents.size() }, (_, index) => document.context.lookup(contents.get(index)))
    : [contents];
  const chunks = [];
  function visit(stream, resources, ancestors = new Set()) {
    assert.ok(stream instanceof PDFRawStream, 'Fluxo PDF deve ser decodificável.');
    assert.ok(!ancestors.has(stream) && ancestors.size < 32, 'Form XObject cíclico/profundidade excessiva.');
    const parents = new Set(ancestors).add(stream);
    const operators = Buffer.from(decodePDFRawStream(stream).decode()).toString('latin1');
    chunks.push(operators);
    const objects = resources?.lookupMaybe(PDFName.of('XObject'), PDFDict);
    // Chromium can encapsulate the actual slide in nested transparency Forms.
    // Count only invoked Forms, never arbitrary image bytes or unused resources.
    for (const [, name] of operators.matchAll(/\/([^\s/<>\[\](){}%]+)\s+Do\b/g)) {
      const object = objects?.lookup(PDFName.of(name));
      if (object instanceof PDFRawStream && object.dict.lookup(PDFName.of('Subtype')) === PDFName.of('Form')) {
        visit(object, object.dict.lookupMaybe(PDFName.of('Resources'), PDFDict) ?? resources, parents);
      }
    }
  }
  for (const stream of streams) visit(stream, page.node.Resources());
  return chunks.join('\n');
}

export async function validatePdfGeometry(bytes, expectedPages) {
  const pdf = await PDFDocument.load(bytes);
  assert.equal(pdf.getPageCount(), expectedPages, 'Uma página PDF por slide; página a mais/a menos é rejeitada.');
  return pdf.getPages().map((page, index) => {
    const mediaBox = page.getMediaBox();
    assert.ok(Math.abs(mediaBox.width - 960) <= 1 && Math.abs(mediaBox.height - 540) <= 1, `Página ${index + 1}: MediaBox deve ser 960×540 pt.`);
    assert.ok(Math.abs(mediaBox.x) <= 0.01 && Math.abs(mediaBox.y) <= 0.01, `Página ${index + 1}: origem MediaBox inesperada.`);
    assert.equal(page.getRotation().angle, 0, `Página ${index + 1}: rotação inesperada.`);
    const operators = contentStreams(page, pdf);
    const textObjects = (operators.match(/\bBT\b/g) ?? []).length;
    const vectorPaths = (operators.match(/(?:^|\s)(?:m|l|c|re)(?=\s|$)/g) ?? []).length;
    assert.ok(textObjects > 0, `Página ${index + 1}: sem objetos de texto nativo.`);
    assert.ok(vectorPaths > 0, `Página ${index + 1}: sem operadores vetoriais de caminho.`);
    return { page: index + 1, media_box: mediaBox, rotation: 0, text_objects: textObjects, vector_path_operators: vectorPaths };
  });
}

export function validateRasterPages(directory, count, slideIds = Array.from({ length: count }, (_, index) => index + 1)) {
  assert.equal(slideIds.length, count, 'Mapeamento de rasters deve cobrir todas as páginas PDF.');
  const files = fs.readdirSync(directory).filter(name => /^slide-\d+\.png$/.test(name)).sort((a, b) => Number(a.match(/\d+/)[0]) - Number(b.match(/\d+/)[0]));
  assert.equal(files.length, count, 'Rasterização deve conter exatamente todas as páginas do PDF.');
  return files.map((name, index) => {
    assert.equal(Number(name.match(/\d+/)[0]), slideIds[index], 'Rasterização sem páginas ausentes/duplicadas.');
    const file = path.join(directory, name);
    const bytes = fs.readFileSync(file);
    assert.ok(bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])), `PNG inválida: ${name}`);
    const width = bytes.readUInt32BE(16), height = bytes.readUInt32BE(20);
    assert.deepEqual([width, height], GEOMETRY.raster, `Página ${index + 1}: raster 1600×900 esperado.`);
    return { page: index + 1, id: slideIds[index], image: reference(file), width, height };
  });
}

export function decodeRgbPng(bytes) {
  assert.ok(bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])), 'Assinatura PNG inválida.');
  const width = bytes.readUInt32BE(16), height = bytes.readUInt32BE(20);
  const depth = bytes[24], type = bytes[25], interlace = bytes[28];
  assert.ok(depth === 8 && [2, 6].includes(type) && interlace === 0, 'Raster deve ser PNG RGB/RGBA8 sem entrelaçamento.');
  const channels = type === 2 ? 3 : 4, stride = width * channels, chunks = [];
  for (let cursor = 8; cursor + 12 <= bytes.length;) {
    const length = bytes.readUInt32BE(cursor), tag = bytes.toString('ascii', cursor + 4, cursor + 8);
    assert.ok(cursor + 12 + length <= bytes.length, 'Chunk PNG incompleto.');
    if (tag === 'IDAT') chunks.push(bytes.subarray(cursor + 8, cursor + 8 + length));
    cursor += length + 12;
  }
  const raw = inflateSync(Buffer.concat(chunks));
  assert.equal(raw.length, (stride + 1) * height, 'Tamanho de raster PNG inesperado.');
  const rgb = Buffer.alloc(stride * height);
  const paeth = (a, b, c) => {
    const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
    return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
  };
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    assert.ok(filter <= 4, 'Filtro PNG não reconhecido.');
    for (let x = 0; x < stride; x++) {
      const left = x >= channels ? rgb[y * stride + x - channels] : 0;
      const up = y ? rgb[(y - 1) * stride + x] : 0;
      const upperLeft = y && x >= channels ? rgb[(y - 1) * stride + x - channels] : 0;
      const predictor = [0, left, up, Math.floor((left + up) / 2), paeth(left, up, upperLeft)][filter];
      rgb[y * stride + x] = (raw[y * (stride + 1) + 1 + x] + predictor) & 255;
    }
  }
  return { width, height, channels, rgb };
}

export function validateRasterAnchors(image, anchors) {
  const results = [];
  for (const [name, anchor] of Object.entries(anchors)) {
    let found = false;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
      const x = Math.round(anchor.x + dx), y = Math.round(anchor.y + dy);
      if (x < 0 || y < 0 || x >= image.width || y >= image.height) continue;
      const offset = (y * image.width + x) * image.channels;
      if (anchor.rgb.every((color, index) => Math.abs(image.rgb[offset + index] - color) <= 18)) found = true;
    }
    assert.equal(found, true, `Âncora ${name} ausente/deslocada no raster PDF; não aceitar clipping/paginação pelo texto extraído apenas.`);
    results.push({ name, ...anchor, found });
  }
  return results;
}

function command(command, args, options = {}) {
  const result = spawnSync(command, args, { cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, timeout: 180_000, ...options });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, `${command} falhou: ${result.stderr}`);
  return { command, args, stdout: result.stdout, stderr: result.stderr, exit_code: result.status };
}

export async function verifyPdfFile(file, slides, textFile) {
  const pages = await validatePdfGeometry(fs.readFileSync(file), slides.length);
  const extraction = command('pdftotext', ['-layout', '-enc', 'UTF-8', file, textFile]);
  assert.equal(extraction.stderr.trim(), '', 'pdftotext não deve emitir avisos de sintaxe/renderização.');
  const textPages = validateExtractedText(fs.readFileSync(textFile, 'utf8'), slides);
  return { pages: pages.map((page, index) => ({ ...page, ...textPages[index] })), text: reference(textFile), command: extraction };
}

export async function exportPdf({ compact = false } = {}) {
  const validation = path.join(root, 'validacao', compact ? 'compacta' : '');
  const target = path.join(validation, compact ? '31314.pdf' : 'exportacao-draft.pdf');
  const textFile = path.join(validation, compact ? 'eniac-12min.txt' : 'exportacao-draft.txt');
  const reportFile = path.join(validation, 'exportacao-pdf.json');
  const rasterDirectory = path.join(validation, 'pdf-render');
  fs.mkdirSync(validation, { recursive: true });
  const before = snapshotSources();
  const receipt = {
    checked_at: new Date().toISOString(), status: 'RUNNING', mode: 'DRAFT_NOT_SCIENTIFICALLY_APPROVED',
    path_base: path.join(root, 'validacao'),
    geometry: GEOMETRY, source_files: before.map(file => ({ ...file, path: path.join('..', file.path) })),
    external_requests: [], failed_requests: [], page_errors: [], commands: [], limits: LIMITS,
  };
  let server, browser;
  try {
    receipt.compiled_content = validateCompiledContent();
    receipt.print_fonts = validatePrintFonts();
    const build = command('npm', ['run', 'build']);
    receipt.commands.push(build);
    receipt.build_output = build.stdout;
    assertUnchanged(before, snapshotSources());
    receipt.build_files = listFiles(path.join(root, 'dist')).map(reference);
    const slides = JSON.parse(fs.readFileSync(path.join(root, compact ? 'compacta/deck.json' : 'src/content/deck.json'), 'utf8'));
    const expectedSlides = slides.length;
    assert.ok(expectedSlides > 0, 'Deck compilado não pode estar vazio.');
    assert.deepEqual(slides.map(slide => slide.id), Array.from({ length: expectedSlides }, (_, index) => index + 1));
    const visibleSlides = pdfSlides(slides);
    assert.ok(visibleSlides.length > 0, 'Selecionar pelo menos um slide para o PDF.');
    receipt.web_slide_count = expectedSlides;
    receipt.slide_page_map = pdfPageMap(slides);
    receipt.hidden_slide_ids = slides.filter(slide => slide.hiddenInPdf === true).map(slide => slide.id);
    server = await startServer();
    browser = await launchBrowser();
    receipt.browser = browser.version();
    const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
    page.on('pageerror', error => receipt.page_errors.push(error.message));
    page.on('requestfailed', request => receipt.failed_requests.push({ url: request.url(), error: request.failure()?.errorText }));
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.protocol.startsWith('http') && url.origin !== server.url) {
        receipt.external_requests.push(url.href);
        return route.abort();
      }
      return route.continue();
    });
    await page.emulateMedia({ media: 'print' });
    await page.goto(`${server.url}/${compact ? 'eniac-12min.html' : ''}?print=1#slide=1`, { waitUntil: 'networkidle' });
    await page.locator(`[data-slide="${visibleSlides.at(-1).id}"]`).waitFor({ state: 'visible' });
    await page.evaluate(async () => {
      await Promise.all(['Scientific Sans Print Text', 'Scientific Sans Print Display', 'Scientific Mono Print', 'Scientific Mono Print Greek'].flatMap(family => [400, 500, 600, 650, 700, 750].map(weight => document.fonts.load(`${weight} 24px "${family}"`))));
      await document.fonts.ready;
      await Promise.all([...document.images].map(image => image.decode()));
    });
    receipt.print_dom = await page.evaluate(() => ({
      fonts: { interText: document.fonts.check('400 24px "Scientific Sans Print Text"'), interDisplay: document.fonts.check('750 24px "Scientific Sans Print Display"'), mono: document.fonts.check('400 24px "Scientific Mono Print"') },
      variable_font_elements: [...document.querySelectorAll('.slide *')].filter(element => getComputedStyle(element).fontFamily.includes('Variable')).map(element => ({ tag: element.tagName, text: element.textContent?.slice(0, 100), slide: Number(element.closest('.slide').dataset.slide) })),
      hidden_interface: [...document.querySelectorAll('.no-print')].every(element => getComputedStyle(element).display === 'none'),
      notes_present: document.querySelectorAll('.notes').length,
      images: [...document.images].map(image => ({ src: image.getAttribute('src'), loaded: image.complete && image.naturalWidth > 0, natural: [image.naturalWidth, image.naturalHeight] })),
      slides: [...document.querySelectorAll('.slide-slot')].filter(slot => getComputedStyle(slot).display !== 'none').map(slot => {
        const article = slot.querySelector('article');
        const box = article.getBoundingClientRect(), outer = slot.getBoundingClientRect();
        const bar = article.querySelector('.slide-header i').getBoundingClientRect(), footer = article.querySelector('footer').getBoundingClientRect();
        const scale = box.width / article.offsetWidth;
        const anchors = {
          header_rule: { x: (bar.left - box.left + bar.width / 2) / scale, y: (bar.top - box.top + bar.height / 2) / scale, rgb: [15, 118, 110] },
          footer_rule: { x: (footer.left - box.left) / scale + 30, y: (footer.top - box.top) / scale + 0.5, rgb: [203, 213, 225] },
        };
        return { id: Number(article.dataset.slide), box: { width: box.width, height: box.height }, slot: { width: outer.width, height: outer.height }, logical: { width: article.offsetWidth, height: article.offsetHeight }, visible: getComputedStyle(slot).display !== 'none', pending_layout: !!article.querySelector('[data-layout-pending]'), anchors };
      }),
    }));
    assert.equal(receipt.print_dom.hidden_interface, true, 'Interface não deve ser impressa.');
    assert.equal(receipt.print_dom.notes_present, 0, 'Notas não devem integrar o documento exportado.');
    assert.deepEqual(receipt.print_dom.fonts, { interText: true, interDisplay: true, mono: true }, 'Instâncias estáticas locais precisam estar carregadas.');
    assert.deepEqual(receipt.print_dom.variable_font_elements, [], 'Nenhum elemento de impressão pode manter fonte variável.');
    assert.ok(receipt.print_dom.images.every(image => image.loaded), 'Todas as imagens precisam estar carregadas.');
    assert.deepEqual(receipt.print_dom.slides.map(slide => slide.id), visibleSlides.map(slide => slide.id), 'A impressão deve conter apenas os slides não ocultos, em ordem.');
    for (const slide of receipt.print_dom.slides) {
      assert.equal(slide.visible, true);
      assert.deepEqual(slide.logical, { width: 1600, height: 900 });
      for (const box of [slide.box, slide.slot]) {
        assert.ok(Math.abs(box.width - 1280) < 0.1 && Math.abs(box.height - 720) < 0.1, `Slide ${slide.id}: geometria de impressão deve preservar escala .8.`);
      }
    }
    await page.pdf({ path: target, preferCSSPageSize: true, printBackground: true, displayHeaderFooter: false, scale: 1, margin: { top: 0, bottom: 0, left: 0, right: 0 } });
    receipt.pdf = { ...reference(target), page_count: visibleSlides.length };
    if (compact) {
      const alias = path.join(validation, 'eniac-12min.pdf');
      fs.copyFileSync(target, alias);
      assert.equal(hashFile(alias), hashFile(target), 'Alias PDF deve ser idêntico a 31314.pdf.');
      receipt.pdf_alias = reference(alias);
    }
    const verification = await verifyPdfFile(target, visibleSlides, textFile);
    receipt.pages = verification.pages;
    receipt.extracted_text = verification.text;
    receipt.commands.push(verification.command);
    const fonts = command('pdffonts', [target]);
    receipt.commands.push(fonts);
    assert.equal(fonts.stderr.trim(), '', 'pdffonts não deve emitir avisos de sintaxe.');
    assert.ok(!/Type\s+3\b/.test(fonts.stdout), 'PDF não pode usar fallback Type3 de fontes variáveis.');
    receipt.pdf_fonts = fonts.stdout;
    fs.mkdirSync(rasterDirectory, { recursive: true });
    // Remove only earlier generated page rasters in this explicitly scoped directory.
    for (const file of fs.readdirSync(rasterDirectory).filter(name => /^slide-\d+\.png$/.test(name))) fs.unlinkSync(path.join(rasterDirectory, file));
    const rasterization = command('pdftoppm', ['-png', '-r', '120', target, path.join(rasterDirectory, 'slide')]);
    receipt.commands.push(rasterization);
    assert.equal(rasterization.stderr.trim(), '', 'pdftoppm não deve emitir avisos; inspecionar fontes/limites antes de aceitar exportação.');
    // pdftoppm names by PDF page; preserve web IDs in final filenames so a
    // hidden slide never makes screenshot 19 silently stand for web slide 22.
    const rawRasters = validateRasterPages(rasterDirectory, visibleSlides.length);
    for (const [index, raster] of [...rawRasters.entries()].reverse()) {
      const source = path.resolve(root, 'validacao', raster.image.path);
      const destination = path.join(rasterDirectory, `slide-${String(visibleSlides[index].id).padStart(2, '0')}.png`);
      if (source !== destination) fs.renameSync(source, destination);
    }
    receipt.raster_pages = validateRasterPages(rasterDirectory, visibleSlides.length, visibleSlides.map(slide => slide.id));
    for (const [index, pageRaster] of receipt.raster_pages.entries()) {
      const file = path.resolve(root, 'validacao', pageRaster.image.path);
      pageRaster.geometric_anchors = validateRasterAnchors(decodeRgbPng(fs.readFileSync(file)), receipt.print_dom.slides[index].anchors);
    }
    assert.deepEqual(receipt.page_errors, []);
    assert.deepEqual(receipt.external_requests, []);
    assert.deepEqual(receipt.failed_requests, []);
    assertUnchanged(before, snapshotSources());
    assert.deepEqual(receipt.build_files, listFiles(path.join(root, 'dist')).map(reference), 'Build mudou durante exportação.');
    receipt.pending_layouts = receipt.print_dom.slides.filter(slide => slide.pending_layout).map(slide => slide.id);
    receipt.status = 'TECHNICAL_EXPORT_VERIFIED_DRAFT';
    return receipt;
  } catch (error) {
    receipt.status = 'FAILED';
    receipt.error = { message: error.message, stack: error.stack };
    throw error;
  } finally {
    receipt.finished_at = new Date().toISOString();
    fs.writeFileSync(reportFile, JSON.stringify(receipt, null, 2) + '\n');
    if (browser) await browser.close();
    if (server) await server.close();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  exportPdf({ compact: process.argv.includes('--compact') }).then(receipt => console.log(JSON.stringify({ status: receipt.status, pdf: receipt.pdf, pages: receipt.pages.length, rasters: receipt.raster_pages.length, pending_layouts: receipt.pending_layouts, limits: LIMITS }, null, 2))).catch(error => { console.error(error.message); process.exitCode = 1; });
}
