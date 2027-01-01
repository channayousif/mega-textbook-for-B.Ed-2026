// A checked pack: uploaded private, shown to the owner, then public one video a day (Feature 038, stage 11).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { linksFrom, packGate, publishFacts, publishPhase, uploadProblem } from '../../scripts/media/pack/publish.mjs';
import { derive } from '../../scripts/media/pack/pack.mjs';
import { publishGate } from '../../scripts/media/youtube.mjs';
import { decidePack, mediaTask, packNeeds } from '../../scripts/crew/media.mjs';
import { buildOwnerQueue, commandFor } from '../../scripts/crew/owner-queue.mjs';
import { makePlan } from '../../scripts/crew/weekly.mjs';

const META = JSON.parse(readFileSync(new URL('../../specs/studio/packs/geng-300/unit-01/topic-02/metadata.json', import.meta.url)));
const ids = ['longform', ...META.shorts.map((s) => s.id)]; const vid = (n) => `video${String(n).padStart(6, '0')}`;
const rec = (up = ids.length, out = {}) => ({ items: Object.fromEntries(ids.slice(0, up).map((id, n) => [id, { youtube_id: vid(n), ...(out[id] ? { published_at: out[id] } : {}) }])) });
const now = Date.parse('2027-01-05T12:00:00Z'); const at = new Date(now).toISOString();
const STAGES = ['intake', 'angle', 'script', 'notebooklm', 'flow', 'longform', 'shorts', 'static', 'metadata', 'qa', 'publish', 'learn'];
const pack = (record, meta = META) => ({ course: 'geng-300', unit: 1, topic: 2, title: 'Words', gateSha: {}, stages: STAGES.map((stage) => ({ stage, status: ['publish', 'learn'].includes(stage) ? 'todo' : 'done', note: '' })), publish: publishFacts(meta, record) });
const yes = (record, verdict = 'approve', note = '') => { const A = {}; decidePack(A, { course: 'geng-300', unit: 1, topic: 2, gate: 'publish', waiting: 'publish', verdict, note, sha: publishFacts(META, record).sha, via: 'web', at }); return A; };
const need = (record, A = {}, t = now) => packNeeds([pack(record)], A, t);

test('first everything is uploaded private, lesson first, and the owner is not asked before all of it is there', () => {
  for (const n of [0, 1, 3]) { const r = need(rec(n)); assert.equal(r.gates.length, 0); assert.equal(r.jobs[0].step, 'upload'); assert.equal(publishFacts(META, rec(n)).missing[0], ids[n]); }
  const t = mediaTask(need(rec(1)).jobs[0]); assert.match(t, /all PRIVATE/); assert.match(t, /publish\.mjs next geng-300 1 2/); assert.match(t, /Never make a video public/); assert.doesNotMatch(t, /release/);
  assert.notEqual(need(rec(1)).jobs[0].progress, need(rec(2)).jobs[0].progress, 'the loop guard sees the difference');
});

test('then the page shows every video with its text, and only a yes moves it on', () => {
  const r = need(rec()); assert.equal(r.jobs.length, 0);
  const q = buildOwnerQueue({ board: { packs: { gates: r.gates } }, decisions: { items: [] }, teaserItem: () => undefined, script: () => undefined, shaOf: () => undefined, studioLedger: () => undefined });
  assert.equal(q[0].item_key, 'pack-publish:geng-300-1-2'); assert.equal(q[0].details.items.length, ids.length); assert.equal(q[0].details.items[0].url, `https://youtu.be/${vid(0)}`);
  assert.match(q[0].details.items[1].description, new RegExp(`Full lesson: https://youtu.be/${vid(0)}`));
  assert.equal(commandFor({ action: 'approve' }, q[0]), 'crew approve-pack geng-300 1 2 publish'); assert.deepEqual(makePlan(q, '2027-01-04'), [], 'not part of the weekly yes');
});

test('after the yes the lesson goes first, then one Short a day, until all are out', () => {
  const A = yes(rec()); const r = need(rec(), A); assert.equal(r.jobs[0].step, 'release'); assert.match(mediaTask(r.jobs[0]), /publish\.mjs release geng-300 1 2/);
  const one = rec(ids.length, { longform: at });
  assert.equal(need(one, A).jobs.length, 0); assert.equal(need(one, A).steps[0].stage, 'publish');
  assert.equal(need(one, A, now + 7 * 36e5).jobs[0].step, 'release', 'a new day in Pakistan'); assert.equal(publishFacts(META, one).waiting[0], 'short-01');
  const all = rec(ids.length, Object.fromEntries(ids.map((i) => [i, at]))); assert.equal(publishPhase(publishFacts(META, all), A.packs['geng-300-1-2'], now), 'done');
});

test('a changed title, description or video needs a new yes', () => {
  const A = yes(rec()); const meta = { ...META, titles: ['Another title', ...META.titles.slice(1)] };
  assert.equal(packNeeds([pack(rec(), meta)], A, now).gates.length, 1);
  const swapped = rec(); swapped.items['short-01'].youtube_id = 'othervideo1'; assert.equal(need(swapped, A).gates.length, 1);
});

test('sent back: the job changes what the note names and nothing goes public', () => {
  const A = yes(rec(), 'reject', 'shorter title'); const [j] = need(rec(), A).jobs; assert.equal(j.step, 'rework');
  const t = mediaTask(j); assert.match(t, /did NOT approve.*shorter title.*Make nothing public/); assert.doesNotMatch(t, /publish\.mjs release/);
});

test('the YouTube door checks the same yes again, video by video', () => {
  const facts = publishFacts(META, rec()); const A = yes(rec()); const gate = (k, v, a = A, f = facts) => publishGate(a, { pack: k, facts: f }, v);
  assert.deepEqual(gate('geng-300-1-2:short-01', vid(1)), { ok: true, key: 'pack:geng-300-1-2:short-01' });
  for (const [k, v, a, f] of [['geng-300-1-2:short-01', vid(2)], ['geng-300-1-2:longform', vid(0), {}], ['geng-300-1-2:longform', vid(0), yes(rec(), 'reject', 'no no')], ['geng-300-1-2:longform', vid(0), A, null],
    ['geng-300-1-2', vid(0)], ['geng-300-1-2:longform', vid(0), { packs: { 'geng-300-1-2': { gate: 'qa', verdict: 'approve', sha: facts.sha } } }]]) assert.equal(gate(k, v, a ?? A, f === undefined ? facts : f).ok, false, k);
  assert.equal(packGate(A, 'geng-300-1-2:longform', vid(0), publishFacts(META, rec(3))).ok, false, 'not before every video is up');
});

test('an upload counts only when it is private, disclosed and has the approved text', () => {
  const item = publishFacts(META, rec()).items[0]; const v = (o = {}) => ({ snippet: { title: item.title, description: item.description, ...o }, status: { privacyStatus: 'private', containsSyntheticMedia: true, ...o } });
  assert.equal(uploadProblem(v(), item), null); assert.equal(uploadProblem(v({ containsSyntheticMedia: undefined }), item), null, 'YouTube may leave the field out'); assert.match(uploadProblem(null, item), /no such video/);
  for (const [o, why] of [[{ privacyStatus: 'public' }, /not private/], [{ title: 'x' }, /title/], [{ description: 'x' }, /description/], [{ containsSyntheticMedia: false }, /disclosure/]]) assert.match(uploadProblem(v(o), item), why);
});

test('links.json names only what is public, and the stage ends when everything is', () => {
  const facts = publishFacts(META, rec()); const part = rec(ids.length, { longform: at, 'short-01': at });
  const links = linksFrom(facts.items, part.items, { deck_pdf: '/studio/x.pdf' });
  assert.deepEqual(links, { longform: `https://youtu.be/${vid(0)}`, shorts: { 'short-01': `https://youtube.com/shorts/${vid(1)}` }, deck_pdf: '/studio/x.pdf' });
  const status = (uploads) => derive({ spec: '/s', media: '/m', has: () => false, list: () => [], read: (p) => (p.endsWith('links.json') ? links : p.endsWith('uploads.json') ? uploads : null) }).find((s) => s.stage === 'publish').status;
  assert.equal(status(part), 'in-progress'); assert.equal(status(rec(ids.length, Object.fromEntries(ids.map((i) => [i, at])))), 'done'); assert.equal(status(null), 'done', 'a pack published before this step');
});
