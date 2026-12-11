// Gate ramp (Feature 040, D-2026-0109): the four owner gates the owner confirmed may move from
// "every item approved" to "accepted by the crew, 1 in n audited" after a run of clean approvals.
// specs/040-process-automation/gate-policy.md holds the method; this file holds the numbers.
//
// Rules, as ruled:
// - Every gate starts at "every item approved". Only the owner's own decisions count as evidence;
//   an item the crew accepted unaudited is never evidence.
// - Clean means the owner approved the item as first presented: no earlier rejection of that item at
//   that gate (and for Shorts, every proposed candidate kept).
// - A rejection, an audit miss or a later correction (`crew gate-miss`) ends the run: the gate is back
//   to every item.
// - The run is tied to a basis, the sha256 of the files the gate's output depends on (its prompt,
//   recipe, skill or script). When one changes, the run starts again.
// - Once relaxed, each item is drawn once: 1 in n goes to the owner as an audit, the rest are
//   accepted by the crew and listed in the digest. The draw is random and recorded, so neither the
//   crew nor a worker can steer which item is audited.
// Private-to-public and social posts (gate-policy rows 5 and 6) are not here: they stay with the owner.
import { createHash, randomInt } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export const RULING = 'D-2026-0109';
export const AUTO_VIA = `auto (${RULING})`;
const LOG_CAP = 1000;

/** gate -> { after: clean owner approvals in a row, audit: 1 in n once relaxed, label, basis files }. */
export const RAMP = {
  'pack.cuts': { after: 10, audit: 5, label: 'content pack cut points', basis: ['scripts/media/pack/debrand.mjs'] },
  'pack.shorts': { after: 10, audit: 4, label: 'content pack Shorts selection', basis: ['scripts/media/pack/highlights.mjs'] },
  'pack.script': { after: 20, audit: 3, label: 'content pack script', basis: ['specs/studio/prompts/pack/script.md', '.claude/skills/studio-pack/SKILL.md'] },
  'teaser.script': { after: 20, audit: 3, label: 'teaser script', basis: ['specs/studio/recipes/teaser@latest', '.claude/skills/studio-teaser/SKILL.md'] },
};

/** The sha256 (first 16 hex) of a gate's basis files on this checkout. A missing file counts as empty. */
export function basisOf(gate, root) {
  const h = createHash('sha256');
  for (let f of RAMP[gate].basis) {
    if (f.endsWith('@latest')) {
      const dir = join(root, f.slice(0, f.lastIndexOf('/')));
      const stem = f.slice(f.lastIndexOf('/') + 1).replace('@latest', '@');
      const v = existsSync(dir) ? readdirSync(dir).map((n) => (n.startsWith(stem) ? Number(n.slice(stem.length).replace(/\.json$/, '')) : NaN)).filter(Number.isFinite) : [];
      f = `${f.slice(0, f.lastIndexOf('/') + 1)}${stem}${v.length ? Math.max(...v) : 0}.json`;
    }
    h.update(f).update('\0');
    try { h.update(readFileSync(join(root, f))); } catch { /* missing: empty */ }
    h.update('\0');
  }
  return h.digest('hex').slice(0, 16);
}

/** Appends one decision to approvals.gateLog (kept to the last LOG_CAP entries). */
export function logDecision(approvals, e) {
  if (!RAMP[e.gate]) throw new Error(`no ramp for gate ${e.gate}`);
  approvals.gateLog = [...(approvals.gateLog ?? []), { gate: e.gate, key: e.key, sha: e.sha ?? null, verdict: e.verdict, by: e.by, unchanged: Boolean(e.unchanged), basis: e.basis ?? null, ...(e.audit ? { audit: true } : {}), ...(e.note ? { note: String(e.note).slice(0, 300) } : {}), at: e.at }].slice(-LOG_CAP);
  return approvals.gateLog.at(-1);
}

/** True when the owner has rejected or corrected this item at this gate before. */
export const rejectedBefore = (log = [], gate, key) => log.some((e) => e.gate === gate && e.key === key && e.verdict !== 'approve');

/** Owner approvals of this gate in a row, clean and on this basis, counted back from the latest. */
export function streak(log = [], gate, basis) {
  let n = 0;
  for (let i = log.length - 1; i >= 0; i--) {
    const e = log[i];
    if (e.gate !== gate || e.by === 'auto') continue;
    if (e.verdict !== 'approve' || !e.unchanged || e.basis !== basis) break;
    n++;
  }
  return n;
}

/** The gate's state now: relaxed once the clean run reaches `after`. */
export function rampState(approvals = {}, gate, basis) {
  const r = RAMP[gate];
  const s = streak(approvals.gateLog, gate, basis);
  return { gate, label: r.label, streak: s, after: r.after, audit: r.audit, relaxed: s >= r.after, basis };
}

/**
 * For an item waiting at a relaxed gate: 'auto' (the crew accepts it) or 'audit' (it goes to the
 * owner). Drawn once per item and gate file sha, and recorded in approvals.rampDraws, so a later tick
 * never redraws. `draw(n)` returns 0..n-1; 0 means audit.
 */
export function drawFor(approvals, gate, key, sha, { audit, draw = (n) => randomInt(n) } = {}) {
  const id = `${gate}:${key}:${sha}`;
  approvals.rampDraws ??= {};
  if (!approvals.rampDraws[id]) approvals.rampDraws[id] = draw(audit) === 0 ? 'audit' : 'auto';
  const keys = Object.keys(approvals.rampDraws);
  if (keys.length > LOG_CAP) for (const k of keys.slice(0, keys.length - LOG_CAP)) delete approvals.rampDraws[k];
  return approvals.rampDraws[id];
}

/** `crew gate-miss <gate> <key> <note>`: a later correction; ends the gate's clean run. */
export function gateMiss(approvals, gate, key, note, { at, via }) {
  if (!RAMP[gate]) throw new Error(`gate must be one of: ${Object.keys(RAMP).join(', ')}`);
  if (!key || String(note ?? '').trim().length < 3) throw new Error('usage: crew gate-miss <gate> <key> <what was wrong>');
  logDecision(approvals, { gate, key, verdict: 'correct', by: 'owner', note: `${note} (via ${via})`, at });
  return `recorded a correction on ${key} (${RAMP[gate].label}); that gate is back to every item approved`;
}

/** One line per gate for `crew gates` and the digest. */
export function rampLines(approvals, basisFor) {
  return Object.keys(RAMP).map((g) => {
    const s = rampState(approvals, g, basisFor(g));
    const auto = (approvals.gateLog ?? []).filter((e) => e.gate === g && e.by === 'auto').length;
    return `${s.label}: ${s.relaxed ? `relaxed, 1 in ${s.audit} audited` : 'every item approved'} (clean run ${s.streak}/${s.after}${auto ? `, ${auto} accepted by the crew so far` : ''})`;
  });
}
