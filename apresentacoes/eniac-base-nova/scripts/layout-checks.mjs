/** Classify intersections without pretending that line-box overlap proves glyph collision. */
export function classifyTextOverlaps(runs, { minimumWidth = 2, minimumHeight = 2 } = {}) {
  if (!Array.isArray(runs)) throw new TypeError('runs deve ser uma lista.');
  const overlaps = [], same_block_line_intersections = [];
  for (const run of runs) {
    if (!run.box || !['left', 'right', 'top', 'bottom'].every(key => Number.isFinite(run.box[key]))) throw new TypeError('Cada run deve ter caixa geométrica finita.');
  }
  for (let i = 0; i < runs.length; i++) for (let j = i + 1; j < runs.length; j++) {
    const first = runs[i], second = runs[j];
    const width = Math.min(first.box.right, second.box.right) - Math.max(first.box.left, second.box.left);
    const height = Math.min(first.box.bottom, second.box.bottom) - Math.max(first.box.top, second.box.top);
    if (width <= minimumWidth || height <= minimumHeight) continue;
    const sameBlock = typeof first.block_id === 'string' && first.block_id.length > 0 && first.block_id === second.block_id;
    const result = {
      first: first.text, second: second.text,
      first_block: first.block_id ?? null, second_block: second.block_id ?? null,
      first_path: first.node_path ?? null, second_path: second.node_path ?? null,
      intersection: { width, height },
      classification: sameBlock ? 'SAME_DOM_TYPOGRAPHIC_BLOCK_LINE_BOXES' : 'INDEPENDENT_TEXT_OBJECTS',
    };
    (sameBlock ? same_block_line_intersections : overlaps).push(result);
  }
  return { overlaps, same_block_line_intersections, overlap_coordinate_unit: 'logical_canvas_px' };
}

/** Browser-only collector, serializable directly by Locator.evaluate(). */
export function collectTextRuns(element) {
  const canvas = element.getBoundingClientRect(), scale = canvas.width / 1600;
  const blocks = new WeakMap();
  let nextId = 1;
  function domPath(node) {
    const parts = [];
    for (let current = node; current && current !== element; current = current.parentElement) {
      const tag = current.tagName.toLowerCase();
      const siblings = [...current.parentElement?.children ?? []].filter(sibling => sibling.tagName === current.tagName);
      parts.unshift(`${tag}:nth-of-type(${siblings.indexOf(current) + 1})`);
    }
    return parts.join(' > ');
  }
  function blockFor(parent) {
    for (let current = parent; current && current !== element; current = current.parentElement) {
      // Inline emphasis belongs to the paragraph/heading. A blockified flex item,
      // inline-block or separate SVG <text> is an independent typographic object.
      const display = getComputedStyle(current).display;
      if (['block', 'inline-block', 'flow-root', 'flex', 'inline-flex', 'grid', 'inline-grid', 'table-cell', 'list-item'].includes(display)) return current;
    }
    return parent;
  }
  function record(parent, block, text, box, kind) {
    if (!blocks.has(block)) blocks.set(block, `B${String(nextId++).padStart(4, '0')}`);
    return {
      text, kind, block_id: blocks.get(block), block_path: domPath(block), node_path: domPath(parent),
      box: { left: (box.left - canvas.left) / scale, right: (box.right - canvas.left) / scale, top: (box.top - canvas.top) / scale, bottom: (box.bottom - canvas.top) / scale, width: box.width / scale, height: box.height / scale },
    };
  }
  const runs = [];
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode, parent = node.parentElement;
    if (!node.textContent.trim() || !parent || parent.closest('svg')) continue;
    const range = document.createRange(); range.selectNodeContents(node);
    const block = blockFor(parent);
    for (const box of range.getClientRects()) if (box.width && box.height) runs.push(record(parent, block, node.textContent.trim(), box, 'html_line_box'));
  }
  for (const node of element.querySelectorAll('svg text')) {
    const box = node.getBoundingClientRect();
    if (box.width && box.height) runs.push(record(node, node, node.textContent, box, 'svg_text_object'));
  }
  return runs;
}
