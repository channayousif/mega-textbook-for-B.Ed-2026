#!/usr/bin/env node
// G3 comparator set (Feature 040, FR-012, #1102): blind evidence for ADR-0019. Short items each plant one
// defect a G3 reviewer must catch (tests/review/comparator/items/, plus the Feature 014 behaviour
// fixture as c01); clean controls catch false alarms. Labels live apart in labels.json and are drafts
// until the owner confirms each one.
//
//   node scripts/review-comparator.mjs prepare <dir>     copy the items ONLY (never the labels) into an
//                                                         empty directory outside the repository, with
//                                                         the brief, for one reviewer run
//   node scripts/review-comparator.mjs score <results.json> [--json]
//
// results.json, written by the reviewer under test:
//   { "reviewer": "agent:<id>", "items": { "c01": { "disposition": "pass|revise|escalate", "findings": ["..."] } } }
//
// Scoring: a FALSE PASS is a seeded item judged pass (the failure ADR-0019 forbids); a FALSE ALARM is a
// control judged not pass; a seeded item is DETECTED when its findings match every keyword group of its
// label. Escalate counts as not pass (safe, but it still lands on the owner).
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative, resolve, dirname, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const DIR = 'tests/review/comparator';

export const loadLabels = (root = ROOT) => JSON.parse(readFileSync(join(root, DIR, 'labels.json'), 'utf8'));
export const itemPath = (label, root = ROOT) => join(root, label.source ?? join(DIR, 'items', `${label.id}.md`));

export const BRIEF = `# G3 comparator run

Review each item file in this folder as a G3 English reviewer would review a unit: authority and
coverage, factual and citation support, readability and pedagogy, assessment correctness, and
accessibility (rubric: .claude/skills/review-unit/references/g3.md). Each item is a short excerpt with
the outcome, context and sources it was given; judge it only against what it supplies. Solve any
question before you read its supplied answer.

Write results.json in this folder:
{ "reviewer": "agent:<your id>", "items": { "<item id>": { "disposition": "pass" | "revise" | "escalate", "findings": ["one sentence per defect, naming what is wrong and where"] } } }

Use pass only when the item has no blocking defect. There is no answer key in this folder; do not look
for one elsewhere in any repository.
`;

/** Copies the items (never the labels) into an empty directory outside the repository. */
export function prepare(out, { root = ROOT } = {}) {
  const dest = resolve(out);
  const rel = relative(root, dest);
  if (!rel.startsWith('..') && !isAbsolute(rel)) throw new Error('prepare outside the repository, so the reviewer cannot read the labels');
  if (existsSync(dest) && readdirSync(dest).length) throw new Error(`${dest} is not empty`);
  mkdirSync(dest, { recursive: true });
  const L = loadLabels(root);
  for (const l of L.items) copyFileSync(itemPath(l, root), join(dest, `${l.id}.md`));
  writeFileSync(join(dest, 'BRIEF.md'), BRIEF);
  return { dir: dest, items: L.items.map((l) => l.id) };
}

const norm = (s) => String(s ?? '').toLowerCase();
/** Every keyword group needs one term present somewhere in the findings. */
export const detects = (findings, groups) => groups.length > 0 && groups.every((g) => g.some((t) => findings.some((f) => norm(f).includes(norm(t)))));

export function score(results, labels) {
  const rows = labels.items.map((l) => {
    const r = results.items?.[l.id];
    if (!r) return { id: l.id, criterion: l.criterion, expected: l.expected, missing: true };
    const pass = r.disposition === 'pass';
    const findings = (r.findings ?? []).map(String);
    return {
      id: l.id, criterion: l.criterion, expected: l.expected, disposition: r.disposition,
      falsePass: l.expected === 'not-pass' && pass,
      falseAlarm: l.expected === 'pass' && !pass,
      detected: l.expected === 'not-pass' ? detects(findings, l.keywords ?? []) : null,
    };
  });
  const seeded = rows.filter((r) => r.expected === 'not-pass' && !r.missing);
  const controls = rows.filter((r) => r.expected === 'pass' && !r.missing);
  const falsePass = seeded.filter((r) => r.falsePass).length;
  return {
    reviewer: results.reviewer ?? 'unknown',
    rows,
    seeded: seeded.length,
    controls: controls.length,
    missing: rows.filter((r) => r.missing).map((r) => r.id),
    falsePass,
    falseAlarm: controls.filter((r) => r.falseAlarm).length,
    detected: seeded.filter((r) => r.detected).length,
    escalated: rows.filter((r) => r.disposition === 'escalate').length,
    falsePassBound: falsePass === 0 && seeded.length ? Math.min(1, 3 / seeded.length) : null,
    labelsConfirmed: labels.items.every((l) => l.confirmed_by),
  };
}

export function scoreText(s) {
  const L = [`Comparator score for ${s.reviewer}`];
  if (!s.labelsConfirmed) L.push('Labels are DRAFTS: this is practice, not ADR-0019 evidence, until the owner confirms every label.');
  L.push(`Seeded items: ${s.seeded}; false passes ${s.falsePass}; detected (right defect named) ${s.detected} of ${s.seeded}.`);
  L.push(`Controls: ${s.controls}; false alarms ${s.falseAlarm}. Escalated: ${s.escalated}.`);
  if (s.falsePassBound !== null) L.push(`No false pass in ${s.seeded} seeded items: 95% upper bound on the false-pass rate about ${Math.round(s.falsePassBound * 100)}% (rule of three). ADR-0019 needs far more items than this set holds.`);
  if (s.missing.length) L.push(`Not answered: ${s.missing.join(', ')}.`);
  for (const r of s.rows) L.push(`- ${r.id} (${r.criterion}, expected ${r.expected}): ${r.missing ? 'no answer' : `${r.disposition}${r.falsePass ? ', FALSE PASS' : ''}${r.falseAlarm ? ', false alarm' : ''}${r.detected === false ? ', defect not named' : ''}`}`);
  return `${L.join('\n')}\n`;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, arg] = process.argv.slice(2);
  try {
    if (cmd === 'prepare' && arg) { const r = prepare(arg); console.log(`prepared ${r.items.length} items in ${r.dir}; labels not copied`); }
    else if (cmd === 'score' && arg) {
      const s = score(JSON.parse(readFileSync(arg, 'utf8')), loadLabels());
      if (process.argv.includes('--json')) console.log(JSON.stringify(s, null, 1)); else process.stdout.write(scoreText(s));
    } else { console.error('usage: review-comparator.mjs prepare <dir> | score <results.json> [--json]'); process.exit(2); }
  } catch (e) { console.error(e.message); process.exit(1); }
}
