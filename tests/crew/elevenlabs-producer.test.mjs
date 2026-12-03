// Feature 038 (D-2026-0106): pure parts of the ElevenLabs producer and its free-plan pacing pool.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estimateCredits, pageState, ATTRIBUTION } from '../../scripts/media/producers/elevenlabs.mjs';
import { DEFAULTS, decide, cycleStart } from '../../scripts/media/pacing.mjs';

test('credit estimates, page state and the attribution line', () => {
  assert.equal(estimateCredits({ text: 'Attention is captured.' }), 22);
  assert.equal(estimateCredits({ text: 'توجہ' }), 4);
  assert.equal(estimateCredits({ seconds: 1 }), 50);
  assert.equal(estimateCredits({ seconds: 4 }), 180);
  assert.equal(pageState('Sound Effects 68 credits / 10,000 credits'), 'ok');
  assert.equal(pageState('You do not have enough credits for this request'), 'limited');
  assert.match(ATTRIBUTION, /elevenlabs\.io/);
});

test('the free-plan pool stops at 9,000 credits a cycle', () => {
  const c = DEFAULTS.channels['elevenlabs.credits'];
  assert.equal(c.monthlyPool, 9000);
  assert.equal(c.afterPoolPerDay, 0);
  const lim = { ...DEFAULTS, hours: { start: 0, end: 0 } };
  const start = cycleStart(Date.parse('2026-11-28T18:00:00Z'), lim.cycleDay);
  const day = 86400e3;
  // 9,000 credits spread over six days (1,500 a day, at the daily cap), all inside one cycle
  const spent = Array.from({ length: 6 }, (_, i) => ({ at: start + (i + 1) * day, units: 1500 }));
  const now = start + 8 * day;
  const d = decide('elevenlabs.credits', { units: 100, events: spent, nowMs: now, lim, random: () => 0 });
  assert.match(d.reason ?? '', /pool|cap/);
  assert.equal(d.ok, false);
});
