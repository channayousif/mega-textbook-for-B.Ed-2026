// Supplementary probe on the production build: A4 print images with lazy figures loaded,
// Urdu figure close-ups (desktop and 360px), glossary text and direction facts.
import { chromium } from 'playwright-core';
import { loadLazyImages } from '../../../../../../../scripts/render-inspect.mjs';
const out = process.argv[2];
const base = 'https://textbook.com.pk/ur/semester-3/gicp-400/unit-04/';
const pages = ['', 'topic-01', 'topic-02', 'topic-03', 'unit-assessment'];
const b = await chromium.launch();
console.log('started', new Date().toISOString(), 'chromium', b.version());
const run = async (slug) => {
  const name = slug || 'index', url = base + (slug ? slug + '/' : '');
  const lines = [`-- ${name} ${url}`];
  const d = await b.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1.5 });
  let p = await d.newPage(); let r = await p.goto(url, { waitUntil: 'networkidle' });
  await loadLazyImages(p);
  lines.push(`   HTTP ${r.status()} ` + JSON.stringify(await p.evaluate(() => ({
    lang: document.documentElement.lang, dir: document.documentElement.dir,
    font: getComputedStyle(document.querySelector('main p')).fontFamily.slice(0, 80),
    abbr: [...document.querySelectorAll('main abbr')].map((a) => ({ text: a.textContent, dir: getComputedStyle(a).direction, sentence: a.closest('p')?.textContent.slice(0, 90) })),
  }))));
  if (slug === 'unit-assessment') {
    const measure = () => [...document.querySelectorAll('.self-check--inline .self-check__list > li, .aq-list--rrq .aq-card, .aq-list--erq .aq-card')].map((li) => {
      const cs = getComputedStyle(li), be = getComputedStyle(li, '::before'), box = li.getBoundingClientRect();
      const range = document.createRange(); range.selectNodeContents(li.querySelector('legend') ?? li);
      const line = range.getClientRects()[0];
      const right = box.right - parseFloat(cs.borderRightWidth) - parseFloat(be.right), left = right - parseFloat(be.width);
      return { kind: li.className || 'mcq', padL: cs.paddingLeft, padR: cs.paddingRight, badge: [Math.round(left), Math.round(right)], textRight: Math.round(line.right), hiddenPx: Math.round(Math.max(0, line.right - left)) };
    });
    lines.push('   badge overlap UR ' + JSON.stringify(await p.evaluate(measure)));
    const e = await d.newPage(); await e.goto(url.replace('/ur/', '/'), { waitUntil: 'networkidle' });
    lines.push('   EN paddings ' + JSON.stringify(await e.evaluate(() => [...document.querySelectorAll('.aq-card, .self-check--inline li')].slice(0, 3).map((l) => [getComputedStyle(l).paddingLeft, getComputedStyle(l).paddingRight]))));
    lines.push('   RTL rules in live CSS ' + JSON.stringify(await p.evaluate(() => [...document.styleSheets].flatMap((s) => { try { return [...s.cssRules]; } catch { return []; } }).map((r) => r.cssText).filter((t) => /aq-card|self-check__list > li/.test(t) && /padding/.test(t)).map((t) => t.slice(0, 220)))));
  }
  const n = await p.locator('main figure').count();
  for (let i = 0; i < n; i++) await p.locator('main figure').nth(i).screenshot({ path: `${out}/figure-${name}-${i + 1}.png` });
  await d.close();
  const m = await b.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  p = await m.newPage(); await p.goto(url, { waitUntil: 'networkidle' }); await loadLazyImages(p);
  for (let i = 0; i < n; i++) await p.locator('main figure').nth(i).screenshot({ path: `${out}/figure360-${name}-${i + 1}.png` });
  await m.close();
  const a = await b.newContext({ viewport: { width: 794, height: 1123 } });
  p = await a.newPage(); await p.goto(url, { waitUntil: 'networkidle' }); await loadLazyImages(p);
  await p.emulateMedia({ media: 'print' }); await p.waitForTimeout(300);
  lines.push('   print ' + JSON.stringify(await p.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    imgs: [...document.querySelectorAll('main img')].filter((i) => i.getBoundingClientRect().width > 0).map((i) => { const q = i.getBoundingClientRect(); return [i.getAttribute('src').split('/').pop(), Math.round(q.width), Math.round(q.left), Math.round(q.right), i.naturalWidth]; }),
    tables: [...document.querySelectorAll('main table')].map((t) => [t.clientWidth, t.scrollWidth]),
  }))));
  await p.screenshot({ path: `${out}/print-${name}.png`, fullPage: true });
  await a.close();
  console.log(lines.join('\n'));
};
for (const s of pages) await run(s);
await b.close(); console.log('finished', new Date().toISOString());
