import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { freshChecks, mergedMainWithoutWork, readBrief, workMade } from '../../scripts/crew/checks.mjs';

const check = (name, startedAt, conclusion = 'FAILURE') => ({ name, startedAt, status: 'COMPLETED', conclusion });

test('freshChecks keeps every check when the crew never pushed', () => {
  const checks = [check('build', '2026-10-17T20:02:00Z')];
  assert.deepEqual(freshChecks(checks, undefined), checks);
});

test('freshChecks drops the old head failure read right after a push', () => {
  // #164 on 2026-10-18: fix pushed 18:59:59, new run started 19:00:04, old build failed the day before.
  const old = check('build', '2026-10-17T20:02:00Z');
  const fresh = check('changes', '2026-10-18T19:00:10Z', 'SUCCESS');
  assert.deepEqual(freshChecks([old, fresh], '2026-10-18T18:59:59Z'), [fresh]);
  assert.deepEqual(freshChecks([old], '2026-10-18T18:59:59Z'), []);
});

test('freshChecks tolerates a minute of clock skew and falls back to createdAt', () => {
  const skewed = check('build', '2026-10-18T18:59:30Z');
  const status = { context: 'legacy', state: 'FAILURE', createdAt: '2026-10-18T19:01:00Z' };
  assert.deepEqual(freshChecks([skewed, status], '2026-10-18T19:00:00Z'), [skewed, status]);
});

test('workMade: an attempt that commits is judged from its start', () => {
  assert.equal(workMade({ ahead: 2, made: 1, startHead: 'abc' }), 'abc..HEAD');
  assert.equal(workMade({ ahead: 0, made: 0, startHead: 'abc' }), null);
});

test('workMade: a retry accepts commits an earlier attempt of the same job left on its branch', () => {
  assert.equal(workMade({ ahead: 2, made: 0, startHead: 'abc' }), 'origin/main...HEAD');
  // A CI-fix job (parent) or a salvage job (base) starts ahead of main, so it must add commits.
  assert.equal(workMade({ ahead: 2, made: 0, startHead: 'abc', parent: 'x-author' }), null);
  assert.equal(workMade({ ahead: 2, made: 0, startHead: 'abc', base: 'old-branch' }), null);
});

test('mergedMainWithoutWork: true only for a fix whose merge pulled main in during the attempt', () => {
  const merged = { stage: 'fix', mainInHead: true, mainInStart: false };
  assert.equal(mergedMainWithoutWork(merged), true); // the fix merged main, no work file of its own
  assert.equal(mergedMainWithoutWork({ ...merged, stage: 'author' }), false); // a non-fix stage
  assert.equal(mergedMainWithoutWork({ ...merged, mainInStart: true }), false); // main was already in startHead
  assert.equal(mergedMainWithoutWork({ ...merged, mainInHead: false }), false); // main never landed in HEAD
});

test('readBrief quotes the brief while the worktree still has it', (t) => {
  const dir = fixture(t);
  const file = join(dir, 'brief.md');
  writeFileSync(file, '# Crew job\n\nDo the thing.\n');
  assert.equal(readBrief(file, { id: 'x' }), '# Crew job\n\nDo the thing.\n');
});

test('readBrief gives a one-line placeholder naming the job when the brief is gone', (t) => {
  const dir = fixture(t);
  const text = readBrief(join(dir, 'brief.md'), { id: 'gcce-400-u07-author' });
  assert.equal(text.trim().split('\n').length, 1);
  assert.match(text, /gcce-400-u07-author/);
});

function fixture(t) {
  const base = resolve('.crew');
  mkdirSync(base, { recursive: true });
  const dir = mkdtempSync(join(base, 'm3-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}
