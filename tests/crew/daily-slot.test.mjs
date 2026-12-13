import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { decide, paceRecord, events, DEFAULTS } from '../../scripts/media/pacing.mjs';
import { dailyRoom, dailyUse } from '../../scripts/crew/resources.mjs';

// 2026-12-13 22:00 PKT, inside media hours; three ordinary posts earlier that PKT day.
const NOW = Date.parse('2026-12-13T17:00:00Z');
const HOUR = 36e5;
const ordinary = [9, 6, 3].map((h) => ({ at: NOW - h * HOUR, units: 1 }));
const CH = 'social.facebook';
const opts = (events, extra = {}) => ({ events, nowMs: NOW, lim: DEFAULTS, random: () => 0, ...extra });

test('D-2026-0112: the daily card has its own slot when the three ordinary posts are used', () => {
  assert.equal(decide(CH, opts(ordinary)).ok, false);
  assert.deepEqual(decide(CH, opts(ordinary, { slot: 'daily' })), { ok: true, waitMs: 0, slot: 'daily' });
});

test('D-2026-0112: the slot is one a day, and its post does not use up an ordinary one', () => {
  const card = { at: NOW - 12 * HOUR, units: 1, slot: 'daily' };
  assert.equal(decide(CH, opts([card, ...ordinary], { slot: 'daily' })).ok, false);
  assert.equal(decide(CH, opts([card, ...ordinary.slice(1)])).ok, true);
  // Its slot gone, a second card may take a free ordinary slot, recorded as ordinary.
  assert.deepEqual(decide(CH, opts([card], { slot: 'daily' })), { ok: true, waitMs: 0 });
});

test('D-2026-0112: the two-hour gap still counts every post', () => {
  const d = decide(CH, opts([{ at: NOW - HOUR, units: 1 }], { slot: 'daily' }));
  assert.equal(d.ok, false);
});

test('D-2026-0112: TikTok has no daily slot', () => {
  assert.equal(decide('social.tiktok', opts(ordinary, { slot: 'daily' })).ok, false);
});

test('D-2026-0112: the ledger keeps the slot and the crew sees the free one', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'slot-')), 'pacing.json');
  for (const e of ordinary) paceRecord(CH, 1, { file, nowMs: e.at });
  assert.equal(dailyRoom(CH, events(CH, file), DEFAULTS, NOW), true);
  paceRecord(CH, 1, { file, nowMs: NOW, slot: 'daily' });
  assert.equal(events(CH, file).at(-1).slot, 'daily');
  assert.equal(dailyRoom(CH, events(CH, file), DEFAULTS, NOW), false);
  assert.deepEqual(dailyUse(CH, events(CH, file), DEFAULTS, NOW), { used: 4, cap: 4, unit: 'calls' });
});
