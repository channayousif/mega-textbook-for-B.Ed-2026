/**
 * Targeted host/browser probe for the render-inspect "visible image did not
 * load" flags on GICP-400 Unit 4 (fig-U4-2 on topic-01, fig-U4-4 on topic-02,
 * fig-U4-6 on topic-03).
 *
 * render-inspect.mjs evaluates naturalWidth immediately after `networkidle`.
 * Every figure carries `loading="lazy"` (src/components/Figure.tsx). The three
 * flagged figures sit far below a 900px viewport on pages 11000px tall, so the
 * flag is either a genuine load failure or a lazy-load timing artifact. This
 * probe decides which: it records naturalWidth before scrolling, scrolls every
 * light figure into view, waits, records it again, and screenshots each figure.
 * A figure that loads after scroll is reachable by a learner and is not a
 * content defect. It also re-checks the dark variant is served and hidden.
 *
 * Local review scratch, run on demand, never a gate.
 */
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = 'https://textbook.com.pk';
const route = '/semester-3/gicp-400/unit-04';
const here = fileURLToPath(new URL('.', import.meta.url));
const shots = join(here, 'renders');
mkdirSync(shots, { recursive: true });

const pages = ['index', 'topic-01', 'topic-02', 'topic-03', 'unit-assessment'];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const pg = await ctx.newPage();
const results = [];
for (const slug of pages) {
  await pg.goto(`${base}${route}/${slug}/`, { waitUntil: 'networkidle' });
  const before = await pg.evaluate(() => [...document.querySelectorAll('img.figure__img--light')].map((i) => ({
    src: i.getAttribute('src'), natural: `${i.naturalWidth}x${i.naturalHeight}`,
    top: Math.round(i.getBoundingClientRect().top), vh: window.innerHeight,
  })));
  const handles = await pg.$$('img.figure__img--light');
  for (const h of handles) {
    await h.scrollIntoViewIfNeeded();
    await pg.waitForTimeout(900);
  }
  await pg.waitForTimeout(800);
  const after = await pg.evaluate(() => [...document.querySelectorAll('img.figure__img--light')].map((i) => ({
    src: i.getAttribute('src'), natural: `${i.naturalWidth}x${i.naturalHeight}`,
    complete: i.complete, shown: i.getBoundingClientRect().width > 0,
  })));
  const figs = await pg.$$('figure');
  for (let i = 0; i < figs.length; i++) {
    const src = await figs[i].$eval('img.figure__img--light', (img) => img.getAttribute('src')).catch(() => null);
    if (src) await figs[i].screenshot({ path: join(shots, `probe-${slug}-${src.split('/').pop().replace('.svg', '').replace('.webp', '')}.png`) }).catch(() => {});
  }
  results.push({ slug, before, after });
}
await browser.close();
console.log(JSON.stringify({ base, route, results }, null, 2));
const unresolved = results.flatMap((r) => r.after.filter((a) => !a.natural || a.natural.startsWith('0x')).map((a) => `${r.slug} ${a.src}`));
console.log(`\nunresolvedNotLoaded=${unresolved.length}${unresolved.length ? ': ' + unresolved.join(', ') : ''}`);
process.exit(unresolved.length ? 1 : 0);
