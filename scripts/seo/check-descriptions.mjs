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
 *
 * It also reports page basics. A missing or foreign canonical, or a page without its en, ur and
 * x-default alternates, fails the run; long titles, h1 count and images without alt are warnings.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const args = process.argv.slice(2);
const opt = (f, d) => { const i = args.indexOf(f); return i >= 0 ? args[i + 1] : d; };
const root = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--max') ?? 'build';
const MAX = Number(opt('--max', 160));
const SITE = 'https://textbook.com.pk';
const TITLE_MAX = 70;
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
  const tags = [...html.matchAll(/<link\b[^>]*>/g)].map((m) => m[0]);
  const canonical = tags.filter((t) => /rel="?canonical"?/.test(t)).map((t) => (t.match(/href="?([^"\s>]+)/) || [, ''])[1]);
  const langs = tags.flatMap((t) => (t.match(/hreflang="?([a-zA-Z-]+)/i) || []).slice(1));
  const title = decode((html.match(/<title[^>]*>([^<]*)<\/title>/) || [, ''])[1]);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  const noAlt = (html.match(/<img\b[^>]*>/g) || []).filter((t) => !/\balt(=|\s|\/|>)/.test(t)).length;
  rows.push({ url, canonical, langs, title, h1, noAlt, ur: url.startsWith('/ur/'), desc: metas(html, 'name', 'description'), og: metas(html, 'property', 'og:description') });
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

const badCanonical = rows.filter((r) => r.canonical.length !== 1 || decodeURI(r.canonical[0]) !== SITE + r.url);
const badHreflang = rows.filter((r) => !['en', 'ur', 'x-default'].every((l) => r.langs.includes(l)));
const longTitle = rows.filter((r) => r.title.length > TITLE_MAX);
const badH1 = rows.filter((r) => r.h1 !== 1);
const altMissing = rows.filter((r) => r.noAlt);

const report = {
  pages: rows.length, en: rows.filter((r) => !r.ur).length, ur: rows.filter((r) => r.ur).length, max: MAX,
  within: rows.length - over.length - missing.length, over: over.length, missing: missing.length, multiple: multi.length,
  duplicates: dups.length, ellipsis: ellipsis.length,
  badCanonical: badCanonical.length, badHreflang: badHreflang.length,
  longTitle: longTitle.length, h1NotOne: badH1.length, imagesWithoutAlt: altMissing.length,
  average: Math.round(lens.reduce((a, b) => a + b, 0) / (lens.length || 1)), longest: Math.max(0, ...lens),
};
if (args.includes('--json')) console.log(JSON.stringify({ report, over: over.map((r) => r.url), missing: missing.map((r) => r.url), multiple: multi.map((r) => r.url), duplicates: dups, ellipsis: ellipsis.map((r) => [r.url, r.desc[0]]), shortest: shortest.map((r) => [r.url, r.desc[0]]), badCanonical: badCanonical.map((r) => [r.url, r.canonical]), badHreflang: badHreflang.map((r) => r.url), longTitle: longTitle.map((r) => [r.url, r.title]), h1NotOne: badH1.map((r) => [r.url, r.h1]), imagesWithoutAlt: altMissing.map((r) => [r.url, r.noAlt]) }, null, 2));
else {
  console.log(Object.entries(report).map(([k, v]) => `${k}: ${v}`).join('\n'));
  for (const [label, list] of [['over', over], ['missing', missing], ['multiple', multi], ['canonical', badCanonical], ['hreflang', badHreflang], ['h1', badH1], ['alt', altMissing], ['long title', longTitle]]) for (const r of list.slice(0, 20)) console.log(`${label}: ${r.url}`);
  for (const [d, u] of dups.slice(0, 20)) console.log(`duplicate (${u.length}): ${d}\n  ${u.join(' ')}`);
  for (const r of ellipsis.slice(0, 40)) console.log(`ellipsis: ${r.url}\n  ${r.desc[0]}`);
}
if (!rows.length) { console.error(`no pages found under ${root}: build the site first`); process.exit(2); }
process.exitCode = over.length || missing.length || multi.length || badCanonical.length || badHreflang.length ? 1 : 0;
