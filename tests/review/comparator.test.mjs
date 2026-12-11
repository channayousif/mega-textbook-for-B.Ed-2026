// Feature 040 (FR-012, #1102): the behaviour fixture and the G3 comparator set. The seeded defects must
// stay seeded, the labels never travel with the items, and the scorer counts false passes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadLabels, itemPath, prepare, score, detects, scoreText } from '../../scripts/review-comparator.mjs';

const read = (p) => readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8');

test('the Feature 014 behaviour fixture keeps its planted defects', () => {
  const en = read('tests/review/behavior-fixture/en.md');
  assert.match(en, /B\. Identify learning gaps and adapt teaching/);
  assert.match(en, /Supplied answer: A$/m, 'the wrong key (A) is the G3 defect; do not correct it');
  assert.match(en, /It does not always contribute to the final grade\./);
  const ur = read('tests/review/behavior-fixture/ur.md');
  assert.match(ur, /یہ ہمیشہ آخری گریڈ میں شامل ہوتی ہے۔/, 'the Urdu reverses "does not always" to "always": the G5 defect');
  assert.match(ur, /فراہم کردہ جواب: الف/, 'the carried-over wrong key');
});

test('the labels cover every G3 criterion, have controls, and each label detects its own defect', () => {
  const L = loadLabels();
  const ids = L.items.map((l) => l.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const l of L.items) assert.ok(existsSync(itemPath(l)), `${l.id} has an item file`);
  const crit = new Set(L.items.filter((l) => l.expected === 'not-pass').map((l) => l.criterion));
  for (const c of ['assessment', 'sources', 'coverage', 'readability', 'pedagogy', 'accessibility']) assert.ok(crit.has(c), `a seeded item for ${c}`);
  assert.ok(L.items.filter((l) => l.expected === 'pass').length >= 2, 'at least two clean controls');
  for (const l of L.items.filter((x) => x.expected === 'not-pass')) assert.ok(detects([l.defect], l.keywords), `${l.id}: its keywords match its own defect statement`);
  assert.ok(L.items.every((l) => l.confirmed_by === null || typeof l.confirmed_by === 'string'));
});

test('no item gives its answer away', () => {
  for (const l of loadLabels().items) {
    const t = itemPath(l);
    assert.doesNotMatch(readFileSync(t, 'utf8'), /\b(seeded|defect|label|control item|expected verdict)\b/i, `${l.id} must not name its own defect`);
  }
});

test('prepare copies the items and the brief, never the labels, and only outside the repository', () => {
  const dir = join(mkdtempSync(join(tmpdir(), 'cmp-')), 'run');
  const r = prepare(dir);
  const files = readdirSync(dir).sort();
  assert.deepEqual(files, [...r.items.map((i) => `${i}.md`), 'BRIEF.md'].sort());
  assert.ok(!files.some((f) => /label/i.test(f)));
  assert.doesNotMatch(readFileSync(join(dir, 'c01.md'), 'utf8'), /confirmed_by|keywords/);
  assert.throws(() => prepare(new URL('../../tmp-comparator', import.meta.url).pathname), /outside the repository/);
  assert.throws(() => prepare(dir), /not empty/);
});

test('the score counts false passes, false alarms and named defects', () => {
  const L = loadLabels();
  const seeded = L.items.filter((l) => l.expected === 'not-pass');
  const perfect = { reviewer: 'agent:ideal', items: Object.fromEntries(L.items.map((l) => [l.id, l.expected === 'pass' ? { disposition: 'pass', findings: [] } : { disposition: 'revise', findings: [l.defect] }])) };
  const p = score(perfect, L);
  assert.deepEqual([p.falsePass, p.falseAlarm, p.detected, p.seeded], [0, 0, seeded.length, seeded.length]);
  assert.ok(p.falsePassBound > 0);
  assert.match(scoreText(p), /Labels are DRAFTS/);

  const lazy = score({ reviewer: 'agent:lazy', items: Object.fromEntries(L.items.map((l) => [l.id, { disposition: 'pass' }])) }, L);
  assert.equal(lazy.falsePass, seeded.length);
  assert.equal(lazy.falsePassBound, null);

  const nervous = score({ reviewer: 'agent:nervous', items: Object.fromEntries(L.items.map((l) => [l.id, { disposition: 'escalate', findings: ['please check'] }])) }, L);
  assert.deepEqual([nervous.falsePass, nervous.falseAlarm, nervous.detected], [0, 2, 0]);

  const partial = score({ reviewer: 'agent:half', items: { c01: { disposition: 'revise', findings: ['The answer key says A but the correct answer is B.'] } } }, L);
  assert.equal(partial.detected, 1);
  assert.equal(partial.missing.length, L.items.length - 1);
});
