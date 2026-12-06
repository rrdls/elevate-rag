import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from '../scripts/browser.mjs';
import { assertAuditOutputsAvailable, assertDeckMatchesScript, assertSameSnapshot, auditOutputNames, buildAuditMarkdown, collectSlideDom, DEFAULT_OUTPUT_VERSION, parseAuditArguments, parseMasterScript, runAuditCli, snapshotPresentation, validateCollectedSlide, validateProjection, writeNewAuditArtifact } from '../scripts/prepare-audit-input.mjs';

const script = `# Roteiro fixture\n\n## Slide 1 — Exemplo verificável\n\n### Tela\n\n- Texto fixture.\n\n### Fala\n\nEsta é a primeira fala, sem omitir ressalvas.\n\nEste é o segundo parágrafo.\n`;
const speaker = parseMasterScript(script)[0];
const canonical = { id: 1, title: 'Exemplo verificável', notes: speaker.notes };

test('Extração CLI: versão explícita e argumentos inválidos são resolvidos antes de qualquer captura', async () => {
  assert.deepEqual(parseAuditArguments([]), { version: 'v2', help: false });
  assert.equal(DEFAULT_OUTPUT_VERSION, 'v2');
  assert.deepEqual(parseAuditArguments(['--version', 'v3']), { version: 'v3', help: false });
  assert.equal(auditOutputNames('v3').markdown, 'validacao/cientifica/material-composto-v3.md');
  const cli = fileURLToPath(new URL('../scripts/prepare-audit-input.mjs', import.meta.url));
  for (const args of [['--version'], ['--version', 'v0'], ['--version', 'v03'], ['--version', '../v3'], ['--version', 'v3.json'], ['--version', 'v3', '--version', 'v4'], ['--output-base', '/tmp/not-authorized'], ['--overwrite'], ['v3'], ['--help', '--version', 'v3']]) {
    assert.throws(() => parseAuditArguments(args), /Uso:|Versão inválida/);
    const result = spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });
    assert.equal(result.status, 1, `CLI deve reprovar argumentos inválidos: ${JSON.stringify(args)}`);
    assert.match(result.stderr, /Uso:|Versão inválida/);
    assert.equal(result.stdout, '');
  }
  let called = false;
  const messages = [];
  assert.equal(await runAuditCli(['--help'], { capture: async () => { called = true; }, log: message => messages.push(message) }), null);
  assert.equal(called, false, '--help não pode iniciar navegador ou captura.');
  assert.match(messages[0], /Default preservado: v2/);
  assert.match(messages[0], /nunca são sobrescritos/);
});

test('Extração: criação versionada em temporário preserva v2 e recusa cada saída existente independentemente', async t => {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'eniac-audit-versions-'));
  t.after(() => fs.rmSync(temporary, { recursive: true, force: true }));
  const v2 = auditOutputNames('v2'), v3 = auditOutputNames('v3');
  for (const file of Object.values(v2)) writeNewAuditArtifact(temporary, file, `v2 preservado: ${file}`);
  const original = Object.values(v2).map(file => fs.readFileSync(path.join(temporary, file)));
  assertAuditOutputsAvailable(temporary, v3);
  const logged = [];
  const receipt = await runAuditCli(['--version', 'v3'], {
    capture: async (_productionRoot, { version }) => {
      const outputs = auditOutputNames(version);
      assert.equal(version, 'v3');
      assertAuditOutputsAvailable(temporary, outputs);
      writeNewAuditArtifact(temporary, outputs.markdown, 'Material literal da fixture, não revisado.');
      const result = { schema_version: 2, output_version: version, output_names: outputs, status: 'MATERIAL_EXTRACTED_NOT_SCIENTIFICALLY_REVIEWED', material: { path: path.basename(outputs.markdown) } };
      writeNewAuditArtifact(temporary, outputs.receipt, JSON.stringify(result));
      return result;
    },
    log: message => logged.push(JSON.parse(message)),
  });
  assert.equal(receipt.output_version, 'v3');
  assert.equal(receipt.schema_version, 2, 'Versão do nome não inventa uma nova versão do esquema.');
  assert.equal(fs.readFileSync(path.join(temporary, v3.markdown), 'utf8'), 'Material literal da fixture, não revisado.');
  assert.equal(JSON.parse(fs.readFileSync(path.join(temporary, v3.receipt), 'utf8')).status, 'MATERIAL_EXTRACTED_NOT_SCIENTIFICALLY_REVIEWED');
  assert.equal(logged[0].receipt, v3.receipt);
  assert.deepEqual(Object.values(v2).map(file => fs.readFileSync(path.join(temporary, file))), original, 'v2 deve permanecer byte a byte intacta.');

  for (const [index, field] of ['markdown', 'receipt'].entries()) {
    const outputs = auditOutputNames(`v${index + 4}`);
    writeNewAuditArtifact(temporary, outputs[field], `Arquivo ${field} já existente.`);
    const before = fs.readFileSync(path.join(temporary, outputs[field]));
    assert.throws(() => assertAuditOutputsAvailable(temporary, outputs), /Não sobrescrever/);
    assert.throws(() => writeNewAuditArtifact(temporary, outputs[field], 'Tentativa de truncamento'), { code: 'EEXIST' });
    assert.deepEqual(fs.readFileSync(path.join(temporary, outputs[field])), before);
    const other = field === 'markdown' ? 'receipt' : 'markdown';
    assert.equal(fs.existsSync(path.join(temporary, outputs[other])), false, 'Preflight recusado não cria a outra saída.');
  }
  const race = auditOutputNames('v6');
  assertAuditOutputsAvailable(temporary, race);
  writeNewAuditArtifact(temporary, race.markdown, 'Criado depois do preflight por outro processo.');
  assert.throws(() => writeNewAuditArtifact(temporary, race.markdown, 'Não pode sobrescrever'), { code: 'EEXIST' });
  assert.equal(fs.readFileSync(path.join(temporary, race.markdown), 'utf8'), 'Criado depois do preflight por outro processo.');
  assert.throws(() => writeNewAuditArtifact(temporary, '../outside.md', 'Não permitido'), /fora da apresentação/);
});

test('Extração: fala literal conserva parágrafos e localizadores do MD', () => {
  assert.equal(speaker.notes, 'Esta é a primeira fala, sem omitir ressalvas.\n\nEste é o segundo parágrafo.');
  assert.equal(script.slice(speaker.source_start_utf16, speaker.source_end_utf16), speaker.notes);
  assertDeckMatchesScript([canonical], [speaker]);
  assert.throws(() => assertDeckMatchesScript([{ ...canonical, notes: 'Esta é a primeira fala, sem omitir ressalvas.' }], [speaker]), /Fala MD\/deck divergente/);
  assert.throws(() => assertDeckMatchesScript([], [speaker]), /Contagem MD\/deck divergente/);
});

test('Extração: fonte/build/arquivo removido ou alterado invalida snapshot restrito', t => {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'eniac-audit-owned-'));
  t.after(() => fs.rmSync(temporary, { recursive: true, force: true }));
  fs.mkdirSync(path.join(temporary, 'src')); fs.mkdirSync(path.join(temporary, 'dist'));
  fs.writeFileSync(path.join(temporary, 'src/Slide.tsx'), 'fixture JSX');
  fs.writeFileSync(path.join(temporary, 'dist/index.html'), 'fixture build');
  const before = snapshotPresentation(temporary);
  assertSameSnapshot(before, snapshotPresentation(temporary));
  for (const name of ['src/Slide.tsx', 'dist/index.html']) {
    const target = path.join(temporary, name), original = fs.readFileSync(target);
    fs.writeFileSync(target, 'changed');
    assert.throws(() => assertSameSnapshot(before, snapshotPresentation(temporary)), /mudaram durante/);
    fs.writeFileSync(target, original);
  }
  fs.unlinkSync(path.join(temporary, 'src/Slide.tsx'));
  assert.throws(() => assertSameSnapshot(before, snapshotPresentation(temporary)), /mudaram durante/);
  assert.throws(() => snapshotPresentation(temporary, ['../outside.txt']), /fora da apresentação/);
});

test('Extração composta: SVG/tspans/defs, legenda, crédito e fala não desaparecem', async () => {
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage({ viewport: { width: 1800, height: 1100 } });
    await page.setContent(`<style>article{width:1600px;height:900px;font-family:Arial}.slide-header{height:30px}</style><article class="slide" data-slide="1" aria-label="Slide 1: Exemplo verificável"><div class="slide-header">Moldura repetitiva</div><h1>Exemplo <em>verificável</em></h1><div class="slide-body"><p>Moldura repetitiva</p><p>Figura didática: entrada e saída [Fonte, 2020].</p><svg role="img" aria-label="Relação declarada de entrada para saída" width="400" height="150"><defs><marker id="a"><path d="M0 0L10 5L0 10Z"/></marker><text>Definição conservada</text></defs><text x="20" y="30"><tspan>Entrada literal</tspan><tspan x="20" dy="30">Saída literal</tspan></text><path d="M10 60L200 60" marker-end="url(#a)"/></svg><p class="caption">Legenda necessária com condição.</p><figure><img alt="Imagem autorizada da fixture"/><figcaption>Legenda da imagem.</figcaption></figure><p>Quantidade 1 / 2 é conteúdo.</p></div><footer class="slide-footer"><div>Crédito científico preservado [Autor, 2021].</div><span>01 / 1</span></footer></article>`);
    const collected = await page.locator('article').evaluate(collectSlideDom, { total: 1 });
    validateCollectedSlide(collected, canonical, speaker);
    assert.equal(collected.exclusions.length, 2);
    assert.ok(collected.html_blocks.some(block => block.text === 'Moldura repetitiva'), 'Mesmo texto do cabeçalho no corpo não é excluído por igualdade.');
    assert.ok(collected.html_blocks.some(block => block.text.includes('Crédito científico preservado')));
    assert.ok(collected.html_blocks.some(block => block.text.includes('Quantidade 1 / 2')));
    assert.equal(collected.dom_counts.svg_defs, 1);
    assert.equal(collected.svg_texts.length, 2);
    assert.deepEqual(collected.svg_texts.find(text => text.tspans.length).lines, ['Entrada literal', 'Saída literal']);
    const slide = { ...collected, canonical_speech: speaker, screenshot: { path: '../render/fixture.png', sha256: 'fixture' } };
    const material = buildAuditMarkdown([slide]);
    validateProjection(material.markdown, material.projection, [slide]);
    for (const phrase of ['Entrada literal', 'Saída literal', 'Definição conservada', 'Legenda necessária com condição.', 'Legenda da imagem.', 'Crédito científico preservado', 'Relação declarada de entrada para saída', 'Imagem autorizada da fixture', speaker.notes]) assert.ok(material.markdown.includes(phrase), `Texto omitido: ${phrase}`);
    assert.ok(!material.markdown.includes('01 / 1'), 'Apenas o contador de moldura é omitido da entrada textual.');
    assert.ok(collected.objects.some(object => object.tag === 'svg' && object.outer_html.includes('<defs>') && object.outer_html.includes('marker-end')));
    const missingSvg = structuredClone(collected); missingSvg.svg_texts.pop();
    assert.throws(() => validateCollectedSlide(missingSvg, canonical, speaker), /Omissão de texto SVG/);
    const missingCaption = structuredClone(collected); missingCaption.html_blocks = missingCaption.html_blocks.filter(block => !block.text.includes('Legenda necessária'));
    assert.throws(() => validateCollectedSlide(missingCaption, canonical, speaker), /Cada nó HTML/);
    const missingObject = structuredClone(collected); missingObject.objects.pop();
    assert.throws(() => validateCollectedSlide(missingObject, canonical, speaker), /Omissão de objeto/);
    const missingDefs = structuredClone(collected); missingDefs.objects.find(object => object.tag === 'svg').outer_html = '<svg></svg>';
    assert.throws(() => validateCollectedSlide(missingDefs, canonical, speaker), /defs omitidos/);
    assert.throws(() => validateProjection(material.markdown.replace('Entrada literal', 'Texto removido'), material.projection, [slide]), /omitido\/alterado/);
    assert.throws(() => validateProjection(material.markdown, material.projection.filter(item => item.channel !== 'speech'), [slide]), /Cobertura da projeção/);
    const forged = structuredClone(material.projection); forged.find(item => item.channel === 'speech').quote = 'Fala omitida';
    assert.throws(() => validateProjection(material.markdown, forged, [slide]), /não corresponde ao conteúdo coletado/);
    await page.setContent('<article style="width:1600px;height:900px" data-slide="1"><h1>Exemplo verificável</h1><p><strong>Duas</strong> <em>palavras</em></p></article>');
    const spaces = await page.locator('article').evaluate(collectSlideDom, { total: 1 });
    assert.ok(spaces.html_blocks.some(block => block.text === 'Duas palavras'), 'Nó de espaço entre inline strong/em não pode concatenar palavras.');
  } finally {
    await browser.close();
  }
});
