import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { gateJsonEntries, g3UnitChanges, gateReportFiles, repairsApplied, lastCommit } from '../../scripts/crew/review-facts.mjs';
import { pickLatestReport } from '../../scripts/crew/planner.mjs';
import { g3Repaired } from '../../scripts/lib/g3-desk.mjs';

// 2026-W50 M1: `g3UnitChanges` used to return [] for every disposition except `pass`, so a
// `revise` whose unit files changed after the report was written still queued a repair job that
// re-verified findings a later commit had already fixed (dailies 2026-12-08 C3, 2026-11-24 C4).
const REPORT = 'specs/content/efmp-407/reviews/unit-01/G3/20261127T192818Z-g3-desk-4cebdc22.json';
const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

// 2026-W46 M5: EFMP-407 Units 5 and 8 had their crew G3 reports one folder down, so the planner
// saw none and spent the last ADR-0019 cycle on a second review of unchanged inputs.

function gateDir(files) {
  const root = mkdtempSync(join(tmpdir(), 'review-facts-'));
  const dir = join(root, 'G3');
  mkdirSync(dir);
  for (const [rel, body] of Object.entries(files)) {
    mkdirSync(join(dir, rel, '..'), { recursive: true });
    writeFileSync(join(dir, rel), typeof body === 'string' ? body : JSON.stringify(body));
  }
  return { root, dir };
}

const flat = { disposition: 'revise', completed_at: '2026-11-08T10:00:00Z' };
const nested = { disposition: 'escalate', completed_at: '2026-11-09T10:00:00Z' };

test('a flat report and a nested report are both returned; deeper files are ignored', (t) => {
  const { root, dir } = gateDir({
    'flat.json': flat,
    'run-1/run-1.json': nested,
    'run-1/manifest.json': { files: [] },
    'run-1/logs/deep.json': { disposition: 'pass', completed_at: '2026-12-01T00:00:00Z' },
    'run-1/notes.md': 'not json',
  });
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const entries = gateJsonEntries(dir);
  assert.deepEqual(entries.map((e) => e.file).sort(), [join(dir, 'flat.json'), join(dir, 'run-1', 'manifest.json'), join(dir, 'run-1', 'run-1.json')].sort());
  const latest = pickLatestReport(entries);
  // The nested manifest.json has no disposition and is dropped; the two-levels-down pass is not seen.
  assert.equal(latest.file, join(dir, 'run-1', 'run-1.json'));
  assert.equal(latest.disposition, 'escalate');
  assert.equal(latest.cycles, 2);
});

test('a prefix keeps repository-relative paths, and an unparsable file yields json null', (t) => {
  const { root, dir } = gateDir({ 'run/run.json': nested, 'broken.json': '{' });
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const entries = gateJsonEntries(dir, { prefix: 'specs/content/x/reviews/unit-01/G3' });
  assert.deepEqual(entries, [
    { file: 'specs/content/x/reviews/unit-01/G3/broken.json', json: null },
    { file: 'specs/content/x/reviews/unit-01/G3/run/run.json', json: nested },
  ]);
});

test('a flat-only directory gives the same result as the old flat listing', (t) => {
  const { root, dir } = gateDir({ 'a.json': flat, 'b.json': nested, 'manifest.json': { files: [] } });
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const old = ['a.json', 'b.json', 'manifest.json'].map((f) => ({ file: join(dir, f), json: f === 'a.json' ? flat : f === 'b.json' ? nested : { files: [] } }));
  assert.deepEqual(pickLatestReport(gateJsonEntries(dir)), pickLatestReport(old));
  assert.deepEqual(pickLatestReport(gateJsonEntries(dir)), { file: join(dir, 'b.json'), ...nested, cycles: 2 });
});

test('a missing gate directory gives no entries', () => {
  assert.deepEqual(gateJsonEntries(join(tmpdir(), 'review-facts-missing-dir', 'G3')), []);
  assert.equal(pickLatestReport([]), null);
});

test('g3UnitChanges diffs any disposition, not only a pass (2026-W50 M1)', () => {
  // EFMP-407 Unit 1's latest report is a real `revise` whose own manifest is already stale, so
  // the diff is non-empty for a revise, an escalate and a pass alike. Before 2026-W50 M1 only
  // the pass returned it, and a changed revise still queued `repair_en`.
  const report = JSON.parse(readFileSync(join(REPO_ROOT, REPORT), 'utf8'));
  assert.ok(report.input_manifest, 'fixture report binds inputs');
  for (const disposition of ['revise', 'escalate', 'pass']) {
    const changes = g3UnitChanges(REPO_ROOT, 'EFMP-407', 1, { disposition, input_manifest: report.input_manifest });
    assert.ok(changes.length > 0, `${disposition} sees the changed unit inputs`);
    assert.ok(changes.every((p) => p.includes('unit-01')), `${disposition} diff is unit-scoped`);
  }
  // A report with no bound manifest, or none at all, is reported as unchanged; the desk flags it.
  assert.deepEqual(g3UnitChanges(REPO_ROOT, 'EFMP-407', 1, { disposition: 'revise' }), []);
  assert.deepEqual(g3UnitChanges(REPO_ROOT, 'EFMP-407', 1, null), []);
  // A digest changed in a shared input only (a gate script) is not this unit's change.
  const sharedOnly = { disposition: 'revise', input_manifest: { ...report.input_manifest, 'scripts/lib/gates.mjs': '0'.repeat(64) } };
  assert.ok(!g3UnitChanges(REPO_ROOT, 'EFMP-407', 1, sharedOnly).includes('scripts/lib/gates.mjs'));
  // An unrelated unit's file is not this unit's change either.
  const otherUnit = { disposition: 'revise', input_manifest: { ...report.input_manifest, 'docs/semester-3/efmp-407/unit-02/index.mdx': '0'.repeat(64) } };
  assert.deepEqual(g3UnitChanges(REPO_ROOT, 'EFMP-407', 1, otherUnit), g3UnitChanges(REPO_ROOT, 'EFMP-407', 1, { disposition: 'revise', input_manifest: report.input_manifest }));
});

// 2026-W51 M5: a "repairs applied" row counted for whichever report was latest.
const G3 = 'specs/content/efmp-408/reviews/unit-03/G3';
const OLDER = `${G3}/crew-r1.json`;
const LATEST = `${G3}/crew-r2/crew-r2.json`;
const REPORTS = [OLDER, LATEST];
const row = (named) => `| Unit 3 | G3 en-review | \u25a2 | | advisory: revise; repairs applied${named} |`;

test('a repairs row that names only an older report is not a repair of the latest one', () => {
  for (const named of [` for ${OLDER}: A-1 fixed`, ' for [report](reviews/unit-03/G3/crew-r1.json)', ' (report crew-r1.json).']) {
    assert.equal(repairsApplied(row(named), LATEST, REPORTS), false, named);
  }
});

test('a repairs row naming the latest report, or no report, is a repair of it', () => {
  for (const named of [` for report ${LATEST}.`, ' (report crew-r2.json)', ` for ${LATEST}, which repeats ${OLDER}`, '', '; glossary/unit-03.json present']) {
    assert.equal(repairsApplied(row(named), LATEST, REPORTS), true, named);
  }
  assert.equal(repairsApplied('| Unit 3 | G3 en-review | advisory: revise |', LATEST, REPORTS), false);
  assert.equal(repairsApplied('', LATEST, REPORTS), false);
});

test('the desk uses the same rule on a parsed tracker row', () => {
  const parsed = (named) => ({ status: '\u25a2', reviewer: '', suggestion: `advisory: revise; repairs applied for ${named}` });
  assert.equal(g3Repaired(parsed(OLDER), LATEST, REPORTS), false);
  assert.equal(g3Repaired(parsed(LATEST), LATEST, REPORTS), true);
  assert.equal(g3Repaired(undefined, LATEST, REPORTS), false);
});

test('gateReportFiles keeps only the files with a disposition', () => {
  assert.deepEqual(gateReportFiles([{ file: 'a.json', json: flat }, { file: 'manifest.json', json: { files: [] } }, { file: 'x.json', json: null }]), ['a.json']);
});

test('lastCommit gives the path its last commit, or null when git gives none', (t) => {
  assert.match(lastCommit(REPO_ROOT, 'scripts/crew/review-facts.mjs'), /^[0-9a-f]{40}$/);
  assert.equal(lastCommit(REPO_ROOT, 'no/such/path'), null);
  const outside = mkdtempSync(join(tmpdir(), 'no-git-'));
  t.after(() => rmSync(outside, { recursive: true, force: true }));
  assert.equal(lastCommit(outside, '.'), null);
});
