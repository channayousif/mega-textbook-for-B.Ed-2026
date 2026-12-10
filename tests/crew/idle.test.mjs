import test from 'node:test';
import assert from 'node:assert/strict';
import { noteIdle, unexplainedQueued, longCooling, stuckJobs, exceptionLines } from '../../scripts/crew/idle.mjs';

const T0 = Date.parse('2026-12-10T00:00:00Z');
const min = (m) => T0 + m * 6e4;
const board = (jobs) => ({ jobs });
const q = (id, extra = {}) => ({ id, stage: 'review_en', status: 'queued', createdAt: '2026-12-09T00:00:00Z', ...extra });

test('2026-12-10: queued reviews with nothing running alert after two hours, once per six', () => {
  const control = {};
  const b = board([q('a'), q('b'), q('c'), q('d')]);
  assert.equal(noteIdle(control, { board: b, nowMs: min(0) }).alert, null);
  assert.equal(noteIdle(control, { board: b, nowMs: min(119) }).alert, null);
  const r = noteIdle(control, { board: b, nowMs: min(120) });
  assert.match(r.alert, /nothing has run for 2 h with 4 job\(s\) queued \(a, b, c, \.\.\.\)/);
  assert.equal(noteIdle(control, { board: b, nowMs: min(200) }).alert, null, 'no repeat inside six hours');
  assert.ok(noteIdle(control, { board: b, nowMs: min(120 + 360) }).alert, 'repeats after six hours');
  // A job starts: the idle record ends and the recovery is reported once.
  const flowing = board([q('a'), { id: 'b', status: 'running' }]);
  const back = noteIdle(control, { board: flowing, nowMs: min(500) });
  assert.equal(back.resumed?.since, new Date(min(0)).toISOString());
  assert.equal(control.idle, undefined);
});

test('expected waits, a pause or a resource hold are not idle', () => {
  const b = board([q('pack', { stage: 'pack_make' })]);
  assert.equal(unexplainedQueued(b, { pack: 'media hours closed' }).length, 0);
  for (const control of [{ paused: true }, { launchStall: { reason: 'disk', since: '2026-12-09T00:00:00Z' } }]) {
    noteIdle(control, { board: b, nowMs: min(0) });
    assert.equal(noteIdle(control, { board: b, nowMs: min(600) }).alert, null);
    assert.equal(control.idle, undefined);
  }
  const waiting = {};
  noteIdle(waiting, { board: b, waits: { pack: 'media hours closed' }, nowMs: min(0) });
  assert.equal(noteIdle(waiting, { board: b, waits: { pack: 'media hours closed' }, nowMs: min(600) }).alert, null);
});

test('long cooling names the worker and its last error; short cooling and down workers are left out', () => {
  const health = {
    claude: { state: 'cooling', until: '2026-12-16T22:00:00Z', last_error: 'CREW-SUMMARY: PR #1050 meets every item.\nCREW-VERDICT: pass' },
    codex: { state: 'cooling', until: '2026-12-10T03:00:00Z' },
    agy: { state: 'down' },
    claude_crew: { state: 'ok' },
  };
  const c = longCooling(health, T0);
  assert.deepEqual(c.map((x) => x.worker), ['claude']);
  assert.match(c[0].why, /CREW-SUMMARY: PR #1050/);
});

test('stuck: no worker left after avoid and down, or queued for days', () => {
  const chains = { illustrate: ['agy', 'claude'], review_en: ['claude', 'claude_crew'] };
  const health = { agy: { state: 'ok' }, claude: { state: 'down' }, claude_crew: { state: 'ok' } };
  const b = board([
    q('guhq-301-u07-illustrate', { stage: 'illustrate', avoid: ['agy'], createdAt: '2026-12-09T20:00:00Z' }),
    q('old-review', { createdAt: '2026-12-02T00:00:00Z' }),
    q('fresh-review', { createdAt: '2026-12-09T20:00:00Z' }),
  ]);
  const s = stuckJobs(b, health, (st) => chains[st], T0);
  assert.deepEqual(s.map((x) => x.id), ['guhq-301-u07-illustrate', 'old-review']);
  assert.match(s[0].why, /no worker left/);
  assert.match(s[1].why, /queued 8 day/);
  const lines = exceptionLines(health, b, (st) => chains[st], T0);
  assert.match(lines.stuck, /^Stuck jobs \(2\)/);
  assert.equal(lines.cooling, '');
});
