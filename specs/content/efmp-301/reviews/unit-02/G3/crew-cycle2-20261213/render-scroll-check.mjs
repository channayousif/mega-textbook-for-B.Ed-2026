// Supplementary render check for the EFMP-301 Unit 2 G3 cycle-2 review.
//
// Why this exists: scripts/render-inspect.mjs measures `naturalWidth` on the
// desktop pass without scrolling. Every figure is `loading="lazy"`
// (ADR-0012), so an image far below the 1280x900 viewport has not been
// fetched when the measurement runs and reports naturalWidth 0, which
// Section A classes as a hard defect. On this unit that flagged
// /img/figures/efmp-301/unit-02/fig-U2-6.svg on topic-03. The asset itself
// is served (HTTP 200, byte-identical to the committed SVG), so this check
// scrolls each page to the bottom to trigger the lazy loads, waits for every
// image to finish, and reports the true load state. It changes no content
// and no repository script.
import { chromium } from 'playwright-core';

const base = 'https://textbook.com.pk';
const route = '/semester-1/efmp-301/unit-02';
const pages = ['', 'topic-01', 'topic-02', 'topic-03', 'topic-04', 'unit-assessment', 'unit-teacher-notes'];
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const pg = await ctx.newPage();
const failures = [];
for (const slug of pages) {
  const name = slug === '' ? 'index' : slug;
  const response = await pg.goto(`${base}${route}/${slug}`, { waitUntil: 'networkidle' });
  if (!response?.ok()) { failures.push(`${name}: HTTP ${response?.status()}`); continue; }
  // Scroll to the bottom in viewport steps so native lazy loading fetches
  // every figure, then back to the top.
  await pg.evaluate(async () => {
    const step = window.innerHeight;
    for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  // Wait for every VISIBLE image to settle (loaded or errored). The hidden
  // `.dark.svg` variants are `display:none` and never fetched, so waiting on
  // them would hang; a global timeout guards against any stray pending load.
  await pg.evaluate(async () => {
    const imgs = [...document.querySelectorAll('main img')].filter((i) => i.getBoundingClientRect().width > 0);
    await Promise.race([
      Promise.all(imgs.map((i) => (i.complete ? Promise.resolve() : new Promise((r) => { i.onload = i.onerror = r; })))),
      new Promise((r) => setTimeout(r, 20000)),
    ]);
  });
  const imgs = await pg.evaluate(() => [...document.querySelectorAll('main img')].map((i) => ({
    src: i.getAttribute('src'), w: i.naturalWidth, h: i.naturalHeight,
    shown: i.getBoundingClientRect().width > 0,
  })));
  const broken = imgs.filter((i) => i.shown && (!i.w || !i.h));
  console.log(`-- ${name}: imgs=${imgs.length} visibleBroken=${broken.length}`);
  for (const b of broken) { console.log(`   BROKEN ${b.src}`); failures.push(`${name}: ${b.src}`); }
}
await browser.close();
if (failures.length) { console.log(`\nscroll-check defects: ${failures.length}`); process.exit(1); }
console.log('\nscroll-check clean: every visible figure loaded after scrolling');
