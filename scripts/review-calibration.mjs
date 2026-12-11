#!/usr/bin/env node
// Agent-human G3 calibration (Feature 040, FR-012, #1101). Measures how agent G3 reviewers agree with
// the curriculum owner's desk certifications (reviewer CMY, D-2026-0109), as evidence toward ADR-0019.
// It reads review records only and changes nothing: activation stays the owner's ADR decision.
//
// Pairing. An agent report and a human desk record are compared only when both reviewed the SAME
// version of the unit: the sha256 of every docs/ (or licence/) file of that unit in their
// input_manifest is identical. When the owner recorded several desk entries on one version, the latest
// is the owner's verdict. A looser "next owner decision on the unit" view is reported separately and
// labelled, because a fix in between makes disagreement there meaningless.
//
// Verdicts are binary for the headline: pass versus not pass (revise or escalate). A FALSE PASS (agent
// pass, owner not pass) is the failure ADR-0019 exists to prevent and is listed file by file. With zero
// false passes in n, the 95% upper bound on the false-pass rate is about 3/n (rule of three).
//
//   node scripts/review-calibration.mjs [--json]
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pad = (n) => String(n).padStart(2, '0');
export const isAgent = (id) => /^agent:/.test(id ?? '');
const notPass = (d) => d !== 'pass';

/** The version of a unit a report reviewed: digest of its unit files in the input manifest, or null. */
export function unitVersion(manifest = {}, unitNo) {
  const re = new RegExp(`^(docs|licence)/.*/unit-${pad(unitNo)}/`);
  const rows = Object.entries(manifest).filter(([k]) => re.test(k)).sort(([a], [b]) => a.localeCompare(b));
  return rows.length ? createHash('sha256').update(rows.map(([k, v]) => `${k}\0${v}`).join('\n')).digest('hex').slice(0, 16) : null;
}

/** One G3 report as a plain record, or null when it is not a G3 report with a reviewer and a disposition. */
export function toRecord(file, j) {
  if (j?.stage !== 'G3' || !j.reviewer_id || !j.disposition || !j.course_code || !j.unit_no) return null;
  const unresolvedBlocking = (j.findings ?? []).filter((f) => f.severity === 'blocking' && !f.resolved).length;
  const findingsKey = createHash('sha256').update(JSON.stringify((j.findings ?? []).map((f) => String(f.message ?? '')))).digest('hex').slice(0, 16);
  return { file, course: j.course_code, unit: j.unit_no, reviewer: j.reviewer_id, agent: isAgent(j.reviewer_id), disposition: j.disposition, at: j.completed_at ?? '', version: unitVersion(j.input_manifest, j.unit_no), unresolvedBlocking, findingsKey, model: j.model ?? null };
}

export function loadRecords(root = ROOT) {
  const out = [];
  const base = join(root, 'specs/content');
  const walk = (d) => {
    for (const n of readdirSync(d)) {
      const p = join(d, n);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\/G3\//.test(p) && p.endsWith('.json') && !p.endsWith('manifest.json')) {
        try { const r = toRecord(relative(root, p), JSON.parse(readFileSync(p, 'utf8'))); if (r) out.push(r); } catch { /* not a report */ }
      }
    }
  };
  for (const c of existsSync(base) ? readdirSync(base) : []) if (existsSync(join(base, c, 'reviews'))) walk(join(base, c, 'reviews'));
  // Desk records carry batch export times (many share one completed_at), so the file name, which starts
  // with the record's own timestamp, breaks ties.
  return out.sort((a, b) => a.at.localeCompare(b.at) || a.file.localeCompare(b.file));
}

const ruleOfThree = (n) => (n ? Math.min(1, 3 / n) : null);

/** Pairs and headline numbers. */
export function calibrate(records) {
  const humans = records.filter((r) => !r.agent);
  const agents = records.filter((r) => r.agent);
  const ownerOn = (a) => humans.filter((h) => h.course === a.course && h.unit === a.unit && h.version && h.version === a.version).at(-1);
  const pairs = agents.map((a) => ({ agent: a, owner: ownerOn(a) })).filter((p) => p.owner);
  const loose = agents.map((a) => ({ agent: a, owner: humans.find((h) => h.course === a.course && h.unit === a.unit && h.at >= a.at) })).filter((p) => p.owner && !pairs.some((q) => q.agent === p.agent));
  const tally = (ps) => {
    const n = ps.length;
    const agree = ps.filter((p) => notPass(p.agent.disposition) === notPass(p.owner.disposition)).length;
    const exact = ps.filter((p) => p.agent.disposition === p.owner.disposition).length;
    const falsePass = ps.filter((p) => p.agent.disposition === 'pass' && notPass(p.owner.disposition));
    const falseAlarm = ps.filter((p) => notPass(p.agent.disposition) && p.owner.disposition === 'pass');
    const ownerNotPass = ps.filter((p) => notPass(p.owner.disposition)).length;
    const escalated = ps.filter((p) => p.agent.disposition === 'escalate').length;
    return { n, agree, exact, falsePass, falseAlarm, ownerNotPass, escalated, falsePassBound: falsePass.length ? null : ruleOfThree(ownerNotPass) };
  };
  // Independence: a desk record whose findings are word for word those of an agent report on the same
  // version was written over that report, so the owner saw the agent's verdict before deciding.
  const pairedDesk = humans.filter((h) => h.version && agents.some((a) => a.course === h.course && a.unit === h.unit && a.version === h.version));
  const copied = pairedDesk.filter((h) => agents.some((a) => a.course === h.course && a.unit === h.unit && a.version === h.version && a.findingsKey === h.findingsKey)).length;
  const byReviewer = {};
  for (const p of pairs) (byReviewer[p.agent.reviewer] ??= []).push(p);
  return {
    records: { agent: agents.length, owner: humans.length, ownerUnits: new Set(humans.map((h) => `${h.course}:${h.unit}`)).size },
    independence: { pairedDesk: pairedDesk.length, copiedFindings: copied },
    sameVersion: tally(pairs),
    nextDecision: tally(loose),
    byReviewer: Object.fromEntries(Object.entries(byReviewer).map(([k, ps]) => [k, tally(ps)])),
  };
}

const pct = (a, n) => (n ? `${Math.round((100 * a) / n)}%` : 'n/a');

export function reportText(c, date = new Date().toISOString().slice(0, 10)) {
  const s = c.sameVersion;
  const L = [];
  L.push(`# G3 calibration: agent reviewers against the owner's desk certifications (${date})`, '');
  L.push('Generated by `node scripts/review-calibration.mjs` (Feature 040, FR-012). Evidence toward ADR-0019; it activates nothing.', '');
  L.push(`Records: ${c.records.agent} agent G3 reports; ${c.records.owner} owner desk records on ${c.records.ownerUnits} units.`, '');
  const ind = c.independence;
  L.push('## Read this first: the owner was not blind', '');
  L.push(`${ind.copiedFindings} of ${ind.pairedDesk} desk records that share a unit version with an agent report carry that report's findings word for word: the desk records the owner's verdict over the agent's report. So the owner saw the agent's verdict before deciding, and the agreement below is an upper bound, not the blind comparison ADR-0019 asks for. The desk records' findings are not the owner's own, so findings are not compared here; the owner's reasons are in the desk ledger rows each record cites.`, '');
  L.push('## Same unit version', '');
  L.push('| Measure | Value |', '|---|---|');
  L.push(`| Pairs (agent report and owner decision on identical unit files) | ${s.n} |`);
  L.push(`| Agree on pass versus not pass | ${s.agree} (${pct(s.agree, s.n)}) |`);
  L.push(`| Same disposition exactly | ${s.exact} (${pct(s.exact, s.n)}) |`);
  L.push(`| **False passes** (agent pass, owner revise or escalate) | **${s.falsePass.length}** of ${s.ownerNotPass} owner not-pass decisions |`);
  L.push(`| False alarms (agent not pass, owner pass) | ${s.falseAlarm.length} |`);
  L.push(`| Agent escalated to a human | ${s.escalated} (${pct(s.escalated, s.n)}) |`);
  L.push(`| 95% upper bound on the false-pass rate | ${s.falsePassBound === null ? 'not applicable: false passes observed' : `${Math.round(s.falsePassBound * 100)}% (rule of three)`} |`, '');
  if (s.falsePass.length) {
    L.push('### False passes', '', 'Each is a unit an agent would have passed that the owner did not. Read the owner record first.', '');
    for (const p of s.falsePass) L.push(`- ${p.agent.course} Unit ${p.agent.unit}: agent \`${p.agent.reviewer}\` passed (\`${p.agent.file}\`); owner ${p.owner.disposition} (\`${p.owner.file}\`${p.owner.findingsKey === p.agent.findingsKey ? '; the record carries the agent\'s findings, so the owner\'s reason is only in its desk ledger row' : `, ${p.owner.unresolvedBlocking} unresolved blocking finding(s)`})`);
    L.push('');
  }
  L.push('## By agent reviewer (same version)', '', '| Reviewer | Pairs | Agree | False passes | False alarms | Escalated |', '|---|---|---|---|---|---|');
  for (const [k, t] of Object.entries(c.byReviewer)) L.push(`| \`${k}\` | ${t.n} | ${pct(t.agree, t.n)} | ${t.falsePass.length} | ${t.falseAlarm.length} | ${pct(t.escalated, t.n)} |`);
  const x = c.nextDecision;
  L.push('', '## Next owner decision on the unit (weaker; the unit may have changed in between)', '');
  L.push(`Pairs ${x.n}; agree ${pct(x.agree, x.n)}; agent pass then owner not pass ${x.falsePass.length}; agent not pass then owner pass ${x.falseAlarm.length}.`, '');
  L.push('## Reading this', '');
  L.push('- ADR-0019 requires zero false passes on blocking defects in a held-out set before any agent may certify. Any false pass here rules activation out on this evidence, even though the owner was not blind.');
  L.push('- The next real evidence is blind: a comparator set of units with seeded defects that the owner labels before seeing any agent verdict (T016).');
  L.push('- A high escalation rate is safe but does not save the owner time: escalated units still come to the owner.');
  L.push('- Agreement on not-pass does not show the agent found the same defects. Comparing findings needs a labelled comparator set (T016).');
  return `${L.join('\n')}\n`;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const c = calibrate(loadRecords());
  if (process.argv.includes('--json')) {
    const slim = (t) => ({ ...t, falsePass: t.falsePass.map((p) => ({ agent: p.agent.file, owner: p.owner.file })), falseAlarm: t.falseAlarm.map((p) => ({ agent: p.agent.file, owner: p.owner.file })) });
    console.log(JSON.stringify({ ...c, sameVersion: slim(c.sameVersion), nextDecision: slim(c.nextDecision), byReviewer: Object.fromEntries(Object.entries(c.byReviewer).map(([k, t]) => [k, slim(t)])) }, null, 1));
  } else process.stdout.write(reportText(c));
}
