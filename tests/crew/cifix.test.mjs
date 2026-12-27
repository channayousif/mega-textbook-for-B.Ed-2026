import test from 'node:test';
import assert from 'node:assert/strict';
import { prStateAction, closeFixOnClosedPr } from '../../scripts/crew/pr-state.mjs';

// 2026-W52 M4: a CI-fix job queued for a PR that merged or was closed must retire instead of
// burning attempts against a deleted branch (digests 2026-12-24 C1 and 2026-12-25 C4).
const board = () => ({
  jobs: [
    { id: 'maint-2026-w51-m2', stage: 'salvage', status: 'gate_red', prNumber: 1278 },
    { id: 'maint-2026-w51-m2-cifix1', stage: 'fix', status: 'queued', parent: 'maint-2026-w51-m2', pr: 1278 },
  ],
});

test('prStateAction maps OPEN to continue, MERGED to merged and CLOSED to closed', () => {
  assert.equal(prStateAction('OPEN'), 'continue');
  assert.equal(prStateAction('MERGED'), 'merged');
  assert.equal(prStateAction('CLOSED'), 'closed');
  assert.equal(prStateAction(null), 'continue');
  assert.equal(prStateAction('DRAFT'), 'continue');
});

test('a merged PR retires the fix job and marks its parent merged, so launch is skipped', () => {
  const b = board();
  const fix = b.jobs[1];
  const res = closeFixOnClosedPr(b, fix, 'MERGED');
  assert.equal(res.action, 'merged');
  assert.equal(res.parent, b.jobs[0]);
  assert.equal(fix.status, 'closed');
  assert.equal(b.jobs[0].status, 'merged');
});

test('an open PR leaves the fix job queued, so it still launches', () => {
  const b = board();
  const fix = b.jobs[1];
  assert.equal(closeFixOnClosedPr(b, fix, 'OPEN'), null);
  assert.equal(fix.status, 'queued');
  assert.equal(b.jobs[0].status, 'gate_red');
});

test('a closed PR without a merge closes both the fix job and its parent', () => {
  const b = board();
  const fix = b.jobs[1];
  const res = closeFixOnClosedPr(b, fix, 'CLOSED');
  assert.equal(res.action, 'closed');
  assert.equal(fix.status, 'closed');
  assert.equal(b.jobs[0].status, 'closed');
});

test('a fix job with no parent is still closed, and other jobs are untouched', () => {
  const b = { jobs: [{ id: 'x-cifix1', stage: 'fix', status: 'queued', parent: 'gone', pr: 1 }] };
  assert.equal(closeFixOnClosedPr(b, b.jobs[0], 'MERGED').parent, null);
  assert.equal(b.jobs[0].status, 'closed');
});
