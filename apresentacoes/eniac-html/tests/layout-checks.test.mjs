import test from 'node:test';
import assert from 'node:assert/strict';
import { classifyTextOverlaps, collectTextRuns } from '../scripts/layout-checks.mjs';
import { launchBrowser } from '../scripts/browser.mjs';

const run = (block_id, text, left = 0, top = 0, width = 100, height = 40) => ({ block_id, text, box: { left, top, right: left + width, bottom: top + height }, node_path: `fixture-${block_id}` });

test('V04: multiline heading line-box intersections remain diagnostic, not silently dropped', () => {
  const runs = [run('DOM-h1-1', 'First line', 0, 0), run('DOM-h1-1', 'Second line', 0, 32)];
  const original = structuredClone(runs);
  const result = classifyTextOverlaps(runs);
  assert.equal(result.overlaps.length, 0);
  assert.equal(result.same_block_line_intersections.length, 1);
  assert.deepEqual(result.same_block_line_intersections[0].intersection, { width: 100, height: 8 });
  assert.deepEqual(runs, original, 'Classificador puro não modifica as medições.');
});
test('V04 discriminator: independent SVG label and HTML caption collision is blocking', () => {
  const result = classifyTextOverlaps([run('DOM-svg-text-1', '100', 0, 0), run('DOM-caption-2', 'Legend', 40, 15)]);
  assert.equal(result.overlaps.length, 1);
  assert.equal(result.same_block_line_intersections.length, 0);
  assert.equal(result.overlaps[0].classification, 'INDEPENDENT_TEXT_OBJECTS');
});
test('V04 discriminator: identical strings NEVER exempt different DOM blocks', () => {
  const result = classifyTextOverlaps([run('DOM-label-1', '100'), run('DOM-label-2', '100')]);
  assert.equal(result.overlaps.length, 1);
  assert.equal(result.same_block_line_intersections.length, 0);
});
test('V04: missing/empty block identities fail closed as independent objects', () => {
  for (const id of [undefined, null, '']) {
    assert.equal(classifyTextOverlaps([run(id, 'same'), run(id, 'same')]).overlaps.length, 1);
  }
});
test('V04: disjoint/touching boxes and the pre-existing 2px threshold are retained', () => {
  assert.equal(classifyTextOverlaps([run('A', 'one'), run('B', 'two', 100)]).overlaps.length, 0);
  assert.equal(classifyTextOverlaps([run('A', 'one'), run('B', 'two', 98)]).overlaps.length, 0);
  assert.equal(classifyTextOverlaps([run('A', 'one'), run('B', 'two', 97)]).overlaps.length, 1);
});
test('V04 discriminator: dropping/changing DOM identity changes classification, never text content', () => {
  const runs = [run('shared-heading', 'original'), run('shared-heading', 'other')];
  assert.equal(classifyTextOverlaps(runs).same_block_line_intersections.length, 1);
  runs[1].text = runs[0].text;
  assert.equal(classifyTextOverlaps(runs).same_block_line_intersections.length, 1);
  runs[1].block_id = 'independent-heading';
  assert.equal(classifyTextOverlaps(runs).overlaps.length, 1);
});
test('V04: invalid measured geometry is rejected, not interpreted as no overlap', () => {
  const broken = run('A', 'bad'); broken.box.left = NaN;
  assert.throws(() => classifyTextOverlaps([broken]), /geométrica finita/);
});
test('V04: actual isolated DOM distinguishes inline emphasis, flex items, SVG and captions', async () => {
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage({ viewport: { width: 1800, height: 1100 } });
    await page.setContent(`<style>article{position:relative;width:1600px;height:900px;font-family:Arial}h1{font-size:40px;line-height:.8;width:220px;margin:0}p{margin:0}.caption{position:absolute;left:500px;top:50px;font-size:24px}.duplicate{position:absolute;left:900px;top:80px;font-size:24px}.flex{position:absolute;top:200px;display:flex;font-size:24px}.flex span+span{margin-left:-30px}svg{position:absolute;left:0;top:0}</style><article><h1>Primeira<br><em>Segunda</em></h1><svg width="800" height="200"><text x="500" y="70" font-size="24">Legenda</text></svg><p class="caption">Legenda</p><p class="duplicate">Duplicado</p><p class="duplicate">Duplicado</p><div class="flex"><span>Flex item</span><span>Flex item</span></div></article>`);
    const runs = await page.locator('article').evaluate(collectTextRuns);
    const heading = runs.filter(item => item.block_path.startsWith('h1:'));
    assert.ok(heading.length >= 2);
    assert.equal(new Set(heading.map(item => item.block_id)).size, 1, 'Inline <em> continua no mesmo bloco do h1.');
    const result = classifyTextOverlaps(runs);
    assert.ok(result.same_block_line_intersections.some(item => item.first === 'Primeira' && item.second === 'Segunda'));
    assert.ok(result.overlaps.some(item => item.first === 'Legenda' && item.second === 'Legenda'), 'Igualdade de texto não pode esconder SVG/caption sobrepostos.');
    assert.ok(result.overlaps.some(item => item.first === 'Duplicado' && item.second === 'Duplicado'), 'Parágrafos separados continuam independentes.');
    const flex = runs.filter(item => item.text === 'Flex item');
    assert.equal(new Set(flex.map(item => item.block_id)).size, 2, 'Filhos blockificados pelo flex não se tornam um bloco único.');
    assert.ok(result.overlaps.some(item => item.first === 'Flex item' && item.second === 'Flex item'));
  } finally {
    await browser.close();
  }
});
