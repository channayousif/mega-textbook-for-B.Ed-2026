// One waiting list for every surface and the 09:00 message (Feature 042, FR-06 and FR-07).
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildOwnerQueue, commandFor } from '../../scripts/crew/owner-queue.mjs';
import { packNeeds, roundLoops, teaserNeeds } from '../../scripts/crew/media.mjs';
import { factOf } from '../../scripts/crew/processes.mjs';
import { signinDates, evaluate as doctorRows } from '../../scripts/crew/doctor.mjs';
import { oldest, readWaiting, saveWaiting, waitingLine } from '../../scripts/crew/waiting.mjs';
import { CHANNELS, MAX_TRIES, dailyText, deliver, dueChannels, goesOut, wentOut } from '../../scripts/crew/daily.mjs';

const now = Date.parse('2026-12-31T04:05:00Z'); // 09:05 in Pakistan
const dir = mkdtempSync(join(tmpdir(), 'daily-'));
const TEASERS = [
  { key: 'guhq-400-ur', locale: 'ur', state: 'scripted', history: [{ at: '2026-12-24T18:00:00Z' }] },
  { key: 'licence-d-ur', state: 'script-approved', blocked: 'Owner decision: shot 1 failed. Choose a crop or one more take.', history: [{ at: '2026-12-22T06:00:00Z' }] },
  { key: 'licence-a-ur', state: 'assembled', blocked: 'QG1 fails: fix the assembler.' },
];
const draft = (k, tiktok) => ({ key: `teaser:${k}-ur`, state: 'done', title: k, youtube_id: `id-${k}`, platforms: { tiktok, facebook: { state: 'posted' } } });
const CROSS = [draft('a', { state: 'draft', at: '2026-12-13T00:00:00Z' }), draft('b', { state: 'draft', at: '2026-12-12T00:00:00Z' }), draft('c', { state: 'posted' }), draft('d', { state: 'draft', at: '2026-12-01T00:00:00Z', cleared_at: '2026-12-02T00:00:00Z' })];
const queue = (over = {}) => buildOwnerQueue({
  board: { media: { owner: { voided: ['guhq-400-ur'] } }, packs: { steps: [{ course: 'efmp-301', unit: 4, topic: 1, stage: 'qa' }] }, awaitingG3: { units: [{ course: 'X', unit: 1 }, { course: 'X', unit: 2 }] } },
  decisions: { items: [] }, teasers: TEASERS, teaserItem: (k) => TEASERS.find((i) => i.key === k), script: () => undefined, shaOf: () => 'a'.repeat(64),
  studioLedger: () => undefined, studioLedgers: [{ course: 'GNAS-301', unit: 3, items: [{ key: 't1-ur-video-p2', state: 'generated', blocked: 'Waiting on owner: accept the dialog.' }] }],
  crossposts: CROSS, ...over,
});
const by = (q, k) => q.find((i) => i.item_key === k);

test('the list holds what used to be missing from it', () => {
  const q = queue();
  assert.deepEqual(q.map((i) => i.item_key), ['teaser-script:guhq-400-ur', 'ruling:licence-d-ur', 'ruling:gnas-301-3-t1-ur-video-p2', 'pack-qa:efmp-301-4-1', 'tiktok-drafts', 'g3']);
  for (const i of q) assert.match(i.item_key, /^[a-z0-9_-]+(:[A-Za-z0-9#_-]+)?$/, 'the database refuses any other key');
  const v = by(q, 'teaser-script:guhq-400-ur');
  assert.match(v.summary, /no longer counts/); assert.equal(commandFor({ action: 'approve' }, v), 'crew approve-script guhq-400-ur');
  assert.match(by(q, 'ruling:licence-d-ur').summary, /^shot 1 failed.*crew note licence-d-ur: /);
  assert.deepEqual(by(q, 'ruling:licence-d-ur').actions, []);
});

test('a changed script past the script stage offers no button, because both commands would be refused', () => {
  const moved = [{ ...TEASERS[0], state: 'clips-generated' }];
  assert.deepEqual(by(queue({ teasers: moved, teaserItem: () => moved[0] }), 'teaser-script:guhq-400-ur').actions, []);
});

test('TikTok drafts are one item that the owner clears; a new draft is a new version of it', () => {
  const d = by(queue(), 'tiktok-drafts');
  assert.equal(d.details.count, 2); assert.equal(d.waiting_since, '2026-12-12T00:00:00Z'); assert.equal(commandFor({ action: 'post' }, d), 'crew drafts-done');
  assert.notEqual(by(queue({ crossposts: [...CROSS, draft('e', { state: 'draft', at: '2026-12-30T00:00:00Z' })] }), 'tiktok-drafts').digest, d.digest);
  assert.equal(by(queue({ crossposts: [CROSS[2], CROSS[3]] }), 'tiktok-drafts'), undefined);
});

test('a pack at a step of the owner is named, and a gate stays a gate', () => {
  const pack = (stage, status = 'todo') => ({ course: 'EFMP-301', unit: 4, topic: 1, title: 'T', stages: [{ stage, status }], gateSha: { script: 's' } });
  assert.deepEqual(packNeeds([pack('qa')]).steps.map((s) => s.stage), ['qa']);
  const g = packNeeds([pack('script', 'waiting-owner')]); assert.equal(g.gates.length, 1); assert.deepEqual(g.steps, []);
});

test('a script the owner rejected is redrafted after two earlier rounds', () => {
  const item = { key: 'gcce-400-ur', state: 'scripted', script_sha256: 'x' }; const reject = { sha256: 'x', note: 'new idea', at: '2026-12-21T15:55:02Z' };
  const [job] = teaserNeeds({ courses: [{ code: 'GCCE-400' }], items: { 'gcce-400-ur': item }, approvals: { 'gcce-400-ur': { reject } }, shaOf: () => 'x' }).jobs;
  const merged = [{ createdAt: '2026-11-30T00:00:00Z' }, { createdAt: '2026-12-10T00:00:00Z' }];
  assert.equal(job.progress, reject.at); assert.equal(roundLoops(merged, job.progress, now), false);
  assert.equal(roundLoops(merged, undefined, now), true, 'without a rejection the guard still holds');
});

test('clips go on after two rounds only when a take or the script changed', () => {
  const need = (clips, sha = 'x') => teaserNeeds({ courses: [{ code: 'LICENCE-D' }], items: { 'licence-d-ur': { key: 'licence-d-ur', state: 'script-approved', script_sha256: sha, clips, gates: { script: { verdict: 'approve', by: 'owner' } } } }, shaOf: () => sha }).jobs[0].progress;
  const merged = [{ progress: need([]) }, { progress: need([1]), readyAt: new Date(now).toISOString() }];
  assert.equal(roundLoops(merged, need([1]), now), true); assert.equal(roundLoops(merged, need([1, 2]), now), false); assert.equal(roundLoops(merged, need([1], 'y'), now), false);
});

test('a Short goes on after two assembly rounds when its state moved, and a held one is tried again the next day', () => {
  const need = (state) => teaserNeeds({ courses: [{ code: 'LICENCE-B' }], items: { 'licence-b-ur': { key: 'licence-b-ur', state } }, shaOf: () => 'x' }).jobs[0];
  assert.equal(need('qa-pass').stage, 'media_assemble');
  const today = new Date(now).toISOString(); const day = 24 * 3600e3;
  assert.equal(roundLoops([{}, { readyAt: today }], need('qa-pass').progress, now), false, 'rounds from before progress was recorded do not stop it');
  const merged = [{ progress: need('assembled').progress }, { progress: need('qa-pass').progress, readyAt: today }];
  assert.equal(roundLoops(merged, need('uploaded-private').progress, now), false);
  assert.equal(roundLoops(merged, need('qa-pass').progress, now), true, 'the same state on the same day is still a loop');
  assert.equal(roundLoops(merged, need('qa-pass').progress, now + day), false);
});

test('the saved list keeps first dates, and a missing or old list is never "nothing"', () => {
  const file = join(dir, 'q.json');
  saveWaiting(queue(), { file, at: '2026-12-30T00:00:00Z' }); saveWaiting(queue(), { file, at: '2026-12-31T04:00:00Z' });
  const w = readWaiting(file); assert.equal(w.items.find((i) => i.kind === 'pack_gate').since, '2026-12-30T00:00:00Z');
  assert.match(waitingLine(w, now), /2 G3 sign-offs/); assert.match(waitingLine(w, now), /2 TikTok drafts/);
  assert.match(oldest(w)[0], /TikTok drafts: 2 \(since 12 Dec\)/);
  assert.equal(readWaiting(join(dir, 'none.json')), null); assert.doesNotMatch(waitingLine(null, now), /nothing/);
  assert.match(waitingLine({ at: '2026-12-30T00:00:00Z', items: [] }, now), /out of date/); assert.equal(waitingLine({ at: new Date(now).toISOString(), items: [] }, now), 'nothing');
});

test('due once a Pakistan day from 09:00, and only the failed channel is tried again', () => {
  assert.deepEqual(dueChannels({}, now - 6 * 6e4), []); assert.deepEqual(dueChannels({}, now), CHANNELS); assert.deepEqual(dueChannels({ day: '2026-12-30', sent: CHANNELS }, now), CHANNELS);
  const saved = []; const o = { text: 't', now, save: (s) => saved.push(s) };
  let s = deliver({ ...o, state: {}, channels: CHANNELS, send: (c) => c === 'discord' });
  assert.deepEqual([s.sent, s.missed, s.tries], [['discord'], ['whatsapp'], 1]); assert.deepEqual(dueChannels(s, now), ['whatsapp']);
  s = deliver({ ...o, state: s, channels: ['whatsapp'], send: () => true }); assert.deepEqual(dueChannels(s, now), []); assert.deepEqual(s.missed, []);
  let f = {}; for (let i = 0; i < MAX_TRIES; i += 1) f = deliver({ ...o, state: f, channels: CHANNELS, send: () => false });
  assert.deepEqual(dueChannels(f, now), []); assert.equal(f.at, undefined, 'a message nobody got does not count as a run');
  const file = join(dir, 'daily.json'); writeFileSync(file, JSON.stringify(f));
  assert.match(factOf({ read: [{ type: 'missed', file, path: 'missed' }] }, { now }).bad, /whatsapp, discord/);
});

const row = (o) => ({ id: 'x', name_en: 'X', grp: 'crew', starts: 'auto', state: 'ok', detail: null, waiting: 0, last_run: null, next_run: null, ...o });
const act = (kind, h) => ({ kind, state: 'done', doneAt: new Date(now - h * 36e5).toISOString() });

test('what went out counts the last 24 hours, and a record that holds only a date', () => {
  const rows = [row({ id: 'career-posts', name_en: 'Career posts', grp: 'social', last_run: '2026-12-30T00:00:00.000Z' }), row({ id: 'fb-groups', grp: 'social', last_run: new Date(now).toISOString() })];
  assert.deepEqual(wentOut({ a: act('crosspost', 2), b: act('crosspost', 30), c: act('fb-group', 1), d: act('studio.pin', 1) }, rows, now), ['1 cross-post', '1 Facebook group post', 'Career posts']);
});

test('what goes out today names only approved and scheduled things', () => {
  const out = goesOut({ now, rows: [row({ grp: 'social', name_en: 'Weekly email', next_run: '2026-12-31T05:00:00Z' }), row({ grp: 'social', name_en: 'Later', next_run: '2027-01-03T05:00:00Z' })],
    crossposts: [{ state: 'approved' }, { state: 'proposed' }], board: { jobs: [{ stage: 'media_publish', status: 'queued' }], media: { owner: { scheduled: ['a-ur 2027-01-01T05:00:00Z'] } } }, groupPending: true });
  assert.equal(out.length, 4); assert.match(out[0], /^1 approved video /); assert.equal(out[2], 'Weekly email'); assert.match(out[3], /press Post/);
});

test('the message names faults, the oldest items and dates, and keeps the sampled approvals', () => {
  const file = join(dir, 'w.json'); saveWaiting(queue(), { file, at: new Date(now).toISOString() });
  const text = dailyText({ now, waiting: readWaiting(file), actions: {}, gateLog: [{ by: 'auto', at: new Date(now - 1e6).toISOString(), key: 'k-ur', gate: 'teaser.script' }],
    rows: [row({ state: 'failed', name_en: 'Backup', detail: 'no space' }), row({ state: 'waiting', name_en: 'LinkedIn sign-in', detail: 'Ends on 2027-01-17' }), row({ state: 'waiting', name_en: 'Shorts', waiting: 2, detail: '2 waiting' })] });
  for (const re of [/Thursday 31 December/, /last 24 hours:\* nothing/, /Failed: Backup\. no space/, /LinkedIn sign-in: Ends on/, /TikTok drafts: 2 \(since 12 Dec\)/, /2 G3 sign-offs/, /Accepted by the crew.*k-ur/]) assert.match(text, re);
  assert.doesNotMatch(text, /2 waiting/); assert.doesNotMatch(text, /\u2014/);
  assert.match(dailyText({ now, waiting: null, actions: {}, rows: [] }), /has not been made yet/);
});

test('the daily setup check warns before a sign-in ends and fails after', () => {
  const list = [{ name: { en: 'LinkedIn' }, read: [{ type: 'expiry', file: 'l', saved: 'at', seconds: 's', warn_days: 14 }] }];
  const status = (days) => doctorRows({ signins: signinDates(list, () => ({ at: new Date(now - (60 - days) * 864e5).toISOString(), s: 60 * 86400 }), now) }, now).find((r) => r.name === 'LinkedIn').status;
  assert.deepEqual([status(30), status(10), status(-2)], ['pass', 'warn', 'fail']);
  assert.equal(signinDates(list, () => { throw new Error('gone'); }, now)[0].bad.includes('gone'), true);
});
