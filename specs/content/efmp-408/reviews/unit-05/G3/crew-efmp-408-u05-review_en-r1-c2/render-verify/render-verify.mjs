// Targeted follow-up to render-inspect for EFMP-408 Unit 5 (G3 review, cycle 2).
// 1. Scroll each lazy figure into view on production and confirm it decodes; screenshot it.
// 2. Find the elements that spill past 360px on unit-assessment and screenshot that region.
// 3. Re-measure print figures after forcing lazy images to load.
// Usage: node .crew/render-verify.mjs <outdir>
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
const base = 'https://textbook.com.pk/semester-4/efmp-408/unit-05';
const log = [];
const say = (s) => { log.push(s); console.log(s); };
const browser = await chromium.launch();
say(`### render-verify EFMP-408 Unit 5  host=${base}  browser=chromium ${browser.version()}  started=${new Date().toISOString()}`);

// 1. desktop figures
let ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
let pg = await ctx.newPage();
for (const slug of ['topic-01', 'topic-02', 'topic-03']) {
  await pg.goto(`${base}/${slug}`, { waitUntil: 'networkidle' });
  const figs = await pg.$$('main figure');
  let n = 0;
  for (const f of figs) {
    n++;
    await f.scrollIntoViewIfNeeded();
    await pg.waitForTimeout(800);
    const info = await f.evaluate((el) => {
      const img = [...el.querySelectorAll('img')].find((i) => i.getBoundingClientRect().width > 0);
      return img ? { src: img.getAttribute('src'), w: img.naturalWidth, h: img.naturalHeight, complete: img.complete,
        caption: (el.querySelector('figcaption')?.textContent || '').trim().slice(0, 80) } : null;
    });
    const file = `desktop-${slug}-figure-${n}.png`;
    await f.screenshot({ path: path.join(out, file) });
    say(`desktop ${slug} figure ${n}: ${JSON.stringify(info)} -> ${file}`);
  }
}
await ctx.close();

// 2. narrow overflow on unit-assessment
ctx = await browser.newContext({ viewport: { width: 360, height: 780 } });
pg = await ctx.newPage();
await pg.goto(`${base}/unit-assessment`, { waitUntil: 'networkidle' });
const spill = await pg.evaluate(() => {
  const vw = document.documentElement.clientWidth;
  const res = [];
  for (const el of document.querySelectorAll('main *')) {
    const r = el.getBoundingClientRect();
    if (r.right > vw + 1 && r.width > 0) {
      res.push({ tag: el.tagName.toLowerCase(), cls: (el.className || '').toString().slice(0, 40), right: Math.round(r.right), width: Math.round(r.width),
        text: (el.textContent || '').trim().slice(0, 60) });
    }
  }
  return { vw, docScroll: document.documentElement.scrollWidth, items: res.slice(0, 15) };
});
say(`narrow360 unit-assessment: viewport=${spill.vw} doc.scrollWidth=${spill.docScroll}`);
for (const s of spill.items) say(`   spill ${s.tag}.${s.cls} right=${s.right} width=${s.width} "${s.text}"`);
const tbl = await pg.$('main table');
if (tbl) {
  await tbl.scrollIntoViewIfNeeded();
  const t = await tbl.evaluate((el) => {
    const r = el.getBoundingClientRect();
    return { left: Math.round(r.left), right: Math.round(r.right), client: el.clientWidth, scroll: el.scrollWidth,
      display: getComputedStyle(el).display, overflowX: getComputedStyle(el).overflowX,
      li: !!el.closest('li'), tabindex: el.getAttribute('tabindex'), role: el.getAttribute('role') };
  });
  say(`   ERQ5 table: ${JSON.stringify(t)}`);
  await pg.screenshot({ path: path.join(out, 'narrow360-unit-assessment-erq5-table.png') });
  say('   -> narrow360-unit-assessment-erq5-table.png');
}
await ctx.close();

// 3. print with lazy images forced
ctx = await browser.newContext({ viewport: { width: 794, height: 1123 } });
pg = await ctx.newPage();
for (const slug of ['topic-01', 'topic-03']) {
  await pg.goto(`${base}/${slug}`, { waitUntil: 'networkidle' });
  await pg.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; }));
  await pg.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } });
  await pg.waitForLoadState('networkidle');
  await pg.emulateMedia({ media: 'print' });
  const figs = await pg.evaluate(() => [...document.querySelectorAll('main figure img')]
    .filter((i) => i.getBoundingClientRect().width > 0)
    .map((i) => ({ src: i.getAttribute('src'), w: Math.round(i.getBoundingClientRect().width), right: Math.round(i.getBoundingClientRect().right), natural: i.naturalWidth })));
  say(`print ${slug}: ${JSON.stringify(figs)}`);
  const file = `print-${slug}.png`;
  await pg.screenshot({ path: path.join(out, file), fullPage: true });
  say(`   -> ${file}`);
}
await browser.close();
say(`### finished ${new Date().toISOString()}`);
fs.writeFileSync(path.join(out, 'render-verify.log'), log.join('\n') + '\n');
