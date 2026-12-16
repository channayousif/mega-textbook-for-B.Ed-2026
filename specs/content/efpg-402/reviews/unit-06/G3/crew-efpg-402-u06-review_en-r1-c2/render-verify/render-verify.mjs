#!/usr/bin/env node
// G3 cycle-2 focused render checks for EFPG-402 Unit 6 against the production site.
// Element screenshots of the figures a finding cites, a 360px crop of one figure,
// and A4 print-media captures of two topic pages. Read-only: it only loads pages.
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = dirname(fileURLToPath(import.meta.url));
const base = 'https://textbook.com.pk/semester-4/efpg-402/unit-06';
const log = [];
const say = (s) => { log.push(s); console.log(s); };
mkdirSync(out, { recursive: true });

const shots = [
  { page: 'topic-05', fig: 'fig-U6-10' },
  { page: 'topic-04', fig: 'fig-U6-8' },
  { page: 'topic-02', fig: 'fig-U6-3' },
  { page: 'topic-03', fig: 'fig-U6-6' },
  { page: 'topic-01', fig: 'fig-U6-2' },
];

const browser = await chromium.launch();
say(`### render-verify ${new Date().toISOString()} browser chromium ${browser.version()}`);

async function figShot(ctx, tag, { page, fig }) {
  const pg = await ctx.newPage();
  await pg.goto(`${base}/${page}`, { waitUntil: 'networkidle' });
  const img = pg.locator(`img[src$="/${fig}.svg"]`).first();
  await img.scrollIntoViewIfNeeded();
  await pg.waitForFunction((s) => { const i = document.querySelector(`img[src$="${s}"]`); return i && i.complete && i.naturalWidth > 0; }, `/${fig}.svg`, { timeout: 20000 });
  const box = await img.boundingBox();
  const file = `${tag}-${page}-${fig}.png`;
  await img.screenshot({ path: join(out, file) });
  say(`${tag} ${page} ${fig}: box=${Math.round(box.width)}x${Math.round(box.height)} -> ${file}`);
  await pg.close();
}

let ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1.5 });
for (const s of shots) await figShot(ctx, 'desktop', s);
await ctx.close();

ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await figShot(ctx, 'narrow360', shots[0]);
await ctx.close();

ctx = await browser.newContext({ viewport: { width: 794, height: 1123 } });
for (const page of ['topic-03', 'topic-05']) {
  const pg = await ctx.newPage();
  await pg.goto(`${base}/${page}`, { waitUntil: 'networkidle' });
  await pg.evaluate(async () => { for (const i of document.querySelectorAll('img')) { i.loading = 'eager'; } window.scrollTo(0, document.body.scrollHeight); await new Promise((r) => setTimeout(r, 1500)); window.scrollTo(0, 0); });
  await pg.emulateMedia({ media: 'print' });
  const file = `print-a4-${page}.png`;
  await pg.screenshot({ path: join(out, file), fullPage: true });
  const clipped = await pg.evaluate(() => [...document.querySelectorAll('article img, article table')].filter((e) => e.getBoundingClientRect().right > 794).length);
  say(`print A4(794px) ${page}: elements past right edge=${clipped} -> ${file}`);
  await pg.close();
}
await ctx.close();
await browser.close();
writeFileSync(join(out, 'render-verify.log'), log.join('\n') + '\n');
