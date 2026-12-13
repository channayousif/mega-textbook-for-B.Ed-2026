#!/usr/bin/env node
/**
 * Search-description check on the built site (SEO audit 2026-12-12). Not a content gate: it reads
 * build output only, so it stays out of scripts/lib/gates.mjs and binds no G2 evidence.
 *
 *   node scripts/seo/check-descriptions.mjs [build] [--max 160] [--json]
 *
 * For every index.html it reads `<meta name="description">` and `og:description` and reports pages
 * within the limit, over it, missing one, or carrying more than one, exact duplicates, the EN/UR split,
 * and the automatic cuts worth a hand-written override in src/data/seo-descriptions.json (those
 * ending in an ellipsis, and the shortest). Exits 1 on any page over the limit, missing a
 * description, or carrying two; exits 2 when it finds no pages (no build to check).
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const args = process.argv.slice(2);
const opt = (f, d) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : d; };
const root = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--max') ?? 'build';
const MAX = Number(opt('--max', 160));
const SKIP = /^(app|search|404)(\/|$)|^ur\/(app|search|404)(\/|$)/;

const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const metas = (html, attr, key) => [...html.matchAll(new RegExp(`<meta[^>]*\\b${attr}="${key}"[^>]*>`, 'g'))]
  .map((m) => decode((m[0].match(/\bcontent="([^"]*)"/) || [, ''])[1]));

function* pages(dir) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) yield* pages(p);
    else if (e === 'index.html') yield p;
  }
}

const rows = [];
for (const file of pages(root)) {
  const url = `/${relative(root, file).replace(/index\.html$/, '')}`;
  if (SKIP.test(url.slice(1))) continue;
  const html = readFileSync(file, 'utf8');
  if (/<meta[^>]*name="robots"[^>]*noindex/.test(html)) continue;
  // A redirect stub for a retired URL carries no content, so no description.
  if (/<meta[^>]*http-equiv="refresh"/.test(html)) continue;
  rows.push({ url, ur: url.startsWith('/ur/'), desc: metas(html, 'name', 'description'), og: metas(html, 'property', 'og:description') });
}

const over = rows.filter((r) => r.desc.some((d) => d.length > MAX));
const missing = rows.filter((r) => !r.desc.length || !r.desc[0].trim());
const multi = rows.filter((r) => r.desc.length > 1 || r.og.length > 1);
const byText = new Map();
for (const r of rows) if (r.desc[0]) byText.set(r.desc[0], [...(byText.get(r.desc[0]) ?? []), r.url]);
const dups = [...byText].filter(([, u]) => u.length > 1);
const ellipsis = rows.filter((r) => r.desc[0]?.endsWith('…'));
const shortest = rows.filter((r) => r.desc[0]).sort((a, b) => a.desc[0].length - b.desc[0].length).slice(0, 10);
const lens = rows.filter((r) => r.desc[0]).map((r) => r.desc[0].length);

const report = {
  pages: rows.length, en: rows.filter((r) => !r.ur).length, ur: rows.filter((r) => r.ur).length, max: MAX,
  within: rows.length - over.length - missing.length, over: over.length, missing: missing.length, multiple: multi.length,
  duplicates: dups.length, ellipsis: ellipsis.length,
  average: Math.round(lens.reduce((a, b) => a + b, 0) / (lens.length || 1)), longest: Math.max(0, ...lens),
};
if (args.includes('--json')) console.log(JSON.stringify({ report, over: over.map((r) => r.url), missing: missing.map((r) => r.url), multiple: multi.map((r) => r.url), duplicates: dups, ellipsis: ellipsis.map((r) => [r.url, r.desc[0]]), shortest: shortest.map((r) => [r.url, r.desc[0]]) }, null, 2));
else {
  console.log(Object.entries(report).map(([k, v]) => `${k}: ${v}`).join('\n'));
  for (const [label, list] of [['over', over], ['missing', missing], ['multiple', multi]]) for (const r of list.slice(0, 20)) console.log(`${label}: ${r.url}`);
  for (const [d, u] of dups.slice(0, 20)) console.log(`duplicate (${u.length}): ${d}\n  ${u.join(' ')}`);
  for (const r of ellipsis.slice(0, 40)) console.log(`ellipsis: ${r.url}\n  ${r.desc[0]}`);
}
if (!rows.length) { console.error(`no pages found under ${root}: build the site first`); process.exit(2); }
process.exitCode = over.length || missing.length || multi.length ? 1 : 0;
