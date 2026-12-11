// A worker set `down` stays down until `crew.mjs health <worker> ok`: neither a job that finishes on it
// nor a limit it hits may lift the pause (owner, 2026-12-11).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { isPaused, healthAfterSuccess } from '../../scripts/crew/idle.mjs';

test('a success clears cooling and strikes, but never a pause', () => {
  assert.deepEqual(healthAfterSuccess({ state: 'cooling', strikes: 3, until: 'x' }), { state: 'ok', strikes: 0 });
  assert.deepEqual(healthAfterSuccess(undefined), { state: 'ok', strikes: 0 });
  const paused = { state: 'down', strikes: 1, last_error: 'paused by the owner' };
  assert.equal(healthAfterSuccess(paused), paused);
  assert.equal(isPaused(paused), true);
  assert.equal(isPaused({ state: 'cooling' }), false);
});

test('crew.mjs uses the guard on success and in cool()', () => {
  const src = readFileSync(new URL('../../scripts/crew/crew.mjs', import.meta.url), 'utf8');
  assert.match(src, /health\[j\.worker\] = healthAfterSuccess\(health\[j\.worker\]\);/);
  assert.doesNotMatch(src, /health\[j\.worker\] = \{ state: 'ok', strikes: 0 \};/);
  const cool = src.slice(src.indexOf('function cool('), src.indexOf('function cool(') + 600);
  assert.match(cool, /if \(h\.state === 'down'\) return mins;/);
});
