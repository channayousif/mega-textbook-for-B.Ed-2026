/**
 * 2026-W49 M5 (digests 2026-11-29 C4 and 2026-12-01 C4): render-inspect's Section D
 * must skip `Kind: illustration` figures. A placed illustration is a `.webp` raster
 * with no `.svg` variant, so the old `${fig.id}${v}.svg` probe 404ed by construction
 * and the run exited 1 on a tool limitation (GUHQ-301 U4/U5, EFPG-402 U8). The
 * helper is pure and exported so this test loads it without a server or a browser.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { probeFigures } from '../../scripts/render-inspect.mjs';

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
