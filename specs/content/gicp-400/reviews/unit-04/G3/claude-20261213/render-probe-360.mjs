/**
 * Keyboard-reachability probe for every 360px horizontal scroll container on
 * GICP-400 Unit 4 (figures and content tables).
 *
 * render-inspect.mjs section B reports which element scrolls but not whether a
 * keyboard user can reach it. Hydration adds tabindex="0", role="region" and an
 * aria-label to the scroll container (src/css/custom.css and the theme PR). This
 * probe records those attributes for every figure and table scroller at 360x780.
 *
 * Local review scratch, run on demand, never a gate.
 */
import { chromium } from 'playwright-core';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const base = 'https://textbook.com.pk';
const route = '/semester-3/gicp-400/unit-04';
const here = fileURLToPath(new URL('.', import.meta.url));
const pages = ['index', 'topic-01', 'topic-02', 'topic-03', 'unit-assessment'];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 360, height: 780 } });
const pg = await ctx.newPage();
const results = [];
for (const slug of pages) {
  await pg.goto(`${base}${route}/${slug}/`, { waitUntil: 'networkidle' });
  const d = await pg.evaluate(() => {
    const scrollerFor = (el) => {
      for (let n = el; n && n.tagName !== 'MAIN'; n = n.parentElement) {
        const cs = getComputedStyle(n);
        if (/auto|scroll/.test(cs.overflowX) && n.scrollWidth > n.clientWidth + 1) {
          return {
            tag: n.tagName,
            cls: typeof n.className === 'string' ? n.className.split(' ')[0] : '',
            id: n.id || null,
            client: n.clientWidth,
            scroll: n.scrollWidth,
            tabindex: n.getAttribute('tabindex'),
            role: n.getAttribute('role'),
            label: n.getAttribute('aria-label'),
          };
        }
      }
      return null;
    };
    const tables = [...document.querySelectorAll('main table')].map((t) => {
      const s = scrollerFor(t);
      return s ? { kind: 'table', ...s } : null;
    }).filter(Boolean);
    const figs = [...document.querySelectorAll('main figure')].map((f) => {
      const s = scrollerFor(f);
      return s ? { kind: 'figure', ...s } : null;
    }).filter(Boolean);
    return {
      docOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      scrollers: [...tables, ...figs],
    };
  });
  results.push({ slug, ...d });
}
await browser.close();
console.log(JSON.stringify({ base, route, viewport: '360x780', results }, null, 2));
const bad = results.flatMap((r) => r.scrollers.filter((s) => s.tabindex !== '0' || !s.label).map((s) => `${r.slug} ${s.kind} ${s.id || s.cls}`));
console.log(`\nscrollingWithoutTabindexOrLabel=${bad.length}${bad.length ? ': ' + bad.join(', ') : ''}`);
process.exit(bad.length ? 1 : 0);
