import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { newReports } from '../../scripts/crew/daily.mjs';
import { expected, failure, nextDue, record, weekOf, MAX_TRIES } from '../../scripts/ops/reports.mjs';

const at = (s) => Date.parse(`${s}+05:00`);
const ids = (o) => expected(o).map((i) => i.id);

test('a weekly report belongs to the last Monday 10:00 PKT that has passed', () => {
  assert.equal(weekOf(at('2027-01-04T09:59')), '2026-12-28');
  assert.equal(weekOf(at('2027-01-04T10:00')), '2027-01-04');
  assert.equal(weekOf(at('2027-01-10T23:00')), '2027-01-04');
  assert.equal(weekOf(at('2027-01-11T02:00')), '2027-01-04');
});

test('a lecture is reported 5, 10 and 31 days after publishing, and search only with its key', () => {
  const lectures = [{ key: 'lecture-c06-1-ur', publishedAt: '2026-12-29T07:31:35Z' }];
  assert.deepEqual(ids({ now: at('2027-01-03T09:59'), lectures }), ['shorts:2026-12-28']);
  assert.deepEqual(ids({ now: at('2027-01-03T10:00'), lectures }), ['shorts:2026-12-28', 'lecture:lecture-c06-1-ur:2']);
  assert.deepEqual(ids({ now: at('2027-01-08T10:00'), lectures }).slice(1), ['lecture:lecture-c06-1-ur:2', 'lecture:lecture-c06-1-ur:7']);
  assert.equal(ids({ now: at('2027-01-29T10:00'), lectures }).length, 4);
  assert.ok(ids({ now: at('2027-01-03T10:00'), hasSearchKey: true }).includes('search:2026-12-28'));
});

test('a failure is kept with its reason, tried once a day and three times in all', () => {
  const items = expected({ now: at('2027-01-04T10:00') }); let now = at('2027-01-04T10:00'); let state = {};
  for (let i = 1; i <= MAX_TRIES; i += 1) {
    const item = nextDue(items, state.runs ?? {}, now); assert.equal(item.id, 'shorts:2027-01-04');
    state = record(state, item, 'the sign-in has ended', items, now);
    assert.match(state.error.shorts, new RegExp(`sign-in has ended \\(try ${i} of 3\\)`));
    assert.equal(nextDue(items, state.runs, now), null, 'not twice a day');
    now += 864e5;
  }
  assert.equal(nextDue(items, state.runs, now), null, 'no fourth try');
  const week = expected({ now: at('2027-01-11T10:00') });
  state = record(state, nextDue(week, state.runs, at('2027-01-11T10:00')), null, week, at('2027-01-11T10:00'));
  assert.deepEqual(state.error, {}); assert.ok(state.last.shorts);
});

test('a report without numbers is not a report, and the reason is one line', () => {
  assert.equal(failure({ status: 0, stdout: 'table' }), null);
  assert.match(failure({ status: 0, stdout: 'no numbers yet: public since 2026-12-29' }), /no numbers yet/);
  assert.equal(failure({ status: 1, stderr: 'Error: 403 from x\n    at main (a.mjs:1)\n\nNode.js v22.22.1\n' }), 'Error: 403 from x');
  assert.equal(failure({ status: null, signal: 'SIGTERM' }), 'stopped by SIGTERM');
});

test('the daily message names a new report and nothing older', () => {
  const now = at('2027-01-05T09:00');
  assert.deepEqual(newReports({ shorts: '2027-01-04T05:10:00Z', lectures: '2027-01-03T05:10:00Z' }, now), ['Shorts']);
  assert.deepEqual(newReports(undefined, now), []);
});

test('the heartbeat runs it, with a limit, and never prints the figures', () => {
  assert.match(readFileSync(new URL('../../scripts/crew/tick.sh', import.meta.url), 'utf8'), /^timeout \d+ node scripts\/ops\/reports\.mjs --if-due \|\| /m);
  assert.doesNotMatch(readFileSync(new URL('../../scripts/ops/reports.mjs', import.meta.url), 'utf8'), /console\.log\([^)]*stdout/);
});
