// Crew resource manager (scripts/crew/resources.mjs; owner, 2026-11-25): one job per media producer
// lane, lanes in parallel, only in media hours and only while a lane's paced channel has room.
import test from 'node:test';
import assert from 'node:assert/strict';
import { LANES, IMAGE_LANES, stageLanes, isLaneStage, laneOf, laneChannels, dailyRoom, dailyUse, pickLane, ledgerOf, todayPlan } from '../../scripts/crew/resources.mjs';
import { DEFAULTS } from '../../scripts/media/pacing.mjs';
import { OUTSIDE_SERVICE_STAGES, STAGES } from '../../scripts/crew/workers.mjs';

const room = () => true;
const open = { open: true, busy: new Set(), room };

test('every stage that calls an outside media service runs on a lane, and text stages do not', () => {
  for (const s of OUTSIDE_SERVICE_STAGES) assert.ok(isLaneStage(s), s);
  for (const s of ['author', 'translate', 'review_en', 'teaser_script', 'flashcards', 'slides', 'fix']) assert.equal(isLaneStage(s), false, s);
  for (const s of Object.keys(STAGES)) for (const lane of stageLanes(s) ?? []) assert.ok(LANES.includes(lane), `${s}: ${lane}`);
});

test('lanes run in parallel: a busy lane blocks only its own stages', () => {
  const busy = new Set(['notebook']);
  // the second NotebookLM account takes a second unit (Feature 036)
  assert.deepEqual(pickLane({ stage: 'studio_media' }, { ...open, busy }), { lane: 'notebook2' });
  assert.deepEqual(pickLane({ stage: 'studio_media' }, { ...open, busy: new Set(['notebook', 'notebook2']) }), { wait: 'notebook busy, notebook2 busy' });
  assert.deepEqual(pickLane({ stage: 'teaser_clips' }, { ...open, busy }), { lane: 'flow' });
  assert.deepEqual(pickLane({ stage: 'social_roundup' }, { ...open, busy }), { lane: 'social' });
  assert.deepEqual(pickLane({ stage: 'media_assemble' }, { ...open, busy }), { lane: 'youtube' });
});

test('illustrate takes the first free image lane with quota and budget, pinned to its producer', () => {
  assert.deepEqual(IMAGE_LANES, ['gemini', 'gemini2', 'agy', 'agy2', 'flow', 'flow2', 'codex', 'meta']);
  const j = { stage: 'illustrate' };
  assert.deepEqual(pickLane(j, open), { lane: 'gemini', producer: 'gemini' });
  assert.deepEqual(pickLane(j, { ...open, busy: new Set(['gemini']) }), { lane: 'gemini2', producer: 'gemini2' });
  assert.deepEqual(laneChannels('illustrate', 'gemini'), ['gemini.image']);
  assert.deepEqual(laneChannels('illustrate', 'gemini2'), ['gemini2.image']);
  // With both Gemini lanes taken, the older order holds.
  const G = ['gemini', 'gemini2'];
  const busy = (...l) => new Set([...G, ...l]);
  assert.deepEqual(pickLane(j, { ...open, busy: busy() }), { lane: 'agy', producer: 'agy' });
  assert.deepEqual(pickLane(j, { ...open, busy: busy('agy') }), { lane: 'agy2', producer: 'agy2' });
  assert.deepEqual(pickLane(j, { ...open, busy: busy('agy', 'agy2') }), { lane: 'flow', producer: 'gflow' });
  assert.deepEqual(pickLane(j, { ...open, producerOk: (l) => !l.startsWith('agy') && !l.startsWith('gemini') }), { lane: 'flow', producer: 'gflow' });
  assert.deepEqual(pickLane(j, { ...open, room: (ch) => ch === 'agy2.image' }), { lane: 'agy2', producer: 'agy2' });
  assert.deepEqual(pickLane(j, { ...open, room: (ch) => ch === 'codex.image' }), { lane: 'codex', producer: 'codex' });
  assert.deepEqual(pickLane(j, { ...open, busy: busy('agy', 'agy2', 'flow') }), { lane: 'flow2', producer: 'gflow2' });
  assert.deepEqual(pickLane(j, { ...open, busy: busy('agy', 'agy2', 'flow', 'flow2', 'codex') }), { lane: 'meta', producer: 'meta' });
  assert.deepEqual(laneChannels('illustrate', 'meta'), ['meta.image']);
  const none = pickLane(j, { ...open, busy: busy('agy', 'agy2', 'flow', 'flow2', 'codex', 'meta') });
  assert.match(none.wait, /gemini busy, gemini2 busy, agy busy, agy2 busy, flow busy, flow2 busy, codex busy, meta busy/);
});

test('outside media hours no lane takes a job', () => {
  for (const stage of OUTSIDE_SERVICE_STAGES) assert.deepEqual(pickLane({ stage }, { ...open, open: false }), { wait: 'media hours closed' }, stage);
});

test('a lane waits when its paced channel has no room; publishing is paced (D-2026-0108)', () => {
  const full = { ...open, room: () => false };
  assert.match(pickLane({ stage: 'studio_media' }, full).wait, /notebook daily cap reached, notebook2 daily cap reached/);
  assert.match(pickLane({ stage: 'social_roundup' }, full).wait, /social daily cap reached/);
  assert.match(pickLane({ stage: 'studio_publish' }, full).wait, /youtube daily cap reached/);
  assert.match(pickLane({ stage: 'media_publish' }, full).wait, /youtube daily cap reached/);
  assert.deepEqual(laneChannels('studio_publish', 'youtube'), ['youtube.publish']);
  assert.deepEqual(pickLane({ stage: 'studio_publish' }, { ...open, room: (ch) => ch === 'youtube.publish' }), { lane: 'youtube' });
  // a studio job can still upload finished items when NotebookLM is spent, and the reverse
  assert.deepEqual(laneChannels('studio_media', 'notebook'), ['nlm.studio', 'youtube.upload']);
  assert.deepEqual(pickLane({ stage: 'studio_media' }, { ...open, room: (ch) => ch === 'youtube.upload' }), { lane: 'notebook' });
  assert.deepEqual(laneChannels('studio_media', 'notebook2'), ['nlm2.studio', 'youtube.upload']);
  assert.deepEqual(pickLane({ stage: 'studio_media' }, { ...open, room: (ch) => ch === 'nlm2.studio' }), { lane: 'notebook2' });
  assert.deepEqual(laneChannels('teaser_clips', 'flow'), ['gflow.video', 'gflow2.video']);
  assert.deepEqual(pickLane({ stage: 'teaser_clips' }, { ...open, room: (ch) => ch === 'gflow2.video' }), { lane: 'flow' });
  assert.deepEqual(laneChannels('illustrate', 'flow2'), ['gflow2.image']);
  assert.deepEqual(laneChannels('illustrate', 'flow'), ['gflow.image']);
});

test('daily room follows the pacing caps of the PKT day', () => {
  const now = Date.parse('2026-11-25T08:00:00Z'); // 13:00 PKT
  const at = (iso) => ({ at: Date.parse(iso), units: 1 });
  const four = ['2026-11-25T04:10:00Z', '2026-11-25T05:10:00Z', '2026-11-25T06:10:00Z', '2026-11-25T07:10:00Z'].map(at);
  assert.equal(dailyRoom('youtube.upload', four.slice(0, 3), DEFAULTS, now), true);
  assert.equal(dailyRoom('youtube.upload', four, DEFAULTS, now), false);
  // yesterday's uploads (before 00:00 PKT = 19:00Z) do not count
  assert.equal(dailyRoom('youtube.upload', [at('2026-11-24T18:30:00Z'), ...four.slice(0, 3)], DEFAULTS, now), true);
  assert.equal(dailyRoom('gflow.video', [{ at: now - 3600e3, units: 200 }], DEFAULTS, now), false);
  assert.equal(dailyRoom('nope', [], DEFAULTS, now), false);
  assert.deepEqual(dailyUse('youtube.upload', four, DEFAULTS, now), { used: 4, cap: 4, unit: 'calls' });
});

test('jobs writing one ledger are kept apart; a running job holds its lane', () => {
  assert.equal(ledgerOf({ stage: 'teaser_clips', course: 'A' }), 'teasers');
  assert.equal(ledgerOf({ stage: 'media_assemble', course: 'B' }), 'teasers');
  assert.equal(ledgerOf({ stage: 'studio_media', course: 'EFMP-301', unit: 4 }), 'studio:EFMP-301#4');
  assert.equal(ledgerOf({ stage: 'studio_publish', course: 'EFMP-301', unit: 4 }), 'studio:EFMP-301#4');
  assert.equal(ledgerOf({ stage: 'pack_prep', course: 'GENG-300', unit: 1, topic: 2 }), 'pack:GENG-300#1#2');
  assert.notEqual(ledgerOf({ stage: 'pack_prep', course: 'GENG-300', unit: 1, topic: 3 }), ledgerOf({ stage: 'pack_prep', course: 'GENG-300', unit: 1, topic: 2 }));
  assert.equal(ledgerOf({ stage: 'pack_make', course: 'EFMP-301', unit: 4, topic: 1 }), 'packs');
  assert.equal(ledgerOf({ stage: 'pack_finish', course: 'GENG-300', unit: 1, topic: 1 }), 'packs');
  assert.equal(ledgerOf({ stage: 'illustrate', course: 'A', unit: 1 }), null);
  assert.equal(laneOf({ stage: 'illustrate', lane: 'codex' }), 'codex');
  assert.equal(laneOf({ stage: 'illustrate' }), 'gemini'); // launched before lanes existed: the first image lane
  assert.equal(laneOf({ stage: 'author' }), null);
});

test("today's media plan shows each lane's job, the next one and why it waits", () => {
  const md = todayPlan({
    open: true, nextOpenAt: 'x',
    running: [{ id: 'efmp-304-u05-illustrate', stage: 'illustrate', lane: 'agy' }],
    queued: [{ id: 'efmp-301-u04-studio_media', stage: 'studio_media' }, { id: 'geng-301-u01-illustrate', stage: 'illustrate' }],
    waits: { 'efmp-301-u04-studio_media': 'notebook daily cap reached' },
    use: { 'youtube.upload': { used: 1, cap: 4 } },
  });
  assert.match(md, /\| agy \| `efmp-304-u05-illustrate` \|/);
  assert.match(md, /\| notebook \| idle \| `efmp-301-u04-studio_media` \| notebook daily cap reached \|/);
  assert.match(md, /\| flow \| idle \| `geng-301-u01-illustrate` \|/);
  assert.match(md, /\| meta \| idle \| `geng-301-u01-illustrate` \|/);
  assert.match(md, /\| social \| idle \| - \| nothing queued/);
  assert.match(md, /youtube\.upload 1\/4/);
  assert.match(todayPlan({ open: false, nextOpenAt: '2026-11-26T04:00:00.000Z', running: [], queued: [] }), /closed; next opening 2026-11-26/);
});

test('a pack job whose next step is NotebookLM needs NotebookLM room, not upload room (GENG-300 1.2)', () => {
  assert.deepEqual(laneChannels('pack_make', 'notebook', 'notebooklm'), ['nlm.studio']);
  assert.deepEqual(laneChannels('pack_make', 'notebook2', 'notebooklm'), ['nlm2.studio']);
  assert.deepEqual(laneChannels('pack_make', 'notebook', 'longform'), ['nlm.studio', 'youtube.upload']);
  assert.deepEqual(laneChannels('studio_media', 'notebook'), ['nlm.studio', 'youtube.upload']);
});

test('a Study Studio round with everything made waits for upload room (EFMP-302 U1 r8, 2026-12-12)', async () => {
  const { studioStep, pickLane, laneChannels } = await import('../../scripts/crew/resources.mjs');
  const uploadOnly = 't1-en-audio-p1:qa3-pass,t1-en-mindmap:placed,t2-en-audio-p1:qa2-pass,t2-ur-audio-p1:qa2-pass,t3-en-audio-p1:uploaded-private';
  assert.equal(studioStep(uploadOnly), 'upload');
  assert.equal(studioStep(`${uploadOnly},t4-en-video:planned`), null); // still something to make
  assert.equal(studioStep(`${uploadOnly},t4-en-video:planned!`), 'upload'); // a blocked item does not count
  assert.equal(studioStep(undefined), null);
  assert.deepEqual(laneChannels('studio_media', 'notebook2', 'upload'), ['youtube.upload']);
  const j = { stage: 'studio_media', progress: uploadOnly };
  const nlmOnly = (ch) => ch !== 'youtube.upload';
  assert.match(pickLane(j, { open: true, busy: new Set(), room: nlmOnly }).wait, /daily cap reached/);
  assert.equal(pickLane(j, { open: true, busy: new Set(), room: () => true }).lane, 'notebook');
  // A round with work to make still launches on NotebookLM room alone.
  assert.equal(pickLane({ stage: 'studio_media', progress: 't1-en-video:planned' }, { open: true, busy: new Set(), room: nlmOnly }).lane, 'notebook');
});
