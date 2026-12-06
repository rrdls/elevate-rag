import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { launchBrowser } from '../scripts/browser.mjs';

test('Print CLI: argumentos inválidos são rejeitados antes de abrir navegador', () => {
  for (const args of [['--compact', '--compact'], ['--compact', '--desconhecido'], ['--compact', '--pdf']]) {
    const result = spawnSync(process.execPath, [new URL('../scripts/check-print-layout.mjs', import.meta.url).pathname, ...args], { encoding: 'utf8' });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Uso: node scripts\/check-print-layout\.mjs/);
  }
});
import { captureTextLayout, collectPlatformFonts, compareTextLayouts, deriveGeometryBudget, inspectPlatformFonts, inspectPdfFonts } from '../scripts/check-print-layout.mjs';

const font = fs.readFileSync(new URL('../public/assets/fonts/sans-text-400.ttf', import.meta.url)).toString('base64');
const mono = fs.readFileSync(new URL('../public/assets/fonts/mono-400.ttf', import.meta.url)).toString('base64');
const variable = fs.readFileSync(new URL('../public/assets/InterVariable.woff2', import.meta.url)).toString('base64');
const fontCss = `@font-face{font-family:FixtureSans;src:url(data:font/ttf;base64,${font})} @font-face{font-family:FixtureVariable;src:url(data:font/woff2;base64,${variable});font-weight:100 900} @font-face{font-family:FixtureMono;src:url(data:font/ttf;base64,${mono})}`;
const fixture = (printExtra = '') => `<style>${fontCss}body{margin:0}.slide{width:1600px;height:900px;font-family:FixtureVariable;font-size:28px;font-optical-sizing:none;font-variation-settings:'opsz' 14}.slide p{width:280px;margin:0;padding:0;line-height:1.3}@page{size:13.333333in 7.5in;margin:0}@media print{.slide{zoom:.8;font-family:FixtureSans}${printExtra}}</style><article class="slide" data-slide="1"><p>Texto localizado para conferir fragmentos e posições nas duas mídias.</p><svg width="500" height="150"><text x="20" y="80" style="font-size:28px">Legenda SVG</text></svg></article>`;

test('Layout: same DOM identities distinguish changed wrapping with unchanged line count', () => {
  const before = { nodes: [{ id: 'node1', path: 'p', text: 'abcd', visible: true, css: { size: 20, weight: '400' }, box: { x: 0, y: 0, width: 100, height: 40 }, fragments: [{ start: 0, end: 2, text: 'ab', box: { x: 0, y: 0, width: 30, height: 20 } }, { start: 2, end: 4, text: 'cd', box: { x: 0, y: 20, width: 30, height: 20 } }] }], blocks: [] };
  const after = structuredClone(before);
  assert.equal(compareTextLayouts(before, after).issues.length, 0);
  after.nodes[0].fragments[0].end = 1; after.nodes[0].fragments[0].text = 'a'; after.nodes[0].fragments[1].start = 1; after.nodes[0].fragments[1].text = 'bcd';
  assert.ok(compareTextLayouts(before, after).issues.some(issue => issue.kind === 'TEXT_REFLOW'));
  after.nodes[0].id = 'different DOM node';
  assert.ok(compareTextLayouts(before, after).issues.some(issue => issue.kind === 'DOM_OBJECT_MISSING_OR_REPLACED'), 'Texto idêntico nunca substitui identidade DOM.');
});

test('Geometry budget: different zooms grant only the explicit physical-pixel allowance and retain diagnostics', () => {
  assert.equal(deriveGeometryBudget(1, 0.8).blocking_geometry_budget_canvas_px, 2.25);
  assert.equal(deriveGeometryBudget(1, 1).blocking_geometry_budget_canvas_px, 0.75);
  assert.equal(deriveGeometryBudget(undefined, undefined).blocking_geometry_budget_canvas_px, 0.75);
  const before = { scale: 1, nodes: [], blocks: [{ id: 'block', kind: 'html_css_layout_box', path: 'p', box: { x: 10, y: 10, width: 200, height: 40 } }] };
  const after = structuredClone(before); after.scale = 0.8; after.blocks[0].box.y += 1;
  const withinBudget = compareTextLayouts(before, after);
  assert.deepEqual(withinBudget.issues, []);
  assert.equal(withinBudget.strict_geometry_matches, false);
  assert.equal(withinBudget.diagnostics.length, 1);
  assert.equal(withinBudget.diagnostics[0].delta.y, 1, 'A diferença bruta deve continuar localizada, não desaparecer.');
  after.blocks[0].box.y = 13;
  assert.ok(compareTextLayouts(before, after).issues.some(issue => issue.kind === 'NORMALIZED_GEOMETRY_CHANGED'));
  after.scale = 1; after.blocks[0].box.y = 11;
  assert.ok(compareTextLayouts(before, after).issues.some(issue => issue.kind === 'NORMALIZED_GEOMETRY_CHANGED'), 'Sem diferença de escala não há justificativa para esse orçamento extra.');
});

test('Typed positioning: anchored footer and automatic margins keep auto rather than comparing used coordinates as instructions', async () => {
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage({ viewport: { width: 1700, height: 1000 } });
    await page.setContent(`<style>${fontCss}body{margin:0}.slide{position:relative;width:1600px;height:900px;font-family:FixtureSans;font-size:24px;line-height:1.3}.notice{border-left:6px solid red;padding:20px}.automatic{width:300px;margin-left:auto}.centered{width:400px;margin:0 auto}.footer{position:absolute;left:56px;right:56px;bottom:23px;border-top:1px solid;padding-top:11px;font-size:17px;line-height:1.25}@media print{.slide{zoom:.8}}</style><article class="slide" data-slide="1"><div class="notice"><p class="automatic">Margem esquerda automática.</p><p class="centered">Margens automáticas dos dois lados.</p></div><footer class="footer">Rodapé ancorado por bottom.</footer></article>`);
    await page.evaluate(() => document.fonts.ready);
    const element = page.locator('.slide');
    const screen = await element.evaluate(captureTextLayout);
    await page.emulateMedia({ media: 'print' });
    const print = await element.evaluate(captureTextLayout);
    const footer = layout => layout.positioning.find(item => item.path === 'footer:nth-of-type(1)');
    assert.equal(footer(screen).css.top, 'auto');
    assert.equal(footer(print).css.top, 'auto');
    assert.equal(footer(screen).css.bottom, '23px');
    assert.notEqual(footer(screen).used_css.top, footer(print).used_css.top, 'A posição usada pode mudar por quantização, mas isso não significa que a instrução top:auto mudou.');
    const automatic = layout => layout.positioning.find(item => item.path === 'div:nth-of-type(1) > p:nth-of-type(1)');
    assert.equal(automatic(screen).css['margin-left'], 'auto');
    assert.equal(automatic(print).css['margin-left'], 'auto');
    assert.notEqual(automatic(screen).used_css['margin-left'], automatic(print).used_css['margin-left'], 'A borda quantizada altera o espaço usado pela margem automática, não a instrução.');
    assert.deepEqual(compareTextLayouts(screen, print).issues, []);

    const bottom = await page.addStyleTag({ content: '@media print{.footer{bottom:24px}}' });
    assert.ok(compareTextLayouts(screen, await element.evaluate(captureTextLayout)).issues.some(issue => issue.kind === 'POSITIONING_INSTRUCTIONS_CHANGED' && issue.changes.some(change => change.property === 'bottom' && change.screen === '23px' && change.print === '24px')), 'A mudança real de bottom por 1px continua bloqueante.');
    await bottom.evaluate(element => element.remove());
    const margin = await page.addStyleTag({ content: '@media print{.automatic{margin-left:1px}}' });
    assert.ok(compareTextLayouts(screen, await element.evaluate(captureTextLayout)).issues.some(issue => issue.kind === 'POSITIONING_INSTRUCTIONS_CHANGED' && issue.changes.some(change => change.property === 'margin-left' && change.screen === 'auto' && change.print === '1px')), 'Não dispensar a substituição real de margem automática por margem fixa.');
    await margin.evaluate(element => element.remove());
    const top = await page.addStyleTag({ content: '@media print{.footer{top:843px}}' });
    assert.ok(compareTextLayouts(screen, await element.evaluate(captureTextLayout)).issues.some(issue => issue.kind === 'POSITIONING_INSTRUCTIONS_CHANGED' && issue.changes.some(change => change.property === 'top' && change.screen === 'auto' && change.print === '843px')), 'Não dispensar a substituição real de inset automático por fixo.');
    await top.evaluate(element => element.remove());
  } finally { await browser.close(); }
});

test('Zoom discriminator: identical static font/CSS preserve rounded border/table drift but block real 1px positioning changes', async () => {
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage({ viewport: { width: 1700, height: 1000 } });
    // Independent of deck geometry: same static font, weight, rules, and DOM in
    // both media. Only the print zoom changes. Six collapsed borders reproduce
    // accumulated layout drift without changing any authored position.
    await page.setContent(`<style>${fontCss}body{margin:0}.slide{width:1600px;height:900px;font-family:FixtureSans;font-size:24px;line-height:1.3}.notice{border-left:6px solid red;padding:20px;margin:10px}.t{border-collapse:collapse;font-size:24px;line-height:1.3}.t td{border:1px solid black;padding:12px}.tail{margin:0}@media print{.slide{zoom:.8}}</style><article class="slide" data-slide="1"><div class="notice"><span>Texto com borda lateral.</span><br>Segunda linha com a mesma fonte.</div><table class="t">${Array.from({ length: 6 }, (_, index) => `<tr><td>Linha ${index + 1}</td><td>Mesmo CSS e fonte estática.</td></tr>`).join('')}</table><p class="tail">Legenda abaixo da tabela.</p><svg width="500" height="120"><text x="20" y="80">Legenda SVG</text></svg></article>`);
    await page.evaluate(() => document.fonts.ready);
    const element = page.locator('.slide');
    const screen = await element.evaluate(captureTextLayout);
    assert.equal(await page.locator('.notice').evaluate(element => getComputedStyle(element).borderLeftWidth), '6px');
    await page.emulateMedia({ media: 'print' }); await page.evaluate(() => document.fonts.ready);
    const print = await element.evaluate(captureTextLayout);
    assert.equal(await page.locator('.notice').evaluate(element => getComputedStyle(element).borderLeftWidth), '5px', '4px físicos / .8 = 5px lógicos: borda quantizada, não regra nova.');
    const rounded = compareTextLayouts(screen, print);
    assert.deepEqual(rounded.issues, [], JSON.stringify(rounded.issues));
    assert.ok(rounded.diagnostics.some(item => item.collection === 'nodes' && Math.abs(item.delta.x) >= 1), 'Deriva tipográfica reproduzida deve ser preservada.');
    assert.ok(rounded.diagnostics.some(item => item.collection === 'blocks' && item.delta.y > 1), 'Deriva acumulada de caixas CSS também deve permanecer localizada.');
    assert.ok(rounded.diagnostics.every(item => item.blocking_budget_canvas_px === 2.25));
    assert.ok(screen.blocks.some(block => block.kind === 'svg_typographic_bbox_not_css_layout_box'), 'BBox de SVG text não pode ser descrita como caixa CSS de layout.');

    const translation = await page.addStyleTag({ content: '@media print{.notice{transform:translateY(1px)}}' });
    const translated = compareTextLayouts(screen, await element.evaluate(captureTextLayout));
    assert.ok(translated.issues.some(issue => issue.kind === 'POSITIONING_INSTRUCTIONS_CHANGED' && issue.changes.some(change => change.property === 'transform')), 'Deslocamento real de 1px no ancestral é bloqueante, mesmo cabendo no orçamento geométrico.');
    await translation.evaluate(element => element.remove());

    const margin = await page.addStyleTag({ content: '@media print{.t{margin-left:1px}}' });
    assert.ok(compareTextLayouts(screen, await element.evaluate(captureTextLayout)).issues.some(issue => issue.kind === 'POSITIONING_INSTRUCTIONS_CHANGED' && issue.changes.some(change => change.property === 'margin-left')), 'Alteração real de margem de ancestral não pode ser confundida com quantização.');
    await margin.evaluate(element => element.remove());

    const svgPosition = await page.addStyleTag({ content: '@media print{svg text{x:21px}}' });
    assert.ok(compareTextLayouts(screen, await element.evaluate(captureTextLayout)).issues.some(issue => issue.kind === 'POSITIONING_INSTRUCTIONS_CHANGED' && issue.changes.some(change => change.property === 'x')), 'Posição SVG via CSS de 1px deve ser bloqueada.');
    await svgPosition.evaluate(element => element.remove());
    await page.locator('svg text').evaluate(element => element.setAttribute('x', '21'));
    assert.ok(compareTextLayouts(screen, await element.evaluate(captureTextLayout)).issues.some(issue => issue.kind === 'SVG_POSITIONING_ATTRIBUTES_CHANGED'), 'Atributo SVG alterado exige prova própria, não igualdade de textos.');
    await page.locator('svg text').evaluate(element => element.setAttribute('x', '20'));

    // A difference beyond the declared budget stays blocking; changing the
    // canvas itself must not be hidden by the coordinate normalization.
    const narrowerLine = await page.addStyleTag({ content: '@media print{.slide{width:1597px}}' });
    assert.ok(compareTextLayouts(screen, await element.evaluate(captureTextLayout)).issues.some(issue => ['NORMALIZED_GEOMETRY_CHANGED', 'LOGICAL_CANVAS_CHANGED'].includes(issue.kind)));
    await narrowerLine.evaluate(element => element.remove());

    // Same static font and authored rules in BOTH media, now with normal line
    // metrics at 16px: accumulated rounding really exceeds the budget. It must
    // not be exempted merely because another zoom fixture was acceptable.
    await page.addStyleTag({ content: '.t{font-size:16px;line-height:normal}' });
    await page.emulateMedia({ media: 'screen' });
    const accumulatedScreen = await element.evaluate(captureTextLayout);
    await page.emulateMedia({ media: 'print' });
    const accumulated = compareTextLayouts(accumulatedScreen, await element.evaluate(captureTextLayout));
    assert.ok(!accumulated.issues.some(issue => issue.kind === 'TEXT_REFLOW'));
    assert.ok(accumulated.issues.some(issue => issue.kind === 'NORMALIZED_GEOMETRY_CHANGED' && issue.collection === 'blocks' && Math.abs(issue.delta.y) > 2.25), 'Deriva acumulada acima do orçamento continua bloqueante, apesar de fonte e CSS idênticos.');
  } finally { await browser.close(); }
});

test('Layout/font: real browser accepts normalized geometry and rejects changed print layout/fallback', async () => {
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage({ viewport: { width: 1700, height: 1000 } });
    await page.setContent(fixture());
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
    await page.evaluate(() => document.fonts.ready);
    const element = page.locator('.slide');
    const screen = await element.evaluate(captureTextLayout);
    const screenFonts = await collectPlatformFonts(cdp, screen, '.slide');
    assert.deepEqual(inspectPlatformFonts(screenFonts, ['Inter Variable']), []);
    await page.emulateMedia({ media: 'print' }); await page.evaluate(() => document.fonts.ready);
    const print = await element.evaluate(captureTextLayout);
    assert.ok(Math.abs(print.scale - 0.8) < 0.001);
    const result = compareTextLayouts(screen, print);
    assert.deepEqual(result.issues, [], JSON.stringify(result.issues));
    await page.emulateMedia({ media: 'screen' });
    await page.addStyleTag({ content: '@media screen{.slide{font-optical-sizing:auto;font-variation-settings:normal}}' });
    const oldOpticalBehavior = await element.evaluate(captureTextLayout);
    assert.ok(compareTextLayouts(oldOpticalBehavior, print).issues.length > 0, 'Opsz automático no screen versus instância14 no print deve revelar diferenças métricas reais.');
    await page.emulateMedia({ media: 'print' });
    await page.addStyleTag({ content: '@media print{.slide p{width:150px}}' });
    const broken = await element.evaluate(captureTextLayout);
    assert.ok(compareTextLayouts(screen, broken).issues.some(issue => issue.kind === 'TEXT_REFLOW'), 'Reduzir largura de parágrafo no print deve reprovar.');
    await page.setContent(`<style>${fontCss}p{font-family:FixtureMono,monospace;font-size:30px}</style><article class="slide" data-slide="1" style="width:1600px;height:900px"><p>A ∥</p></article>`);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.evaluate(() => document.fonts.check('400 30px FixtureMono')), true, 'Fonte declarada está carregada apesar do glifo ausente.');
    const fallbackLayout = await page.locator('.slide').evaluate(captureTextLayout);
    const fallbackFonts = await collectPlatformFonts(cdp, fallbackLayout, '.slide');
    assert.ok(inspectPlatformFonts(fallbackFonts, ['Scientific Mono Print']).some(issue => issue.kind === 'UNDECLARED_EFFECTIVE_FONT'), 'CDP precisa detectar glifo atendido por fonte do sistema.');
  } finally { await browser.close(); }
});

test('PDF font discriminator: real Chromium PDF accepts declared font and rejects undeclared family', async t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'eniac-font-inventory-'));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage();
    await page.setContent(fixture()); await page.emulateMedia({ media: 'print' }); await page.evaluate(() => document.fonts.ready);
    const file = path.join(directory, 'fixture.pdf');
    await page.pdf({ path: file, preferCSSPageSize: true });
    const inventory = spawnSync('pdffonts', [file], { encoding: 'utf8' });
    assert.equal(inventory.status, 0); assert.equal(inventory.stderr, '');
    const accepted = inspectPdfFonts(inventory.stdout, ['ScientificSansPrintText-400']);
    assert.deepEqual(accepted.issues, []);
    assert.ok(accepted.fonts.length > 0);
    assert.ok(inspectPdfFonts(inventory.stdout, ['AnotherDeclaredFamily']).issues.some(issue => issue.kind === 'UNDECLARED_PDF_FONT'));
    await page.setContent('<p style="font-family:Arial">Texto com fonte de sistema não declarada.</p>'); await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: file });
    const fallback = spawnSync('pdffonts', [file], { encoding: 'utf8' });
    const result = inspectPdfFonts(fallback.stdout, ['ScientificSansPrintText-400']);
    assert.ok(!result.fonts.some(font => /Type\s*3/.test(font.type)), 'O contraexemplo deve passar pelo antigo teste que só rejeitava Type3.');
    assert.ok(result.issues.some(issue => issue.kind === 'UNDECLARED_PDF_FONT'));
  } finally { await browser.close(); }
});
