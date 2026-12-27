// Supplementary close-up probe on the production build, beside scripts/render-inspect.mjs:
// rendered glossary sentences, computed direction/font, a readable MCQ block and a 360px figure.
import { chromium } from 'playwright-core';
import { loadLazyImages } from '../../../../../../../scripts/render-inspect.mjs';

const out = process.argv[2];
const base = 'https://textbook.com.pk/ur/semester-2/efmp-303/unit-04/';

const browser = await chromium.launch();
console.log('started', new Date().toISOString(), 'chromium', browser.version());

const inspect = async (slug) => {
  const name = slug || 'index';
  const url = base + (slug ? `${slug}/` : '');
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  const response = await page.goto(url, { waitUntil: 'networkidle' });
  await loadLazyImages(page);
  console.log(`-- ${name} ${url} HTTP ${response.status()}`);
  console.log('   ' + JSON.stringify(await page.evaluate(() => ({
    lang: document.documentElement.lang,
    dir: document.documentElement.dir,
    font: getComputedStyle(document.querySelector('main p')).fontFamily.slice(0, 90),
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    abbr: [...document.querySelectorAll('main abbr')].map((a) => ({
      text: a.textContent,
      sentence: a.closest('p')?.textContent.slice(0, 140),
    })),
  }))));
  if (slug === 'topic-01' || slug === 'topic-02') {
    const p = page.locator('main p', { has: page.locator('abbr') }).first();
    await p.screenshot({ path: `${out}/glossary-${name}.png` });
  }
  if (slug === 'unit-assessment') {
    await page.locator('main h3').first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.screenshot({ path: `${out}/mcq-viewport.png` });
  }
  await ctx.close();
};

for (const slug of ['', 'topic-01', 'topic-02', 'unit-assessment', 'unit-teacher-notes']) await inspect(slug);

// 360px: the narrow figure that scrolls, and the assessment question area.
{
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(`${base}topic-01/`, { waitUntil: 'networkidle' });
  await loadLazyImages(page);
  await page.locator('main figure').nth(2).screenshot({ path: `${out}/narrow-topic-01-figure.png` });
  await page.goto(`${base}unit-assessment/`, { waitUntil: 'networkidle' });
  await page.locator('main h3').first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  await page.screenshot({ path: `${out}/narrow-mcq-viewport.png` });
  console.log('   narrow ' + JSON.stringify(await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  }))));
  await ctx.close();
}

// A4 print width, print media: the assessment opening.
{
  const ctx = await browser.newContext({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.goto(`${base}unit-assessment/`, { waitUntil: 'networkidle' });
  await loadLazyImages(page);
  await page.emulateMedia({ media: 'print' });
  await page.waitForTimeout(300);
  await page.locator('main').screenshot({ path: `${out}/print-assessment-top.png`, clip: { x: 0, y: 0, width: 794, height: 1100 } });
  console.log('   print overflow ' + await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth));
  await ctx.close();
}

await browser.close();
console.log('finished', new Date().toISOString());
