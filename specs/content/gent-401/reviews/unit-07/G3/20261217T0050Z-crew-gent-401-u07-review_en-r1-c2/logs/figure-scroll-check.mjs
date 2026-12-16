// Reviewer supplement to render-inspect: scroll each lazy figure into view on the
// live site, wait for it to load, record its natural size and screenshot it.
// Usage: node .crew/figure-scroll-check.mjs <outDir>
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const out = process.argv[2];
mkdirSync(out, { recursive: true });
const base = 'https://textbook.com.pk/semester-4/gent-401/unit-07';
const pages = ['topic-01', 'topic-02'];
const browser = await chromium.launch();
console.log(`### figure-scroll-check chromium ${browser.version()} started ${new Date().toISOString()}`);
for (const vp of [{ name: 'desktop', width: 1280, height: 900 }, { name: 'narrow360', width: 360, height: 780 }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const pg = await ctx.newPage();
  for (const slug of pages) {
    await pg.goto(`${base}/${slug}/`, { waitUntil: 'networkidle' });
    const figs = await pg.locator('main figure').all();
    for (let i = 0; i < figs.length; i++) {
      const f = figs[i];
      await f.scrollIntoViewIfNeeded();
      const img = f.locator('img:visible').first();
      await img.evaluate((el) => (el.complete && el.naturalWidth) ? null : new Promise((r) => { el.addEventListener('load', r, { once: true }); el.addEventListener('error', r, { once: true }); setTimeout(r, 8000); }));
      const info = await img.evaluate((el) => ({ src: el.getAttribute('src'), w: el.naturalWidth, h: el.naturalHeight, shownW: Math.round(el.getBoundingClientRect().width), right: Math.round(el.getBoundingClientRect().right), vw: window.innerWidth, caption: el.closest('figure')?.querySelector('figcaption')?.textContent?.trim().slice(0, 120) ?? null }));
      const shot = join(out, `${vp.name}-${slug}-figure${i + 1}.png`);
      await f.screenshot({ path: shot });
      console.log(`${vp.name} ${slug} figure${i + 1} ${info.src} natural=${info.w}x${info.h} shown=${info.shownW}px right=${info.right}/${info.vw} loaded=${info.w > 0} caption="${info.caption}" -> ${shot}`);
    }
  }
  await ctx.close();
}
// A4 print emulation for the two late figures, after scrolling so lazy images load.
const ctx = await browser.newContext({ viewport: { width: 794, height: 1123 } });
const pg = await ctx.newPage();
for (const slug of pages) {
  await pg.goto(`${base}/${slug}/`, { waitUntil: 'networkidle' });
  for (const f of await pg.locator('main figure').all()) { await f.scrollIntoViewIfNeeded(); await pg.waitForTimeout(400); }
  await pg.emulateMedia({ media: 'print' });
  const r = await pg.evaluate(() => [...document.querySelectorAll('main figure img')].filter((i) => i.getBoundingClientRect().width > 0).map((i) => ({ src: i.getAttribute('src'), w: i.naturalWidth, shown: Math.round(i.getBoundingClientRect().width), right: Math.round(i.getBoundingClientRect().right) })));
  for (const x of r) console.log(`print794 ${slug} ${x.src} natural=${x.w} shown=${x.shown}px right=${x.right}/794 ${x.right <= 794 ? 'fits' : 'CLIPPED'}`);
  await pg.emulateMedia({ media: 'screen' });
}
await ctx.close();
await browser.close();
console.log(`### finished ${new Date().toISOString()}`);
