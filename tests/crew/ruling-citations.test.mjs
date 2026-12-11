// Feature 040 (FR-013, #1104): copies of owner rulings in skills and prompts are checked against the
// decision log's amendment graph; the check never joins the content gates.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseLog, laterRulings, checkText, check, TARGETS } from '../../scripts/check-ruling-citations.mjs';

const LOG = `# Decisions

## D-2026-0001 - Base rule

- **Status:** confirmed; point 2 amended by D-2026-0004 (2026-12-01)
- **Decision:** the contract as amended by D-2026-0002 stays.

## D-2026-0002 - Contract tweak

- **Status:** confirmed
- **Decision:** nothing here amends anything.

## D-2026-0003 - New rule

- **Status:** confirmed
- **Scope:** amends D-2026-0001 point 1, and **supersedes \`D-2026-0002\`** for one course.

## D-2026-0004 - Status-line amendment

- **Status:** confirmed

## D-2026-0005 - Still waiting

- **Status:** pending-owner-review
- **Scope:** supersedes D-2026-0003.

## D-2026-0006 - Cites backwards

- **Status:** confirmed
- **Decision:** as amended by D-2026-0001 elsewhere.
`;

test('the graph reads forward verbs anywhere and "amended by" only on the Status line, newer over older', () => {
  const e = parseLog(LOG);
  assert.deepEqual([...e.get('D-2026-0001').later].sort(), ['D-2026-0003', 'D-2026-0004']);
  assert.deepEqual([...e.get('D-2026-0002').later], ['D-2026-0003']);
  assert.deepEqual([...e.get('D-2026-0003').later], ['D-2026-0005'], 'recorded, but pending is not followed');
  assert.deepEqual(laterRulings(e, 'D-2026-0001'), ['D-2026-0003', 'D-2026-0004']);
  assert.deepEqual(laterRulings(e, 'D-2026-0003'), [], 'a pending ruling amends nothing yet');
  assert.equal(e.get('D-2026-0006').later.size, 0);
});

test('a file citing an amended ruling without the newer one is flagged; citing both is clean', () => {
  const e = parseLog(LOG);
  const f = checkText('skill.md', 'Rule from D-2026-0001.\nAlso D-2026-0099 and D-2026-0005.', e);
  assert.deepEqual(f.map((x) => [x.kind, x.code, x.line]), [['amended', 'D-2026-0001', 1], ['unknown', 'D-2026-0099', 2], ['pending', 'D-2026-0005', 2]]);
  assert.deepEqual(f[0].later, ['D-2026-0003', 'D-2026-0004']);
  assert.deepEqual(checkText('ok.md', 'D-2026-0001 as amended by D-2026-0003 and D-2026-0004', e), []);
});

test('the real repository parses, and the check stays out of the content gates', () => {
  const r = check();
  assert.ok(r.rulings > 80 && r.files > 20);
  assert.ok(r.findings.every((f) => ['unknown', 'pending', 'amended'].includes(f.kind)));
  assert.ok(TARGETS.includes('.claude/skills') && !TARGETS.some((t) => t.startsWith('docs') || t.startsWith('specs/content')));
  assert.doesNotMatch(readFileSync(new URL('../../scripts/lib/gates.mjs', import.meta.url), 'utf8'), /check-ruling-citations/);
});
