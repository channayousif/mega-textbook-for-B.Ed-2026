// The Processes page (Feature 042): states, records, and that no scheduled step is left out of the list.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { READ_TYPES, STATES, evaluate, factOf, fromExpiry, fromJobs, fromLog, loadList, nextRun, processRows, unlistedCron, waitingFor } from '../../scripts/crew/processes.mjs';

const H = 36e5; const now = Date.parse('2026-12-31T08:00:00Z'); // Thursday 13:00 in Pakistan
const base = { id: 'x', name: { en: 'X', ur: 'ایکس' }, group: 'crew', starts: 'auto', schedule: { en: 'e', ur: 'u' } };
const none = { last: null, next: null, bad: null, wait: null, missing: null };
const state = (p, f, ctx = {}) => evaluate({ ...base, ...p }, { ...none, ...f }, { now, ...ctx }).state;
const dir = mkdtempSync(join(tmpdir(), 'proc-'));
const file = (name, text) => { const f = join(dir, name); writeFileSync(f, text); return f; };
const ctx = { now, board: () => ({ jobs: [] }), actions: () => ({}) };
const { groups, processes } = loadList({ extra: '/nonexistent' });

test('the list is complete and well formed', () => {
  assert.equal(new Set(processes.map((p) => p.id)).size, processes.length);
  for (const p of processes) {
    assert.match(p.id, /^[a-z0-9-]{2,60}$/); assert.ok(groups[p.group], p.id); assert.ok(['auto', 'hand', 'you'].includes(p.starts), p.id);
    assert.ok(p.name.en && p.name.ur && p.schedule.en && p.schedule.ur, p.id); assert.ok(!p.page || p.page.startsWith('/app/'), p.id);
    for (const r of p.read ?? []) assert.ok(READ_TYPES.includes(r.type), `${p.id}: ${r.type}`);
    assert.ok(p.read?.length || p.waits?.length || p.note, `${p.id}: nothing says how it is doing`);
  }
});

test('every step of the crew tick is in the list, and the list names no step that is gone', () => {
  const steps = (f) => readFileSync(new URL(`../../scripts/crew/${f}`, import.meta.url), 'utf8').split('\n').filter((l) => !l.trim().startsWith('#')).join('\n').match(/scripts\/[\w/-]+\.(?:mjs|sh)/g);
  const run = new Set(steps('tick.sh')); const listed = new Set(processes.flatMap((p) => p.tick ?? []));
  assert.deepEqual([...run].filter((s) => !listed.has(s)), [], 'add these to ops/processes.json');
  assert.deepEqual([...listed].filter((s) => !run.has(s)), [], 'these left tick.sh');
});

test('states: the first reason that fits', () => {
  assert.equal(state({ late_after_h: 2, read: [] }, { last: now - H }), 'ok');
  assert.equal(state({ note: 'n' }, {}), 'untracked');
  assert.equal(state({ late_after_h: 2 }, { last: now - 3 * H }), 'late');
  assert.equal(state({ late_after_h: 2 }, {}), 'late');
  assert.equal(state({ late_after_h: 2 }, { last: now - 3 * H, bad: 'x' }), 'failed');
  assert.equal(state({}, { missing: 'no key', bad: 'x' }), 'setup');
  assert.equal(state({ switch: 'media' }, { bad: 'x' }, { control: { media: 'off' } }), 'off');
  assert.equal(state({ switch: 'media', read: [] }, {}, { control: { media: 'on' } }), 'ok');
  assert.equal(state({ stop: 'social' }, {}, { control: { stops: { all: {} } } }), 'off');
  assert.equal(state({ waits: ['short'] }, {}, { queue: [{ kind: 'short', item_key: 'short:a' }] }), 'waiting');
  assert.ok(STATES.includes('setup'));
});

test('waiting counts kinds, prefixes and the G3 total', () => {
  const q = [{ kind: 'g3', item_key: 'g3', details: { count: 76 } }, { kind: 'external', item_key: 'career:post-P-1' }, { kind: 'short', item_key: 'short:a' }];
  assert.equal(waitingFor({ waits: ['g3'] }, q), 76); assert.equal(waitingFor({ waits: ['career'] }, q), 1); assert.equal(waitingFor({}, q), 0);
});

test('a log: the newest line decides, and a skipped run is a failure', () => {
  const r = { ok: ' uploaded ', bad: 'FAILED' };
  assert.deepEqual(fromLog('2026-12-30T01:00:00Z FAILED x\n2026-12-31T01:00:00Z uploaded y\nnoise', r), { last: Date.parse('2026-12-31T01:00:00Z'), bad: null });
  assert.match(fromLog('2026-12-30T01:00:00Z uploaded y\n2026-12-31T01:00:00Z FAILED x', r).bad, /FAILED x/);
  assert.match(fromLog('job: no key, skipped\n', { ok: 'done', bad: 'skipped', undated: true }, now).bad, /skipped/);
  assert.equal(fromLog('job: done\n', { ok: 'done', bad: 'skipped', undated: true }, now).last, now);
});

test('jobs that gave up are a failure, by name', () => {
  const jobs = [{ id: 'a', stage: 's', status: 'merged', history: ['2026-12-30T10:00:00.000Z merged'] }, { id: 'b', stage: 's', status: 'gate_red' }, { id: 'c', stage: 'other', status: 'gate_red' }];
  const f = fromJobs(jobs, ['s']); assert.equal(f.last, Date.parse('2026-12-30T10:00:00Z')); assert.match(f.bad, /: b$/);
});

test('a sign-in warns before it ends and fails after', () => {
  const r = { saved: 'at', seconds: 's', warn_days: 14 }; const o = (d) => ({ at: new Date(now - (60 - d) * 24 * H).toISOString(), s: 60 * 86400 });
  assert.equal(fromExpiry(o(30), r, now).wait, null); assert.match(fromExpiry(o(10), r, now).wait, /in 10 day/); assert.match(fromExpiry(o(-2), r, now).bad, /Ended/);
  assert.throws(() => fromExpiry({}, r, now), /not recorded/);
});

test('a broken record is a failure, a missing one is no run', () => {
  const broken = { ...base, late_after_h: 1, read: [{ type: 'json', file: file('b.json', '{oops'), path: 'at' }] };
  assert.match(factOf(broken, ctx).bad, /cannot be read/);
  const missing = { ...base, late_after_h: 1, read: [{ type: 'log', file: join(dir, 'no.log'), ok: 'x' }] };
  assert.equal(evaluate(missing, factOf(missing, ctx), { now }).state, 'late');
  assert.equal(factOf({ ...base, requires: [{ file: join(dir, 'key'), note: 'no key' }] }, ctx).missing, 'no key');
  assert.match(factOf({ ...base, read: [{ type: 'jobs', stages: ['s'] }] }, { ...ctx, board: () => { throw new Error('gone'); } }).bad, /gone/);
});

test('the next run is in Pakistan time', () => {
  const next = (p, last = null) => new Date(nextRun(p, last, now)).toISOString();
  assert.equal(next({ daily: '14:45' }), '2026-12-31T09:45:00.000Z'); assert.equal(next({ daily: '03:15' }), '2026-12-31T22:15:00.000Z');
  assert.equal(next({ weekly: [0, '10:00'] }), '2027-01-03T05:00:00.000Z'); assert.equal(next({ every_min: 15 }, now - 5 * 6e4), '2026-12-31T08:10:00.000Z');
  assert.equal(nextRun({}, now, now), null);
});

test('a crontab line nobody listed shows as a failure', () => {
  const list = [{ ...base, cron: ['known.sh'], note: 'n' }];
  const cron = '# c\nPATH=/bin\n* * * * * /x/known.sh\n0 1 * * * A=1 /home/u/bin/new-job.sh >> /tmp/a.log 2>&1\n';
  assert.deepEqual(unlistedCron(cron, list), ['new-job.sh']);
  const rows = processRows({ now, list, crontab: cron });
  assert.deepEqual(rows.map((r) => [r.id, r.state, r.position]), [['x', 'untracked', 0], ['unlisted-new-job-sh', 'failed', 1]]);
});
