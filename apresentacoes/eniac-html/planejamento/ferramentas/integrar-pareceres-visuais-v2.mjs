import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { sha256, validatePdfGeometry, validateExtractedText } from '../../scripts/export-pdf.mjs';

export const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const REPOSITORY = path.resolve(PROJECT, '../..');
const SKILL = path.join(REPOSITORY, '.agents/skills/create-html-slides');
const BASELINE = '6ddaa2c4bcde9b6a28400db83a30dd9ebe19ef30';
const PDF_SHA = '7d10a5c50563233875bf36f6fa4fa2876a59da4e90d04c0ada6c2c06eff657b1';
export const CRITERIA = Object.freeze(['T01', 'T02', 'V02', 'V04']);
const REVIEW = path.join(PROJECT, 'validacao/slides-review-v2.json');
const INVENTORY = path.join(PROJECT, 'validacao/slides-inventory-v2.json');
const DEFAULT_DIRECTORY = path.join(PROJECT, 'planejamento/integracao-visual-v2');
const sourceNames = ['revisao-pdf-01-21-v4.json', 'revisao-pdf-01-21-v3.json', 'revisao-pdf-01-21-v2.json', 'revisao-pdf-22-40-v1.json', 'revisao-pdf-41-45-v1.md'];
const hashFile = file => sha256(fs.readFileSync(file));
const keyOf = judgment => `${judgment.unit}/${judgment.criterion}`;
const unit = id => `S${String(id).padStart(3, '0')}`;
const expectedPairs = (first = 1, last = 45) => Array.from({ length: last - first + 1 }, (_, index) => CRITERIA.map(criterion => `${unit(first + index)}/${criterion}`)).flat();
const jsonBytes = value => JSON.stringify(value, null, 2) + '\n';

function run(command, args, options = {}) {
  const result = spawnSync(command, args, { cwd: REPOSITORY, maxBuffer: 32 * 1024 * 1024, ...options });
  assert.equal(result.status, 0, `${command} falhou: ${result.stderr?.toString()}`);
  assert.equal(result.stderr?.toString().trim() ?? '', '', `${command} emitiu aviso.`);
  return result.stdout;
}

function gitBytes(file) {
  return run('git', ['show', `${BASELINE}:${path.relative(REPOSITORY, file).split(path.sep).join('/')}`]);
}

export function parseFinalMarkdown(markdown) {
  const judgments = [], images = new Map();
  const lines = markdown.split('\n');
  for (const [index, line] of lines.entries()) {
    const cells = line.split('|').slice(1, -1).map(cell => cell.trim());
    if (!/^4[1-5]$/.test(cells[0] ?? '')) continue;
    const id = Number(cells[0]);
    if (cells.length === 5) {
      for (const [column, criterion] of CRITERIA.entries()) {
        assert.ok(cells[column + 1].startsWith('PASS: '), `Parecer Markdown sem PASS literal: ${id}/${criterion}.`);
        const reason = cells[column + 1].slice('PASS: '.length);
        assert.ok(reason.trim(), 'Razão Markdown vazia.');
        judgments.push({ unit: unit(id), criterion, status: 'PASS', reason, source_locator: `linha ${index + 1}; coluna ${column + 2} (${criterion}); tabela Observações localizadas` });
      }
    } else if (cells.length === 3) {
      assert.ok(!images.has(id), `Hashes duplicados no Markdown: ${id}.`);
      const hashes = cells.slice(1).map(cell => /^`([a-f0-9]{64})`$/.exec(cell)?.[1]);
      assert.ok(hashes.every(Boolean), `Hash Markdown inválido: ${id}.`);
      images.set(id, { browser: hashes[0], pdf: hashes[1] });
    } else throw new Error(`Linha de parecer inesperada: ${index + 1}.`);
  }
  assert.deepEqual(judgments.map(keyOf).sort(), expectedPairs(41, 45).sort(), 'Markdown deve conter exatamente os 20 pares esperados.');
  assert.deepEqual([...images.keys()], [41, 42, 43, 44, 45]);
  return { judgments, images };
}

export function imageHashesOf(judgment, id) {
  const stem = `slide-${String(id).padStart(2, '0')}.png`;
  const entries = judgment.evidence ?? [];
  const one = expression => {
    const found = entries.filter(item => expression.test(item.path) && path.basename(item.path) === stem);
    assert.equal(found.length, 1, `${keyOf(judgment)}: é necessária uma prova PNG inequívoca de cada mídia.`);
    assert.match(found[0].sha256, /^[a-f0-9]{64}$/);
    return found[0].sha256;
  };
  return { browser: one(/\/(?:browser|render)\//), pdf: one(/\/(?:pdf|pdf-render)\//) };
}

export function assertImageIdentity(recorded, current, context) {
  assert.deepEqual(recorded, current, `${context}: identidade visual não demonstrada pelos hashes; não transferir por ID.`);
}

function exactJudgments(judgments, first, last) {
  assert.deepEqual(judgments.map(keyOf).sort(), expectedPairs(first, last).sort(), 'Cobertura visual ausente, duplicada ou fora do escopo.');
  for (const judgment of judgments) {
    assert.equal(judgment.status, 'PASS', `Não converter estado de ${keyOf(judgment)}.`);
    assert.ok(typeof judgment.reason === 'string' && judgment.reason.trim(), 'Razão localizada ausente.');
  }
}

export function mergeVisualJudgments(review, imported) {
  exactJudgments(imported, 1, 45);
  assert.equal(review.judgments.length, 545);
  const transfer = new Map(imported.map(judgment => [keyOf(judgment), judgment]));
  const result = structuredClone(review);
  const changed = [];
  result.judgments = result.judgments.map(original => {
    const replacement = transfer.get(keyOf(original));
    assert.equal(original.status, 'UNKNOWN', 'Este pacote exige o registro inicial: reconciliar manualmente mudanças concorrentes.');
    assert.equal(original.reason, ''); assert.deepEqual(original.evidence, []); assert.equal(original.na_condition, null);
    if (!replacement) return original;
    changed.push(keyOf(original));
    return { ...original, status: replacement.status, reason: replacement.reason, evidence: replacement.evidence, import_origin: replacement.import_origin };
  });
  assert.deepEqual(changed.sort(), expectedPairs().sort(), 'Não importar pares por aproximação.');
  assert.equal(result.judgments.filter(item => item.status === 'UNKNOWN').length, 365);
  return result;
}

export async function prepareVisualIntegration(directory = DEFAULT_DIRECTORY) {
  directory = path.resolve(directory);
  assert.ok(!fs.existsSync(directory), 'Diretório de proposta já existe; não sobrescrever histórico.');
  const paths = Object.fromEntries(['reconciliacao', 'pares-importados', 'proposta-review', 'review-original', 'gate-diagnostico', 'execucao'].map(name => [name, path.join(directory, `${name}.json`)]));
  const frozen = new Map();
  const freeze = file => {
    file = path.resolve(file);
    const value = hashFile(file);
    assert.ok(!frozen.has(file) || frozen.get(file) === value, `Entrada mudou: ${file}`);
    frozen.set(file, value);
    return value;
  };
  const read = file => { freeze(file); return JSON.parse(fs.readFileSync(file, 'utf8')); };
  const ref = (file, locator) => ({ path: path.resolve(file), sha256: freeze(file), locator });
  const verify = () => { for (const [file, hash] of frozen) assert.equal(hashFile(file), hash, `Entrada mudou durante a reconciliação: ${file}`); };
  freeze(fileURLToPath(import.meta.url));
  const review = read(REVIEW), inventory = read(INVENTORY);
  assert.equal(review.inventory_sha256, hashFile(INVENTORY));
  assert.equal(review.catalog_sha256, freeze(path.join(SKILL, 'references/review-criteria.json')));
  for (const record of inventory.source_files) assert.equal(freeze(path.resolve(path.dirname(INVENTORY), record.path)), record.sha256, `Fonte atual diverge do inventário: ${record.path}`);
  const deck = read(path.join(PROJECT, 'src/content/deck.json'));
  assert.deepEqual(deck.map(slide => slide.id), Array.from({ length: 45 }, (_, index) => index + 1));
  const browserPath = path.join(PROJECT, 'validacao/navegador.json'), exportPath = path.join(PROJECT, 'validacao/exportacao-pdf.json');
  const browser = read(browserPath), exported = read(exportPath);
  assert.equal(browser.status, 'COMPLETED'); assert.equal(exported.status, 'TECHNICAL_EXPORT_VERIFIED_DRAFT');
  const pdf = path.resolve(path.dirname(exportPath), exported.pdf.path);
  assert.equal(freeze(pdf), PDF_SHA); assert.equal(inventory.pdf.sha256, PDF_SHA); assert.equal(exported.pdf.sha256, PDF_SHA);
  const historicalBrowser = JSON.parse(gitBytes(browserPath).toString('utf8'));
  const imageProofs = [];
  for (const [index, slide] of inventory.slides.entries()) {
    const id = index + 1;
    assert.equal(slide.id, id); assert.equal(slide.title, deck[index].title); assert.equal(browser.slides[index].title, slide.title);
    assert.equal(exported.pages[index].title, slide.title);
    assert.deepEqual(browser.slides[index].fonts, historicalBrowser.slides[index].fonts, `Medições de fonte mudaram na tela ${id}.`);
    assert.equal(browser.slides[index].text, historicalBrowser.slides[index].text, `Texto visível mudou na tela ${id}.`);
    const images = {};
    for (const [media, record, receiptRecord] of [['browser', slide.image, browser.slides[index].image], ['pdf', slide.pdf_image, exported.raster_pages[index].image]]) {
      const file = path.resolve(path.dirname(INVENTORY), record.path), current = fs.readFileSync(file), historical = gitBytes(file);
      assert.ok(current.equals(historical), `PNG ${media}/${id} não é byte a byte igual ao checkpoint examinado.`);
      assert.equal(freeze(file), record.sha256); assert.equal(record.sha256, receiptRecord.sha256);
      images[media] = { path: file, sha256: record.sha256, historical_sha256: sha256(historical), same_bytes: true };
    }
    imageProofs.push({ id, ...images, visible_text_equal_to_baseline: true, browser_font_measurements_equal_to_baseline: true });
  }
  const sourceRecords = new Map();
  for (const name of sourceNames) {
    const file = path.join(PROJECT, 'planejamento', name), bytes = fs.readFileSync(file);
    assert.ok(bytes.equals(gitBytes(file)), `Parecer mudou desde o checkpoint: ${name}`);
    freeze(file); sourceRecords.set(name, { file, value: name.endsWith('.json') ? JSON.parse(bytes) : bytes.toString('utf8') });
  }
  const first = sourceRecords.get(sourceNames[0]), prior = sourceRecords.get(sourceNames[1]), oldest = sourceRecords.get(sourceNames[2]), middle = sourceRecords.get(sourceNames[3]), final = sourceRecords.get(sourceNames[4]);
  assert.equal(first.value.previous_review.sha256, hashFile(prior.file));
  assert.equal(prior.value.previous_review.sha256, hashFile(oldest.file));
  assert.equal(first.value.catalog.sha256, review.catalog_sha256);
  assert.equal(first.value.protocol.sha256, freeze(path.join(SKILL, 'references/review-protocol.md')));
  exactJudgments(first.value.judgments, 1, 21); exactJudgments(middle.value.judgments, 22, 40);
  assert.equal(middle.value.reconciliation.current_pdf.sha256, '041af95549dc93ab5e37fbc07b164260b345f9bc0328113a6253f667914168e8');
  const markdown = parseFinalMarkdown(final.value);
  const priorMaps = [prior, oldest].map(item => new Map(item.value.judgments.map(judgment => [keyOf(judgment), judgment])));
  function checkFirstChain(judgment) {
    const id = Number(judgment.unit.slice(1)), current = { browser: imageProofs[id - 1].browser.sha256, pdf: imageProofs[id - 1].pdf.sha256 };
    assertImageIdentity(imageHashesOf(judgment, id), current, keyOf(judgment));
    const reconciliation = first.value.reconciliation.find(item => item.page === id);
    assert.equal(reconciliation.new_browser_sha256, current.browser); assert.equal(reconciliation.new_pdf_raster_sha256, current.pdf);
    if (judgment.mode === 'SHA256_RECONCILIATION_WITH_V3') {
      const previous = priorMaps[0].get(keyOf(judgment));
      assert.equal(previous.status, 'PASS'); assert.ok(judgment.reason.endsWith(previous.reason), 'Razão reconciliada não conserva a observação anterior.');
      assertImageIdentity(imageHashesOf(previous, id), current, `v3/${keyOf(judgment)}`);
      assert.equal(reconciliation.browser_png_equal_to_v3, true); assert.equal(reconciliation.pdf_raster_equal_to_v3, true); assert.equal(reconciliation.browser_font_measurements_equal_to_v3, true);
      if (previous.mode === 'SHA256_RECONCILIATION_WITH_EXAMINED_V2') {
        const original = priorMaps[1].get(keyOf(judgment));
        assert.equal(original.status, 'PASS'); assert.ok(previous.reason.endsWith(original.reason));
        assertImageIdentity(imageHashesOf(original, id), current, `v2/${keyOf(judgment)}`);
      } else assert.equal(previous.mode, 'NEW_PIXEL_EXAMINATION');
    } else assert.equal(judgment.mode, 'NEW_PIXEL_AND_DOM_EXAMINATION');
  }
  const imported = [];
  function transfer(judgment, source, sourceLocator) {
    const id = Number(judgment.unit.slice(1)), image = imageProofs[id - 1];
    imported.push({ unit: judgment.unit, criterion: judgment.criterion, status: judgment.status, reason: judgment.reason,
      evidence: [
        ref(image.browser.path, `Tela ${id}, screenshot atual; bytes idênticos ao arquivo examinado no checkpoint ${BASELINE}. Elemento: ${sourceLocator}.`),
        ref(image.pdf.path, `Página ${id}, raster PDF atual; identidade verificada com o parecer e checkpoint, sem confundir antialias navegador/PDF.`),
        ref(source.file, sourceLocator),
        ref(browserPath, `/slides/${id - 1}; width/height/fonts/overflow/overlaps/text_runs`),
        ref(exportPath, `/pages/${id - 1}; /raster_pages/${id - 1}`),
        ref(pdf, `Página ${id}: MediaBox e rotação relidos do PDF ${PDF_SHA} com pdf-lib; título extraído novamente por pdftotext.`),
        { path: paths.reconciliacao, sha256: null, locator: `/pages/${id - 1}; /image_proofs/${id - 1}; /source_chains` },
      ],
      import_origin: { source: ref(source.file, sourceLocator), original_reason_sha256: sha256(judgment.reason), mode: 'MECHANICAL_TRANSFER_OF_ROOT_EXAMINED_LOCAL_JUDGMENT_NOT_NEW_REVIEW' },
    });
  }
  for (const [index, judgment] of first.value.judgments.entries()) { checkFirstChain(judgment); transfer(judgment, first, `/judgments/${index} (${keyOf(judgment)}); /reconciliation`); }
  for (const [index, judgment] of middle.value.judgments.entries()) {
    const id = Number(judgment.unit.slice(1)), old = middle.value.pages.find(page => page.id === id), reconciled = middle.value.reconciliation.pages.find(page => page.id === id);
    const current = { browser: imageProofs[id - 1].browser.sha256, pdf: imageProofs[id - 1].pdf.sha256 };
    assertImageIdentity(imageHashesOf(judgment, id), current, keyOf(judgment));
    assertImageIdentity({ browser: old.browser.sha256, pdf: old.pdf.sha256 }, current, `página examinada ${id}`);
    assert.equal(old.individually_opened_pdf, true); assert.equal(old.browser_inspected_current_freeze, true);
    assert.equal(reconciled.same_bytes, true); assert.equal(reconciled.same_browser_bytes, true);
    for (const item of [reconciled.previous, reconciled.current, reconciled.receipt_image]) assert.equal(item.sha256, current.pdf);
    assert.deepEqual(old.checks.find(item => keyOf(item) === keyOf(judgment)), judgment, 'Razão/estado no resumo diverge do exame por página.');
    transfer(judgment, middle, `/judgments/${index} (${keyOf(judgment)}); /pages/${id - 22}/checks; /reconciliation/pages/${id - 22}`);
  }
  for (const judgment of markdown.judgments) {
    const id = Number(judgment.unit.slice(1));
    assertImageIdentity(markdown.images.get(id), { browser: imageProofs[id - 1].browser.sha256, pdf: imageProofs[id - 1].pdf.sha256 }, keyOf(judgment));
    transfer(judgment, final, judgment.source_locator);
  }
  exactJudgments(imported, 1, 45);
  const pdfBytes = fs.readFileSync(pdf);
  const geometry = await validatePdfGeometry(pdfBytes, 45);
  const text = run('pdftotext', ['-layout', '-enc', 'UTF-8', pdf, '-'], { encoding: 'utf8' });
  const textPages = validateExtractedText(text, deck);
  assert.equal(sha256(text), exported.extracted_text.sha256, 'Extração nativa atual diverge da extração vinculada no exportador.');
  const pages = geometry.map((page, index) => {
    assert.deepEqual(page.media_box, exported.pages[index].media_box); assert.equal(page.rotation, exported.pages[index].rotation);
    return { ...page, title: deck[index].title, native_text: textPages[index] };
  });
  verify();
  const receipt = {
    schema_version: 1, created_at: new Date().toISOString(), status: 'MECHANICAL_VISUAL_RECONCILIATION_PREPARED_NOT_CANONICALLY_APPLIED',
    baseline_commit: BASELINE, input_review: ref(REVIEW, 'Todos os 545 pares iniciais UNKNOWN'), inventory: ref(INVENTORY, '45 telas e fontes congeladas'), pdf: ref(pdf, '45 páginas relidas'),
    source_chains: sourceNames.map(name => { const source = sourceRecords.get(name); return { ...ref(source.file, 'Parecer histórico preservado; razões e hashes verificados contra git show'), same_bytes_as_baseline: true }; }),
    source_chain_checks: {
      pages_01_21: { pairs: 84, reviewed_pdf_sha256: first.value.pdf.sha256, v4_previous_sha256: first.value.previous_review.sha256, v3_actual_sha256: hashFile(prior.file), v3_previous_sha256: prior.value.previous_review.sha256, v2_actual_sha256: hashFile(oldest.file), inherited_reasons_checked_literally: true, updated_images_checked_against_current_bytes: true },
      pages_22_40: { pairs: 76, initially_reviewed_pdf_sha256: middle.value.pdf.sha256, reconciled_pdf_sha256: middle.value.reconciliation.current_pdf.sha256, all_19_reported_reconciliations_and_original_png_hashes_match_current: true, page_checks_equal_summary_judgments: true },
      pages_41_45: { pairs: 20, reviewed_pdf_sha256: '041af95549dc93ab5e37fbc07b164260b345f9bc0328113a6253f667914168e8', literal_markdown_reasons_and_all_10_png_hashes_checked: true, reviewer_role: 'root/coordenador, não independente, conforme o parecer' },
      current_pdf_sha256: PDF_SHA,
    },
    image_proofs: imageProofs, pages,
    commands: [{ command: 'git show', detail: `${BASELINE}: caminhos exatos dos 5 pareceres, 90 PNGs e recibo de navegador; buffers comparados, não apenas IDs.` }, { command: 'pdf-lib / validatePdfGeometry', detail: 'PDF atual relido: 45 MediaBoxes/rotações e objetos nativos; não copiados do recibo antigo.' }, { command: 'pdftotext', args: ['-layout', '-enc', 'UTF-8', pdf, '-'], stdout_sha256: sha256(text), stderr: '', title_checks: 45 }],
    frozen_inputs: [...frozen].map(([file, hash]) => ({ path: file, sha256: hash })),
    limits: ['Transfere exatamente 180 juízos locais já examinados; não produz nova avaliação estética ou científica.', '365 outros critérios permanecem UNKNOWN. T03, demais visuais, ciência e conjunto não são aprovados.', 'O PDF mudou de hash; a reconciliação depende da igualdade dos 90 PNGs, fontes/texto visível históricos e geometria/títulos reais relidos. Não é simples troca de hash nem transferência por ID.', 'Razões são literais dos pareceres; referências temporárias antigas permanecem como história no parecer, mas não são a única nem a principal prova do candidato atual.'],
  };
  fs.mkdirSync(directory, { recursive: false });
  const write = (file, value) => fs.writeFileSync(file, jsonBytes(value), { flag: 'wx' });
  write(paths.reconciliacao, receipt);
  const receiptHash = hashFile(paths.reconciliacao);
  for (const judgment of imported) judgment.evidence.at(-1).sha256 = receiptHash;
  const candidate = mergeVisualJudgments(review, imported);
  write(paths['pares-importados'], { schema_version: 1, imported_count: 180, criteria: CRITERIA, reconciliation: { path: paths.reconciliacao, sha256: receiptHash }, judgments: imported });
  write(paths['review-original'], review);
  write(paths['proposta-review'], candidate);
  const gate = spawnSync('python3', [path.join(SKILL, 'scripts/review_slides.py'), 'gate', '--inventory', INVENTORY, '--review', paths['proposta-review'], '--report', paths['gate-diagnostico']], { cwd: REPOSITORY, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
  assert.equal(gate.status, 1, `Gate diagnóstico deveria rejeitar: ${gate.stderr}`);
  const report = JSON.parse(fs.readFileSync(paths['gate-diagnostico'], 'utf8'));
  assert.equal(report.decision, 'REJECTED_RECORD'); assert.equal(report.coverage.recorded_judgments, 545);
  assert.deepEqual(report.coverage.statuses, { PASS: 180, UNKNOWN: 365 });
  assert.equal(report.errors.length, 365 * 3);
  assert.ok(report.errors.every(error => /julgamento bloqueante UNKNOWN|reason localizada obrigatória|evidência obrigatória, inclusive para NA/.test(error)), 'Erro de esquema/evidência não pode ser dispensado como UNKNOWN.');
  verify();
  write(paths.execucao, { created_at: new Date().toISOString(), status: 'PROPOSAL_ONLY_CANONICAL_REVIEW_UNCHANGED', gate_command: ['python3', path.join(SKILL, 'scripts/review_slides.py'), 'gate', '--inventory', INVENTORY, '--review', paths['proposta-review'], '--report', paths['gate-diagnostico']], gate_exit_code: gate.status, gate_stderr: gate.stderr, gate_coverage: report.coverage, expected_unknown_errors: report.errors.length, canonical_review_sha256_before_and_after: receipt.input_review.sha256, outputs: Object.fromEntries(Object.entries(paths).filter(([name]) => name !== 'execucao').map(([name, file]) => [name, { path: file, sha256: hashFile(file) }])) });
  return { directory, paths, hashes: Object.fromEntries(Object.entries(paths).map(([name, file]) => [name, hashFile(file)])), canonical_review_unchanged: hashFile(REVIEW) === receipt.input_review.sha256, coverage: report.coverage, gate_errors: report.errors.length };
}

export function applyReviewedProposal(directory, expectedCandidateHash) {
  assert.match(expectedCandidateHash, /^[a-f0-9]{64}$/, 'Aplicação exige SHA-256 integral do candidato conferido pelo coordenador.');
  directory = path.resolve(directory);
  const candidatePath = path.join(directory, 'proposta-review.json'), receiptPath = path.join(directory, 'reconciliacao.json');
  assert.equal(hashFile(candidatePath), expectedCandidateHash, 'Candidato mudou depois da conferência.');
  const receipt = JSON.parse(fs.readFileSync(receiptPath, 'utf8'));
  for (const item of receipt.frozen_inputs) assert.equal(hashFile(item.path), item.sha256, `Entrada mudou: ${item.path}`);
  assert.equal(hashFile(REVIEW), receipt.input_review.sha256, 'Review canônico mudou; reconciliar sem sobrescrever julgamentos concorrentes.');
  const imported = JSON.parse(fs.readFileSync(path.join(directory, 'pares-importados.json'), 'utf8'));
  assert.equal(imported.reconciliation.sha256, hashFile(receiptPath));
  for (const judgment of imported.judgments) assert.equal(judgment.evidence.find(item => item.path === receiptPath)?.sha256, hashFile(receiptPath), 'Recibo alterado depois de vincular os julgamentos.');
  const original = JSON.parse(fs.readFileSync(REVIEW, 'utf8'));
  const expected = mergeVisualJudgments(original, imported.judgments);
  assert.deepEqual(JSON.parse(fs.readFileSync(candidatePath, 'utf8')), expected, 'Candidato contém alterações além dos 180 pares autorizados.');
  // This branch is never reached by preparation/tests. It requires the root's
  // explicit --apply plus the exact candidate hash after reading the proposal.
  fs.writeFileSync(REVIEW, fs.readFileSync(candidatePath));
  return { applied: true, review: REVIEW, sha256: hashFile(REVIEW), pairs: 180, remaining_unknown: 365 };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  let operation;
  if (!args.length) operation = prepareVisualIntegration();
  else if (args.length === 2 && args[0] === '--prepare-in') operation = prepareVisualIntegration(args[1]);
  else if (args.length === 3 && args[0] === '--apply') operation = Promise.resolve().then(() => applyReviewedProposal(args[1], args[2]));
  else operation = Promise.reject(new Error('Uso: node planejamento/ferramentas/integrar-pareceres-visuais-v2.mjs [--prepare-in NOVA_PASTA | --apply PASTA SHA256_CANDIDATO]'));
  operation.then(result => console.log(JSON.stringify(result, null, 2))).catch(error => { console.error(error.stack); process.exitCode = 1; });
}
