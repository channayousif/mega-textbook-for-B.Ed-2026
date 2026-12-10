import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { STOP_GROUPS, STOP_NAMES, readStops, stoppedBy, groupStopped, applyStop, stopLine } from '../../scripts/crew/stops.mjs';
import { paceCheck, pace, PaceHold, CHANNELS } from '../../scripts/media/pacing.mjs';

const dir = mkdtempSync(join(tmpdir(), 'stops-'));
const LEDGER = join(dir, 'pacing.json');
const IN_HOURS = Date.parse('2026-12-10T12:00:00Z'); // 17:00 PKT, media hours

test('every stop group names real pacing channels', () => {
  for (const chs of Object.values(STOP_GROUPS)) for (const c of chs) assert.ok(CHANNELS.includes(c), c);
  assert.deepEqual(STOP_NAMES, ['uploads', 'publish', 'flow', 'nlm', 'social', 'merge', 'all']);
});

test('stoppedBy maps a channel to its group, and all stops everything', () => {
  const at = '2026-12-10T12:00:00Z';
  assert.equal(stoppedBy('youtube.upload', {}), null);
  assert.equal(stoppedBy('youtube.upload', { uploads: { at } }), 'uploads');
  assert.equal(stoppedBy('youtube.update', { uploads: { at } }), 'uploads');
  assert.equal(stoppedBy('youtube.publish', { uploads: { at } }), null);
  assert.equal(stoppedBy('gflow2.video', { flow: { at } }), 'flow');
  assert.equal(stoppedBy('gemini.image', { all: { at } }), 'all');
  assert.equal(groupStopped('merge', { all: { at } }), true);
  assert.equal(groupStopped('merge', { social: { at } }), false);
});

test('crew stop and start edit control.stops and say what changed', () => {
  const control = {};
  assert.match(applyStop(control, 'stop', 'uploads', { via: 'discord', at: '2026-12-10T12:00:00Z' }), /^stopped uploads \(youtube\.upload, youtube\.update\)/);
  assert.deepEqual(control.stops, { uploads: { at: '2026-12-10T12:00:00Z', via: 'discord' } });
  assert.match(applyStop(control, 'stop', 'merge'), /^stopped auto-merge/);
  assert.match(stopLine(control.stops), /^Stopped: uploads \(since 2026-12-10T12:00Z\), merge/);
  assert.match(applyStop(control, 'start', 'uploads'), /^started uploads\. Stopped: merge/);
  assert.match(applyStop(control, 'start', 'uploads'), /^uploads was not stopped/);
  applyStop(control, 'start', 'merge');
  assert.equal(stopLine(control.stops), '');
});

test('readStops reads control.json and never throws on a bad file', () => {
  const f = join(dir, 'control.json');
  writeFileSync(f, JSON.stringify({ paused: false, stops: { flow: { at: 'x' } } }));
  assert.deepEqual(readStops(f), { flow: { at: 'x' } });
  writeFileSync(f, '{not json');
  assert.deepEqual(readStops(f), {});
  assert.deepEqual(readStops(join(dir, 'missing.json')), {});
});

test('a stopped channel is held by pace() even inside media hours with room', async () => {
  const stops = { publish: { at: '2026-12-10T11:00:00Z' } };
  const d = paceCheck('youtube.publish', { file: LEDGER, nowMs: IN_HOURS, stops, random: () => 0 });
  assert.equal(d.ok, false);
  assert.match(d.reason, /stopped by the owner \("crew start publish" lifts it\)/);
  assert.equal(d.resetAt, '2026-12-10T13:00:00.000Z');
  await assert.rejects(pace('youtube.publish', 1, { file: LEDGER, nowMs: IN_HOURS, stops }), PaceHold);
  // Other channels are untouched, and nothing was written to the ledger.
  assert.equal(paceCheck('youtube.upload', { file: LEDGER, nowMs: IN_HOURS, stops, random: () => 0 }).ok, true);
  assert.throws(() => readFileSync(LEDGER), /ENOENT/);
});
