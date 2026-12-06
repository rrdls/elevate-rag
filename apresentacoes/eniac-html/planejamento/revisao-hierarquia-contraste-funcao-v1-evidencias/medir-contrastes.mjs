import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { startServer } from '../../scripts/server.mjs';
import { launchBrowser } from '../../scripts/browser.mjs';
import { sha256 } from '../../scripts/prepare-audit-input.mjs';

const directory = path.dirname(fileURLToPath(import.meta.url)), project = path.resolve(directory, '../..');
const output = path.join(directory, 'contrastes-computados-v2.json');
assert.ok(!fs.existsSync(output), 'Não sobrescrever medição existente.');
const hashFile = file => sha256(fs.readFileSync(file));
const inventoryPath = path.join(project, 'validacao/slides-inventory-v2.json');
const inventory = JSON.parse(fs.readFileSync(inventoryPath, 'utf8'));
const files = [...inventory.source_files.map(item => ({ path: path.resolve(path.dirname(inventoryPath), item.path), sha256: item.sha256 })), { path: inventoryPath, sha256: hashFile(inventoryPath) }];
const verify = () => { for (const file of files) assert.equal(hashFile(file.path), file.sha256, `Fonte mudou: ${file.path}`); };
verify();
const receipt = { created_at: new Date().toISOString(), status: 'MEASURED_COMPUTED_COLORS_NOT_A_VISUAL_JUDGMENT', inventory: { path: inventoryPath, sha256: hashFile(inventoryPath) }, source_files: files, slides: [], errors: [], external: [], method: ['Todos os nós textuais visíveis HTML e SVG; color/fill computado, opacidades e fundos hit-tested no centro e quartos de cada fragmento.', 'Fundos sólidos compostos sobre branco; imagens/gradientes não são tratados como cor plana. Elementos de texto SVG são excluídos da busca do plano de fundo.', 'Luminância relativa sRGB: canal <=0,04045 dividido por12,92; demais ((c+0,055)/1,055)^2,4; pesos0,2126/0,7152/0,0722. Razão (Lmax+0,05)/(Lmin+0,05).', 'As amostras não provam a função ou a semântica. Áreas ambíguas e codificação redundante exigem inspeção localizada da imagem/código.'], limits: ['Não atribui PASS/FAIL/NA; não altera DOM, CSS ou arquivos do runtime.', 'Não interpreta bitmap/logotipo como texto: marcas oficiais exigem integridade, não recoloração.', 'Hit testing não é OCR nem certificação da pintura de todos os glifos. Fundos variáveis não resolvidos ficam explicitamente marcados.'] };
let server, browser;
try {
  server = await startServer(); browser = await launchBrowser(); receipt.browser = browser.version();
  const page = await browser.newPage({ viewport: { width: 1664, height: 1096 }, deviceScaleFactor: 1 });
  page.on('pageerror', error => receipt.errors.push(error.message));
  await page.route('**/*', route => { const url = new URL(route.request().url()); if (url.protocol.startsWith('http') && url.origin !== server.url) { receipt.external.push(url.href); return route.abort(); } return route.continue(); });
  await page.goto(`${server.url}/#slide=1`, { waitUntil: 'networkidle' });
  for (const slide of inventory.slides) {
    await page.emulateMedia({ media: 'screen' });
    await page.evaluate(id => { location.hash = `slide=${id}`; }, slide.id);
    const article = page.locator(`.current article[data-slide="${slide.id}"]`); await article.waitFor({ state: 'visible' });
    await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(image => image.decode())); });
    const currentScreenshot = await article.screenshot();
    assert.equal(sha256(currentScreenshot), slide.image.sha256, `Imagem atual não corresponde ao inventário: ${slide.id}`);
    const measurements = await article.evaluate(article => {
      const canvas = article.getBoundingClientRect(), scale = canvas.width / 1600;
      function locator(element) { const parts = []; for (let current = element; current && current !== article; current = current.parentElement) { const siblings = [...current.parentElement?.children ?? []].filter(other => other.tagName === current.tagName); parts.unshift(`${current.tagName.toLowerCase()}:nth-of-type(${siblings.indexOf(current) + 1})`); } return parts.join(' > '); }
      const rgba = value => { const match = /^rgba?\(([^)]+)\)$/.exec(value); if (!match) return null; const channels = match[1].split(/[,\s/]+/).filter(Boolean).map(Number); return channels.length >= 3 ? [...channels.slice(0, 3), channels[3] ?? 1] : null; };
      const over = (front, back) => front.slice(0, 3).map((channel, index) => channel * front[3] + back[index] * (1 - front[3]));
      const luminance = rgb => rgb.map(value => value / 255).map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4).reduce((value, channel, index) => value + channel * [0.2126, 0.7152, 0.0722][index], 0);
      function background(x, y, textParent) {
        const stack = document.elementsFromPoint(x, y);
        for (const element of stack) {
          if (!article.contains(element)) continue;
          if (element.closest('svg text')) continue;
          const style = getComputedStyle(element);
          const svgShape = element instanceof SVGGeometryElement && !['line', 'polyline'].includes(element.tagName);
          const color = rgba(svgShape ? style.fill : style.backgroundColor);
          if (!svgShape && style.backgroundImage !== 'none') return { variable: true, path: locator(element), image: style.backgroundImage };
          if (svgShape && style.fill.startsWith('url(')) return { variable: true, path: locator(element), image: style.fill };
          if (color && color[3] > 0) {
            let opacity = svgShape ? Number(style.fillOpacity) : 1;
            for (let current = element; current && article.contains(current); current = current.parentElement) opacity *= Number(getComputedStyle(current).opacity);
            const composed = over([color[0], color[1], color[2], color[3] * opacity], [255, 255, 255]);
            return { color: composed, css: svgShape ? style.fill : style.backgroundColor, opacity, path: locator(element), kind: svgShape ? 'SVG_UNDERLYING_FILL' : 'HTML_BACKGROUND' };
          }
        }
        return { color: [255, 255, 255], css: 'rgb(255, 255, 255)', path: 'article', kind: 'WHITE_CANVAS' };
      }
      const nodes = [], walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode, parent = node.parentElement;
        if (!node.textContent.trim() || parent.closest('svg defs,svg title,svg desc,script,style')) continue;
        const range = document.createRange(); range.selectNodeContents(node);
        const rectangles = [...range.getClientRects()].filter(rectangle => rectangle.width && rectangle.height);
        const style = getComputedStyle(parent);
        if (!rectangles.length || style.visibility !== 'visible') continue;
        const svg = !!parent.closest('svg'), raw = svg ? style.fill : style.color, color = rgba(raw);
        let opacity = svg ? Number(style.fillOpacity) : 1;
        for (let current = parent; current && article.contains(current); current = current.parentElement) opacity *= Number(getComputedStyle(current).opacity);
        const pairs = [];
        for (const rectangle of rectangles) for (const fraction of [0.25, 0.5, 0.75]) {
          const bg = background(rectangle.left + rectangle.width * fraction, rectangle.top + rectangle.height / 2, parent);
          if (pairs.some(pair => JSON.stringify(pair.background) === JSON.stringify(bg))) continue;
          const effective = color && bg.color ? over([color[0], color[1], color[2], color[3] * opacity], bg.color) : null;
          const a = effective && luminance(effective), b = bg.color && luminance(bg.color);
          pairs.push({ foreground: raw, opacity, background: bg, effective_foreground_rgb: effective, contrast: effective ? (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) : null });
        }
        nodes.push({ text: node.textContent, path: locator(parent), svg, font_px: parseFloat(style.fontSize), weight: style.fontWeight, role_hint: parent.closest('h1,h2') ? 'title' : parent.closest('.slide-header,.slide-footer') ? 'frame_or_credit' : 'content_or_label', pairs });
      }
      return nodes;
    });
    receipt.slides.push({ id: slide.id, title: slide.title, image: { ...slide.image, path: path.resolve(path.dirname(inventoryPath), slide.image.path) }, pdf_image: { ...slide.pdf_image, path: path.resolve(path.dirname(inventoryPath), slide.pdf_image.path) }, nodes: measurements });
  }
  verify(); assert.deepEqual(receipt.errors, []); assert.deepEqual(receipt.external, []);
  receipt.finished_at = new Date().toISOString();
  fs.writeFileSync(output, JSON.stringify(receipt, null, 2) + '\n', { flag: 'wx' });
  const pairs = receipt.slides.flatMap(slide => slide.nodes.flatMap(node => node.pairs.map(pair => ({ slide: slide.id, text: node.text, ...pair }))));
  console.log(JSON.stringify({ output, slides: receipt.slides.length, pairs: pairs.length, below_4_5: pairs.filter(pair => pair.contrast !== null && pair.contrast < 4.5), variable_or_unresolved: pairs.filter(pair => pair.contrast === null) }, null, 2));
} finally { if (browser) await browser.close(); if (server) await server.close(); }
