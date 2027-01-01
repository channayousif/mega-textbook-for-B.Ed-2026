import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseDuration, parseMaxArgs, isOn, startMax, stopMax, expireMax, parallelLimit, waivedFamilies, poolExtras, describe,
  DEFAULT_MS, MAX_MS, MIN_MS, EXTRA_MEM_MB, EXTRA_DISK_MB,
} from '../../scripts/crew/maxmode.mjs';
import { claudeCrewRouting, pickWorker, WORKERS, STAGES, OUTSIDE_SERVICE_STAGES } from '../../scripts/crew/workers.mjs';

const H = 3600e3;
const floors = { minMemMb: 3072, minDiskMb: 8192 };
const roomy = { memMb: 3072 + EXTRA_MEM_MB, diskMb: 8192 + EXTRA_DISK_MB, ...floors };

test('duration: units, default 1 hour, clamped to 5 minutes and 12 hours', () => {
  assert.equal(parseDuration('2h'), 2 * H);
  assert.equal(parseDuration('for 2 hours'), 2 * H);
  assert.equal(parseDuration('90 minutes'), 90 * 60e3);
  assert.equal(parseDuration('99h'), MAX_MS);
  assert.equal(parseDuration('1m'), MIN_MS);
  assert.equal(parseDuration('soon'), null);
  assert.equal(parseMaxArgs('on').ms, DEFAULT_MS);
});

test('arguments: on with duration and waiver, off, status, and bad input', () => {
  assert.deepEqual(parseMaxArgs('on 2h waive anthropic,google'), { action: 'on', ms: 2 * H, waive: ['anthropic', 'google'] });
  assert.deepEqual(parseMaxArgs('on waive anthropic'), { action: 'on', ms: DEFAULT_MS, waive: ['anthropic'] });
  assert.equal(parseMaxArgs('off').action, 'off');
  assert.equal(parseMaxArgs('').action, 'status');
  assert.match(parseMaxArgs('on 2h waive martians').error, /unknown family/);
  assert.match(parseMaxArgs('on whenever').error, /cannot read the duration/);
  assert.match(parseMaxArgs('go').error, /usage/);
});

test('mode switches on, expires by itself, and can be turned off', () => {
  const control = {};
  const t0 = Date.parse('2026-12-27T10:00:00Z');
  assert.equal(isOn(control, t0), false);
  startMax(control, { ms: H, waive: ['anthropic'] }, t0);
  assert.equal(isOn(control, t0 + 59 * 60e3), true);
  assert.equal(isOn(control, t0 + H + 1), false);
  assert.ok(expireMax(control, t0 + H + 1));
  assert.equal(control.maxMode, undefined);
  startMax(control, {}, t0);
  assert.ok(stopMax(control));
  assert.equal(isOn(control, t0), false);
});

test('extra parallel slot needs memory and disk headroom above the floors', () => {
  const control = {};
  assert.equal(parallelLimit(3, control, roomy), 3);
  startMax(control, { ms: H });
  assert.equal(parallelLimit(3, control, roomy), 4);
  assert.equal(parallelLimit(3, control, { ...roomy, memMb: roomy.memMb - 1 }), 3);
  assert.equal(parallelLimit(3, control, { ...roomy, diskMb: roomy.diskMb - 1 }), 3);
  assert.equal(parallelLimit(3, control, { memMb: 3072, diskMb: 8192, ...floors }), 3);
});

test('waived families apply only while the mode is on and expire with it', () => {
  const control = {};
  const t0 = Date.now();
  startMax(control, { ms: H, waive: ['anthropic'] }, t0);
  assert.deepEqual(waivedFamilies(control, t0 + 1), ['anthropic']);
  assert.deepEqual(waivedFamilies(control, t0 + H + 1), []);
});

test('worker pool widens only in max mode and never adds the weak opencode lanes', () => {
  const names = Object.keys(WORKERS);
  assert.deepEqual(poolExtras(names, {}), []);
  const control = {};
  startMax(control, { ms: H });
  const extras = poolExtras(names, control);
  assert.ok(extras.includes('claude') && extras.includes('agy2'));
  assert.ok(!extras.some((n) => n.startsWith('opencode')));
});

test('pickWorker takes an extra worker after the chain, still honouring health and family exclusion', () => {
  const stage = Object.keys(STAGES).find((k) => !STAGES[k].chain.includes('claude') && !OUTSIDE_SERVICE_STAGES.includes(k));
  assert.ok(stage, 'a text stage whose chain lacks claude');
  const health = Object.fromEntries(Object.keys(WORKERS).map((n) => [n, { state: 'down' }]));
  health.claude = { state: 'ok' };
  assert.equal(pickWorker(stage, { health, running: [] }), null);
  assert.equal(pickWorker(stage, { health, running: [], extra: ['claude'] }), 'claude');
  assert.equal(pickWorker(stage, { health, running: [], extra: ['claude'], excludeFamilies: ['anthropic'] }), null);
  health.claude = { state: 'cooling', until: new Date(Date.now() + H).toISOString() };
  assert.equal(pickWorker(stage, { health, running: [], extra: ['claude'] }), null);
});

test('claude_crew drops the global one-model override in max mode but keeps per-stage overrides', () => {
  const env = { CREW_CLAUDE_CREW_MODEL: 'LongCat-2.6-Flash-Preview' };
  assert.equal(claudeCrewRouting('review_en', env), 'LongCat-2.6-Flash-Preview');
  assert.notEqual(claudeCrewRouting('review_en', { ...env, CREW_MAX_MODE: '1' }), 'LongCat-2.6-Flash-Preview');
  assert.equal(claudeCrewRouting('review_en', { ...env, CREW_MAX_MODE: '1', CREW_CLAUDE_CREW_MODEL_REVIEW_EN: 'X' }), 'X');
});

test('description names the time left, the waiver and the resource condition', () => {
  const control = {};
  assert.equal(describe(control), 'max mode: off');
  startMax(control, { ms: 2 * H, waive: ['anthropic'] });
  assert.match(describe(control), /ON for 1h|ON for 2h/);
  assert.match(describe(control), /waiver: anthropic/);
  assert.match(describe(control), /headroom/);
});
