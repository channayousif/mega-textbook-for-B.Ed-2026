// A NotebookLM login failure inside a worker holds that lane instead of spending every attempt
// (2026-W52 M5; digest 2026-12-24 C2).
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'nlm-health-'));
process.env.NLM_HEALTH_FILE = join(dir, 'nlm-health.json');
const health = await import('../../scripts/media/nlm-health.mjs');

test('an nlm authentication, expiry or not-logged-in message is an auth failure', () => {
  for (const text of [
    'Error: authentication required',
    'Your login has expired; run nlm login --profile default',
    'nlm: not logged in',
    'the session expired',
  ]) assert.equal(health.authFailure(text, 1), true, text);
  assert.equal(health.authFailure('expired', 0), true); // no summary, so not a finished run
});

test('a run that exited 0 with its own CREW-SUMMARY is passing even when it mentions an expiry', () => {
  assert.equal(health.authFailure('CREW-SUMMARY: made the audio briefs; an old login expired and I refreshed it', 0), false);
  assert.equal(health.authFailure('CREW-SUMMARY: done', 0), false);
  assert.equal(health.authFailure('CREW-SUMMARY: done; an expired cookie was refreshed', 1), true); // the exit code still failed
});

test('an auth failure marks the job profile failed and laneHealthy holds only that lane', () => {
  const file = join(dir, 'state.json');
  const now = Date.parse('2026-12-26T10:03:00Z');
  writeFileSync(file, `${JSON.stringify({ lastRun: '2026-12-26T09:00:00.000Z', profiles: { default: { ok: true, detail: 'ok' } } }, null, 1)}\n`, { flag: 'w' });
  assert.equal(health.laneHealthy('notebook', { profiles: {} }), true); // no record counts as healthy
  assert.equal(health.recordAuthFailure('notebook2', { file, nowMs: now }), true);
  const state = health.readHealth(file);
  assert.equal(state.profiles.second.ok, false);
  assert.equal(state.profiles.second.detail, 'login expired');
  assert.equal(state.profiles.second.at, new Date(now).toISOString());
  assert.equal(state.lastRun, '2026-12-26T09:00:00.000Z'); // the next check is still due by its own clock
  assert.equal(state.profiles.default.ok, true); // the other profile is untouched
  assert.equal(health.laneHealthy('notebook2', state), false);
  assert.equal(health.laneHealthy('notebook', state), true);
  assert.equal(health.recordAuthFailure('flow', { file, nowMs: now }), false); // not a notebook lane
});

test('a passing run leaves the health state untouched', () => {
  const file = join(dir, 'untouched.json');
  writeFileSync(file, `${JSON.stringify({ profiles: { default: { ok: true, detail: 'ok' } }, lastRun: '2026-12-26T09:00:00.000Z' }, null, 1)}\n`);
  const before = readFileSync(file, 'utf8');
  if (health.authFailure('CREW-SUMMARY: made the briefs; the expired cookie was refreshed', 0)) {
    health.recordAuthFailure('notebook', { file });
  }
  assert.equal(readFileSync(file, 'utf8'), before);
});

test('reapOne requeues an expired-login job through the MEDIA-HOLD path', () => {
  const src = readFileSync(new URL('../../scripts/crew/crew.mjs', import.meta.url), 'utf8');
  assert.match(src, /const NLM_AUTH_STAGES = new Set\(\['teaser_clips', 'studio_media', \.\.\.PACK_STAGES\]\);/);
  assert.match(src, /authFailure\(end, code\) && recordAuthFailure\(nlmLane\)/);
  assert.match(src, /mediaHoldRequeue\(board, events, j, tail, \{ kind: 'auth', reason: 'NotebookLM login expired' \}\)/);
  // The existing hold and provider paths keep their order and shape.
  assert.match(src, /if \(HOLD_REQUEUE_STAGES\.has\(j\.stage\) && mediaHoldRequeue\(board, events, j, tail\)\) return;/);
  assert.match(src, /const \{ quota, provider \} = limitHit\(end, code, ahead\)/);
});
