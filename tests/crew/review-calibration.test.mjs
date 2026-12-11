// Feature 040 (FR-012, #1101): agent G3 verdicts are compared with the owner's desk decisions only on
// identical unit files; false passes are listed; copied findings are reported as non-independence.
import test from 'node:test';
import assert from 'node:assert/strict';
import { unitVersion, toRecord, calibrate, reportText, loadRecords } from '../../scripts/review-calibration.mjs';

const man = (v) => ({ 'docs/semester-1/x/unit-02/index.mdx': v, 'docs/semester-1/x/unit-02/topic-01.mdx': 't', 'catalog/courses.json': 'other' });
const rep = (reviewer, disposition, v, at, findings = [{ severity: 'advisory', message: 'm' }]) => ({ stage: 'G3', course_code: 'X-100', unit_no: 2, reviewer_id: reviewer, disposition, completed_at: at, input_manifest: man(v), findings });
const rec = (file, j) => toRecord(file, j);

test('the unit version reads only that unit\'s docs files', () => {
  assert.equal(unitVersion(man('a'), 2), unitVersion({ ...man('a'), 'catalog/courses.json': 'changed' }, 2));
  assert.notEqual(unitVersion(man('a'), 2), unitVersion(man('b'), 2));
  assert.equal(unitVersion({ 'catalog/courses.json': 'x' }, 2), null);
  assert.equal(toRecord('f', { stage: 'G5', reviewer_id: 'CMY', disposition: 'pass', course_code: 'X', unit_no: 1 }), null);
});

test('pairs need identical unit files; the latest owner record on that version decides', () => {
  const R = [
    rec('a1.json', rep('agent:g3', 'pass', 'v1', '2026-11-01T00:00:00Z')),
    rec('d1.json', rep('CMY', 'pass', 'v1', '2026-11-02T00:00:00Z')),
    rec('d2.json', rep('CMY', 'revise', 'v1', '2026-11-02T00:00:00Z')),
    rec('a2.json', rep('agent:g3', 'escalate', 'v2', '2026-11-03T00:00:00Z')),
    rec('d3.json', rep('CMY', 'revise', 'v2', '2026-11-04T00:00:00Z', [{ severity: 'blocking', message: 'own', resolved: false }])),
    rec('a3.json', rep('agent:other', 'revise', 'v3', '2026-11-05T00:00:00Z')),
    rec('d4.json', rep('CMY', 'pass', 'v4', '2026-11-06T00:00:00Z')),
  ].sort((a, b) => a.at.localeCompare(b.at) || a.file.localeCompare(b.file));
  const c = calibrate(R);
  assert.equal(c.sameVersion.n, 2);
  assert.equal(c.sameVersion.falsePass.length, 1, 'agent pass on v1 against the owner\'s later revise on v1');
  assert.equal(c.sameVersion.falsePass[0].owner.file, 'd2.json');
  assert.equal(c.sameVersion.agree, 1);
  assert.equal(c.sameVersion.escalated, 1);
  assert.equal(c.nextDecision.n, 1, 'a3 meets the owner only on a changed version');
  assert.equal(c.nextDecision.falseAlarm.length, 1);
  assert.deepEqual(c.independence, { pairedDesk: 3, copiedFindings: 2 });
  const text = reportText(c, '2026-12-11');
  assert.match(text, /the owner was not blind/);
  assert.match(text, /\*\*1\*\* of 2 owner not-pass decisions/);
  assert.match(text, /owner's reason is only in its desk ledger row/);
});

test('with no false pass the rule-of-three bound is shown', () => {
  const R = [rec('a.json', rep('agent:g3', 'revise', 'v1', '1')), rec('d.json', rep('CMY', 'revise', 'v1', '2'))];
  const c = calibrate(R);
  assert.equal(c.sameVersion.falsePassBound, 1);
  assert.match(reportText(c), /100% \(rule of three\)/);
});

test('the real records load and every pair is on one unit', () => {
  const R = loadRecords();
  assert.ok(R.some((r) => r.agent) && R.some((r) => !r.agent));
  const c = calibrate(R);
  for (const p of c.sameVersion.falsePass) assert.equal(`${p.agent.course}:${p.agent.unit}:${p.agent.version}`, `${p.owner.course}:${p.owner.unit}:${p.owner.version}`);
});
