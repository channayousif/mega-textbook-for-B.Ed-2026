// One weekly yes (Feature 042, FR-08): struck, changed, new and separate items never go out with it.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildOwnerQueue, commandFor } from '../../scripts/crew/owner-queue.mjs';
import { planDecision, waitingLectures } from '../../scripts/crew/decisions-sync.mjs';
import { applyWeek, heldUntil, makePlan, planWeek } from '../../scripts/crew/weekly.mjs';
import { dailyText, goesOut, weekLine } from '../../scripts/crew/daily.mjs';
import { asking, readWaiting, saveWaiting } from '../../scripts/crew/waiting.mjs';

const SAT = Date.parse('2027-01-02T04:00:00Z'); // Saturday 09:00 in Pakistan
const WEEK = '2027-01-04';
const it = (item_key, kind, actions, over = {}) => ({ item_key, kind, title: item_key, summary: null, details: { key: item_key.split(':')[1] }, links: [], actions, digest: `d-${item_key}`, waiting_since: null, ...over });
const SCRIPT = it('teaser-script:aa-ur', 'teaser_script', ['approve', 'reject']);
const SHORT = it('short:bb-ur', 'short', ['publish', 'reject'], { waiting_since: '2026-12-30T00:00:00Z' });
const SHORT2 = it('short:cc-ur', 'short', ['publish', 'reject'], { waiting_since: '2026-12-31T00:00:00Z' });
const POST = it('abc:post-P-1', 'external', ['approve', 'reject']);
const QUEUE = [SCRIPT, SHORT2, SHORT, POST];
const no = () => false;
const open = (queue, over = {}) => applyWeek({ queue, state: null, now: SAT, answered: no, ...over });

test('the window opens on Saturday at 09:00 and closes when Sunday ends, Pakistan time', () => {
  assert.equal(planWeek(SAT - 1), null); assert.equal(planWeek(SAT), WEEK);
  assert.equal(planWeek(Date.parse('2027-01-03T18:59:00Z')), WEEK); assert.equal(planWeek(Date.parse('2027-01-03T19:00:00Z')), null);
});

test('one new video a day from Monday, oldest first; scripts and dated posts start with the yes', () => {
  const plan = Object.fromEntries(makePlan(QUEUE, WEEK).map((p) => [p.key, p]));
  assert.equal(plan['short:bb-ur'].not_before, '2027-01-04T12:00:00.000Z'); assert.match(plan['short:bb-ur'].when, /^Monday,? 4 January, from 17:00$/);
  assert.equal(plan['short:cc-ur'].not_before, '2027-01-05T12:00:00.000Z');
  assert.equal(plan['teaser-script:aa-ur'].not_before, null); assert.equal(plan['abc:post-P-1'].action, 'approve');
  const many = makePlan(Array.from({ length: 16 }, (_, n) => it(`short:s${n}-ur`, 'short', ['publish'])), WEEK);
  assert.equal(many.length, 14, 'what does not fit in the week waits'); assert.equal(many[7].not_before, '2027-01-04T15:00:00.000Z');
});

test('what must stay a decision of its own is never in the plan', () => {
  const apart = [it('g3', 'g3', []), it('crew-q:C-1', 'crew_question', ['answer']), it('ruling:x', 'crew_question', []), it('pack-script:a-1-1', 'pack_gate', ['approve', 'reject']),
    it('tiktok-drafts', 'crosspost', ['post']), it('abc:c-12', 'external', ['approve', 'reject']), it('studio-progress:X#1', 'studio_progress', ['remake']), it('teaser-script:old-ur', 'teaser_script', [])];
  assert.deepEqual(makePlan(apart, WEEK), []);
});

test('the plan is frozen: a changed item leaves it and a new one waits for the next', () => {
  const first = open(QUEUE); assert.deepEqual(first.open, { of: WEEK, count: 4 });
  const later = open([SCRIPT, { ...SHORT, digest: 'new' }, SHORT2, it('short:new-ur', 'short', ['publish'])], { state: first.state, now: SAT + 36e5 });
  assert.deepEqual(later.queue.filter((i) => i.details.week).map((i) => i.item_key), ['teaser-script:aa-ur', 'short:cc-ur']);
  assert.equal(later.state, first.state);
});

test('an empty plan fills when something arrives; an answered week and a weekday show none', () => {
  const empty = open([]); assert.equal(empty.open.count, 0); assert.equal(empty.state.week, WEEK, 'the run itself is on record');
  assert.equal(open([SHORT], { state: empty.state }).open.count, 1);
  for (const r of [open(QUEUE, { answered: (w) => w === WEEK }), open(QUEUE, { now: SAT - 36e5 })]) { assert.equal(r.open, null); assert.ok(r.queue.every((i) => !i.details.week)); }
});

test('an item already on its way is not offered again', () => assert.equal(open(QUEUE, { decided: ['short:bb-ur'] }).open.count, 3));

const yes = (payload, over = {}) => ({ item_key: 'short:bb-ur', action: 'publish', digest: SHORT.digest, payload: { week: WEEK, seen: SHORT.digest, ...payload }, ...over });
const MONDAY = Date.parse('2027-01-04T12:00:00Z'); const at = new Date(MONDAY).toISOString();
test('a planned yes waits for its time, then runs the same command as a single one', () => {
  assert.deepEqual(planDecision(yes({ not_before: at }), QUEUE, SAT), { hold: at });
  assert.deepEqual(planDecision(yes({ not_before: at }), QUEUE, MONDAY), { command: commandFor({ action: 'publish' }, SHORT) });
  assert.deepEqual(planDecision(yes({}), QUEUE, SAT), { command: 'crew publish bb-ur' });
});

test('a changed item is refused at once, not on its day', () => {
  assert.match(planDecision(yes({ not_before: at }), [{ ...SHORT, digest: 'new' }], SAT).refuse, /changed after you decided/);
  assert.match(planDecision(yes({ seen: 'older' }), QUEUE, SAT).refuse, /changed while the plan was open/);
});

test('an item that is gone for a moment keeps its time, and is refused on the day when still gone', () => {
  assert.deepEqual(planDecision(yes({ not_before: at }), [], SAT), { hold: at });
  assert.match(planDecision(yes({ not_before: at }), [], MONDAY).refuse, /no longer waiting/);
});

test('a planned time that is not one is refused, never run early', () => {
  for (const bad of ['soon', 5, '2028-01-01T00:00:00Z']) assert.ok(heldUntil({ payload: { not_before: bad } }, SAT).refuse, String(bad));
});

test('the message announces the plan on Saturday and reminds on Sunday', () => {
  const week = { of: WEEK, count: 2 };
  assert.match(weekLine(week, SAT), /^\*Your weekly yes:\* 2 items for the week of 4 January\./); assert.match(weekLine(week, SAT + 864e5), /^\*Reminder.*none of it goes out/);
  const text = (w) => dailyText({ now: SAT, rows: [], waiting: { at: new Date(SAT).toISOString(), items: [], ...w }, actions: {} });
  assert.match(text({ week }), /weekly yes.*#weekly-plan/); assert.doesNotMatch(text({ week: { of: WEEK, count: 0 } }), /weekly yes/); assert.doesNotMatch(text({}), /weekly yes/);
});

test('a planned item no longer asks for anything and is named on its day', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'weekly-')), 'q.json');
  saveWaiting(QUEUE, { file, planned: { 'short:bb-ur': at }, week: { of: WEEK, count: 1 } });
  const w = readWaiting(file);
  assert.equal(asking(w).length, 3); assert.deepEqual(w.week, { of: WEEK, count: 1 });
  const out = (now) => goesOut({ rows: [], crossposts: [], board: {}, groupPending: false, now, waiting: w });
  assert.deepEqual(out(MONDAY), ['short:bb-ur, from your weekly plan']); assert.deepEqual(out(SAT), []);
});

test('an uploaded lecture waits with its texts until it has a yes for exactly these', () => {
  const root = mkdtempSync(join(tmpdir(), 'lect-')); const dir = join(root, 'specs/studio/lectures/c06-2'); mkdirSync(dir, { recursive: true });
  const yt = { upload_key: 'lecture-c06-2-ur', youtube_id: 'abcdefghijk', pinned_comment: 'comment', community_poll: { question: 'q?', options: ['a', 'b'] }, share_text: 'share', group_texts: ['g1'] };
  const put = (o) => writeFileSync(join(dir, 'youtube.json'), JSON.stringify({ ...yt, ...o }));
  const load = (problems = []) => () => ({ key: 'c06-2', lang: 'ur', yt, script: { title_en: 'T' }, digest: 'dig', problems });
  put({});
  const [l] = waitingLectures(root, {}, load()); assert.equal(l.key, 'lecture-c06-2-ur');
  const q = buildOwnerQueue({ board: {}, decisions: { items: [] }, lectures: [l], teaserItem: () => undefined, script: () => undefined, shaOf: () => undefined, studioLedger: () => undefined });
  assert.equal(q[0].item_key, 'lecture:lecture-c06-2-ur'); assert.equal(q[0].digest, 'dig'); assert.deepEqual(q[0].details.texts.map((t) => t.text), ['comment', 'q?\na\nb', 'share', 'g1']);
  assert.equal(commandFor({ action: 'publish' }, q[0]), 'crew publish lecture-c06-2-ur'); assert.equal(makePlan(q, WEEK)[0].not_before, null);
  const ok = (sha256) => ({ lectures: { 'lecture-c06-2-ur': { youtube_id: 'abcdefghijk', sha256 } } });
  assert.equal(waitingLectures(root, ok('dig'), load()).length, 0); assert.equal(waitingLectures(root, ok('old'), load()).length, 1, 'changed texts need a new yes');
  assert.equal(waitingLectures(root, { lectureRejects: { 'lecture-c06-2-ur': { sha256: 'dig' } } }, load()).length, 0);
  assert.equal(waitingLectures(root, {}, load(['not ready'])).length, 0);
  put({ published_at: '2027-01-01' }); assert.equal(waitingLectures(root, {}, load()).length, 0);
});
