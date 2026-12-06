import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const hash = value => createHash('sha256').update(value).digest('hex');
const fileHash = file => hash(fs.readFileSync(file));
const json = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const unit = id => `S${String(id).padStart(3, '0')}`;

// Mechanical T03 only: a successful load cannot establish visual/scientific merit.
export function inspectLocalResources(browser, comparison, expectedSlides = 45) {
  assert.ok(Number.isInteger(expectedSlides) && expectedSlides > 0);
  assert.equal(browser.status, 'COMPLETED');
  assert.equal(comparison.status, 'LAYOUT_TOPOLOGY_AND_FONTS_MATCH_WITHIN_DECLARED_ZOOM_BUDGET');
  for (const key of ['external', 'failed', 'errors']) assert.deepEqual(browser[key], [], key);
  for (const key of ['external_requests', 'failed_requests', 'page_errors', 'issues']) assert.deepEqual(comparison[key], [], key);
  assert.equal(comparison.pdf_font_check.state, 'CHECKED');
  assert.deepEqual(comparison.pdf_font_check.issues, []);
  assert.ok(comparison.pdf_font_check.fonts.length > 0);
  for (const font of comparison.pdf_font_check.fonts) {
    assert.ok(font.embedded && font.unicode_map);
    assert.ok(comparison.allowed_fonts.pdf.includes(font.name));
  }
  assert.equal(browser.slides.length, expectedSlides); assert.equal(comparison.slides.length, expectedSlides);
  return browser.slides.map((slide, index) => {
    assert.equal(slide.id, index + 1);
    const measured = comparison.slides[index];
    assert.equal(measured.id, slide.id); assert.equal(measured.title, slide.title);
    assert.equal(slide.interLoaded, true); assert.equal(slide.monoLoaded, true);
    assert.deepEqual(measured.font_issues, []);
    for (const image of slide.images) {
      assert.match(image.src, /^\.\/assets\//);
      assert.equal(image.loaded, true);
      assert.ok(image.intrinsic.length === 2 && image.intrinsic.every(value => value > 0));
    }
    const media = {};
    for (const medium of ['screen', 'print']) {
      const records = measured[`${medium}_fonts`];
      const byParent = new Map(records.map(record => [record.id, record]));
      assert.equal(byParent.size, records.length, 'IDs CDP duplicados.');
      assert.ok(records.length > 0);
      for (const record of records) {
        const used = record.fonts.filter(font => font.glyphCount > 0);
        assert.ok(used.length > 0);
        for (const font of used) {
          assert.equal(font.isCustomFont, true, 'Fallback de sistema não permitido.');
          assert.ok(comparison.allowed_fonts[medium].includes(font.familyName));
        }
      }
      const nodes = measured[medium].nodes.filter(node => node.visible && node.text.trim());
      assert.ok(nodes.length > 0);
      const proof = nodes.map(node => {
        const mono = /Mono/.test(node.css.family);
        assert.ok(mono || /Inter|Scientific Sans/.test(node.css.family), `Papel tipográfico não reconhecido: ${node.css.family}`);
        const used = byParent.get(node.parent_id)?.fonts.filter(font => font.glyphCount > 0);
        assert.ok(used?.length, `Sem prova CDP para ${node.id}.`);
        const matches = used.filter(font => medium === 'screen'
          ? font.familyName === (mono ? 'JetBrains Mono' : 'Inter Variable')
          : font.familyName.startsWith(mono ? 'Scientific Mono' : 'Scientific Sans'));
        assert.ok(matches.length > 0, `Papel CSS não corresponde à fonte efetiva em ${unit(slide.id)}/${medium}/${node.id}.`);
        return { id: node.id, parent_id: node.parent_id, text: node.text, path: node.path, css_family: node.css.family, role: mono ? 'monospaced_code_or_formula' : 'sans_prose_or_label', actual_fonts: matches.map(font => ({ family: font.familyName, glyphs: font.glyphCount })) };
      });
      media[medium] = { font_elements: records.length, visible_text_nodes: nodes.length, mono_nodes: proof.filter(node => node.role === 'monospaced_code_or_formula').length, proof };
    }
    return { id: slide.id, title: slide.title, images: slide.images, media };
  });
}

export function mergeT03(review, judgments, expectedSlides = 45) {
  assert.ok(Number.isInteger(expectedSlides) && expectedSlides > 0);
  assert.equal(judgments.length, expectedSlides);
  const keyed = new Map(judgments.map(item => [`${item.unit}/${item.criterion}`, item]));
  assert.equal(keyed.size, expectedSlides);
  const result = structuredClone(review);
  for (let id = 1; id <= expectedSlides; id++) {
    const key = `${unit(id)}/T03`, incoming = keyed.get(key);
    assert.ok(incoming && incoming.status === 'PASS' && incoming.reason && incoming.evidence.length > 0);
    const matches = result.judgments.filter(item => `${item.unit}/${item.criterion}` === key);
    assert.equal(matches.length, 1);
    const current = matches[0];
    assert.equal(current.status, 'UNKNOWN'); assert.equal(current.reason, ''); assert.deepEqual(current.evidence, []);
    Object.assign(current, incoming);
  }
  assert.equal(result.judgments.length, review.judgments.length);
  return result;
}

export function registerT03(expectedReviewHash, {version = 'v2', expectedSlides = 45, receiptPath = 'planejamento/verificacao-fontes-locais-v1.json'} = {}) {
  assert.match(expectedReviewHash, /^[a-f0-9]{64}$/);
  assert.match(version, /^v[1-9]\d*$/);
  assert.ok(Number.isInteger(expectedSlides) && expectedSlides > 0);
  const reviewPath = path.join(PROJECT, `validacao/slides-review-${version}.json`);
  const output = path.resolve(PROJECT, receiptPath);
  assert.ok(output.startsWith(PROJECT + path.sep), 'Recibo precisa ficar dentro da apresentação.');
  assert.ok(!fs.existsSync(output), 'Não sobrescrever recibo.');
  assert.equal(fileHash(reviewPath), expectedReviewHash, 'Review concorrente alterado.');
  const files = {
    inventory: path.join(PROJECT, `validacao/slides-inventory-${version}.json`),
    browser: path.join(PROJECT, 'validacao/navegador.json'),
    comparison: path.join(PROJECT, 'validacao/comparacao-screen-print.json'),
    manifest: path.join(PROJECT, 'public/assets/fonts/manifest.json'),
    export: path.join(PROJECT, 'validacao/exportacao-pdf.json'),
    implementation: fileURLToPath(import.meta.url),
  };
  const frozen = new Map(Object.values(files).map(file => [file, fileHash(file)]));
  const freeze = file => { const digest = fileHash(file); assert.ok(!frozen.has(file) || frozen.get(file) === digest); frozen.set(file, digest); return digest; };
  const inventory = json(files.inventory), browser = json(files.browser), comparison = json(files.comparison);
  const review = json(reviewPath), exported = json(files.export), manifest = json(files.manifest);
  assert.equal(review.inventory_sha256, fileHash(files.inventory));
  assert.equal(inventory.slides.length, expectedSlides);
  assert.equal(inventory.pdf.page_count, expectedSlides);
  assert.equal(exported.pdf.page_count, expectedSlides);
  for (const record of inventory.source_files) assert.equal(freeze(path.resolve(path.dirname(files.inventory), record.path)), record.sha256);
  for (const record of comparison.source_files) assert.equal(freeze(path.resolve(path.dirname(files.comparison), record.path)), record.sha256);
  for (const record of manifest.fonts) {
    assert.equal(freeze(path.join(PROJECT, record.file)), record.sha256);
    assert.equal(freeze(path.join(PROJECT, record.source)), record.source_sha256);
  }
  const pdf = path.resolve(path.dirname(files.inventory), inventory.pdf.path);
  assert.equal(freeze(pdf), inventory.pdf.sha256);
  assert.equal(exported.pdf.sha256, inventory.pdf.sha256);
  assert.equal(comparison.pdf_font_check.file.sha256, inventory.pdf.sha256);
  const pages = inspectLocalResources(browser, comparison, expectedSlides);
  for (const page of pages) {
    const slide = inventory.slides[page.id - 1];
    assert.equal(slide.title, page.title);
    assert.equal(freeze(path.resolve(path.dirname(files.inventory), slide.image.path)), slide.image.sha256);
    assert.equal(slide.image.sha256, browser.slides[page.id - 1].image.sha256);
  }
  const receipt = {
    schema_version: 1, recorded_at: new Date().toISOString(), reviewer: '/root', scope: `T03 em ${expectedSlides} telas; conferência mecânica localizada dos recibos e dos papéis CSS/CDP, não aprovação visual/científica.`,
    selected_inputs: {version, expected_slides: expectedSlides, receipt_path: receiptPath},
    input_review_sha256: expectedReviewHash, pdf_sha256: inventory.pdf.sha256,
    sources: Object.fromEntries(Object.entries(files).map(([name, file]) => [name, { path: file, sha256: fileHash(file) }])),
    pages, frozen_inputs: [...frozen].map(([file, sha256]) => ({ path: file, sha256 })),
    limits: ['CDP mede as fontes efetivamente usadas nos elementos consultados, não os contornos de tinta nem a qualidade estética.', 'Fontes de impressão estáticas derivam das famílias autorizadas, sem exigir nomes CSS idênticos entre mídias.', 'Não aprova contraste, integridade institucional dos logos ou suporte científico. Esses critérios permanecem separados.'],
  };
  const receiptBytes = JSON.stringify(receipt, null, 2) + '\n';
  const evidence = (file, locator) => ({ path: file, sha256: file === output ? hash(receiptBytes) : fileHash(file), locator });
  for (const [file, sha256] of frozen) assert.equal(fileHash(file), sha256);
  assert.equal(fileHash(reviewPath), expectedReviewHash);
  const judgments = pages.map(page => {
    const mono = page.media.screen.proof.filter(node => node.role === 'monospaced_code_or_formula');
    const role = mono.length ? `JetBrains Mono efetiva nos ${mono.length} nós monoespaçados, incluindo «${mono[0].text.trim()}»` : 'nenhum nó monoespaçado material nesta tela; Inter efetiva na prosa e nos rótulos';
    const images = page.images.length ? page.images.map(image => `${image.src} ${image.intrinsic.join('×')}`).join('; ') : 'nenhuma imagem raster/externa necessária; composição HTML/SVG local';
    return { unit: unit(page.id), criterion: 'T03', status: 'PASS', reason: `«${page.title}»: ${page.media.screen.visible_text_nodes} nós textuais visíveis em tela e ${page.media.print.visible_text_nodes} na impressão confrontados com CDP por elemento/papel; ${role}. Recursos: ${images}. Inter/Mono carregadas; imagens decodificadas; zero requisições externas, falhas e erros nos recibos. Fontes PDF embutidas com mapa Unicode, sem família inesperada.`, evidence: [evidence(output, `/pages/${page.id - 1}/media; /pages/${page.id - 1}/images`), evidence(files.browser, `/slides/${page.id - 1}/interLoaded,monoLoaded,images; /external,/failed,/errors`), evidence(files.comparison, `/slides/${page.id - 1}/screen_fonts,print_fonts,font_issues; /pdf_font_check; /external_requests,/failed_requests,/page_errors`), evidence(files.manifest, '/fonts: derivados estáticos e arquivos de origem por SHA-256')], na_condition: null };
  });
  const result = mergeT03(review, judgments, expectedSlides);
  for (const [file, sha256] of frozen) assert.equal(fileHash(file), sha256);
  assert.equal(fileHash(reviewPath), expectedReviewHash, 'Review concorrente alterado antes da aplicação.');
  fs.writeFileSync(output, receiptBytes, { flag: 'wx' });
  fs.writeFileSync(reviewPath, JSON.stringify(result, null, 2) + '\n');
  return { recorded: expectedSlides, nodes: pages.reduce((sum, page) => sum + page.media.screen.visible_text_nodes + page.media.print.visible_text_nodes, 0), output, output_sha256: fileHash(output), review_sha256: fileHash(reviewPath) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    assert.equal(process.argv.length, 4); assert.equal(process.argv[2], '--apply');
    console.log(JSON.stringify(registerT03(process.argv[3]), null, 2));
  } catch (error) { console.error(error.stack); process.exitCode = 1; }
}
