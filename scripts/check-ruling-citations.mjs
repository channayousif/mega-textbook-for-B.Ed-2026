#!/usr/bin/env node
// Ruling-citation drift check (Feature 040, FR-013, #1104). Skills, agents, prompts and the owner sheet
// copy owner rulings (`D-YYYY-NNNN`, specs/decisions/log.md) into their own text. When a later ruling
// amends or supersedes one, the copy goes stale silently. This reads the decision log as a graph and
// reports, per file:
//   unknown  - a cited code that is not in the log;
//   pending  - a cited ruling still `pending-owner-review` (not binding yet);
//   amended  - a cited ruling that a later confirmed ruling amends, supersedes or reverses, where the
//              file does not also cite that later ruling: check the copied text still matches it.
// Advisory, for the weekly maintenance survey. Never part of the content gates (scripts/lib/gates.mjs):
// a skill or prompt edit must not re-open G2 evidence.
//
//   node scripts/check-ruling-citations.mjs [--json] [--strict]   (--strict exits 1 on any finding)
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const LOG = 'specs/decisions/log.md';
/** Files whose text restates rulings for agents or the owner. Course content and evidence are out of scope. */
export const TARGETS = ['AGENTS.md', 'CLAUDE.md', '.claude/skills', '.claude/agents', 'ops/OWNER-PROMPTS.md', 'ops/crew/README.md', 'specs/studio/prompts', 'specs/studio/recipes/README.md'];

const CODE = /D-\d{4}-\d{4}/g;
const VERB = /\b(amended by|superseded by|reversed by|amends|amend|supersedes|reverses|replaces)\b\s*((?:\**`?D-\d{4}-\d{4}`?\**(?:\s+(?:point|points|item|items)\s+[\d]+(?:\s*(?:,|and)\s*[\d]+)*)?(?:\s+(?:for|on)\s+[^,;.]{0,40}?)?(?:\s*,\s*|\s+and\s+)?)+)/gi;

/** Entries of the decision log: code -> { code, title, status, line, later: Set, earlier: Set }. */
export function parseLog(text) {
  const entries = new Map();
  const lines = text.split(/\r?\n/);
  let cur = null;
  const body = new Map();
  lines.forEach((l, i) => {
    const h = /^##\s+(D-\d{4}-\d{4})\s*[-:]?\s*(.*)$/.exec(l);
    if (h) { cur = { code: h[1], title: h[2].trim(), status: '', line: i + 1, later: new Set(), earlier: new Set() }; entries.set(cur.code, cur); body.set(cur.code, []); return; }
    if (/^##\s/.test(l)) { cur = null; return; }
    if (!cur) return;
    const s = /^- \*\*Status:\*\*\s*(.*)$/.exec(l);
    if (s && !cur.status) cur.status = s[1].trim();
    body.get(cur.code).push(l);
  });
  // "X amends Y" anywhere in X's entry; "amended by Z" only on X's own Status line, because elsewhere
  // it usually describes another document ("the contract as amended by D-2026-0012"). Codes run in date
  // order, so the amending ruling must be the newer one.
  const link = (older, newer) => { if (older < newer && entries.has(older) && entries.has(newer)) { entries.get(older).later.add(newer); entries.get(newer).earlier.add(older); } };
  for (const [code, ls] of body) {
    const text = ls.join(' ').replace(/\s+/g, ' ');
    for (const m of text.matchAll(VERB)) {
      if (m[1].toLowerCase().endsWith(' by')) continue;
      for (const other of m[2].match(CODE) ?? []) if (other !== code) link(other, code);
    }
    for (const m of (entries.get(code).status ?? '').matchAll(VERB)) {
      if (!m[1].toLowerCase().endsWith(' by')) continue;
      for (const other of m[2].match(CODE) ?? []) if (other !== code) link(code, other);
    }
  }
  return entries;
}

const confirmed = (e) => /^confirmed\b/i.test(e?.status ?? '');
const pending = (e) => /pending/i.test(e?.status ?? '');

/** Every ruling that amends `code`, directly or through a chain, confirmed and later in the log. */
export function laterRulings(entries, code, seen = new Set()) {
  for (const n of entries.get(code)?.later ?? []) {
    if (seen.has(n) || !confirmed(entries.get(n))) continue;
    seen.add(n);
    laterRulings(entries, n, seen);
  }
  return [...seen].sort();
}

/** Findings for one file's text. */
export function checkText(file, text, entries) {
  const cited = new Map();
  text.split(/\r?\n/).forEach((l, i) => { for (const c of l.match(CODE) ?? []) { if (!cited.has(c)) cited.set(c, []); cited.get(c).push(i + 1); } });
  const out = [];
  for (const [code, lines] of cited) {
    const e = entries.get(code);
    const at = `${file}:${lines[0]}`;
    if (!e) { out.push({ kind: 'unknown', file, line: lines[0], code, why: `${at} cites ${code}, which is not in ${LOG}` }); continue; }
    if (pending(e)) out.push({ kind: 'pending', file, line: lines[0], code, why: `${at} cites ${code} (${e.title}), still pending owner review: not binding yet` });
    const missing = laterRulings(entries, code).filter((n) => !cited.has(n));
    if (missing.length) out.push({ kind: 'amended', file, line: lines[0], code, later: missing, why: `${at} cites ${code}, later amended by ${missing.map((n) => `${n} (${entries.get(n).title})`).join('; ')}: check the copied text still matches, and cite the newer ruling` });
  }
  return out;
}

function walk(root, rel) {
  const abs = join(root, rel);
  if (!existsSync(abs)) return [];
  if (statSync(abs).isFile()) return /\.(md|mdx|json|txt)$/.test(abs) ? [rel] : [];
  return readdirSync(abs).flatMap((n) => walk(root, join(rel, n)));
}

export function check(root = ROOT, targets = TARGETS) {
  const entries = parseLog(readFileSync(join(root, LOG), 'utf8'));
  const files = [...new Set(targets.flatMap((t) => walk(root, t)))].sort();
  return { files: files.length, rulings: entries.size, findings: files.flatMap((f) => checkText(relative(root, join(root, f)), readFileSync(join(root, f), 'utf8'), entries)) };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = check();
  if (process.argv.includes('--json')) console.log(JSON.stringify(r, null, 1));
  else {
    console.log(`ruling citations: ${r.files} file(s), ${r.rulings} ruling(s) in ${LOG}, ${r.findings.length} finding(s)`);
    for (const f of r.findings) console.log(`- [${f.kind}] ${f.why}`);
  }
  process.exit(process.argv.includes('--strict') && r.findings.length ? 1 : 0);
}
