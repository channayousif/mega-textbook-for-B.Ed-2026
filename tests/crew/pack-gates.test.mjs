import test from 'node:test';
import assert from 'node:assert/strict';
import { packNeeds, decidePack, mediaTask } from '../../scripts/crew/media.mjs';
import { buildOwnerQueue, commandFor } from '../../scripts/crew/owner-queue.mjs';

// Content pack owner gates from the console (Feature 038, owner 2026-12-08).
const st = (open, status = 'waiting-owner', note = 'script written, not approved') =>
  ['intake', 'angle', 'script', 'notebooklm', 'flow', 'longform', 'shorts'].map((stage) => ({ stage, status: stage === open ? status : 'done', note: stage === open ? note : '' }));
const pack = (open, extra = {}) => ({ course: 'geng-300', unit: 1, topic: 2, title: 'Building words', stages: st(open), hasLinks: false, gateSha: { script: 'a'.repeat(64), cuts: 'b'.repeat(64), shorts: 'c'.repeat(64) }, candidates: [{ id: 'short-01', hook: 'h', start: 1, end: 30 }], ...extra });
const ctx = (over = {}) => ({ course: 'geng-300', unit: 1, topic: 2, verdict: 'approve', via: 'web', at: '2026-12-08T14:00:00Z', ...over });

test('a waiting gate is listed for the console, not queued', () => {
  const r = packNeeds([pack('script')]);
  assert.equal(r.jobs.length, 0);
  assert.deepEqual(r.gates.map((g) => [g.gate, g.sha.slice(0, 1), g.course]), [['script', 'a', 'geng-300']]);
});

test('an approval on the current file queues pack_make with the decision', () => {
  const approvals = {};
  decidePack(approvals, ctx({ gate: 'script', sha: 'a'.repeat(64), waiting: 'script' }));
  const r = packNeeds([pack('script')], approvals);
  assert.equal(r.jobs[0].stage, 'pack_make');
  assert.equal(r.jobs[0].ownerGate.verdict, 'approve');
  assert.match(mediaTask(r.jobs[0]), /APPROVED the script.*approve-script geng-300 1 2 --by "curriculum owner \(web 2026-12-08\)"/);
});

test('a decision on an older file is ignored', () => {
  const approvals = {};
  decidePack(approvals, ctx({ gate: 'script', sha: 'f'.repeat(64), waiting: 'script' }));
  assert.equal(packNeeds([pack('script')], approvals).jobs.length, 0);
});

test('a rejected script goes back to pack_prep with the note', () => {
  const approvals = {};
  decidePack(approvals, ctx({ gate: 'script', verdict: 'reject', note: 'shorter hook', sha: 'a'.repeat(64), waiting: 'script' }));
  const j = packNeeds([pack('script')], approvals).jobs[0];
  assert.equal(j.stage, 'pack_prep');
  assert.match(mediaTask(j), /REJECTED the script.*shorter hook/);
});

test('decidePack checks the gate, the note and the Short ids', () => {
  assert.throws(() => decidePack({}, ctx({ gate: 'cuts', sha: 'b', waiting: 'script' })), /not waiting for your cuts/);
  assert.throws(() => decidePack({}, ctx({ gate: 'script', verdict: 'reject', note: '', sha: 'a', waiting: 'script' })), /what must change/);
  assert.throws(() => decidePack({}, ctx({ gate: 'shorts', sha: 'c', waiting: 'shorts', ids: ['short-09'], candidates: [{ id: 'short-01' }] })), /not a candidate/);
  assert.throws(() => decidePack({}, ctx({ gate: 'shorts', sha: 'c', waiting: 'shorts', ids: [], candidates: [{ id: 'short-01' }] })), /at least one/);
  const a = {}; decidePack(a, ctx({ gate: 'shorts', sha: 'c', waiting: 'shorts', ids: ['short-01'], candidates: [{ id: 'short-01' }] }));
  assert.deepEqual(a.packs['geng-300-1-2'].ids, ['short-01']);
});

test('pack gates reach the owner queue and map to crew commands', () => {
  const gates = packNeeds([pack('shorts', { stages: st('shorts', 'waiting-owner', '6 candidates, none approved') })]).gates;
  const [item] = buildOwnerQueue({ board: { packs: { gates } }, decisions: { items: [] }, teaserItem: () => undefined, script: () => undefined, shaOf: () => undefined, studioLedger: () => undefined });
  assert.equal(item.kind, 'pack_gate');
  assert.equal(item.item_key, 'pack-shorts:geng-300-1-2');
  assert.match(item.item_key, /^[a-z0-9_-]+(:[A-Za-z0-9#_-]+)?$/);
  assert.equal(item.digest, 'c'.repeat(64));
  assert.equal(commandFor({ action: 'approve', payload: { approve: ['short-01'] } }, item), 'crew approve-pack geng-300 1 2 shorts short-01');
  assert.throws(() => commandFor({ action: 'approve', payload: { approve: ['x; rm'] } }, item), /not a candidate/);
  assert.equal(commandFor({ action: 'reject', note: 'too long' }, item), 'crew reject-pack geng-300 1 2 shorts too long');
});
