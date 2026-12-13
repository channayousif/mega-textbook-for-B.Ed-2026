/**
 * Keyboard-reachability probe for the 360px scroll containers on EFMP-304
 * Unit 2. The G3 rubric warns that a wide content table can be swipeable but
 * not tabbable, and that hydration adds tabindex/role/aria-label. This records
 * those attributes on every figure and table that scrolls at 360px, so the
 * accessibility criterion rests on measured attributes rather than inference.
 *
 * Local review scratch, run on demand, never a gate.
 */
import { chromium } from 'playwright-core';

const base = 'https://textbook.com.pk';
const route = '/semester-2/efmp-304/unit-02';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 360, height: 780 } });
const pg = await ctx.newPage();
const out = [];
for (const slug of ['index', 'topic-01', 'topic-02', 'topic-03', 'topic-04', 'unit-assessment']) {
  await pg.goto(`${base}${route}/${slug === 'index' ? '' : slug + '/'}`, { waitUntil: 'networkidle' });
  const d = await pg.evaluate(() => {
    const probe = (el) => ({
      tag: el.tagName,
      cls: typeof el.className === 'string' ? el.className.split(' ')[0] : '',
      client: el.clientWidth, scroll: el.scrollWidth,
      scrollable: el.getAttribute('data-scrollable'),
      tabindex: el.getAttribute('tabindex'),
      role: el.getAttribute('role'),
      label: el.getAttribute('aria-label'),
      id: el.id || null,
    });
    const scrollers = [...document.querySelectorAll('main figure, main table')]
      .filter((el) => el.scrollWidth > el.clientWidth + 1)
      .map(probe);
    const docOverflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    return { docOverflow, scrollers };
  });
  out.push({ slug, ...d });
}
await browser.close();
console.log(JSON.stringify({ base, route, viewport: '360x780', results: out }, null, 2));
const untabbable = out.flatMap((r) => r.scrollers.filter((s) => s.tabindex === null).map((s) => `${r.slug} ${s.tag}.${s.cls}#${s.id || ''}`));
console.log(`\nscrollingWithoutTabindex=${untabbable.length}${untabbable.length ? ': ' + untabbable.join(', ') : ''}`);
