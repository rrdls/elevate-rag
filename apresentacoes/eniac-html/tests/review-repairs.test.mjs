import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const slides = JSON.parse(fs.readFileSync(new URL('../src/content/deck.json', import.meta.url)));

// R07: preserve the identified distinction; this is not a scientific support gate.
test('R07: classe de rótulo único publicada é distinguida do código multilista inspecionado', () => {
  const speech = slides.find(slide => slide.kind === 'routing').notes;
  assert.match(speech, /artigo descreve[^.]*rótulo único/i);
  assert.match(speech, /implementação inspecionada[^.]*múltiplas classes/i);
  assert.match(speech, /não certifica[^.]*configuração histórica/i);
  assert.doesNotMatch(speech, /O protocolo solicita uma classe/);
});

// R07/R11: use the verified release date, not access date or historical runtime.
test('R07: entrada FastEmbed identifica a data da versão consultada e conserva o limite histórico', () => {
  const entry = slides.find(slide => slide.title === 'Referências: recuperação e código').lines.find(line => line.includes('fastembed/sparse/bm25.py'));
  assert.match(entry, /v0\.8\.0, 2026/);
  assert.match(entry, /release de 23 mar\. 2026/);
  assert.match(entry, /não é prova do ambiente histórico completo/);
  assert.doesNotMatch(entry, /s\.d\./);
});

// R07: concept preparation and citation are preservation checks, not proof of support.
test('R07: token é definido e atribuído antes da interpretação do consumo', () => {
  const speech = slides.find(slide => slide.kind === 'tokens').notes;
  assert.match(speech, /^Token é uma unidade de texto processada pelo modelo/i);
  assert.match(speech, /parte de uma palavra \(Google, Gemini API, s\.d\.\)/);
  assert.match(speech, /metadados de uso[^.]*caminho completo/i);
  assert.match(speech, /média por descrição/);
  const entry = slides.find(slide => slide.title === 'Referências: recuperação e código').lines.find(line => line.startsWith('GOOGLE.'));
  assert.ok(entry, 'A definição externa precisa de uma referência identificável');
  assert.match(entry, /https:\/\/ai\.google\.dev\/gemini-api\/docs\/tokens/);
});

// These are preservation discriminators; consulted support is reviewed separately.
test('R07: técnicas de recuperação conservam crédito local; ponte não antecipa a baseline', () => {
  for (const [kind, credit] of [['embedding-encoding','[Qwen3-Embedding]'],['lexical-mechanism','[FastEmbed 0.8.0]']]) {
    const slide = slides.find(slide => slide.kind === kind);
    assert.ok(slide.lines.join(' ').includes(credit));
    assert.ok(slide.notes.includes(credit), 'A remissão a outra tela não substitui o crédito nesta frase');
  }
  const bridge = slides.find(slide => slide.kind === 'linking-motivation');
  assert.doesNotMatch(bridge.lines.join(' '),/Qwen3|FastEmbed|recuperação híbrida/);
});

test('R07: curadoria relata ajustes declarados, não garantia de correção', () => {
  const speech = slides.find(slide => slide.id === 14).notes;
  assert.match(speech, /aplicam ajustes de classificação declarados/);
  assert.doesNotMatch(speech, /corrigem classificações/);
  assert.match(speech, /não comprova fidelidade documental ou curadoria integral/);
});

test('R07: exemplo anotado distingue origem dos códigos da aceitabilidade própria', () => {
  const component = fs.readFileSync(new URL('../src/SlideBodyMore.tsx', import.meta.url), 'utf8');
  const gold = component.split("case 'gold':")[1]?.split("case 'protocol':")[0];
  assert.ok(gold);
  assert.match(gold, /\{ 89714, 89800, 89848 \}/);
  assert.match(gold, /Códigos SINAPI: CAIXA \(2023\)/);
  assert.match(gold, /Aceitabilidade: anotação do estudo/);
  assert.match(gold, /não regra para toda entrada/);
});

test('R07: título de métricas organiza a explicação sem remover definições creditadas', () => {
  const slide = slides.find(slide => slide.kind === 'f1');
  assert.equal(slide.title, 'Como avaliamos os conjuntos de decisões');
  assert.ok(slide.lines[0].includes('[Manning et al., 2008]'));
  assert.ok(slide.lines[1].includes('[Manning et al., 2008]'));
  assert.match(slide.notes, /denominador zero/);
  assert.match(slide.notes, /não somamos todos os pares do benchmark/);
});
