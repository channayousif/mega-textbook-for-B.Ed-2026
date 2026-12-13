// G3 run003: production-render close-ups of the two carried figure findings
// (run001 finding 3: fig-U12-3 fifth-row text overprint; finding 6: fig-U12-1
// dashed guidance-counseling link and its label). Inspects the CI-built live
// site; serves nothing itself.
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';

const BASE = 'https://textbook.com.pk';
const OUT = 'specs/content/efmp-301/reviews/unit-12/G3/renders-claude-crew-run003';
mkdirSync(OUT, { recursive: true });

const SHOTS = [
  { name: 'fig-U12-3-fifthrow', page: '/semester-1/efmp-301/unit-12/topic-02/', fig: 'fig-U12-3', clip: 'fifthrow' },
  { name: 'fig-U12-1-dashlink', page: '/semester-1/efmp-301/unit-12/topic-01/', fig: 'fig-U12-1', clip: 'dashlink' },
  { name: 'fig-U12-3-full', page: '/semester-1/efmp-301/unit-12/topic-02/', fig: 'fig-U12-3', clip: 'full' },
  { name: 'fig-U12-1-full', page: '/semester-1/efmp-301/unit-12/topic-01/', fig: 'fig-U12-1', clip: 'full' },
];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
const pg = await ctx.newPage();
const report = { base: BASE, generated: new Date().toISOString(), shots: [] };

async function geometry(figId) {
  return pg.evaluate((id) => {
    const img = document.querySelector(`img[alt][src*="${id}.svg"]`)
      || [...document.querySelectorAll('img')].find((i) => (i.getAttribute('src') || '').includes(id));
    if (!img) return null;
    const r = img.getBoundingClientRect();
    const src = img.getAttribute('src');
    return { src, alt: img.getAttribute('alt'), rect: { x: r.x, y: r.y, w: r.width, h: r.height } };
  }, figId);
}

for (const s of SHOTS) {
  await pg.goto(BASE + s.page, { waitUntil: 'networkidle' });
  const g = await geometry(s.fig);
  const el = await pg.$(`img[src*="${s.fig}.svg"]`);
  let path = null;
  if (el) {
    path = `${OUT}/${s.name}.png`;
    if (s.clip === 'full') {
      await el.screenshot({ path });
    } else {
      const box = await el.boundingBox();
      const clip = s.clip === 'fifthrow'
        ? { x: 0, y: box.height * 0.66, width: box.width, height: box.height * 0.34 }
        : { x: 0, y: box.height * 0.35, width: box.width, height: box.height * 0.55 };
      await el.screenshot({ path, clip });
    }
  }
  report.shots.push({ name: s.name, fig: s.fig, page: s.page, geometry: g, path });
  console.log(`${s.name}: geom=${JSON.stringify(g)} path=${path}`);
}

// Measured text geometry of the two SVGs, read from the rendered <img> is not
// possible (rasterised); instead fetch the SVG text and measure its own DOM.
for (const id of ['fig-U12-3', 'fig-U12-1']) {
  const svg = await pg.evaluate(async (sid) => {
    const img = [...document.querySelectorAll('img')].find((i) => (i.getAttribute('src') || '').includes(sid + '.svg'));
    if (!img) return null;
    const res = await fetch(img.getAttribute('src'));
    return res.ok ? await res.text() : null;
  }, id);
  if (svg) {
    const rows = await pg.evaluate(async (text) => {
      const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
      const out = [];
      for (const t of doc.querySelectorAll('text')) {
        const b = t.getBBox();
        out.push({ text: t.textContent.trim().slice(0, 42), x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1) });
      }
      const vb = doc.querySelector('svg').getAttribute('viewBox');
      return { viewBox: vb, texts: out };
    }, svg);
    report[id] = rows;
    console.log(`${id}: viewBox=${rows.viewBox} texts=${rows.texts.length}`);
  }
}

writeFileSync(`${OUT}/figure-repair-shots.json`, JSON.stringify(report, null, 2));
await browser.close();
console.log('figure-repair-shots complete');
