import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';

const base = path.dirname(new URL(import.meta.url).pathname);
const projectId = '20261015231124-eniac-sinapi-vers-o-replanejada-h53x';
const endpoint = `http://127.0.0.1:4311/api/projects/${projectId}`;
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const request = async (suffix = '', body, method = 'POST') => {
  const response = await fetch(endpoint + suffix, body === undefined ? {} : {method, headers: {'content-type': 'application/json'}, body: JSON.stringify(body)});
  const responseText = await response.text();
  let data;
  try {data = responseText ? JSON.parse(responseText) : {};} catch {throw new Error(`Resposta não JSON:HTTP${response.status}`);}
  if (!response.ok) throw new Error(`HTTP ${response.status}: ${JSON.stringify(data)}`);
  return data;
};
const save = (name, data) => fs.writeFileSync(path.join(base, name), JSON.stringify(data, null, 2) + '\n');
const verify = () => JSON.parse(execFileSync(process.execPath, [path.join(base, 'preservar-originais.mjs'), 'verify'], {encoding: 'utf8'}));
const raw = fs.readFileSync(path.join(base, 'NOVAS-TELAS.md'), 'utf8');
const sections = [...raw.matchAll(/^## Tela ([45]) — (.+)\n\n### Texto visível\n\n([\s\S]+?)\n\n### Fala — 60 segundos\n\n([\s\S]+?)(?=\n## Tela|(?![\s\S]))/gm)].map(match => ({index: Number(match[1]), title: match[2], visible: match[3].trim(), talk: match[4].trim()}));
if (sections.length !== 2) throw new Error('Duas telas novas não encontradas.');
const designs = {
  4: 'NEW RELATED WORK A. Match the existing ENIAC white/light scientific-web slides: oversized Inter navy headline with teal emphasis, generous whitespace, teal/blue accents, thin header rule. TWO horizontal illustrated research lanes, not a comparison matrix or a grid of tiny cards. Lane Gatto has substantial readable document line art and a simple three-depth branching tree plus extraction fields; do not invent category names, values or study samples. Lane Sousa has Portuguese text-document line art leading to a labeled dataset motif and a smaller synthetic augmentation branch, no invented labels or quantities. Each factual line retains its own author-year citation. Large bottom teal-tint band states OUR TARGET, project description to SINAPI service codes. Arrows show transformations, never historical progress or superiority. Clearly preserve the authorial-synthesis caption. On-slide text consists ONLY of the title, common ENIAC public header and exact_visible_text. No new explanation, metric, study result, internal name, DOI wall, logo, trophy, green validation check or page counter. Use related-work 1/2 as block marker. Text at least24px, footnotes legible. Diagrams are original didactic synthesis, not screenshots or purported observed samples.',
  5: 'NEW RELATED WORK B. Match the existing ENIAC white/light scientific-web slides: oversized Inter navy/teal headline, thin header rule, large technical illustration grammar, broad whitespace. ASYMMETRIC composition: two small but readable antecedent zones above (Boscariol: built asset/document plus genuine small entity-relation network; Iranmanesh: building information network plus natural-language query). Make the PROPOSED status of Boscariol unmistakable; do not depict its future chatbot as a validated experiment. Below, a more prominent teal OUR SCOPE flow visualizes the exact description/intermediate decisions and graph queries/candidates/SINAPI codes line. Directional arrows are process flows, not superiority, causality or chronological progress. No invented RDF predicates, project data, query code, performance numbers, service examples or paper figures. Keep citations adjacent to each factual label; retain no-cross-study-performance-comparison and authorial-synthesis captions. Do not print the unexplained acronyms IFC, GraphRAG, TBox or RDF. No internal project name, old pipe case as a new execution, validation badges or page counter. On-slide text consists ONLY of the title, common ENIAC public header and exact_visible_text. Use related-work 2/2 marker; body minimum24px and legible footnotes. Prepare the following existing ontology slide without duplicating its content.',
};

if (process.argv[2] === 'prepare') {
  const before = await request();
  if (before.pages.length !== 11) throw new Error('Preparação só pode ocorrer uma vez sobre as onze páginas.');
  verify();
  const receipts = [];
  for (const entry of sections) {
    const result = await request('/slides', {action: 'add', afterIndex: entry.index - 1, title: entry.title, versionPrompt: `Expansão autorizada12min: inserir somente a nova tela${entry.index}; preservar as11originais.`});
    receipts.push({action: 'add', index: entry.index, title: result.page.title, version: result.version});
    verify();
  }
  // Only generation guidance is remapped. No existing page is regenerated or
  // rewritten, and no model, brand, template or existing note is changed.
  const oldStyle = before.config.style;
  const directionBlock = oldStyle.match(/<per_slide_visual_direction>\n([\s\S]*?)\n<\/per_slide_visual_direction>/);
  if (!directionBlock) throw new Error('Direção visual original ausente.');
  const oldEntries = [...directionBlock[1].matchAll(/^SLIDE (\d+): (.+)$/gm)].map(match => ({index: Number(match[1]), text: match[2]}));
  if (oldEntries.length !== 11) throw new Error('Onze direções originais esperadas.');
  const entries = [...oldEntries.map(entry => ({index: entry.index <= 3 ? entry.index : entry.index + 2, text: entry.text})), ...sections.map(entry => ({index: entry.index, text: designs[entry.index]}))].sort((a,b) => a.index-b.index);
  const style = oldStyle.replace(directionBlock[0], '<per_slide_visual_direction>\nOnly the two NEW pages4and5may be generated in this expansion. All eleven preexisting images and notes are immutable. Directions below are editorial, NEVER on-slide text. Apply ONLY the matching current index.\n' + entries.map(entry => `SLIDE ${entry.index}: ${entry.text}`).join('\n') + '\n</per_slide_visual_direction>') + '\nCURRENT EXPANSION:13pages,12minute slot. Existing11page brief/materials are historical context; exact_visible_text for new4/5is authoritative. Do not import facts from older materials into those two pages. Never regenerate any other page.';
  await request('', {config: {style}, versionPrompt: 'Remapear apenas instruções de geração para13posições; sem alterar telas existentes.'}, 'PATCH');
  verify();
  save('insercao-nativa.json', {recorded_at: new Date().toISOString(), projectId, old_style_sha256: sha(oldStyle), current_style_sha256: sha(style), content_sha256: sha(raw), receipts});
  console.log(JSON.stringify({state: 'TWO_BLANKS_INSERTED_ORIGINALS_VERIFIED', positions: [4,5], total: 13}));
} else if (['render', 'notes'].includes(process.argv[2])) {
  const index = Number(process.argv[3]);
  const entry = sections.find(section => section.index === index);
  if (!entry) throw new Error('Só é permitido renderizar4ou5.');
  const project = await request();
  if (project.pages.length !== 13 || project.pages[index - 1].title !== entry.title) throw new Error('Ordem nativa divergente.');
  verify();
  let result;
  if (process.argv[2] === 'render') {
    const instruction = `Generate ONLY this new page${index}; never touch any other page. This is an insertion into a completed deck, not a rewrite. Preserve the existing public ENIAC header and Scientific Web Navy & Teal brand. Output the title and ALL text within exact_visible_text EXACTLY, without adding facts or omitting attribution. Design instructions and source context are NOT on-slide copy. Do not turn this instruction into visible text.\n<exact_visible_text>\n${entry.title}\n${entry.visible.split('\n\n').join('\n')}\n</exact_visible_text>\n<editorial_design>\n${designs[index]}\n</editorial_design>`;
    result = await request('/regenerate', {index, title: entry.title, instruction, versionPrompt: `Criar apenas nova tela${index}de trabalhos relacionados;11originais imutáveis.`});
    save(`geracao-${index}.json`, {recorded_at: new Date().toISOString(), projectId, index, content_sha256: sha(raw), page: result.page, version: result.version, terminal: 'HTTP_REGENERATION_COMPLETED'});
  } else if (!project.pages[index - 1].image) throw new Error('Não salvar nota como se a imagem já estivesse pronta.');
  const note = `Tempo-alvo: 60 segundos. Acumulado na versão12min: ${index === 4 ? '3:00' : '4:00'}.\n\n${entry.talk}`;
  const notesResult = await request('/speaker-notes', {index, note, versionPrompt: `Salvar somente a nova nota${index}; preservar as11notas anteriores.`}, 'PUT');
  save(`nota-${index}.json`, {recorded_at: new Date().toISOString(), index, sha256: sha(note), version: notesResult.version});
  const preservation = verify();
  console.log(JSON.stringify({state: result ? 'NEW_PAGE_GENERATED' : 'NEW_NOTE_SAVED', index, version: result?.version?.id, originalsPreserved: preservation.checks.length}));
} else throw new Error('Usar prepare, render4/5ou notes4/5.');
