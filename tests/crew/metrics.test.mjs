import test from 'node:test';
import assert from 'node:assert/strict';
import { jobFacts, median, metrics, dur, digestLine, tableText } from '../../scripts/crew/metrics.mjs';

const NOW = Date.parse('2026-12-10T12:00:00Z');
const h = (iso, e) => `${iso} ${e}`;

const reviewed = {
  id: 'a-u01-review_en-r1', stage: 'review_en', attempts: 2, createdAt: '2026-12-09T00:00:00.000Z',
  history: [
    h('2026-12-09T02:00:00.000Z', 'launched on claude (attempt 1)'),
    h('2026-12-09T02:10:00.000Z', 'claude hit a limit (exit 1); cooling until 05:00Z'),
    h('2026-12-09T06:00:00.000Z', 'launched on codex (attempt 2)'),
    h('2026-12-09T06:30:00.000Z', 'done on codex; ready for the next batch'),
    h('2026-12-09T07:00:00.000Z', 'in batch PR #900'),
    h('2026-12-09T08:00:00.000Z', 'merged in batch-20261209-0700 (PR #900)'),
  ],
};
const batch = {
  id: 'batch-20261209-0700', stage: 'batch', prNumber: 900, members: ['a-u01-review_en-r1'], createdAt: '2026-12-09T07:00:00.000Z',
  history: [h('2026-12-09T07:00:00.000Z', 'opened batch PR #900 with 1 jobs'), h('2026-12-09T07:20:00.000Z', 'CI red: rls; fix job queued'), h('2026-12-09T08:00:00.000Z', 'merged')],
};
const solo = {
  id: 'b-u02-author', stage: 'author', attempts: 1, prNumber: 901, createdAt: '2026-12-10T00:00:00.000Z',
  history: [h('2026-12-10T01:00:00.000Z', 'launched on claude (attempt 1)'), h('2026-12-10T02:00:00.000Z', 'done on claude; PR #901'), h('2026-12-10T03:00:00.000Z', 'auto-merged (CI green)')],
};
const old = { ...solo, id: 'c-old', createdAt: '2026-11-01T00:00:00.000Z', history: [h('2026-11-01T01:00:00.000Z', 'launched on claude (attempt 1)'), h('2026-11-01T02:00:00.000Z', 'merged')] };
const queued = { id: 'd-queued', stage: 'author', status: 'queued', createdAt: '2026-12-10T00:00:00.000Z', history: [] };

test('jobFacts reads waits, runs, retries and limits from history', () => {
  const f = jobFacts(reviewed);
  assert.equal(f.waitMs, 2 * 36e5);
  assert.equal(f.runMs, 30 * 6e4); // the last launch before "done", not the first
  assert.equal(f.leadMs, 8 * 36e5);
  assert.equal(f.attempts, 2);
  assert.equal(f.limits, 1);
  assert.equal(jobFacts(queued), null);
});

test('metrics aggregates the window by stage, counts CI red per PR and owner latency', () => {
  const decisions = { items: [
    { id: 'C-1', askedAt: '2026-12-09T00:00:00Z', answeredAt: '2026-12-09T02:00:00Z' },
    { id: 'C-2', askedAt: '2026-12-09T00:00:00Z', answeredAt: '2026-12-09T04:00:00Z' },
    { id: 'C-3', askedAt: '2026-12-09T00:00:00Z' },
  ] };
  const m = metrics({ jobs: [reviewed, batch, solo, old, queued] }, decisions, { nowMs: NOW, days: 7 });
  assert.equal(m.total.n, 2); // batch wrapper and the job outside the window are left out
  assert.deepEqual(Object.keys(m.stages), ['review_en', 'author']);
  assert.equal(m.total.retried, 1);
  assert.equal(m.total.limits, 1);
  assert.deepEqual(m.prs, { n: 2, red: 1 }); // the batch PR and the solo PR; the member rode the batch
  assert.deepEqual(m.owner, { answered: 2, latencyMs: 3 * 36e5 });
  assert.match(digestLine(m), /^📊 Last 7 days: 2 jobs landed; median wait 1\.5h, run 45m, lead 5\.5h; retried 50%; 2 PR\(s\) merged, 50% went CI red; 0 fix job\(s\), 1 limit hit\(s\); owner answered 2 decision\(s\), median 3\.0h$/);
  assert.match(tableText(m), /\nreview_en: 1 landed, wait 2\.0h, run 30m, lead 8\.0h, retried 1, red 0, fixes 0, limits 1\n/);
});

test('helpers', () => {
  assert.equal(median([3, null, 1, 2]), 2);
  assert.equal(median([4, 1, 3, 2]), 2.5);
  assert.equal(median([]), null);
  assert.equal(dur(null), 'n/a');
  assert.equal(dur(45 * 6e4), '45m');
  assert.equal(dur(3 * 864e5), '3.0d');
  assert.equal(digestLine(metrics({ jobs: [] }, null, { nowMs: NOW })), '📊 Last 7 days: nothing landed');
});
