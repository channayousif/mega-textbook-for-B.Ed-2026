import { chromium } from 'playwright-core';
import { writeFileSync } from 'node:fs';
const R = 'specs/content/efmp-304/reviews/unit-03/G3/evidence-crew-efmp-304-u03-review_en-r1/renders';
const b = await chromium.launch({ args: ['--no-sandbox'] });
const out = { base: 'https://textbook.com.pk', started: new Date().toISOString() };
await Promise.all([['topic-01','topic-02','topic-03'],['topic-04','unit-assessment','index']].map(async (set) => {
  const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
  for (const t of set) {
    await p.goto(`${out.base}/semester-2/efmp-304/unit-03/${t === 'index' ? '' : t}`, { waitUntil: 'networkidle' });
    await p.evaluate(async () => { for (const i of document.querySelectorAll('main img')) { if (i.getBoundingClientRect().width > 0) { i.loading = 'eager'; i.scrollIntoView(); await new Promise(r => setTimeout(r, 250)); } } scrollTo(0, 0); });
    const r = await p.evaluate(() => { const m = document.querySelector('article') || document.querySelector('main'); const T = m.innerText; return { url: location.href, h1: m.querySelector('h1')?.innerText, asterisks: T.split('\n').filter(l => l.includes('*')).map(l => l.slice(0, 220)), nearMiss: [...m.querySelectorAll('p')].filter(x => x.innerText.includes('near-miss fallacy:')).map(x => x.innerHTML.slice(0, 260)), contentSpec: T.split('\n').filter(l => l.includes('content-spec')).map(l => l.slice(0, 160)) }; });
    await p.emulateMedia({ media: 'print' });
    r.print = await p.evaluate(() => ({ scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth, details: [...document.querySelectorAll('article details')].map(d => d.open) }));
    await p.screenshot({ path: `${R}/print794-${t}.png`, fullPage: true });
    await p.emulateMedia({ media: 'screen' });
    out[t] = r;
  }
}));
await b.close();
writeFileSync(`${R}/markup-and-print.json`, JSON.stringify(out, null, 1) + '\n');
console.log(JSON.stringify(out, null, 1));
