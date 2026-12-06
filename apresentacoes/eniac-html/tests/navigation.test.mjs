import test from 'node:test';
import assert from 'node:assert/strict';
import { slideFromHash, nextSlide } from '../src/navigation.mjs';

test('R08: deep links e hashes inválidos nunca produzem tela vazia', () => {
  for (let n = 1; n <= 15; n++) assert.equal(slideFromHash(`#slide=${n}`, 15), n);
  for (const hash of ['', '#foo', '#slide=abc', '#slide=-1', '#slide=1x']) assert.equal(slideFromHash(hash, 15), 1);
  assert.equal(slideFromHash('#slide=0', 15), 1);
  assert.equal(slideFromHash('#slide=16', 15), 15);
  assert.equal(slideFromHash('#slide=999999999999999999999999', 15), 1);
});

test('R08: teclado avança/volta, Home/End e limites', () => {
  for (const key of ['ArrowRight', 'ArrowDown', 'PageDown', ' ']) assert.equal(nextSlide(4, key, 15), 5);
  for (const key of ['ArrowLeft', 'ArrowUp', 'PageUp']) assert.equal(nextSlide(4, key, 15), 3);
  assert.equal(nextSlide(7, 'Home', 15), 1);
  assert.equal(nextSlide(7, 'End', 15), 15);
  assert.equal(nextSlide(15, 'ArrowRight', 15), 15);
  assert.equal(nextSlide(1, 'ArrowLeft', 15), 1);
  assert.equal(nextSlide(4, 'x', 15), 4);
});
