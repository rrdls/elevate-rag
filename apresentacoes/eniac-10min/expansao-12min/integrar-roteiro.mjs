import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const base = path.dirname(new URL(import.meta.url).pathname);
const sha = value => crypto.createHash('sha256').update(value).digest('hex');
const original = fs.readFileSync(path.join(base, '../replanejamento/ROTEIRO-FALA.md'), 'utf8');
const addition = fs.readFileSync(path.join(base, 'NOVAS-TELAS.md'), 'utf8');
// With the multiline flag, `$` would stop at each paragraph, silently dropping
// later paragraphs. The negative lookahead below means the real end of input.
const old = [...original.matchAll(/^## Slide (\d+) — (.+)\n\nTempo-alvo: (\d+) segundos\. Acumulado: [\d:]+\.\n\n([\s\S]*?)(?=\n## Slide|(?![\s\S]))/gm)].map(match => ({oldIndex: Number(match[1]), title: match[2], seconds: Number(match[3]), talk: match[4].trim()}));
const added = [...addition.matchAll(/^## Tela ([45]) — (.+)\n\n### Texto visível\n\n[\s\S]+?\n\n### Fala — 60 segundos\n\n([\s\S]*?)(?=\n## Tela|(?![\s\S]))/gm)].map(match => ({oldIndex: null, title: match[2], seconds: 60, talk: match[3].trim()}));
if (old.length !== 11 || added.length !== 2) throw new Error('Inventário incompleto.');
const ordered = [...old.slice(0,3), ...added, ...old.slice(3)];
let cumulative = 0;
const timeline = [];
let output = '# Roteiro integral de fala — ENIAC · 12 minutos\n\nTexto para estudo e ensaio da sequência de treze telas. A fala das onze telas originais é preservada literalmente; somente títulos de posição e acumulados deste arquivo foram atualizados. No aplicativo, as onze notas antigas mantêm os acumulados históricos para não as alterar. Siga os tempos deste roteiro. As chamadas bibliográficas não precisam ser pronunciadas.\n\nMeta editorial: onze minutos de fala e um minuto de margem; não é um ensaio humano cronometrado. Consulte o estado da revisão em ANDAMENTO.md.\n';
for (const [position, entry] of ordered.entries()) {
  cumulative += entry.seconds;
  const accumulated = `${Math.floor(cumulative / 60)}:${String(cumulative % 60).padStart(2,'0')}`;
  output += `\n## Slide ${String(position + 1).padStart(2,'0')} — ${entry.title}\n\nTempo-alvo: ${entry.seconds} segundos. Acumulado: ${accumulated}.\n\n${entry.talk}\n`;
  timeline.push({index: position + 1, oldIndex: entry.oldIndex, title: entry.title, seconds: entry.seconds, cumulativeSeconds: cumulative, spokenWords: entry.talk.replace(/\[[^\]]+\]/g, '').split(/\s+/).filter(Boolean).length, talk_sha256: sha(entry.talk)});
}
if (cumulative !== 660) throw new Error('O orçamento precisa somar660s.');
for (const entry of old) {
  const target = ordered.find(candidate => candidate.oldIndex === entry.oldIndex);
  if (entry.talk !== target.talk) throw new Error(`Fala original alterada:${entry.oldIndex}`);
}
const native = await (await fetch('http://127.0.0.1:4311/api/projects/20261015231124-eniac-sinapi-vers-o-replanejada-h53x')).json();
for (const entry of old) {
  const currentIndex = entry.oldIndex <= 3 ? entry.oldIndex : entry.oldIndex + 2;
  const originalNote = native.pages[currentIndex - 1].speakerNotes;
  const fullSpokenBody = originalNote.slice(originalNote.indexOf('\n\n') + 2).trim();
  if (entry.talk !== fullSpokenBody) throw new Error(`A fala não coincide com a nota nativa INTEGRAL:${entry.oldIndex}`);
}
const file = path.join(base, 'ROTEIRO-FALA-12MIN.md');
fs.writeFileSync(file, output);
const receipt = {recorded_at: new Date().toISOString(), state: 'INTEGRATED_SCRIPT_ORIGINAL_SPEECH_BYTE_IDENTICAL', original_file_sha256: sha(original), addition_sha256: sha(addition), integrated_sha256: sha(output), slides: 13, plannedSeconds: 660, marginSeconds: 60, totalSlotSeconds: 720, timingIsHumanRehearsed: false, oldSpokenBodiesIdentical: 11, timeline};
fs.writeFileSync(path.join(base, 'roteiro-integrado-verificado.json'), JSON.stringify(receipt, null, 2) + '\n');
console.log(JSON.stringify({file, slides:13, plannedSeconds:660, marginSeconds:60, words:timeline.reduce((n,entry)=>n+entry.spokenWords,0), oldSpokenBodiesIdentical:11}));
