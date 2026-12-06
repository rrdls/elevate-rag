import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const base = path.dirname(new URL(import.meta.url).pathname);
const projectId = '20261015231124-eniac-sinapi-vers-o-replanejada-h53x';
const endpoint = `http://127.0.0.1:4311/api/projects/${projectId}`;
const runtime = `/home/rrdls/codex-slides-eniac-piloto/data/projects/${projectId}`;
const sha = value => crypto.createHash('sha256').update(value).digest('hex');
const baselinePath = path.join(base, 'originais-antes.json');
const response = await fetch(endpoint);
if (!response.ok) throw new Error(`Projeto: HTTP ${response.status}`);
const project = await response.json();
const fields = page => Object.fromEntries(Object.entries(page).filter(([key]) => !['index', 'image'].includes(key)));

if (process.argv[2] === 'capture') {
  if (fs.existsSync(baselinePath)) throw new Error('Baseline já existe; não sobrescrever.');
  if (project.pages.length !== 11 || project.status !== 'ready') throw new Error('Baseline deve conter as onze telas prontas.');
  const baseline = {
    recorded_at: new Date().toISOString(), projectId, title: project.title,
    template: project.config.projectTemplateId,
    policy: 'Somente index e nome do PNG podem mudar por inserção. Bytes das imagens, notas, títulos e demais campos das onze páginas são invariantes.',
    pages: project.pages.map(page => ({
      oldIndex: page.index, title: page.title,
      image_sha256: sha(fs.readFileSync(path.join(runtime, page.image))),
      speakerNotes_sha256: sha(page.speakerNotes ?? ''),
      content_sha256: sha(JSON.stringify(fields(page))),
    })),
    preservedFiles: ['entrega/eniac-sinapi-10min.pdf', 'entrega/eniac-sinapi-10min.pptx', 'entrega/ROTEIRO-FALA.md', 'replanejamento/ROTEIRO-FALA.md'].map(relative => ({
      path: relative, sha256: sha(fs.readFileSync(path.join(base, '..', relative))),
    })),
  };
  fs.writeFileSync(baselinePath, JSON.stringify(baseline, null, 2) + '\n');
  console.log(JSON.stringify({state: 'BASELINE_CAPTURED', originalSlides: 11, file: baselinePath}));
} else if (process.argv[2] === 'verify') {
  const baseline = JSON.parse(fs.readFileSync(baselinePath, 'utf8'));
  const count = project.pages.length;
  if (![11, 12, 13].includes(count)) throw new Error('Quantidade inesperada de páginas.');
  const inserted = count - 11;
  const checks = baseline.pages.map(old => {
    const position = old.oldIndex <= 3 ? old.oldIndex : old.oldIndex + inserted;
    const current = project.pages[position - 1];
    const check = {
      oldIndex: old.oldIndex, currentIndex: position, title: current.title,
      image_identical: sha(fs.readFileSync(path.join(runtime, current.image))) === old.image_sha256,
      notes_identical: sha(current.speakerNotes ?? '') === old.speakerNotes_sha256,
      content_identical: sha(JSON.stringify(fields(current))) === old.content_sha256,
    };
    if (check.title !== old.title || !check.image_identical || !check.notes_identical || !check.content_identical) throw new Error(`Original alterado: ${JSON.stringify(check)}`);
    return check;
  });
  for (const file of baseline.preservedFiles) {
    if (sha(fs.readFileSync(path.join(base, '..', file.path))) !== file.sha256) throw new Error(`Arquivo de 10 minutos alterado: ${file.path}`);
  }
  let receipt = {recorded_at: new Date().toISOString(), state: 'ORIGINALS_BYTE_IDENTICAL', projectId, pageCount: count, newPositions: Array.from({length: inserted}, (_, i) => i + 4), checks, oldDeliveriesIdentical: true};
  const receiptPath = path.join(base, 'preservacao-verificada.json');
  // Recheck actual bytes on every execution, without invalidating an audited
  // evidence file merely because its wall-clock timestamp would change.
  const substantive = value => JSON.stringify(Object.fromEntries(Object.entries(value).filter(([key]) => key !== 'recorded_at')));
  const previous = fs.existsSync(receiptPath) ? JSON.parse(fs.readFileSync(receiptPath,'utf8')) : null;
  if (previous && substantive(previous) === substantive(receipt)) receipt = previous;
  else fs.writeFileSync(receiptPath, JSON.stringify(receipt, null, 2) + '\n');
  console.log(JSON.stringify(receipt));
} else throw new Error('Usar capture ou verify.');
