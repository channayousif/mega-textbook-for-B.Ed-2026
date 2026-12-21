#!/usr/bin/env node
// Builds the site search index (D-2026-0116, spec 039 T017): Pagefind over the finished `build/`.
//
//   node scripts/build-search-index.mjs [--site build] [--out build/pagefind]
//
// Runs as the `postbuild` hook of `npm run build`, so the index lands in `build/pagefind/` and the
// production deploy (rsync of build/) carries it. Pagefind indexes each page under its own
// `<html lang>`, so English and Urdu get separate indexes.
//
// Why not the plain `pagefind --site build` CLI: the old plugin skipped pages marked
// `<meta name="robots" content="noindex">` (un-authored placeholder units, Spec 001 FR-006), and the CLI
// has no such rule. Pages are added one by one here so those stay out.
//
// Limits it protects (Cloudflare free plan): at most 20,000 files in the whole site and 25 MiB a file.
// `maxFragments` caps the one-file-per-page default; the script fails loudly rather than ship a build
// with an empty or oversized search.
import { readFileSync, readdirSync, statSync, mkdirSync, rmSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT_SELECTOR = 'article';
export const MAX_FRAGMENTS = 1000; // per language
export const MIN_PAGES = 500; // a build with fewer indexed pages is broken, not small

/** True when the page asks not to be indexed (`<meta name="robots" content="...noindex...">`). */
export function isNoindex(html) {
  const head = html.slice(0, html.indexOf('</head>') > 0 ? html.indexOf('</head>') : 8000);
  for (const tag of head.match(/<meta\b[^>]*>/gi) ?? []) {
    if (/\bname=["']?robots["']?/i.test(tag) && /\bcontent=["'][^"']*noindex/i.test(tag)) return true;
  }
  return false;
}

/** `/semester-1/x/` for `<site>/semester-1/x/index.html`, `/ur/404.html` for a non-index page. */
export function pageUrl(siteDir, file) {
  const rel = relative(siteDir, file).split(sep).join('/');
  return `/${rel.replace(/(^|\/)index\.html$/, '$1')}`;
}

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      if (name === 'pagefind') continue; // our own output from a previous run
      yield* htmlFiles(p);
    } else if (name.endsWith('.html')) yield p;
  }
}

function* allFiles(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* allFiles(p);
    else yield p;
  }
}

async function main() {
  const argv = process.argv.slice(2);
  const arg = (flag, d) => {
    const i = argv.indexOf(flag);
    return i >= 0 ? argv[i + 1] : d;
  };
  const site = resolve(arg('--site', 'build'));
  const out = resolve(arg('--out', join(site, 'pagefind')));
  const pagefind = await import('pagefind');
  const { index } = await pagefind.createIndex({ rootSelector: ROOT_SELECTOR, maxFragments: MAX_FRAGMENTS });
  if (!index) throw new Error('pagefind could not create an index');

  let added = 0;
  let noindex = 0;
  let empty = 0;
  for (const file of htmlFiles(site)) {
    const html = readFileSync(file, 'utf8');
    if (isNoindex(html)) {
      noindex++;
      continue;
    }
    const { errors, file: meta } = await index.addHTMLFile({ url: pageUrl(site, file), content: html });
    if (errors?.length) throw new Error(`pagefind failed on ${file}: ${errors.join('; ')}`);
    if (meta) added++;
    else empty++;
  }
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const { errors } = await index.writeFiles({ outputPath: out });
  if (errors?.length) throw new Error(`pagefind could not write the index: ${errors.join('; ')}`);
  await pagefind.close();

  if (added < MIN_PAGES) throw new Error(`only ${added} pages were indexed (expected at least ${MIN_PAGES}); the build looks broken`);
  let files = 0;
  let biggest = { size: 0, path: '' };
  for (const f of allFiles(out)) {
    files++;
    const size = statSync(f).size;
    if (size > biggest.size) biggest = { size, path: f };
  }
  if (biggest.size > 1024 * 1024) throw new Error(`search file ${biggest.path} is ${biggest.size} bytes; a search file over 1 MB defeats the chunked index`);
  console.log(`search index: ${added} pages indexed, ${noindex} noindex skipped, ${empty} without article content; ${files} files, largest ${relative(site, biggest.path)} (${biggest.size} bytes)`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
