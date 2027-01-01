// Every item that asks for something can be answered on the Decisions page (owner, 2027-01-01: "Nothing is there to submit").
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildOwnerQueue, commandFor } from '../../scripts/crew/owner-queue.mjs';
import { answerStudio, decidePack, mediaTask, packNeeds, studioNeeds } from '../../scripts/crew/media.mjs';
import { passRecord, packFiles, previewOf } from '../../scripts/media/pack/preview.mjs';
import { asking, readWaiting, saveWaiting } from '../../scripts/crew/waiting.mjs';

const STAGES = ['intake', 'angle', 'script', 'notebooklm', 'flow', 'longform', 'shorts', 'static', 'metadata', 'qa', 'publish', 'learn'];
const SHA = 'd'.repeat(64);
const pack = (open, over = {}) => ({ course: 'geng-300', unit: 1, topic: 2, title: 'Words', stages: STAGES.map((stage, i) => ({ stage, status: i < STAGES.indexOf(open) ? 'done' : 'todo', note: '' })),
  hasLinks: false, gateSha: { qa: SHA }, videos: [{ label: 'Lesson', path: 'packs/x/lesson.mp4' }], about: { titles: ['T'], summary: 'S' }, ...over });
const queue = (over) => buildOwnerQueue({ board: {}, decisions: { items: [] }, teaserItem: () => undefined, script: () => undefined, shaOf: () => undefined, studioLedger: () => undefined, ...over });
const packQueue = (p) => { const n = packNeeds([p]); return queue({ board: { packs: { gates: n.gates, steps: n.steps } } }); };
const ctx = (over) => ({ course: 'geng-300', unit: 1, topic: 2, gate: 'qa', waiting: 'qa', sha: SHA, via: 'web', at: '2027-01-01T10:00:00Z', ...over });

test('a finished pack can be watched and decided on the page', () => {
  const [i] = packQueue(pack('qa'));
  assert.equal(i.item_key, 'pack-qa:geng-300-1-2'); assert.equal(i.digest, SHA); assert.deepEqual(i.actions, ['approve', 'reject']);
  assert.equal(i.details.videos.length, 1); assert.ok(i.details.checks.length); assert.deepEqual(i.details.titles, ['T']);
  assert.equal(commandFor({ action: 'approve' }, i), 'crew approve-pack geng-300 1 2 qa');
  assert.equal(commandFor({ action: 'reject', note: 'Short 2 is cut off' }, i), 'crew reject-pack geng-300 1 2 qa Short 2 is cut off');
});

test('without its videos, or with nothing to decide, a pack is information and is not counted', () => {
  const file = join(mkdtempSync(join(tmpdir(), 'ans-')), 'q.json');
  for (const p of [pack('qa', { gateSha: {} }), pack('publish'), pack('learn', { hasLinks: true })]) {
    const q = packQueue(p); assert.equal(q.length, 1); assert.deepEqual(q[0].actions, []); assert.doesNotMatch(q[0].summary, /crew note/);
    saveWaiting(q, { file }); assert.equal(asking(readWaiting(file)).length, 0);
  }
  saveWaiting(packQueue(pack('qa')), { file }); assert.equal(asking(readWaiting(file)).length, 1);
});

test('the yes starts a job that records it and uploads nothing; a changed pack asks again', () => {
  const A = {}; decidePack(A, ctx({ verdict: 'approve' }));
  const [j] = packNeeds([pack('qa')], A).jobs; assert.equal(j.stage, 'pack_finish');
  const t = mediaTask(j); assert.match(t, new RegExp(`preview\\.mjs pass geng-300 1 2 --sha ${SHA} --by "curriculum owner`)); assert.match(t, /upload and publish nothing/);
  assert.equal(packNeeds([pack('qa', { gateSha: { qa: 'e'.repeat(64) } })], A).gates.length, 1);
  decidePack(A, ctx({ verdict: 'reject', note: 'Short 2 is cut off' }));
  const [r] = packNeeds([pack('qa')], A).jobs; assert.equal(r.stage, 'pack_make'); assert.match(mediaTask(r), /sent it BACK.*Short 2 is cut off/);
  assert.throws(() => decidePack({}, ctx({ verdict: 'approve', waiting: 'shorts' })), /not waiting/); assert.throws(() => decidePack({}, ctx({ verdict: 'approve', sha: undefined })), /no finished videos/);
});

test('the record refuses a pack that is not the one the owner watched', () => {
  assert.deepEqual(passRecord({ digest: SHA, sha: SHA, by: 'owner', at: 'now' }), { verdict: 'pass', by: 'owner', at: 'now', digest: SHA, notes: '' });
  assert.throws(() => passRecord({ digest: SHA, sha: 'x', by: 'owner' }), /changed/); assert.throws(() => passRecord({ digest: SHA, sha: undefined, by: 'owner' }), /changed/); assert.throws(() => passRecord({ digest: SHA, sha: SHA }), /--by/);
});

test('copies count only for the files they were made from', () => {
  const dir = mkdtempSync(join(tmpdir(), 'pk-')); mkdirSync(join(dir, 'shorts'));
  for (const f of ['longform.mp4', 'shorts/short-02.mp4', 'shorts/short-01.mp4', 'shorts/short-01.base.mp4']) writeFileSync(join(dir, f), f);
  const files = packFiles('geng-300', 1, 2, dir); assert.deepEqual(files.map((f) => f.label), ['Lesson', 'Short 1', 'Short 2']);
  assert.equal(previewOf('geng-300', 1, 2, { store: {}, files, meta: '/none' }), null);
  assert.equal(previewOf('geng-300', 1, 2, { store: { 'geng-300-1-2': { digest: SHA, signature: 'older', meta: '', videos: [] } }, files, meta: '/none' }), null);
});

const item = { key: 't1-ur-video-p2', title: 'V', kind: 'video', part: 2, locale: 'ur', state: 'generated', blocked: 'Waiting on owner: accept the dialog.', history: [{ at: '2026-12-21T00:00:00Z' }] };
const L = { course: 'GNAS-301', unit: 3, items: [item] };
test('a blocked Study Studio video offers two answers, and each starts its work', () => {
  const [q] = queue({ studioLedgers: [L] });
  assert.equal(q.item_key, 'ruling:gnas-301-3-t1-ur-video-p2'); assert.deepEqual(q.actions, ['answer']); assert.equal(q.summary, 'Accept the dialog.');
  assert.equal(commandFor({ action: 'answer', payload: { answer: 'try-again' }, note: 'done now' }, q), 'crew answer-studio GNAS-301 3 t1-ur-video-p2 try-again done now');
  assert.throws(() => commandFor({ action: 'answer', payload: { answer: 'x' } }, q), /answer one of/);
  const brief = (answer) => { const A = {}; answerStudio(A, 'GNAS-301', 3, item.key, answer, '', { items: L.items, via: 'web', at: '2027-01-01T10:00:00Z' });
    const [j] = studioNeeds([L], { approvals: A }).jobs; assert.equal(j.stage, 'studio_media'); return mediaTask({ ...j, rejects: A.studioRejects['GNAS-301#3'] }); };
  const out = brief('leave-out'); assert.match(out, /LEAVE OUT t1-ur-video-p2.*Left out by the owner \(2027-01-01\)/); assert.doesNotMatch(out, /to be remade/); assert.match(brief('try-again'), /TRY AGAIN/);
  assert.throws(() => answerStudio({}, 'GNAS-301', 3, item.key, 'maybe', '', { items: L.items }), /answer one of/); assert.throws(() => answerStudio({}, 'GNAS-301', 3, item.key, 'try-again', '', { items: [{ ...item, blocked: null }] }), /does not wait/);
});

test('an answered one leaves the list before its job has merged', () => assert.equal(queue({ studioLedgers: [L], studioAsked: () => ({ [item.key]: 'your answer: leave-out' }) }).length, 0));
