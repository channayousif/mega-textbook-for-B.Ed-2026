/**
 * 2026-W49 M5 (digests 2026-11-29 C4 and 2026-12-01 C4): render-inspect's Section D
 * must skip `Kind: illustration` figures. A placed illustration is a `.webp` raster
 * with no `.svg` variant, so the old `${fig.id}${v}.svg` probe 404ed by construction
 * and the run exited 1 on a tool limitation (GUHQ-301 U4/U5, EFPG-402 U8). The
 * helper is pure and exported so this test loads it without a server or a browser.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { brokenImages, loadLazyImages, probeFigures } from '../../scripts/render-inspect.mjs';

test('probeFigures drops an illustration and keeps every other kind', () => {
  const figures = [
    { id: 'fig-U4-1', kind: 'flowchart' },
    { id: 'fig-U4-2', kind: 'table' },
    { id: 'fig-U4-5', kind: 'concept-map' },
    { id: 'fig-U4-8', kind: 'illustration' },
    { id: 'fig-U4-9', kind: 'illustration' },
    { id: 'fig-U4-10', kind: 'illustration' },
  ];
  assert.deepEqual(probeFigures(figures).map((f) => f.id), ['fig-U4-1', 'fig-U4-2', 'fig-U4-5']);
});

test('probeFigures keeps every Kind outside the illustration archetype', () => {
  const kinds = ['table', 'concept-map', 'flowchart', 'timeline', 'diagram'];
  const kept = probeFigures(kinds.map((kind, i) => ({ id: `f${i}`, kind })));
  assert.deepEqual(kept.map((f) => f.kind), kinds);
});

test('probeFigures returns an empty list unchanged and does not mutate its input', () => {
  assert.deepEqual(probeFigures([]), []);
  const only = [{ id: 'fig-U5-12', kind: 'illustration' }];
  assert.deepEqual(probeFigures(only), []);
  assert.equal(only.length, 1);
});

/*
 * 2026-W51 M1: lazy images are loaded before section A judges them. The stub page
 * rebuilds the callback from its source, as Playwright does, and runs it against a
 * fake `document` and `window`.
 */
const fakeImage = ({ width = 600, loads = true, complete = false } = {}) => {
  const listeners = new Map();
  const img = {
    complete,
    naturalWidth: complete ? 800 : 0,
    naturalHeight: complete ? 450 : 0,
    scrolled: 0,
    listeners,
    getBoundingClientRect: () => ({ width }),
    addEventListener: (type, fn) => listeners.set(type, fn),
    removeEventListener: (type) => listeners.delete(type),
    scrollIntoView: () => {
      img.scrolled += 1;
      if (!loads || img.complete) return;
      setTimeout(() => {
        Object.assign(img, { complete: true, naturalWidth: 800, naturalHeight: 450 });
        listeners.get('load')?.();
      }, 1);
    },
  };
  return img;
};

const stubPage = (images) => {
  const scrolls = [];
  return {
    scrolls,
    evaluate: async (fn, arg) => {
      const saved = { document: globalThis.document, window: globalThis.window };
      globalThis.document = { querySelectorAll: () => images };
      globalThis.window = { scrollTo: (o) => scrolls.push(o.top) };
      try { return await new Function(`return (${fn})`)()(arg); }
      finally { Object.assign(globalThis, saved); }
    },
  };
};

/** The record section A builds from each image, as far as `brokenImages` reads it. */
const record = (img) => ({
  w: img.naturalWidth, h: img.naturalHeight, shown: img.getBoundingClientRect().width > 0,
});

test('loadLazyImages loads a lazy image, then returns to the top', async () => {
  const lazy = fakeImage();
  const page = stubPage([lazy]);
  assert.equal(brokenImages([record(lazy)]).length, 1);
  await loadLazyImages(page, { timeoutMs: 1000 });
  assert.equal(lazy.scrolled, 1);
  assert.deepEqual(brokenImages([record(lazy)]), []);
  assert.deepEqual(page.scrolls, [0]);
  assert.equal(lazy.listeners.size, 0);
});

test('loadLazyImages gives up on an image that never loads, which stays a defect', async () => {
  const dead = fakeImage({ loads: false });
  const after = fakeImage();
  const page = stubPage([dead, after]);
  await loadLazyImages(page, { timeoutMs: 10 });
  assert.equal(brokenImages([record(dead)]).length, 1);
  assert.deepEqual(brokenImages([record(after)]), []);
  assert.deepEqual(page.scrolls, [0]);
  assert.equal(dead.listeners.size, 0);
});

test('loadLazyImages and brokenImages skip a hidden variant', async () => {
  const hidden = fakeImage({ width: 0, loads: false });
  const loaded = fakeImage({ complete: true });
  await loadLazyImages(stubPage([hidden, loaded]), { timeoutMs: 1000 });
  assert.equal(hidden.scrolled, 0);
  assert.equal(loaded.listeners.size, 0);
  assert.deepEqual(brokenImages([record(hidden), record(loaded)]), []);
});
