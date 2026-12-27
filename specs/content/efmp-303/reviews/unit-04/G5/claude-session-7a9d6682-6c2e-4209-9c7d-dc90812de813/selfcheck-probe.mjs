// Is the "Check my answers" card that the withheld-answers note points to present on the live pages?
import { chromium } from 'playwright-core';
const out = process.argv[2];
const b = await chromium.launch();
console.log('started', new Date().toISOString());
const T = 'https://textbook.com.pk/';
for (const u of ['semester-2/efmp-303/unit-04', 'ur/semester-2/efmp-303/unit-04', 'ur/semester-1/efmp-301/unit-04']) {
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const rpc = [];
  p.on('response', async (r) => { if (r.url().includes('self_check_questions')) { let n = '?'; try { n = (await r.json()).length; } catch {} rpc.push([r.status(), n]); } });
  await p.goto(`${T}${u}/unit-assessment/`, { waitUntil: 'networkidle' }); await p.waitForTimeout(2500);
  console.log(u, JSON.stringify(await p.evaluate(() => ({
    h3: [...document.querySelectorAll('main h3')].map((h) => h.textContent.trim()),
    slot: document.querySelectorAll('.aq-selfcheck-slot').length, cards: document.querySelectorAll('.aq-card').length,
    selfCheck: document.querySelectorAll('[data-testid=self-check]').length,
    noteMentionsCheck: /Check my answers|میرے جواب جانچیں/.test(document.querySelector('main').innerText),
  }))), 'rpc[status,rows]', JSON.stringify(rpc));
  await p.close();
}
const m = await b.newPage({ viewport: { width: 360, height: 780 } });
await m.goto(`${T}ur/semester-2/efmp-303/unit-04/topic-02/`, { waitUntil: 'networkidle' });
const f = m.locator('main figure').first(); await f.scrollIntoViewIfNeeded(); await m.waitForTimeout(3000);
console.log('fig-U4-7 at 360px', JSON.stringify(await f.evaluate((e) => [...e.querySelectorAll('img')].map((i) => [i.getAttribute('src'), i.complete, i.naturalWidth]))));
await f.screenshot({ path: `${out}/figure360-topic-02-1-retry.png` });
await b.close(); console.log('finished', new Date().toISOString());
