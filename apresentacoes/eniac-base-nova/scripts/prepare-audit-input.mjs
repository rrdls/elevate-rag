import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { startServer } from './server.mjs';
import { launchBrowser } from './browser.mjs';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DEFAULT_OUTPUT_VERSION = 'v2';
const DIRECTORIES = ['src', 'public/assets', 'scripts', 'dist'];
const DECLARED_FILES = ['index.html', 'package.json', 'package-lock.json', 'tsconfig.json', 'vite.config.ts', 'planejamento/ROTEIRO-MESTRE.md', 'validacao/compilacao-conteudo.json', 'validacao/navegador.json'];
export const sha256 = value => createHash('sha256').update(value).digest('hex');
const fileHash = file => sha256(fs.readFileSync(file));
const normalize = value => value.replace(/\s+/g, ' ').trim();

export function auditOutputNames(version = DEFAULT_OUTPUT_VERSION) {
  assert.ok(typeof version === 'string' && /^v[1-9]\d*$/.test(version), 'Versão inválida: use v seguido de inteiro positivo sem zeros iniciais, por exemplo v3.');
  return Object.freeze({ markdown: `validacao/cientifica/material-composto-${version}.md`, receipt: `validacao/cientifica/extracao-material-${version}.json` });
}

export function parseAuditArguments(args) {
  if (!args.length) return { version: DEFAULT_OUTPUT_VERSION, help: false };
  if (args.length === 1 && args[0] === '--help') return { help: true };
  assert.ok(args.length === 2 && args[0] === '--version', 'Uso: node scripts/prepare-audit-input.mjs [--version v3] | --help');
  auditOutputNames(args[1]);
  return { version: args[1], help: false };
}

function outputPath(base, candidate) {
  const resolved = path.resolve(base, candidate), relative = path.relative(base, resolved);
  assert.ok(relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative), `Saída fora da apresentação: ${candidate}`);
  return resolved;
}

export function assertAuditOutputsAvailable(base, outputs) {
  for (const candidate of Object.values(outputs)) {
    const resolved = outputPath(base, candidate);
    // lstat also detects dangling symlinks, which existsSync would miss.
    try {
      fs.lstatSync(resolved);
    } catch (error) {
      if (error.code === 'ENOENT') continue;
      throw error;
    }
    throw new Error(`Não sobrescrever material/recibo existente: ${candidate}. Use uma nova --version, por exemplo --version v3.`);
  }
}

export function writeNewAuditArtifact(base, candidate, value) {
  const resolved = outputPath(base, candidate), directory = path.dirname(resolved);
  fs.mkdirSync(directory, { recursive: true });
  const realRelative = path.relative(fs.realpathSync(base), fs.realpathSync(directory));
  assert.ok(realRelative !== '..' && !realRelative.startsWith(`..${path.sep}`) && !path.isAbsolute(realRelative), `Diretório de saída fora da apresentação: ${candidate}`);
  // Exclusive creation is checked again at write time, not only at preflight.
  // Never truncate a record created by another process during the capture.
  fs.writeFileSync(resolved, value, { flag: 'wx' });
}

function ownedPath(base, candidate) {
  const resolved = path.resolve(base, candidate), relative = path.relative(base, resolved);
  assert.ok(relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative), `Arquivo fora da apresentação: ${candidate}`);
  const real = fs.realpathSync(resolved), realRelative = path.relative(fs.realpathSync(base), real);
  assert.ok(realRelative !== '..' && !realRelative.startsWith(`..${path.sep}`) && !path.isAbsolute(realRelative), `Symlink fora da apresentação: ${candidate}`);
  assert.ok(fs.statSync(real).isFile(), `Arquivo regular obrigatório: ${candidate}`);
  return resolved;
}

function listOwnedFiles(base, directory) {
  const target = path.join(base, directory);
  if (!fs.existsSync(target)) return [];
  return fs.readdirSync(target, { withFileTypes: true }).flatMap(entry => {
    const relative = path.join(directory, entry.name);
    assert.ok(!entry.isSymbolicLink(), `Não seguir symlinks ao inventariar: ${relative}`);
    return entry.isDirectory() ? listOwnedFiles(base, relative) : entry.isFile() ? [relative] : [];
  });
}

export function snapshotPresentation(base, extraFiles = []) {
  const files = [...DECLARED_FILES.filter(file => fs.existsSync(path.join(base, file))), ...DIRECTORIES.flatMap(directory => listOwnedFiles(base, directory)), ...extraFiles];
  return [...new Set(files)].sort().map(file => ({ path: file, sha256: fileHash(ownedPath(base, file)) }));
}

export function assertSameSnapshot(before, after) {
  assert.deepEqual(after, before, 'Fontes/build/roteiro/navegador/screenshots mudaram durante a extração; invalidar e repetir.');
}

export function parseMasterScript(source) {
  const matches = [...source.matchAll(/^## Slide (\d+) — (.+)\n([\s\S]*?)(?=^## Slide |$(?![\s\S]))/gm)];
  assert.ok(matches.length > 0, 'Roteiro mestre sem slides reconhecíveis.');
  return matches.map((match, index) => {
    const parts = /### Tela\n\n([\s\S]*?)\n### Fala\n\n([\s\S]*)/.exec(match[3]);
    assert.ok(parts, `Fala ausente na tela ${index + 1}.`);
    const notes = parts[2].trim();
    assert.ok(notes, `Fala vazia na tela ${index + 1}.`);
    assert.equal(Number(match[1]), index + 1, 'Roteiro precisa de IDs contíguos em ordem.');
    const bodyStart = match.index + match[0].length - match[3].length;
    const rawStart = bodyStart + parts.index + parts[0].length - parts[2].length;
    const start = rawStart + parts[2].indexOf(notes), end = start + notes.length;
    return { id: index + 1, title: match[2], notes, source_start_utf16: start, source_end_utf16: end, source_start_line: source.slice(0, start).split('\n').length, source_end_line: source.slice(0, end).split('\n').length, sha256: sha256(notes) };
  });
}

export function assertDeckMatchesScript(deck, speakers) {
  assert.equal(deck.length, speakers.length, 'Contagem MD/deck divergente.');
  for (const [index, slide] of deck.entries()) {
    assert.equal(slide.id, index + 1, 'Deck precisa de IDs contíguos em ordem.');
    assert.equal(slide.title, speakers[index].title, `Título MD/deck divergente na tela ${slide.id}.`);
    assert.equal(slide.notes, speakers[index].notes, `Fala MD/deck divergente na tela ${slide.id}.`);
  }
}

/** Browser-only function; captures existing words/markup, never invents a description. */
export function collectSlideDom(article, { total }) {
  const canvas = article.getBoundingClientRect(), scale = canvas.width / 1600;
  function domPath(node) {
    const parts = [];
    for (let current = node; current && current !== article; current = current.parentElement) {
      const siblings = [...current.parentElement?.children ?? []].filter(sibling => sibling.tagName === current.tagName);
      parts.unshift(`${current.tagName.toLowerCase()}:nth-of-type(${siblings.indexOf(current) + 1})`);
    }
    return parts.length ? parts.join(' > ') : 'article';
  }
  function bounds(element) {
    const box = element.getBoundingClientRect();
    return { x: (box.left - canvas.left) / scale, y: (box.top - canvas.top) / scale, width: box.width / scale, height: box.height / scale };
  }
  const frame = [...article.querySelectorAll(':scope > .slide-header')];
  const footer = article.querySelector(':scope > footer.slide-footer');
  const counter = footer?.lastElementChild;
  if (counter?.tagName === 'SPAN' && counter.textContent.replace(/\s/g, '') === `${String(article.dataset.slide).padStart(2, '0')}/${total}`) frame.push(counter);
  const excluded = node => frame.some(container => container === node || container.contains(node));
  const exclusions = frame.map(node => ({ path: domPath(node), reason: node === counter ? 'REPETITIVE_PAGE_COUNTER' : 'REPEATED_NAVIGATION_FRAME', text: node.innerText, outer_html: node.outerHTML }));
  function blockFor(parent) {
    for (let current = parent; current && current !== article; current = current.parentElement) {
      if (['block', 'inline-block', 'flow-root', 'flex', 'inline-flex', 'grid', 'inline-grid', 'table-cell', 'list-item'].includes(getComputedStyle(current).display)) return current;
    }
    return parent;
  }
  const textNodes = [], blocks = [];
  let activeBlock = null, active = null;
  function flush() {
    if (active && active.text.trim()) {
      active.text = active.text.trim();
      blocks.push(active);
    }
    active = null; activeBlock = null;
  }
  function walk(node) {
    if (node.nodeType === Node.ELEMENT_NODE) {
      if (excluded(node) || node.tagName.toLowerCase() === 'svg') return;
      if (node.tagName === 'BR') { if (active) active.text += '\n'; return; }
      for (const child of node.childNodes) walk(child);
    } else if (node.nodeType === Node.TEXT_NODE && !node.textContent.trim()) {
      // A standalone JSX {' '} between inline nodes carries a real word gap.
      // It is not a scientific proposition, but must not collapse adjacent words.
      if (active && activeBlock === blockFor(node.parentElement)) active.text += ' ';
    } else if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
      const parent = node.parentElement, block = blockFor(parent), style = getComputedStyle(parent);
      if (activeBlock !== block) {
        flush(); activeBlock = block;
        active = { id: `H${String(blocks.length + 1).padStart(4, '0')}`, path: domPath(block), role: block.closest('h1') ? 'title' : 'content', text: '', text_node_ids: [] };
      }
      const id = `T${String(textNodes.length + 1).padStart(4, '0')}`;
      const range = document.createRange(); range.selectNodeContents(node);
      const raw = node.textContent;
      textNodes.push({ id, path: domPath(parent), raw_text: raw, displayed_in_layout: [...range.getClientRects()].some(box => box.width && box.height) && style.visibility !== 'hidden', white_space: style.whiteSpace });
      active.text += ['pre', 'pre-wrap', 'break-spaces', 'pre-line'].includes(style.whiteSpace) ? raw : raw.replace(/\s+/g, ' ');
      active.text_node_ids.push(id);
    }
  }
  walk(article); flush();
  const svgTexts = [...article.querySelectorAll('svg text')].filter(node => !excluded(node)).map((node, index) => ({
    id: `V${String(index + 1).padStart(4, '0')}`, path: domPath(node), text_content: node.textContent,
    lines: node.querySelectorAll('tspan').length ? [...node.querySelectorAll('tspan')].map(span => span.textContent) : [node.textContent],
    tspans: [...node.querySelectorAll('tspan')].map(span => ({ path: domPath(span), text: span.textContent, attributes: Object.fromEntries([...span.attributes].map(attribute => [attribute.name, attribute.value])) })),
    in_defs: !!node.closest('defs'), box: bounds(node), outer_html: node.outerHTML,
  }));
  const labels = [];
  for (const node of [article, ...article.querySelectorAll('*')]) {
    if (excluded(node)) continue;
    for (const attribute of ['aria-label', 'alt']) if (node.hasAttribute(attribute)) labels.push({ id: `L${String(labels.length + 1).padStart(4, '0')}`, path: domPath(node), attribute, text: node.getAttribute(attribute) });
    if (node.namespaceURI === 'http://www.w3.org/2000/svg' && ['title', 'desc'].includes(node.tagName)) labels.push({ id: `L${String(labels.length + 1).padStart(4, '0')}`, path: domPath(node), attribute: node.tagName, text: node.textContent });
    for (const attribute of ['aria-labelledby', 'aria-describedby']) if (node.hasAttribute(attribute)) {
      for (const id of node.getAttribute(attribute).split(/\s+/).filter(Boolean)) {
        const target = document.getElementById(id);
        labels.push({ id: `L${String(labels.length + 1).padStart(4, '0')}`, path: domPath(node), attribute, target_id: id, text: target?.textContent ?? '', target_found: !!target });
      }
    }
  }
  const objectNodes = new Set([article, ...article.children, ...article.querySelectorAll('svg,img,figure,table,code,pre,[role="img"]')].filter(node => !excluded(node) && !(node.closest('svg') && node.tagName.toLowerCase() !== 'svg')));
  const objects = [...objectNodes].map((node, index) => ({
    id: `O${String(index + 1).padStart(4, '0')}`, tag: node.tagName.toLowerCase(), path: domPath(node),
    role: node.getAttribute('role'), aria_label: node.getAttribute('aria-label'), alt: node.getAttribute('alt'), src: node.getAttribute('src'),
    box: bounds(node), outer_html: node.outerHTML,
    svg_text_ids: svgTexts.filter(text => node === article || text.path === domPath(node) || text.path.startsWith(`${domPath(node)} > `)).map(text => text.id),
    note: node === article ? 'FULL_ARTICLE_DOM_INCLUDING_RECORDED_FRAME' : null,
  }));
  const rootSvgs = [...article.querySelectorAll('svg')].filter(node => !excluded(node) && !node.parentElement.closest('svg'));
  const title = article.querySelector('h1');
  return {
    id: Number(article.dataset.slide), title_raw: title?.innerText ?? '', title: title?.innerText?.replace(/\s+/g, ' ').trim() ?? '',
    whole_rendered_text: article.innerText, article_outer_html: article.outerHTML, html_text_nodes: textNodes, html_blocks: blocks, svg_texts: svgTexts,
    labels, objects, exclusions, canvas: { width: canvas.width, height: canvas.height },
    dom_counts: { html_text_nodes: textNodes.length, svg_text_nodes: article.querySelectorAll('svg text').length, objects: objectNodes.size, root_svgs: rootSvgs.length, svg_defs: rootSvgs.reduce((sum, svg) => sum + svg.querySelectorAll('defs').length, 0) },
  };
}

export function validateCollectedSlide(collected, slide, speaker) {
  assert.equal(collected.id, slide.id, 'ID DOM/deck divergente.');
  assert.equal(normalize(collected.title), slide.title, `Título DOM/deck divergente na tela ${slide.id}.`);
  assert.equal(speaker.notes, slide.notes, `Fala omitida/alterada na tela ${slide.id}.`);
  assert.equal(collected.html_text_nodes.length, collected.dom_counts.html_text_nodes, 'Omissão de texto HTML.');
  const expected = collected.html_text_nodes.map(node => node.id).sort();
  const actual = collected.html_blocks.flatMap(block => block.text_node_ids).sort();
  assert.deepEqual(actual, expected, 'Cada nó HTML deve ter exatamente um destino na representação textual.');
  assert.equal(new Set(expected).size, expected.length, 'IDs HTML duplicados.');
  assert.equal(collected.svg_texts.length, collected.dom_counts.svg_text_nodes, 'Omissão de texto SVG, inclusive dentro de defs.');
  assert.equal(collected.objects.length, collected.dom_counts.objects, 'Omissão de objeto DOM.');
  const rootSvgs = collected.objects.filter(object => object.tag === 'svg' && !collected.objects.some(other => other.tag === 'svg' && other !== object && object.path.startsWith(`${other.path} > `)));
  assert.equal(rootSvgs.length, collected.dom_counts.root_svgs, 'Omissão de SVG raiz.');
  assert.equal(rootSvgs.reduce((sum, object) => sum + (object.outer_html.match(/<defs(?:\s|>)/g) ?? []).length, 0), collected.dom_counts.svg_defs, 'defs omitidos do markup coletado.');
  assert.ok(collected.objects.some(object => object.path === 'article' && object.outer_html === collected.article_outer_html), 'Snapshot integral do DOM do slide ausente.');
}

export function buildAuditMarkdown(slides) {
  const chunks = [], projection = [];
  let offset = 0, line = 1;
  function append(value, origin = null) {
    if (origin) projection.push({ ...origin, start: offset, end: offset + [...value].length, line, quote: value, sha256: sha256(value) });
    const part = `${value}\n\n`;
    chunks.push(part); offset += [...part].length; line += (part.match(/\n/g) ?? []).length;
  }
  append('# Material composto — apresentação HTML');
  for (const slide of slides) {
    append(`## Slide ${String(slide.id).padStart(3, '0')} — ${slide.title}`, { slide: slide.id, channel: 'title', id: 'title' });
    append('### Texto HTML');
    for (const block of slide.html_blocks) if (block.role !== 'title') append(block.text, { slide: slide.id, channel: 'html', id: block.id, dom_path: block.path });
    append('### Texto SVG');
    for (const text of slide.svg_texts) append(text.lines.join('\n'), { slide: slide.id, channel: 'svg', id: text.id, dom_path: text.path, in_defs: text.in_defs });
    append('### Labels e textos alternativos do DOM');
    for (const label of slide.labels) if (label.text) append(label.text, { slide: slide.id, channel: 'label', id: label.id, dom_path: label.path, attribute: label.attribute });
    append('### Objeto renderizado');
    append(`![](${slide.screenshot.path})`, { slide: slide.id, channel: 'screenshot', id: 'page', object_ids: slide.objects.map(object => object.id) });
    append('### Fala canônica');
    append(slide.canonical_speech.notes, { slide: slide.id, channel: 'speech', id: 'speech', source_start_line: slide.canonical_speech.source_start_line, source_end_line: slide.canonical_speech.source_end_line });
  }
  return { markdown: chunks.join(''), projection, offset_unit: 'unicode_code_points' };
}

export function validateProjection(markdown, projection, slides) {
  const characters = [...markdown];
  const expected = new Map(slides.flatMap(slide => [
    [[slide.id, 'title', 'title'], `## Slide ${String(slide.id).padStart(3, '0')} — ${slide.title}`],
    ...slide.html_blocks.filter(block => block.role !== 'title').map(block => [[slide.id, 'html', block.id], block.text]),
    ...slide.svg_texts.map(text => [[slide.id, 'svg', text.id], text.lines.join('\n')]),
    ...slide.labels.filter(label => label.text).map(label => [[slide.id, 'label', label.id], label.text]),
    [[slide.id, 'screenshot', 'page'], `![](${slide.screenshot.path})`], [[slide.id, 'speech', 'speech'], slide.canonical_speech.notes],
  ].map(([parts, value]) => [parts.join('/'), value])));
  assert.deepEqual(projection.map(item => [item.slide, item.channel, item.id].join('/')).sort(), [...expected.keys()].sort(), 'Cobertura da projeção Markdown incompleta/duplicada.');
  for (const item of projection) {
    const key = [item.slide, item.channel, item.id].join('/');
    assert.equal(item.quote, expected.get(key), `Projeção não corresponde ao conteúdo coletado: ${key}`);
    assert.equal(sha256(item.quote), item.sha256, `Hash de projeção divergente: ${key}`);
    assert.equal(characters.slice(item.start, item.end).join(''), item.quote, `Material omitido/alterado na projeção: ${key}`);
  }
}

export async function prepareAuditInput(base = projectRoot, { version = DEFAULT_OUTPUT_VERSION } = {}) {
  assert.equal(path.resolve(base), projectRoot, 'Captura de produção usa somente esta apresentação; fixtures devem usar os helpers.');
  const outputs = auditOutputNames(version);
  assertAuditOutputsAvailable(base, outputs);
  const outputDir = path.dirname(path.join(base, outputs.receipt));
  const ref = file => ({ path: path.relative(outputDir, file), sha256: fileHash(file) });
  const deck = JSON.parse(fs.readFileSync(ownedPath(base, 'src/content/deck.json'), 'utf8'));
  const master = fs.readFileSync(ownedPath(base, 'planejamento/ROTEIRO-MESTRE.md'), 'utf8');
  const speakers = parseMasterScript(master);
  assertDeckMatchesScript(deck, speakers);
  const compilation = JSON.parse(fs.readFileSync(ownedPath(base, 'validacao/compilacao-conteudo.json'), 'utf8'));
  assert.equal(compilation.source_sha256, sha256(master), 'Recibo de compilação não corresponde ao MD atual.');
  assert.equal(compilation.slides, deck.length);
  for (const record of [compilation.compiler, ...compilation.output_files]) assert.equal(fileHash(ownedPath(base, record.path)), record.sha256, `Compilação desatualizada: ${record.path}`);
  const priorPath = ownedPath(base, 'validacao/navegador.json');
  const prior = JSON.parse(fs.readFileSync(priorPath, 'utf8'));
  assert.equal(prior.status, 'COMPLETED', 'Captura exige recibo de navegador concluído, sem alegar aprovação científica.');
  assert.equal(prior.slides.length, deck.length);
  assert.deepEqual(prior.slides.map(slide => slide.id), deck.map(slide => slide.id));
  assert.deepEqual(prior.speaker_notes_verified, deck.map(slide => slide.id), 'Recibo de navegador precisa cobrir todas as falas atuais.');
  for (const [index, slide] of prior.slides.entries()) {
    assert.equal(slide.speaker_notes?.verified, true, `Fala não conferida na UI: ${slide.id}`);
    assert.equal(slide.speaker_notes.actual_sha256, speakers[index].sha256, `Fala da UI mudou em relação ao MD: ${slide.id}`);
  }
  const images = prior.slides.map(slide => path.relative(base, ownedPath(base, path.relative(base, path.resolve(base, 'validacao', slide.image.path)))));
  const before = snapshotPresentation(base, images);
  const receipt = {
    schema_version: 2, status: 'EXTRACTION_RUNNING_NOT_REVIEWED', created_at: new Date().toISOString(),
    source_root: path.relative(outputDir, base), output_version: version, output_names: outputs,
    source_scope: { directories: DIRECTORIES, files: DECLARED_FILES, external_source_files_read: [] },
    source_files: before.map(record => ({ path: path.relative(outputDir, path.join(base, record.path)), project_path: record.path, sha256: record.sha256 })),
    browser_receipt: ref(priorPath), master_script: ref(path.join(base, 'planejamento/ROTEIRO-MESTRE.md')), deck: ref(path.join(base, 'src/content/deck.json')),
    slides: [], external_requests: [], failed_requests: [], page_errors: [],
    extraction_rules: ['Somente .slide-header direto e contador exato footer>span são excluídos; exclusões têm texto/path/markup.', 'HTML preserva ordem DOM e conteúdo literal, normalizando apenas espaço CSS normal e conservando BR; título também possui versão raw.', 'Textos SVG/tspan/defs e labels existentes são coletados, sem descrições semânticas novas.', 'Objetos guardam outerHTML integral; o artigo completo inclui a moldura como prova das exclusões; wrappers HTML/CSS permanecem examináveis.', 'Falas são copiadas literalmente do bloco Fala do MD e confrontadas com deck.json.', 'Todos os caminhos de evidência são relativos à pasta deste recibo.'],
    limits: ['Extração não atribui PASS, não executa scan/gate e não aprova ciência, fontes, plágio ou legibilidade.', 'Não interpreta semanticamente setas, figuras ou CSS; cores/arestas/defs exigem exame do markup, CSS e screenshot vinculados.', 'Texto em imagem raster não recebe OCR; o bitmap original, alt existente e screenshot são preservados para exame humano.', 'O snapshot congela fontes e build simultâneos; não recompila nem prova sozinho que um bundle foi derivado de determinado JSX/CSS. Correspondência DOM/MD/deck e screenshot atual é confrontada explicitamente.'],
  };
  let server, browser;
  try {
    server = await startServer(); browser = await launchBrowser();
    receipt.browser = browser.version();
    const page = await browser.newPage({ viewport: { width: 1664, height: 1096 }, deviceScaleFactor: 1 });
    page.on('pageerror', error => receipt.page_errors.push(error.message));
    page.on('requestfailed', request => receipt.failed_requests.push({ url: request.url(), error: request.failure()?.errorText }));
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.protocol.startsWith('http') && url.origin !== server.url) { receipt.external_requests.push(url.href); return route.abort(); }
      return route.continue();
    });
    await page.goto(`${server.url}/#slide=1`, { waitUntil: 'networkidle' });
    for (const [index, canonical] of deck.entries()) {
      await page.evaluate(id => { location.hash = `slide=${id}`; }, canonical.id);
      const element = page.locator(`.current article[data-slide="${canonical.id}"]`);
      await element.waitFor({ state: 'visible' });
      await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(image => image.decode())); });
      const collected = await element.evaluate(collectSlideDom, { total: deck.length });
      validateCollectedSlide(collected, canonical, speakers[index]);
      assert.equal(collected.whole_rendered_text, prior.slides[index].text, `DOM diverge do recibo/screenshot na tela ${canonical.id}.`);
      const imagePath = ownedPath(base, images[index]), imageHash = fileHash(imagePath);
      assert.equal(imageHash, prior.slides[index].image.sha256, `Screenshot anterior alterada: ${canonical.id}`);
      const fresh = await element.screenshot();
      assert.equal(sha256(fresh), imageHash, `Screenshot atual diverge da imagem vinculada na tela ${canonical.id}; atualizar check-browser antes da extração.`);
      const screenshot = ref(imagePath);
      for (const object of collected.objects) { object.outer_html_sha256 = sha256(object.outer_html); object.screenshot = screenshot; }
      for (const text of collected.svg_texts) text.outer_html_sha256 = sha256(text.outer_html);
      collected.article_outer_html_sha256 = sha256(collected.article_outer_html);
      receipt.slides.push({ ...collected, canonical_speech: speakers[index], screenshot, actual_screenshot_sha256: sha256(fresh) });
    }
    assert.deepEqual(receipt.page_errors, []); assert.deepEqual(receipt.external_requests, []); assert.deepEqual(receipt.failed_requests, []);
    assertSameSnapshot(before, snapshotPresentation(base, images));
    const material = buildAuditMarkdown(receipt.slides);
    validateProjection(material.markdown, material.projection, receipt.slides);
    writeNewAuditArtifact(base, outputs.markdown, material.markdown);
    receipt.material = ref(path.join(base, outputs.markdown));
    receipt.projection = material.projection;
    receipt.projection_offset_unit = material.offset_unit;
    receipt.counts = { slides: receipt.slides.length, html_blocks: receipt.slides.reduce((sum, slide) => sum + slide.html_blocks.length, 0), svg_texts: receipt.slides.reduce((sum, slide) => sum + slide.svg_texts.length, 0), objects: receipt.slides.reduce((sum, slide) => sum + slide.objects.length, 0), speech_blocks: receipt.slides.length };
    receipt.status = 'MATERIAL_EXTRACTED_NOT_SCIENTIFICALLY_REVIEWED';
    return receipt;
  } catch (error) {
    receipt.status = 'EXTRACTION_FAILED_NOT_REVIEWED'; receipt.error = { message: error.message, stack: error.stack }; throw error;
  } finally {
    receipt.finished_at = new Date().toISOString();
    try {
      writeNewAuditArtifact(base, outputs.receipt, JSON.stringify(receipt, null, 2) + '\n');
    } finally {
      if (browser) await browser.close(); if (server) await server.close();
    }
  }
}

export async function runAuditCli(args, { capture = prepareAuditInput, log = console.log } = {}) {
  const options = parseAuditArguments(args);
  if (options.help) {
    log('Uso: node scripts/prepare-audit-input.mjs [--version v3]\nDefault preservado: v2. Material e recibo existentes nunca são sobrescritos; escolha uma versão nova. A versão nomeia os arquivos, não modifica schema_version nem aprova ciência.');
    return null;
  }
  const receipt = await capture(projectRoot, { version: options.version });
  log(JSON.stringify({ status: receipt.status, counts: receipt.counts, material: receipt.material, receipt: receipt.output_names.receipt }, null, 2));
  return receipt;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runAuditCli(process.argv.slice(2)).catch(error => { console.error(error.message); process.exitCode = 1; });
}
