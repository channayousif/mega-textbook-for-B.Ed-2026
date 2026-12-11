// Feature 040, D-2026-0109: the four confirmed owner gates relax to sampling only after a clean run of
// the owner's own approvals, and fall back on any rejection, correction or basis change.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { RAMP, AUTO_VIA, RULING, streak, rampState, drawFor, gateMiss, logDecision, basisOf, rampLines } from '../../scripts/crew/gate-ramp.mjs';
import { decidePack, approveScript, rejectMedia, mediaTask } from '../../scripts/crew/media.mjs';
import { scriptCleared } from '../../scripts/media/teaser-clips.mjs';

const at = '2026-12-11T10:00:00Z';
const approveN = (A, gate, n, basis = 'b1', from = 0) => { for (let i = 0; i < n; i++) logDecision(A, { gate, key: `k${from + i}`, sha: 's', verdict: 'approve', by: 'owner', unchanged: true, basis, at }); };

test('the confirmed numbers are the ruled ones, and rows 5 and 6 are not rampable', () => {
  assert.equal(RULING, 'D-2026-0109');
  assert.deepEqual(Object.fromEntries(Object.entries(RAMP).map(([g, r]) => [g, [r.after, r.audit]])), {
    'pack.cuts': [10, 5], 'pack.shorts': [10, 4], 'pack.script': [20, 3], 'teaser.script': [20, 3],
  });
  for (const g of Object.keys(RAMP)) assert.doesNotMatch(g, /publish|public|social|post/);
});

test('a gate relaxes only after its clean run, counting only the owner on this basis', () => {
  const A = {};
  approveN(A, 'pack.cuts', 9);
  assert.equal(rampState(A, 'pack.cuts', 'b1').relaxed, false);
  logDecision(A, { gate: 'pack.cuts', key: 'auto1', sha: 's', verdict: 'approve', by: 'auto', unchanged: true, basis: 'b1', at });
  assert.equal(streak(A.gateLog, 'pack.cuts', 'b1'), 9, 'crew-accepted items are never evidence');
  approveN(A, 'pack.cuts', 1, 'b1', 9);
  assert.equal(rampState(A, 'pack.cuts', 'b1').relaxed, true);
  assert.equal(rampState(A, 'pack.cuts', 'b2').relaxed, false, 'a changed prompt, skill or script restarts the run');
  assert.equal(rampState(A, 'pack.shorts', 'b1').streak, 0, 'gates count separately');
});

test('a rejection, a changed approval or a later correction sends the gate back to every item', () => {
  const A = {};
  approveN(A, 'pack.script', 20);
  assert.equal(rampState(A, 'pack.script', 'b1').relaxed, true);
  logDecision(A, { gate: 'pack.script', key: 'x', sha: 's', verdict: 'reject', by: 'owner', basis: 'b1', at });
  assert.equal(rampState(A, 'pack.script', 'b1').streak, 0);
  approveN(A, 'pack.script', 20, 'b1', 100);
  logDecision(A, { gate: 'pack.script', key: 'y', sha: 's', verdict: 'approve', by: 'owner', unchanged: false, basis: 'b1', at });
  assert.equal(rampState(A, 'pack.script', 'b1').streak, 0, 'approved only after a revision is not clean');
  approveN(A, 'pack.script', 20, 'b1', 200);
  assert.match(gateMiss(A, 'pack.script', 'k210', 'a wrong claim found after publish', { at, via: 'cli' }), /back to every item/);
  assert.equal(rampState(A, 'pack.script', 'b1').relaxed, false);
  assert.throws(() => gateMiss(A, 'social.post', 'k', 'note', { at, via: 'cli' }), /gate must be one of/);
});

test('each waiting item is drawn once, and 1 in n goes to the owner', () => {
  const A = {};
  assert.equal(drawFor(A, 'pack.cuts', 'p1', 'sha1', { audit: 5, draw: () => 0 }), 'audit');
  assert.equal(drawFor(A, 'pack.cuts', 'p1', 'sha1', { audit: 5, draw: () => 3 }), 'audit', 'never redrawn');
  assert.equal(drawFor(A, 'pack.cuts', 'p2', 'sha1', { audit: 5, draw: () => 3 }), 'auto');
  let audits = 0;
  for (let i = 0; i < 3000; i++) if (drawFor(A, 'pack.script', `p${i}`, 's', { audit: 3 }) === 'audit') audits++;
  assert.ok(audits > 850 && audits < 1150, `about a third audited, got ${audits}`);
});

test('owner decisions on packs and teasers are logged; clean means first presentation and every Short kept', () => {
  const A = {};
  const base = { course: 'efmp-301', unit: 4, topic: 1, sha: 'a'.repeat(64), via: 'console', at, basis: 'b1' };
  decidePack(A, { ...base, gate: 'cuts', verdict: 'reject', note: 'trim the logo too', waiting: 'cuts' });
  decidePack(A, { ...base, gate: 'cuts', verdict: 'approve', waiting: 'cuts' });
  assert.deepEqual(A.gateLog.map((e) => [e.gate, e.verdict, e.by, e.unchanged]), [['pack.cuts', 'reject', 'owner', false], ['pack.cuts', 'approve', 'owner', false]]);
  const candidates = [{ id: 's1' }, { id: 's2' }];
  decidePack(A, { ...base, topic: 2, gate: 'shorts', verdict: 'approve', ids: ['s1'], candidates, waiting: 'shorts' });
  decidePack(A, { ...base, topic: 3, gate: 'shorts', verdict: 'approve', ids: ['s1', 's2'], candidates, waiting: 'shorts' });
  assert.deepEqual(A.gateLog.slice(2).map((e) => e.unchanged), [false, true]);
  const msg = decidePack(A, { ...base, topic: 4, gate: 'script', verdict: 'approve', waiting: 'script', via: AUTO_VIA });
  assert.match(msg, /under D-2026-0109/);
  assert.equal(A.gateLog.at(-1).by, 'auto');

  const item = { state: 'scripted', script_sha256: 'f'.repeat(64) };
  rejectMedia(A, 'gqur-300-ur', 'shorter hook', { item, sha: item.script_sha256, via: 'cli', at, basis: 'b1' });
  approveScript(A, 'gqur-300-ur', { item, sha: item.script_sha256, via: 'cli', at, basis: 'b1' });
  assert.deepEqual(A.gateLog.slice(-2).map((e) => [e.gate, e.verdict, e.unchanged]), [['teaser.script', 'reject', false], ['teaser.script', 'approve', false]]);
});

test('briefs and the teaser credit guard never present an auto-accept as the owner', () => {
  const d = { gate: 'cuts', verdict: 'approve', sha: 'a'.repeat(64), at, via: AUTO_VIA };
  const brief = mediaTask({ id: 'efmp-301-4-1-pack', course: 'EFMP-301', unit: 4, topic: 1, stage: 'pack_make', step: 'longform', ownerGate: d });
  assert.match(brief, /crew ACCEPTED the cut points .* under owner ruling D-2026-0109/);
  assert.match(brief, /crew auto-accept under D-2026-0109/);
  assert.doesNotMatch(brief, /The owner APPROVED/);

  const sha = 'c'.repeat(64);
  const owner = { script_sha256: sha, gates: { script: { by: 'owner' } } };
  const auto = { script_sha256: sha, gates: { script: { by: 'crew-auto' } } };
  const crewMedia = { approvals: { 'gqur-300-ur': { script: { sha256: sha, via: AUTO_VIA } } } };
  assert.equal(scriptCleared(owner, 'gqur-300-ur', sha, { crewMedia: null }), true);
  assert.equal(scriptCleared(auto, 'gqur-300-ur', sha, { crewMedia }), true);
  assert.equal(scriptCleared(auto, 'gqur-300-ur', sha, { crewMedia: null }), false, 'no crew record, no credits');
  assert.equal(scriptCleared(auto, 'gqur-300-ur', 'd'.repeat(64), { crewMedia }), false, 'a changed script is not cleared');
  assert.equal(scriptCleared({ ...auto, gates: { script: { by: 'worker' } } }, 'gqur-300-ur', sha, { crewMedia }), false);
});

test('basis follows the newest teaser recipe, and the status lines name every gate', () => {
  const root = mkdtempSync(join(tmpdir(), 'ramp-'));
  mkdirSync(join(root, 'specs/studio/recipes'), { recursive: true });
  writeFileSync(join(root, 'specs/studio/recipes/teaser@3.json'), '{"v":3}');
  const b3 = basisOf('teaser.script', root);
  writeFileSync(join(root, 'specs/studio/recipes/teaser@4.json'), '{"v":4}');
  assert.notEqual(basisOf('teaser.script', root), b3);
  const lines = rampLines({}, () => 'b');
  assert.equal(lines.length, 4);
  assert.match(lines[0], /every item approved \(clean run 0\/10\)/);
});
