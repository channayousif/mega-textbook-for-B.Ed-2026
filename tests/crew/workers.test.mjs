import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { QUOTA_RE, PROVIDER_RE, COOLDOWN_MIN, resetMinutes, pickWorker } from '../../scripts/crew/workers.mjs';

test('every worker limit message seen in the logs counts as quota, not bad work', () => {
  // 2026-10-22: the first two slipped through and eight jobs went gate_red on quota alone.
  for (const msg of [
    "You've hit your weekly limit · resets 11pm (Etc/GMT-5)",
    'ERROR: Selected model is at capacity. Please try a different model.',
    "You've hit your session limit · resets 2:50pm (Etc/GMT-5)",
    'ERROR: You’ve hit your usage limit. Upgrade to Pro',
    'RESOURCE_EXHAUSTED (code 429): Individual quota reached.',
    "You've hit your 5-hour limit · resets 7:10pm (Etc/GMT-5)",
  ]) assert.ok(QUOTA_RE.test(msg), msg);
  assert.ok(!QUOTA_RE.test('✗ Pipeline gate failed with 2 finding(s):'));
});

test('a provider config or auth failure matches PROVIDER_RE, not QUOTA_RE', () => {
  // 2026-W47 M3: digests 2026-11-14 C1 and 2026-11-19 C1 (two-line logs that spent every attempt).
  for (const msg of [
    "ERROR: The 'gpt-6.1-sol' model is not supported when using Codex with a ChatGPT account.",
    'Failed to authenticate. API Error: 403 Attention Required! | Cloudflare',
    'UNAUTHENTICATED (code 401): Request had invalid authentication credentials.',
    // 2026-12-04: both agy accounts lost Antigravity eligibility overnight; 14 jobs went red.
    'Error: Eligibility check failed: Your current account is not eligible for Antigravity. Verify your account to continue.',
    'Error: authentication timed out.\nerror: authentication failed or timed out',
  ]) {
    assert.ok(PROVIDER_RE.test(msg), msg);
    assert.ok(!QUOTA_RE.test(msg), `quota regex unchanged: ${msg}`);
  }
  for (const msg of [
    '✗ Pipeline gate failed with 2 finding(s):',
    'worker exited 1',
    'Placed fig-U2-6; check:content passes.',
    'RESOURCE_EXHAUSTED (code 429): Individual quota reached.',
  ]) assert.ok(!PROVIDER_RE.test(msg), msg);
});

test('reapOne cools and refunds on a provider failure the same way as on a quota', () => {
  const source = readFileSync(new URL('../../scripts/crew/crew.mjs', import.meta.url), 'utf8');
  const body = source.match(/^function reapOne\(board, health, events, j\) \{[\s\S]*?^\}/m)?.[0];
  assert.ok(body);
  assert.match(body, /const \{ quota, provider \} = limitHit\(end, code, ahead\)/);
  const branch = body.slice(body.indexOf('if (quota || provider ||'));
  assert.ok(branch.length < body.length, 'provider joins the quota branch');
  const head = branch.slice(0, branch.indexOf('return;'));
  assert.match(head, /cool\(health, j\.worker/);
  assert.match(head, /j\.attempts = Math\.max\(0, \(j\.attempts \|\| 1\) - 1\)/);
  assert.match(head, /j\.status = 'queued'/);
});

test('a worker in avoid is skipped for the next in the chain', () => {
  const health = {};
  assert.equal(pickWorker('author', { health, running: [] }), 'claude');
  assert.equal(pickWorker('author', { health, running: [], avoid: ['claude'] }), 'agy_claude');
});

test('resetMinutes parses relative durations and rounds seconds up', () => {
  for (const [text, minutes] of [
    ['Resets in 63h26m50s', 3807],
    ['quota reached. resets in 63h26m.', 3806],
    ['RESETS IN 2h', 120],
    ['Resets in 26m', 26],
    ['Resets in 1s', 1],
    ['Resets in 1h 2m 0s', 62],
    ['Resets in 0h0m0s', 0],
    ['Resets in 999h59m59s', 10080],
    ['Resets in 168h', 10080],
  ]) assert.equal(resetMinutes(text), minutes, text);
});

test('resetMinutes leaves clock times and missing durations to strike backoff', () => {
  for (const text of ["You've hit your 5-hour limit · resets 7:10pm (Etc/GMT-5)", 'resets 11pm', 'try again at 7:00 AM', 'quota reached',
    'Resets in', 'Resets in -2h', 'Resets in 2hours', 'Resets in 1.5h']) {
    assert.equal(resetMinutes(text), null, text);
  }
});

test('resetMinutes parses dated provider resets and returns null for a past date', () => {
  // 2026-W49 M4: codex "try again at Dec 18th, 2026 8:11 PM" (2026-11-27 C2, 2026-11-29 C6,
  // 2026-12-01 C3) and claude "resets Dec 3, 11pm (Etc/GMT-5)" were missed by the relative-only parse.
  const now = new Date(2026, 11, 7, 12, 0, 0).getTime(); // 2026-12-07 12:00 host local
  const local = (y, mo, d, h, mi) => new Date(y, mo, d, h, mi).getTime();
  const utc = (y, mo, d, h, mi) => Date.UTC(y, mo, d, h, mi);

  // Codex form, read as host local time and rounded up to the minute.
  assert.equal(resetMinutes('usage limit. try again at Dec 8th, 2026 8:11 AM', now),
    Math.ceil((local(2026, 11, 8, 8, 11) - now) / 60000));
  // Claude form, a fixed-offset zone (Etc/GMT-5 is UTC+5).
  assert.equal(resetMinutes("You've hit your 5-hour limit · resets Dec 8, 8:11am (Etc/GMT-5)", now),
    Math.ceil((utc(2026, 11, 8, 8, 11) - 5 * 3600000 - now) / 60000));
  // Both dated forms cap at the existing one-week maximum.
  assert.equal(resetMinutes('try again at Dec 18th, 2026 8:11 PM', now), 10080);
  assert.equal(resetMinutes('resets Dec 18, 11pm (Etc/GMT+5)', now), 10080);
  // A past date returns null so strike backoff applies.
  assert.equal(resetMinutes('try again at Dec 1st, 2026 8:11 PM', now), null);
  assert.equal(resetMinutes('resets Dec 1, 11pm (Etc/GMT-5)', now), null);
});

test('cool honors reset durations, strike backoff and fallback worker selection', () => {
  // crew.mjs runs its CLI on import. Evaluate only cool to avoid dispatcher side effects.
  const source = readFileSync(new URL('../../scripts/crew/crew.mjs', import.meta.url), 'utf8');
  const body = source.match(/^function cool\(health, worker, reason\) \{[\s\S]*?^\}/m)?.[0];
  assert.ok(body);
  const now = Date.now();
  const cool = runInNewContext(`${body}; cool`, {
    COOLDOWN_MIN, resetMinutes, Date: class extends Date { static now() { return now; } },
  });
  for (const [strikes, reason, minutes] of [
    [0, 'Resets in 63h26m50s', 3807],
    [1, 'Resets in 1m', 120],
    [2, 'resets 11pm', 360],
    [10, 'no reset duration', 360],
    [0, 'Resets in 999h', 10080],
    [0, 'Resets in 63h26m50s. ' + 'x'.repeat(400), 3807],
  ]) {
    const health = { claude: { strikes } };
    assert.equal(cool(health, 'claude', reason), minutes);
    assert.equal(health.claude.strikes, strikes + 1);
    assert.equal(Date.parse(health.claude.until), now + minutes * 60000);
    assert.equal(health.claude.last_error, reason.slice(-300));
    assert.equal(pickWorker('author', { health, running: [] }), 'agy_claude');
  }
});

test('limitHit: a finished run that only talks about limits is not a limit (2026-12-10)', async () => {
  const { limitHit } = await import('../../scripts/crew/workers.mjs');
  const review = '- **Claude form** ("resets Dec 8, 8am (Etc/GMT-5)"): the usage limit reset is parsed.\n\nCREW-SUMMARY: PR #1050 meets every item.\nCREW-VERDICT: pass\n';
  assert.deepEqual(limitHit(review, 0, 0), { quota: false, provider: false });
  // The same words without a summary line, or with a failing exit, still count as a limit.
  assert.equal(limitHit("You've hit your usage limit · resets Dec 8, 8am (Etc/GMT-5)", 0, 0).quota, true);
  assert.equal(limitHit('API Error: 429 rate limit\nCREW-SUMMARY: partial', 1, 0).quota, true);
  assert.equal(limitHit('Failed to authenticate. API Error: 401', 1, 0).provider, true);
  // A run that committed work and exited 0 was never treated as a limit.
  assert.equal(limitHit('quota mentioned in a commit message', 0, 2).quota, false);
});
