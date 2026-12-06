import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { startServer } from './server.mjs';
import { launchBrowser } from './browser.mjs';
import { sha256, snapshotPresentation, assertSameSnapshot } from './prepare-audit-input.mjs';
import { pdfSlides, pdfPageMap } from '../src/pdf-visibility.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPORT = 'validacao/comparacao-screen-print.json';
export const DEFAULT_TOLERANCE = 0.75;

/**
 * A physical CSS-pixel rounding step has different logical sizes at each zoom.
 * This is an explicit engineering budget, not a bound on cumulative reflow or
 * font rasterization. Identical line topology and positioning rules remain
 * mandatory, and every difference above the stricter diagnostic limit is kept.
 */
export function deriveGeometryBudget(screenScale, printScale, strictTolerance = DEFAULT_TOLERANCE) {
  const valid = [screenScale, printScale].every(value => Number.isFinite(value) && value > 0);
  const zoomDiffers = valid && Math.abs(screenScale - printScale) > 1e-9;
  const zoomBudget = zoomDiffers ? 1 / screenScale + 1 / printScale : 0;
  return {
    strict_diagnostic_tolerance_canvas_px: strictTolerance,
    screen_scale: screenScale ?? null,
    print_scale: printScale ?? null,
    rounding_step_physical_css_px_per_media: zoomDiffers ? 1 : 0,
    derived_zoom_budget_canvas_px: zoomBudget,
    blocking_geometry_budget_canvas_px: Math.max(strictTolerance, zoomBudget),
    derivation: zoomDiffers ? '1 / screen_scale + 1 / print_scale; 1 + 1 / .8 = 2.25 logical canvas px at the production scales.' : 'Without distinct, known scales no additional zoom budget is granted.',
    limitation: 'A comparison budget, not proof that each difference was caused by rounding. Accumulated drift may exceed it and still blocks; smaller drift remains in diagnostics and requires PDF inspection.',
  };
}

/** Capture the SAME DOM nodes across media; no text-based identity or HTML mutation. */
export function captureTextLayout(article) {
  const identity = window.__eniacTextLayoutIdentityV1 ??= { next: 1, nodes: new WeakMap() };
  const idFor = node => {
    if (!identity.nodes.has(node)) identity.nodes.set(node, `N${String(identity.next++).padStart(6, '0')}`);
    return identity.nodes.get(node);
  };
  const canvas = article.getBoundingClientRect(), scale = canvas.width / 1600;
  function locator(node) {
    const parts = [];
    for (let current = node; current && current !== article; current = current.parentElement) {
      const siblings = [...current.parentElement?.children ?? []].filter(sibling => sibling.tagName === current.tagName);
      parts.unshift(`${current.tagName.toLowerCase()}:nth-of-type(${siblings.indexOf(current) + 1})`);
    }
    return parts.join(' > ');
  }
  function box(rectangle) {
    return { x: (rectangle.left - canvas.left) / scale, y: (rectangle.top - canvas.top) / scale, width: rectangle.width / scale, height: rectangle.height / scale };
  }
  function blockFor(parent) {
    if (parent.closest('svg text')) return parent.closest('svg text');
    for (let current = parent; current && current !== article; current = current.parentElement) {
      if (['block', 'inline-block', 'flow-root', 'flex', 'inline-flex', 'grid', 'inline-grid', 'table-cell', 'list-item'].includes(getComputedStyle(current).display)) return current;
    }
    return parent;
  }
  // Capture every ancestor, not just text parents: translating an otherwise
  // empty wrapper by 1px must not hide inside the separate zoom budget.
  const positioningProperties = ['display', 'position', 'top', 'right', 'bottom', 'left', 'transform', 'translate', 'rotate', 'scale', 'vertical-align', 'text-align', 'direction', 'writing-mode', 'text-orientation', 'text-indent', 'justify-content', 'align-items', 'align-content', 'align-self', 'order', 'gap', 'column-gap', 'row-gap', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'letter-spacing', 'word-spacing', 'x', 'y', 'text-anchor', 'dominant-baseline', 'alignment-baseline'];
  // CSSOM resolved values can replace authored/computed `auto` with an already
  // laid-out coordinate. Typed OM retains auto/percentages for these properties;
  // compare those instructions, retaining used values as evidence, not as rules.
  const typedInstructionProperties = ['top', 'right', 'bottom', 'left', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left'];
  const svgPositionAttributes = ['x', 'y', 'dx', 'dy', 'rotate', 'transform', 'textLength', 'lengthAdjust', 'text-anchor', 'dominant-baseline', 'alignment-baseline'];
  const nodes = [], blocks = new Map(), fontElements = new Map(), positioning = new Map();
  function capturePositioning(parent) {
    for (let current = parent; current; current = current.parentElement) {
      const id = idFor(current);
      if (!positioning.has(id)) {
        const computed = getComputedStyle(current);
        if (typeof current.computedStyleMap !== 'function') throw new Error('CSS Typed OM indisponível: não é seguro comparar auto/insets/margens como instruções.');
        const typed = current.computedStyleMap();
        const css = Object.fromEntries(positioningProperties.map(property => {
          if (!typedInstructionProperties.includes(property)) return [property, computed.getPropertyValue(property)];
          const value = typed.get(property);
          if (!value) throw new Error(`CSS Typed OM sem valor para ${property}.`);
          return [property, value.toString()];
        }));
        positioning.set(id, { id, path: locator(current), css, typed_instruction_properties: typedInstructionProperties, used_css: Object.fromEntries(typedInstructionProperties.map(property => [property, computed.getPropertyValue(property)])), svg_attributes: current instanceof SVGElement ? Object.fromEntries(svgPositionAttributes.map(attribute => [attribute, current.getAttribute(attribute)])) : null });
      }
      if (current === article) break;
    }
  }
  const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode, parent = node.parentElement;
    if (!node.textContent.trim() || parent.closest('svg defs,svg title,svg desc,script,style')) continue;
    const range = document.createRange(); range.selectNodeContents(node);
    const rectangles = [...range.getClientRects()].filter(rectangle => rectangle.width && rectangle.height);
    const css = getComputedStyle(parent), visible = rectangles.length > 0 && css.visibility !== 'hidden';
    const block = blockFor(parent), blockId = idFor(block), nodeId = idFor(node);
    const fragments = [];
    if (rectangles.length <= 1) {
      if (rectangles.length) fragments.push({ start: 0, end: node.textContent.length, text: node.textContent, box: box(rectangles[0]) });
    } else {
      // Character offsets distinguish changed wrapping even when line counts agree.
      let offset = 0;
      for (const character of node.textContent) {
        range.setStart(node, offset); range.setEnd(node, offset + character.length);
        const rect = [...range.getClientRects()].find(item => item.width && item.height);
        if (rect) {
          const normalized = box(rect), last = fragments.at(-1);
          if (last && Math.abs(last.box.y + last.box.height / 2 - normalized.y - normalized.height / 2) <= 1) {
            last.end = offset + character.length; last.text = node.textContent.slice(last.start, last.end);
            const right = Math.max(last.box.x + last.box.width, normalized.x + normalized.width), bottom = Math.max(last.box.y + last.box.height, normalized.y + normalized.height);
            last.box.x = Math.min(last.box.x, normalized.x); last.box.y = Math.min(last.box.y, normalized.y);
            last.box.width = right - last.box.x; last.box.height = bottom - last.box.y;
          } else fragments.push({ start: offset, end: offset + character.length, text: character, box: normalized });
        }
        offset += character.length;
      }
    }
    nodes.push({ id: nodeId, parent_id: idFor(parent), block_id: blockId, path: locator(parent), child_text_index: [...parent.childNodes].indexOf(node), text: node.textContent, visible, kind: parent.closest('svg') ? 'svg' : 'html', box: box(rectangles.length ? nodeRangeBox(node) : parent.getBoundingClientRect()), fragments, css: { family: css.fontFamily, size: parseFloat(css.fontSize), weight: css.fontWeight, style: css.fontStyle, line_height: css.lineHeight, optical_sizing: css.fontOpticalSizing, variation_settings: css.fontVariationSettings } });
    if (!blocks.has(blockId)) blocks.set(blockId, { id: blockId, path: locator(block), kind: block instanceof SVGElement ? 'svg_typographic_bbox_not_css_layout_box' : 'html_css_layout_box', box: box(block.getBoundingClientRect()), text_ids: [] });
    blocks.get(blockId).text_ids.push(nodeId);
    capturePositioning(parent);
    if (visible) fontElements.set(idFor(parent), { id: idFor(parent), path: locator(parent) });
  }
  function nodeRangeBox(node) {
    const range = document.createRange(); range.selectNodeContents(node); return range.getBoundingClientRect();
  }
  return { slide: Number(article.dataset.slide), scale, logical_canvas: { width: article.offsetWidth, height: article.offsetHeight }, nodes, blocks: [...blocks.values()], positioning: [...positioning.values()], font_elements: [...fontElements.values()] };
}

export function compareTextLayouts(screen, print, tolerance = DEFAULT_TOLERANCE) {
  const issues = [], diagnostics = [];
  assert.ok(Number.isFinite(tolerance) && tolerance >= 0, 'Tolerância geométrica inválida.');
  const geometryPolicy = deriveGeometryBudget(screen.scale, print.scale, tolerance);
  for (const [media, layout] of [['screen', screen], ['print', print]]) if (layout.scale !== undefined && (!Number.isFinite(layout.scale) || layout.scale <= 0)) issues.push({ kind: 'INVALID_CANVAS_SCALE', media, value: layout.scale });
  if (JSON.stringify(screen.logical_canvas) !== JSON.stringify(print.logical_canvas)) issues.push({ kind: 'LOGICAL_CANVAS_CHANGED', screen: screen.logical_canvas, print: print.logical_canvas });
  function compareBoxes(first, second, context) {
    const delta = Object.fromEntries(['x', 'y', 'width', 'height'].map(key => [key, second[key] - first[key]]));
    const invalid = Object.values(delta).some(value => !Number.isFinite(value));
    if (invalid || Object.values(delta).some(value => Math.abs(value) > tolerance)) {
      const record = { ...context, screen: first, print: second, delta, strict_diagnostic_limit_canvas_px: tolerance, blocking_budget_canvas_px: geometryPolicy.blocking_geometry_budget_canvas_px };
      const exceeded = invalid || Object.values(delta).some(value => Math.abs(value) > geometryPolicy.blocking_geometry_budget_canvas_px);
      diagnostics.push({ kind: 'NORMALIZED_GEOMETRY_DRIFT', ...record, exceeds_zoom_budget: exceeded });
      if (exceeded) issues.push({ kind: 'NORMALIZED_GEOMETRY_CHANGED', ...record });
    }
  }
  for (const collection of ['nodes', 'blocks']) {
    const before = new Map(screen[collection].map(item => [item.id, item])), after = new Map(print[collection].map(item => [item.id, item]));
    if (before.size !== screen[collection].length || after.size !== print[collection].length) issues.push({ kind: 'DUPLICATED_DOM_IDENTITY', collection });
    for (const id of new Set([...before.keys(), ...after.keys()])) {
      const first = before.get(id), second = after.get(id), context = { collection, id, path: first?.path ?? second?.path };
      if (!first || !second) { issues.push({ kind: 'DOM_OBJECT_MISSING_OR_REPLACED', ...context }); continue; }
      if (collection === 'nodes') {
        if (first.text !== second.text) issues.push({ kind: 'TEXT_CHANGED', ...context, screen: first.text, print: second.text });
        if (first.visible !== second.visible) issues.push({ kind: 'VISIBILITY_CHANGED', ...context, screen: first.visible, print: second.visible });
        const topology = item => item.fragments.map(fragment => [fragment.start, fragment.end, fragment.text]);
        if (JSON.stringify(topology(first)) !== JSON.stringify(topology(second))) issues.push({ kind: 'TEXT_REFLOW', ...context, screen: topology(first), print: topology(second) });
        else for (const [index, fragment] of first.fragments.entries()) compareBoxes(fragment.box, second.fragments[index].box, { ...context, observable: 'dom_range_font_metric_fragment_not_glyph_ink', fragment: index });
        if (Math.abs(first.css.size - second.css.size) > 0.1 || ['weight', 'style', 'line_height', 'optical_sizing', 'variation_settings'].some(property => first.css[property] !== second.css[property])) issues.push({ kind: 'TYPE_METRICS_INSTRUCTIONS_CHANGED', ...context, screen: first.css, print: second.css });
      }
      if (collection === 'blocks' && first.kind !== second.kind) issues.push({ kind: 'BLOCK_OBSERVABLE_CHANGED', ...context, screen: first.kind, print: second.kind });
      compareBoxes(first.box, second.box, { ...context, observable: collection === 'nodes' ? 'dom_range_font_metric_union_not_glyph_ink' : first.kind ?? 'unspecified_block_box' });
    }
  }
  const beforePositioning = new Map((screen.positioning ?? []).map(item => [item.id, item])), afterPositioning = new Map((print.positioning ?? []).map(item => [item.id, item]));
  if (beforePositioning.size !== (screen.positioning ?? []).length || afterPositioning.size !== (print.positioning ?? []).length) issues.push({ kind: 'DUPLICATED_DOM_IDENTITY', collection: 'positioning' });
  for (const id of new Set([...beforePositioning.keys(), ...afterPositioning.keys()])) {
    const first = beforePositioning.get(id), second = afterPositioning.get(id), context = { collection: 'positioning', id, path: first?.path ?? second?.path };
    if (!first || !second) { issues.push({ kind: 'DOM_OBJECT_MISSING_OR_REPLACED', ...context }); continue; }
    const cssChanges = Object.keys({ ...first.css, ...second.css }).filter(property => !samePositionInstruction(first.css[property], second.css[property])).map(property => ({ property, screen: first.css[property], print: second.css[property] }));
    if (cssChanges.length) issues.push({ kind: 'POSITIONING_INSTRUCTIONS_CHANGED', ...context, changes: cssChanges });
    if (JSON.stringify(first.svg_attributes) !== JSON.stringify(second.svg_attributes)) issues.push({ kind: 'SVG_POSITIONING_ATTRIBUTES_CHANGED', ...context, screen: first.svg_attributes, print: second.svg_attributes });
  }
  return { equal_within_tolerance: issues.length === 0, strict_geometry_matches: diagnostics.length === 0, tolerance_canvas_px: tolerance, geometry_policy: geometryPolicy, diagnostics, issues };
}

function samePositionInstruction(first, second) {
  if (first === second) return true;
  // Computed px insets can differ by Blink's subpixel layout grid after zoom.
  // This allowance is 1/16px, not the 2.25px geometry budget; a 1px authored
  // position/margin/transform change is therefore still discriminated.
  if (typeof first !== 'string' || typeof second !== 'string') return false;
  const numbers = /-?(?:\d*\.)?\d+(?:e[+-]?\d+)?/gi;
  const firstNumbers = first.match(numbers)?.map(Number) ?? [], secondNumbers = second.match(numbers)?.map(Number) ?? [];
  return first.replace(numbers, '#') === second.replace(numbers, '#') && firstNumbers.length === secondNumbers.length && firstNumbers.length > 0 && firstNumbers.every((value, index) => Math.abs(value - secondNumbers[index]) <= 1 / 16);
}

export async function collectPlatformFonts(cdp, layout, rootSelector) {
  const document = await cdp.send('DOM.getDocument', { depth: 0 });
  const records = [];
  for (const element of layout.font_elements) {
    const selector = element.path ? `${rootSelector} > ${element.path}` : rootSelector;
    const queried = await cdp.send('DOM.querySelector', { nodeId: document.root.nodeId, selector });
    assert.ok(queried.nodeId, `Elemento de fonte não localizado: ${selector}`);
    const usage = await cdp.send('CSS.getPlatformFontsForNode', { nodeId: queried.nodeId });
    records.push({ ...element, fonts: usage.fonts });
  }
  return records;
}

export function inspectPlatformFonts(records, allowedFamilies) {
  const allowed = new Set(allowedFamilies), issues = [];
  for (const record of records) {
    const used = record.fonts.filter(font => font.glyphCount > 0);
    if (!used.length) issues.push({ kind: 'MISSING_EFFECTIVE_FONT_EVIDENCE', id: record.id, path: record.path });
    for (const font of used) if (!allowed.has(font.familyName) || !font.isCustomFont) issues.push({ kind: 'UNDECLARED_EFFECTIVE_FONT', id: record.id, path: record.path, font });
  }
  return issues;
}

export function inspectPdfFonts(output, allowedPostscriptNames) {
  const allowed = new Set(allowedPostscriptNames), fonts = [], issues = [];
  for (const line of output.split('\n').slice(2).filter(value => value.trim())) {
    const match = /^(\S+)\s+(.+?)\s+(\S+)\s+(yes|no)\s+(yes|no)\s+(yes|no)\s+(\d+)\s+(\d+)\s*$/.exec(line);
    if (!match) { issues.push({ kind: 'UNPARSED_PDF_FONT_RECORD', line }); continue; }
    const name = match[1].replace(/^[A-Z]{6}\+/, '');
    const font = { name, type: match[2], encoding: match[3], embedded: match[4] === 'yes', unicode_map: match[6] === 'yes', object: Number(match[7]) };
    fonts.push(font);
    if (!allowed.has(name)) issues.push({ kind: 'UNDECLARED_PDF_FONT', font });
    if (/Type\s*3\b/.test(font.type) || !font.embedded || !font.unicode_map) issues.push({ kind: 'UNEXPECTED_PDF_FONT_REPRESENTATION', font });
  }
  if (!fonts.length) issues.push({ kind: 'PDF_FONT_INVENTORY_EMPTY' });
  return { fonts, issues };
}

async function ready(page) {
  await page.evaluate(async () => { document.documentElement.getBoundingClientRect(); await document.fonts.ready; await Promise.all([...document.images].map(image => image.decode())); });
}

export async function checkPrintLayout({ pdfPath = null, compact = false } = {}) {
  const reportPath = compact ? 'validacao/compacta/comparacao-screen-print.json' : REPORT;
  const entrySources = compact ? ['eniac-12min.html', 'compacta/deck.json', 'compacta/roteiro.json', 'compacta/motivacao.json', 'compacta/relacionados.json'] : [];
  const before = snapshotPresentation(root, entrySources);
  const deck = JSON.parse(fs.readFileSync(path.join(root, compact ? 'compacta/deck.json' : 'src/content/deck.json'), 'utf8'));
  const visibleSlides = pdfSlides(deck);
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'public/assets/fonts/manifest.json'), 'utf8'));
  // These are the internal family names of the frozen, authorized source files,
  // not guesses based on the CSS aliases Inter / JetBrains Mono Variable.
  const sourcePlatformNames = { Inter: 'Inter Variable', 'JetBrains Mono': 'JetBrains Mono' };
  assert.ok(manifest.source_families.every(family => sourcePlatformNames[family]), 'Família de origem sem identidade de plataforma explícita.');
  const allowed = { screen: manifest.source_families.map(family => sourcePlatformNames[family]), print: [...new Set(manifest.fonts.map(font => font.family))], pdf: [...new Set(manifest.fonts.map(font => `${font.family.replace(/\s+/g, '')}-${font.axes_pinned.wght}`))] };
  const report = { checked_at: new Date().toISOString(), status: 'RUNNING', mode: 'MECHANICAL_LAYOUT_COMPARISON_NOT_SCIENTIFIC_REVIEW', source_files: before.map(file => ({ path: path.join('..', file.path), sha256: file.sha256 })), source_font_platform_identities: sourcePlatformNames, allowed_fonts: allowed, slides: [], issues: [], diagnostics: [], page_errors: [], failed_requests: [], external_requests: [], limits: ['Mesmo DOM é comparado por identidade, não pelo texto. Range e bbox de SVG text medem caixas tipográficas, não contornos de tinta dos glifos; caixas HTML medem o layout CSS.', 'Diferenças acima de 0,75px permanecem localizadas nos diagnósticos. Com escalas 1 e 0,8, o orçamento separado é 1/1 + 1/0,8 = 2,25px lógicos: um passo de arredondamento de 1px CSS físico por mídia. Isso não prova a causa de cada diferença nem dispensa inspeção do PDF.', 'Redistribuição de texto entre linhas, mudança nas instruções de posicionamento (>1/16px computado), métricas CSS tipográficas e deriva acima do orçamento continuam bloqueantes. Acumulação de arredondamentos pode ultrapassar o orçamento e não é dispensada automaticamente.', 'CDP registra as fontes efetivamente usadas para glifos em HTML/SVG; fallback de fonte do sistema não é dispensado por document.fonts.check.', 'PDF só tem inventário de fontes conferido quando --pdf é fornecido; este script não renderiza nem exporta PDF.', 'Nenhum resultado desta comparação aprova ciência, citações, plágio, pintura de cada glifo ou qualidade estética.'], pdf_font_check: { state: 'NOT_REQUESTED' } };
  let server, browser;
  report.web_slide_count = deck.length;
  report.slide_page_map = pdfPageMap(deck);
  report.hidden_slide_ids = deck.filter(slide => slide.hiddenInPdf === true).map(slide => slide.id);
  try {
    server = await startServer(); browser = await launchBrowser(); report.browser = browser.version();
    const page = await browser.newPage({ viewport: { width: 1664, height: 1096 }, deviceScaleFactor: 1 });
    page.on('pageerror', error => report.page_errors.push(error.message));
    page.on('requestfailed', request => report.failed_requests.push({ url: request.url(), error: request.failure()?.errorText }));
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.protocol.startsWith('http') && url.origin !== server.url) { report.external_requests.push(url.href); return route.abort(); }
      return route.continue();
    });
    await page.goto(`${server.url}/${compact ? 'eniac-12min.html' : ''}#slide=1`, { waitUntil: 'networkidle' });
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
    // Omitted slides have no print geometry or PDF page to compare. Their web
    // composition is still checked by check-browser.mjs with the entire deck.
    for (const slide of visibleSlides) {
      await page.emulateMedia({ media: 'screen' });
      await page.evaluate(id => { location.hash = `slide=${id}`; }, slide.id);
      const selector = `.current article[data-slide="${slide.id}"]`, element = page.locator(selector);
      await element.waitFor({ state: 'visible' }); await ready(page);
      const screen = await element.evaluate(captureTextLayout);
      const screenFonts = await collectPlatformFonts(cdp, screen, selector);
      await page.emulateMedia({ media: 'print' }); await ready(page);
      const print = await element.evaluate(captureTextLayout);
      const printFonts = await collectPlatformFonts(cdp, print, selector);
      const comparison = compareTextLayouts(screen, print);
      const fontIssues = [...inspectPlatformFonts(screenFonts, allowed.screen).map(issue => ({ media: 'screen', ...issue })), ...inspectPlatformFonts(printFonts, allowed.print).map(issue => ({ media: 'print', ...issue }))];
      report.slides.push({ id: slide.id, title: slide.title, screen, print, screen_fonts: screenFonts, print_fonts: printFonts, comparison, font_issues: fontIssues });
      report.issues.push(...comparison.issues.map(issue => ({ slide: slide.id, ...issue })), ...fontIssues.map(issue => ({ slide: slide.id, ...issue })));
      report.diagnostics.push(...comparison.diagnostics.map(item => ({ slide: slide.id, ...item })));
    }
    if (pdfPath) {
      const file = path.resolve(root, pdfPath), relative = path.relative(root, file);
      assert.ok(relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative), 'PDF deve estar dentro da apresentação.');
      const result = spawnSync('pdffonts', [file], { encoding: 'utf8', maxBuffer: 4 * 1024 * 1024 });
      assert.equal(result.status, 0, result.stderr); assert.equal(result.stderr.trim(), '', 'pdffonts emitiu aviso.');
      report.pdf_font_check = { state: 'CHECKED', file: { path: path.join('..', relative), sha256: sha256(fs.readFileSync(file)) }, ...inspectPdfFonts(result.stdout, allowed.pdf), raw_output: result.stdout };
      report.issues.push(...report.pdf_font_check.issues);
    }
    assertSameSnapshot(before, snapshotPresentation(root, entrySources));
    assert.deepEqual(report.page_errors, []); assert.deepEqual(report.failed_requests, []); assert.deepEqual(report.external_requests, []);
    assert.equal(report.slides.length, visibleSlides.length);
    report.status = report.issues.length ? 'LAYOUT_OR_FONT_DIFFERENCES_FOUND' : 'LAYOUT_TOPOLOGY_AND_FONTS_MATCH_WITHIN_DECLARED_ZOOM_BUDGET';
    return report;
  } catch (error) {
    report.status = 'CHECK_FAILED'; report.error = { message: error.message, stack: error.stack }; throw error;
  } finally {
    report.finished_at = new Date().toISOString();
    fs.mkdirSync(path.dirname(path.join(root, reportPath)), { recursive: true });
    fs.writeFileSync(path.join(root, reportPath), JSON.stringify(report, null, 2) + '\n');
    if (browser) await browser.close(); if (server) await server.close();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const originalArgs = process.argv.slice(2), compact = originalArgs.includes('--compact');
  const args = originalArgs.filter(arg => arg !== '--compact'), pdfIndex = args.indexOf('--pdf');
  if (originalArgs.filter(arg => arg === '--compact').length > 1 || (args.length && !(args.length === 2 && pdfIndex === 0))) throw new Error('Uso: node scripts/check-print-layout.mjs [--compact] [--pdf caminho.pdf]');
  checkPrintLayout({ pdfPath: pdfIndex >= 0 ? args[pdfIndex + 1] : null, compact }).then(report => { console.log(JSON.stringify({ status: report.status, slides: report.slides.length, issues: report.issues.length, localized_geometry_diagnostics: report.diagnostics.length, pdf_fonts: report.pdf_font_check.state, report: compact ? 'validacao/compacta/comparacao-screen-print.json' : REPORT }, null, 2)); if (report.issues.length) process.exitCode = 1; }).catch(error => { console.error(error.message); process.exitCode = 1; });
}
