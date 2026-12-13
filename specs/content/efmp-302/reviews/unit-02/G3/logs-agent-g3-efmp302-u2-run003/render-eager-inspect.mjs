#!/usr/bin/env node
/**
 * render-review for EFMP-302 Unit 2, G3 run003.
 *
 * WHY A SECOND DRIVER. `scripts/render-inspect.mjs` exits 1 on this unit for two
 * "visible image did not load" defects (fig-U2-2.svg, fig-U2-4.svg). Measured, both
 * are a tool artifact: the images sit below the fold with `loading="lazy"`, so at
 * `networkidle` Chromium has not fetched them and `naturalWidth` is legitimately 0.
 * The script's section A does not scroll, so it reads a lazy-load state as a broken
 * image. The assets are served (its own `notServed` check reports 0) and both load
 * once scrolled into view.
 *
 * This driver does the same inspection after forcing every figure image eager and
 * scrolling each into view, so `naturalWidth` is the real intrinsic size. It also
 * emits the print-media measurements. It is a review artifact, not a gate.
 */
import { chromium } from 'playwright-core';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const base = process.argv[2] || 'https://textbook.com.pk';
const outDir = process.argv[3];
const unit = process.argv[4] || '';
const pages = ['', 'topic-01', 'topic-02', 'topic-03', 'topic-04', 'unit-assessment', 'unit-teacher-notes'];
mkdirSync(outDir, { recursive: true });

const lines = [];
const say = (s) => { lines.push(s); console.log(s); };
const defects = [];
const defect = (page, msg) => { defects.push(`${page}: ${msg}`); say(`   DEFECT ${msg}`); };

const browser = await chromium.launch();
say(`### render-eager-inspect  EFMP-302 Unit 2 (G3 run003)`);
say(`### base: ${base}   browser: chromium ${browser.version()}`);
say(`### started: ${new Date().toISOString()}`);
say(`### method: every .figure img forced loading=eager and scrolled into view, then naturalWidth measured;`);
say(`###         this removes the lazy-load false positive that makes scripts/render-inspect.mjs exit 1 here.`);

/* A. desktop 1280x900 */
say('\n===== A. DESKTOP 1280x900 (eager) =====');
let ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
let pg = await ctx.newPage();
for (const slug of pages) {
  const name = slug || 'index';
  const res = await pg.goto(`${base}/semester-1/efmp-302/unit-02/${slug}/`, { waitUntil: 'networkidle' });
  if (!res?.ok()) { defect(name, `page did not load (HTTP ${res?.status()})`); continue; }
  await pg.evaluate(async () => {
    for (const i of document.querySelectorAll('.figure img')) {
      i.loading = 'eager';
      i.scrollIntoView({ block: 'center' });
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await pg.waitForTimeout(2500);
  const d = await pg.evaluate(() => {
    const hs = [...document.querySelectorAll('main h1,main h2,main h3,main h4')].map((h) => ({ level: +h.tagName[1], text: h.textContent.trim().slice(0, 60) }));
    // Unit content only: the platform chrome carries its own images (brand marks, the
    // theme's 404 mark) that are not this unit's content and are outside a G3 review's scope.
    const imgs = [...document.querySelectorAll('.theme-doc-markdown img')].map((i) => ({ src: i.getAttribute('src'), alt: i.getAttribute('alt'), w: i.naturalWidth, h: i.naturalHeight, shown: i.getBoundingClientRect().width > 0 }));
    const bare = [...document.querySelectorAll('.theme-doc-markdown a')].filter((a) => /^https?:\/\//.test(a.textContent.trim())).map((a) => a.textContent.trim().slice(0, 50));
    const vague = [...document.querySelectorAll('.theme-doc-markdown a')].filter((a) => /^(here|link|click here|read more|this)$/i.test(a.textContent.trim())).map((a) => a.textContent.trim());
    return { hs, imgs, bare, vague, overflow: document.documentElement.scrollWidth > window.innerWidth };
  });
  const broken = d.imgs.filter((i) => i.shown && (!i.w || !i.h));
  const noalt = d.imgs.filter((i) => !i.alt || !i.alt.trim());
  const jumps = [];
  let prev = 0;
  for (const h of d.hs) { if (prev && h.level > prev + 1) jumps.push(`h${prev}->h${h.level} at "${h.text}"`); prev = h.level; }
  say(`\n-- ${name}: imgs=${d.imgs.length} visibleBroken=${broken.length} missingAlt=${noalt.length} bareUrlLinks=${d.bare.length} vagueLinks=${d.vague.length} hOverflow=${d.overflow}`);
  for (const i of d.imgs) say(`   img ${i.src} natural=${i.w}x${i.h} shown=${i.shown} alt="${(i.alt || '').slice(0, 70)}"`);
  if (jumps.length) defect(name, `skipped heading level (${jumps[0]})`); else say('   heading order: no skipped levels');
  if (broken.length) defect(name, `visible image did not load: ${broken.map((b) => b.src).join(', ')}`);
  if (noalt.length) defect(name, `image without alt text: ${noalt.map((b) => b.src).join(', ')}`);
  if (d.overflow) defect(name, 'document overflows horizontally at 1280px');
  await pg.screenshot({ path: join(outDir, `eager-desktop-${name}.png`), fullPage: true });
}
await ctx.close();

/* C. A4 print 794px */
say('\n===== C. A4 PRINT 680x960 (eager) =====');
ctx = await browser.newContext({ viewport: { width: 680, height: 960 } });
pg = await ctx.newPage();
await pg.emulateMedia({ media: 'print' });
for (const slug of pages) {
  const name = slug || 'index';
  await pg.goto(`${base}/semester-1/efmp-302/unit-02/${slug}/`, { waitUntil: 'networkidle' });
  await pg.evaluate(async () => {
    for (const i of document.querySelectorAll('.figure img')) {
      i.loading = 'eager';
      i.scrollIntoView({ block: 'center' });
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await pg.waitForTimeout(2500);
  const d = await pg.evaluate(() => {
    const clipped = [];
    for (const img of document.querySelectorAll('.figure img')) {
      const fig = img.closest('.figure'); if (!fig) continue;
      const a = img.getBoundingClientRect(), b = fig.getBoundingClientRect();
      if (a.width === 0) continue;
      if (a.right > b.right + 1 || a.left < b.left - 1) clipped.push(`${img.getAttribute('src')} ${Math.round(a.width)}px in ${Math.round(b.width)}px`);
    }
    const answers = [...document.querySelectorAll('main h2')].map((h) => h.textContent.trim()).filter((t) => /Answers|marking|key|rubric/i.test(t));
    return { clipped, answers, imgs: document.querySelectorAll('.figure img').length };
  });
  say(`\n-- ${name} @print: figureImgs=${d.imgs} clipped=${d.clipped.length} answerHeadings=${JSON.stringify(d.answers)}`);
  for (const c of d.clipped) defect(name, `figure clipped in print: ${c}`);
}
await ctx.close();
await browser.close();

say(`\n### finished: ${new Date().toISOString()}`);
say(`### defects: ${defects.length}`);
for (const d of defects) say(`###   ${d}`);
writeFileSync(join(outDir, 'render-eager-inspect.log'), `${lines.join('\n')}\n`);
process.exit(defects.length ? 1 : 0);
