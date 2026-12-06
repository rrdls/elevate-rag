export function slideFromHash(hash, count) {
  const match = /^#slide=(\d+)$/.exec(hash);
  const index = match ? Number(match[1]) : 1;
  return Math.max(1, Math.min(count, Number.isSafeInteger(index) ? index : 1));
}

export function nextSlide(current, key, count) {
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(key)) return Math.min(count, current + 1);
  if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(key)) return Math.max(1, current - 1);
  if (key === 'Home') return 1;
  if (key === 'End') return count;
  return current;
}
