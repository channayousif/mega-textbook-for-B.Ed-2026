// Supplementary probe on the production build, beside scripts/render-inspect.mjs: figure close-ups at
// desktop and 360px, A4-width print images with lazy figures loaded, glossary text, question badges.
import { chromium } from 'playwright-core';
import { loadLazyImages } from '../../../../../../../scripts/render-inspect.mjs';
const out = process.argv[2];
const base = 'https://textbook.com.pk/ur/semester-2/efmp-303/unit-04/';
const pages = ['', 'topic-01', 'topic-02', 'unit-assessment', 'unit-teacher-notes'];
const b = await chromium.launch();
console.log('started', new Date().toISOString(), 'chromium', b.version());
const shots = async (p, prefix) => {
  const n = await p.locator('main figure').count();
  for (let i = 0; i < n; i++) await p.locator('main figure').nth(i).screenshot({ path: `${out}/${prefix}-${i + 1}.png` });
};
for (const slug of pages) {
  const name = slug || 'index', url = base + (slug ? slug + '/' : '');
  const d = await b.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1.5 });
  let p = await d.newPage(); const r = await p.goto(url, { waitUntil: 'networkidle' });
  await loadLazyImages(p);
  console.log(`-- ${name} ${url} HTTP ${r.status()}`);
  console.log('   ' + JSON.stringify(await p.evaluate(() => ({
    lang: document.documentElement.lang, dir: document.documentElement.dir,
    font: getComputedStyle(document.querySelector('main p')).fontFamily.slice(0, 80),
    abbr: [...document.querySelectorAll('main abbr')].map((a) => ({ text: a.textContent, title: a.title.slice(0, 160), sentence: a.closest('p')?.textContent.slice(0, 90) })),
  }))));
  if (slug === 'unit-assessment') {
    console.log('   badge geometry ' + JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('.self-check--inline .self-check__list > li, .aq-list--rrq .aq-card, .aq-list--erq .aq-card')].map((li) => {
      const cs = getComputedStyle(li), be = getComputedStyle(li, '::before'), box = li.getBoundingClientRect();
      const range = document.createRange(); range.selectNodeContents(li.querySelector('legend') ?? li);
      const line = range.getClientRects()[0];
      const right = box.right - parseFloat(cs.borderRightWidth) - parseFloat(be.right), left = right - parseFloat(be.width);
      return { kind: li.className || 'mcq', padL: cs.paddingLeft, padR: cs.paddingRight, badge: [Math.round(left), Math.round(right)], textRight: Math.round(line.right) };
    }))));
    const cards = p.locator('.aq-list--rrq .aq-card, .aq-list--erq .aq-card');
    for (const i of [0, 3, 10, 14]) if (i < await cards.count()) await cards.nth(i).screenshot({ path: `${out}/card-${i + 1}.png` });
  }
  await shots(p, `figure-${name}`);
  await d.close();
  const m = await b.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  p = await m.newPage(); await p.goto(url, { waitUntil: 'networkidle' }); await loadLazyImages(p);
  await shots(p, `figure360-${name}`);
  await m.close();
  const a = await b.newContext({ viewport: { width: 794, height: 1123 } });
  p = await a.newPage(); await p.goto(url, { waitUntil: 'networkidle' }); await loadLazyImages(p);
  await p.emulateMedia({ media: 'print' }); await p.waitForTimeout(300);
  console.log('   print ' + JSON.stringify(await p.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    imgs: [...document.querySelectorAll('main img')].filter((i) => i.getBoundingClientRect().width > 0).map((i) => { const q = i.getBoundingClientRect(); return [i.getAttribute('src').split('/').pop(), Math.round(q.left), Math.round(q.right), i.naturalWidth]; }),
    tables: [...document.querySelectorAll('main table')].map((t) => [t.clientWidth, t.scrollWidth]),
  }))));
  await p.screenshot({ path: `${out}/print-${name}.png`, fullPage: true });
  await a.close();
}
await b.close(); console.log('finished', new Date().toISOString());
