import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { startServer } from './server.mjs';
import { launchBrowser } from './browser.mjs';
import { classifyTextOverlaps, collectTextRuns } from './layout-checks.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const compact = process.argv.includes('--compact');
const slides = JSON.parse(fs.readFileSync(path.join(root, compact ? 'compacta/deck.json' : 'src/content/deck.json')));
const entry = compact ? '/eniac-12min.html' : '/';
const validation = compact ? 'validacao/compacta' : 'validacao';
const draft = process.argv.includes('--draft');
const out = path.join(root, validation, 'render');
fs.mkdirSync(out, { recursive: true });
const server = await startServer();
const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 1664, height: 1096 }, deviceScaleFactor: 1 });
const errors = [], external = [], failed = [];
page.on('pageerror', e => errors.push(e.message));
page.on('requestfailed', r => failed.push({ url: r.url(), error: r.failure()?.errorText }));
await page.route('**/*', route => {
  const url = new URL(route.request().url());
  if (url.protocol.startsWith('http') && url.origin !== server.url) { external.push(url.href); return route.abort(); }
  return route.continue();
});
const results = [];
const navigationChecks = [];
let completed = false;
let testFailure = null;
try {
  await page.goto(`${server.url}${entry}#slide=1`);
  await page.locator('[data-slide="1"]').waitFor({ state: 'visible' });
  await page.evaluate(() => document.fonts.ready);
  for (const s of slides) {
    await page.evaluate(id => { location.hash = `slide=${id}`; }, s.id);
    const slide = page.locator(`.current [data-slide="${s.id}"]`);
    await slide.waitFor({ state: 'visible' });
    assert.equal(await slide.locator('.pdf-visibility-status').count(), s.hiddenInPdf ? 1 : 0, `Sinalização PDF na web ${s.id}`);
    await page.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => {}))));
    const geometry = await slide.evaluate(el => {
      const r = el.getBoundingClientRect();
      const footer = el.querySelector('footer').getBoundingClientRect();
      const overflow = [];
      for (const node of el.querySelectorAll('h1,h2,h3,p,code,svg text,.mini-label,.eyebrow,.catalog-code,.dimension-value,.scope-numbers strong')) {
        const b = node.getBoundingClientRect();
        if (b.width && b.height && (b.left < r.left - 1 || b.right > r.right + 1 || b.top < r.top - 1 || b.bottom > r.bottom + 1 || (node.closest('.slide-body') && b.bottom > footer.top - 4))) overflow.push({ text: node.textContent, bounds: { x: b.x - r.x, y: b.y - r.y, width: b.width, height: b.height } });
      }
      const arrowClearance=[];
      for (const panel of el.querySelectorAll('.ee-sheet,.ee-gold-panels section,.ee-conclusion-discussion section')) {
        if (panel.scrollHeight > panel.clientHeight + 1) overflow.push({text:'Conteúdo ultrapassa painel de exemplo/conclusão',panel:panel.className});
        const bounds=panel.getBoundingClientRect();
        for (const child of panel.querySelectorAll('p,dd,li')) {
          if (child.getBoundingClientRect().bottom > bounds.bottom + 1) overflow.push({text:'Texto ultrapassa painel',panel:panel.className,content:child.textContent});
        }
      }
      if (el.querySelector('.ee-conclusions')) {
        const body=el.querySelector('.slide-body').getBoundingClientRect();
        if (el.querySelector('.ee-conclusions').getBoundingClientRect().bottom > body.bottom + 1) overflow.push({text:'Conclusão ultrapassa área de conteúdo'});
      }
      if (el.querySelector('.evaluation-outcomes')) {
        const hit=el.querySelector('.evaluation-outcome:last-child').getBoundingClientRect();
        const f1=el.querySelector('.evaluation-diagnostics > section:last-child').getBoundingClientRect();
        if (Math.abs(hit.left-f1.left) > 0.5) overflow.push({text:'Hit e F1 sem alinhamento à esquerda'});
      }
      if (el.dataset.kind === 'faucet-worked-example') {
        const panels = [...el.querySelectorAll('.fk-context-card,.fk-operations > .fk-panel')];
        for (let i=0;i<panels.length;i++) for(let j=i+1;j<panels.length;j++) {
          const a=panels[i].getBoundingClientRect(), b=panels[j].getBoundingClientRect();
          if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1 && Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1) overflow.push({text:'Caixas do fluxo da torneira se sobrepõem',panels:[i,j]});
        }
        const context=el.querySelector('.fk-context').getBoundingClientRect();
        const transfer=el.querySelector('.fk-context-transfer').getBoundingClientRect();
        const operations=el.querySelector('.fk-operations').getBoundingClientRect();
        const footer=el.querySelector('.slide-footer').getBoundingClientRect();
        const scale=r.width/1600;
        if((transfer.top-context.bottom)/scale<10 || (operations.top-transfer.bottom)/scale<10 || (footer.top-operations.bottom)/scale<16) overflow.push({text:'Fluxo sem respiro: mínimo10px entre faixas e16px antes do rodapé'});
        for(const panel of panels) if(panel.scrollHeight>panel.clientHeight+1) overflow.push({text:'Conteúdo ultrapassa sua caixa no fluxo',panel:panel.className});
      }
      for(const selector of ['.construction-step','.trace-node']) {
        const cards=[...el.querySelectorAll(selector)];
        cards.slice(0,-1).forEach((card,index)=>{
          const arrow=card.querySelector('.flow-arrow');
          if(!arrow) return;
          const a=arrow.getBoundingClientRect(),left=card.getBoundingClientRect(),right=cards[index+1].getBoundingClientRect();
          arrowClearance.push({selector,index,left:(a.left-left.right)/(r.width/1600),right:(right.left-a.right)/(r.width/1600)});
        });
      }
      el.dataset.arrowClearance=JSON.stringify(arrowClearance);
      const fonts = [...el.querySelectorAll('h1,h2,h3,p,code,svg text')].map(n => {
        const css = getComputedStyle(n), matrix = n instanceof SVGGraphicsElement ? n.getScreenCTM() : null;
        const effectivePx = parseFloat(css.fontSize) * (matrix ? Math.hypot(matrix.a,matrix.b) : r.width / 1600);
        return { text: n.textContent?.slice(0,80), px: parseFloat(css.fontSize), effective_canvas_px: effectivePx / (r.width / 1600), family: css.fontFamily };
      });
      return { width: r.width, height: r.height, title: el.querySelector('h1')?.innerText?.replace(/\s+/g, ' ').trim(), pendingLayout: !!el.querySelector('[data-layout-pending]'), text: el.innerText, overflow, fonts, images: [...el.querySelectorAll('img')].map(i => ({ src: i.getAttribute('src'), loaded: i.complete && i.naturalWidth > 0, intrinsic: [i.naturalWidth,i.naturalHeight] })), interLoaded: document.fonts.check('700 24px Inter'), monoLoaded: document.fonts.check('400 24px "JetBrains Mono Variable"') };
    });
    geometry.arrow_clearance=await slide.evaluate(el=>JSON.parse(el.dataset.arrowClearance));
    const runs = await slide.evaluate(collectTextRuns);
    Object.assign(geometry, classifyTextOverlaps(runs), { text_runs: runs });
    const file = path.join(out, `slide-${String(s.id).padStart(2,'0')}.png`);
    await slide.screenshot({ path: file });
    const result = { id: s.id, title: s.title, ...geometry, image: { path: path.relative(path.join(root,'validacao'), file), sha256: createHash('sha256').update(fs.readFileSync(file)).digest('hex') } };
    results.push(result);
    assert.equal(geometry.width, 1600, `canvas ${s.id}`); assert.equal(geometry.height, 900, `canvas ${s.id}`);
    assert.equal(geometry.title, s.title, `Título canônico da tela ${s.id}`);
    assert.equal(geometry.interLoaded, true); assert.equal(geometry.monoLoaded, true);
    assert.ok(geometry.images.every(i => i.loaded), `Imagens carregadas na tela ${s.id}`);
    assert.ok(geometry.arrow_clearance.every(g=>g.left>=1.5&&g.right>=1.5), `Folga das setas na tela ${s.id}: ${JSON.stringify(geometry.arrow_clearance)}`);
    if (!draft) { assert.equal(geometry.pendingLayout, false, `Composição pendente na ${s.id}`); assert.deepEqual(geometry.overflow, [], `Corte na ${s.id}`); assert.deepEqual(geometry.overlaps, [], `Sobreposição de texto na ${s.id}`); }
    await page.evaluate(() => document.activeElement?.blur());
    await page.keyboard.press('n');
    await page.locator('.notes').waitFor({ state: 'visible' });
    const visibleNotes = await page.locator('.notes p').allTextContents().then(paragraphs => paragraphs.join('\n\n'));
    result.speaker_notes = { verified: false, canonical_sha256: createHash('sha256').update(s.notes).digest('hex'), actual_sha256: createHash('sha256').update(visibleNotes).digest('hex'), paragraphs: await page.locator('.notes p').count() };
    assert.equal(await page.locator('.notes h2').textContent(), s.title, `Título das notas na tela ${s.id}`);
    assert.equal(visibleNotes, s.notes, `Fala integral na interface da tela ${s.id}`);
    assert.equal(await page.locator('.current article').getAttribute('data-slide'), String(s.id), 'Abrir notas não pode mudar de slide');
    result.speaker_notes.verified = true;
    await page.keyboard.press('n');
    await page.locator('.notes').waitFor({ state: 'detached' });
    await page.waitForFunction(() => Math.abs(document.querySelector('.current article').getBoundingClientRect().width - 1600) < 0.1);
  }
  assert.equal(results.filter(result => result.speaker_notes?.verified).length, slides.length, 'Todas as falas devem ter sido conferidas na UI.');
  async function pressTo(key, expected) {
    const from = await page.locator('.current article').getAttribute('data-slide');
    await page.keyboard.press(key);
    await page.waitForFunction(id => document.querySelector('.current article')?.getAttribute('data-slide') === String(id), expected);
    const actual = await page.locator('.current article').getAttribute('data-slide');
    navigationChecks.push({ key, from: Number(from), expected, actual: Number(actual) });
    assert.equal(actual, String(expected), `Tecla ${key}`);
  }
  await pressTo('Home', 1); await pressTo('ArrowRight', 2);
  await pressTo('PageDown', 3); await pressTo('PageUp', 2); await pressTo('Space', 3);
  await pressTo('End', slides.length); await pressTo('ArrowRight', slides.length); await pressTo('PageDown', slides.length); await pressTo('Space', slides.length);
  await pressTo('Home', 1); await pressTo('ArrowLeft', 1); await pressTo('PageUp', 1);
  await pressTo('ArrowRight', 2);
  const notesButton = page.getByRole('button', { name: 'Roteiro de fala', exact: true });
  await notesButton.focus(); await page.keyboard.press('Space');
  await page.locator('.notes').waitFor({ state: 'visible' });
  assert.equal(await notesButton.getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('.current article').getAttribute('data-slide'), '2', 'Space em botão focado deve ativá-lo sem avançar slide');
  navigationChecks.push({ key: 'Space', target: 'focused notes button', expected_slide: 2, notes_opened: true });
  await page.keyboard.press('Space'); await page.locator('.notes').waitFor({ state: 'detached' });
  assert.equal(await notesButton.getAttribute('aria-pressed'), 'false');
  assert.equal(await page.locator('.current article').getAttribute('data-slide'), '2');
  const nextButton = page.getByRole('button', { name: 'Próximo slide', exact: true });
  await nextButton.focus(); await page.keyboard.press('Space');
  await page.waitForFunction(() => document.querySelector('.current article')?.getAttribute('data-slide') === '3');
  assert.equal(await page.locator('.current article').getAttribute('data-slide'), '3', 'Space no botão Próximo deve avançar uma vez, não duas');
  navigationChecks.push({ key: 'Space', target: 'focused next button', from: 2, expected: 3, actual: 3 });
  await page.evaluate(() => document.activeElement?.blur());
  await page.keyboard.press('g'); assert.equal(await page.getByRole('dialog').isVisible(), true);
  assert.equal(await page.locator('.overview-grid button').count(), slides.length);
  await page.locator('.overview-grid button').nth(4).click(); assert.equal(await page.locator('.current article').getAttribute('data-slide'), '5');
  await page.reload(); assert.equal(await page.locator('.current article').getAttribute('data-slide'), '5');
  await page.goto(`${server.url}${entry}#slide=invalid`); assert.equal(await page.locator('.current article').getAttribute('data-slide'), '1');
  await page.getByRole('button', { name: 'Apresentar', exact: true }).click(); assert.equal(await page.locator('.app.clean').count(), 1); assert.equal(await page.locator('.app-header').isVisible(), false);
  await page.keyboard.press('Escape'); assert.equal(await page.locator('.app.clean').count(), 0);
  await page.setViewportSize({ width: 960, height: 720 });
  await page.waitForFunction(() => {
    const r = document.querySelector('.current article')?.getBoundingClientRect();
    return r && r.x >= 0 && r.y >= 0 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1;
  });
  const fit = await page.locator('.current article').boundingBox(); assert.ok(fit.x >= 0 && fit.x + fit.width <= 961, 'Canvas cabe no viewport menor');
  assert.ok(fit.y >= 0 && fit.y + fit.height <= 721, 'Canvas cabe na altura menor');
  assert.deepEqual(errors, []); assert.deepEqual(external, []); assert.deepEqual(failed, []);
  completed = true;
} catch (error) {
  testFailure = { message: error.message, stack: error.stack };
  throw error;
} finally {
  const receipt = { checked_at: new Date().toISOString(), status: completed ? 'COMPLETED' : 'FAILED', test_failure: testFailure, mode: draft ? 'DRAFT_DIAGNOSTIC' : 'ACCEPTANCE_TEST', expected_slides: slides.length, browser: browser.version(), slides: results, errors, external, failed, navigation_checks: navigationChecks, speaker_notes_verified: results.filter(s=>s.speaker_notes?.verified).map(s=>s.id), pending_layouts: results.filter(s=>s.pendingLayout).map(s=>s.id), overflow_slides: results.filter(s=>s.overflow.length).map(s=>s.id), overlap_slides: results.filter(s=>s.overlaps.length).map(s=>s.id), same_block_line_intersection_slides: results.filter(s=>s.same_block_line_intersections.length).map(s=>s.id), note: 'Interseções de caixas de linhas no mesmo bloco DOM são preservadas como diagnóstico; colisões entre objetos independentes permanecem bloqueantes. Medições não aprovam automaticamente clareza, glifos ou validade científica.' };
  fs.writeFileSync(path.join(root, validation, 'navegador.json'), JSON.stringify(receipt, null, 2) + '\n');
  await browser.close(); await server.close();
}
console.log(JSON.stringify({ slides: results.length, notes_verified: results.filter(s=>s.speaker_notes?.verified).length, pending: results.filter(s=>s.pendingLayout).map(s=>s.id), overflow: results.filter(s=>s.overflow.length).map(s=>s.id), overlaps: results.filter(s=>s.overlaps.length).map(s=>s.id), same_block_line_intersections: results.filter(s=>s.same_block_line_intersections.length).map(s=>s.id), mode: draft ? 'draft' : 'acceptance' }));
