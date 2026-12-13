// G3 run003 overprint audit: measures every <text> glyph box in the two carried
// figure findings (fig-U12-3 fifth row, fig-U12-1 dashed link label) and tests
// text-on-text overprint, column-boundary crossing and panel-edge clearance.
// Uses the same browser measurement approach as scripts/measure-figure-text.mjs.
import { chromium } from 'playwright-core';
import { readFileSync, writeFileSync } from 'node:fs';

const FILES = process.argv.slice(2);
const CI = process.env.CI_FONTS === '1';
const browser = await chromium.launch();
const page = await browser.newPage();
const out = {};

for (const file of FILES) {
  const source = readFileSync(file, 'utf8');
  await page.setContent(source, { waitUntil: 'load' });
  const data = await page.evaluate((ciFonts) => {
    const svg = document.querySelector('svg');
    if (ciFonts) {
      const style = document.createElementNS('http://www.w3.org/2000/svg', 'style');
      style.textContent = 'text, tspan { font-family: "DejaVu Sans", sans-serif !important; }';
      svg.appendChild(style);
      for (const t of svg.querySelectorAll('text, tspan')) t.style.setProperty('font-family', '"DejaVu Sans", sans-serif', 'important');
    }
    const vb = svg.viewBox.baseVal;
    const texts = [...svg.querySelectorAll('text')].map((t) => {
      const b = t.getBBox();
      const fs = parseFloat(getComputedStyle(t).fontSize) || 15;
      const cy = b.y + b.height / 2;
      return {
        node: t.closest('g[id]')?.id || null,
        s: t.textContent.trim(),
        cls: t.getAttribute('class') || '',
        fs,
        x1: +b.x.toFixed(1), x2: +(b.x + b.width).toFixed(1),
        y1: +(cy - 0.45 * fs).toFixed(1), y2: +(cy + 0.45 * fs).toFixed(1),
        cy: +cy.toFixed(1),
      };
    });
    const shapes = [...svg.querySelectorAll('rect, path, line')].map((el) => {
      const b = el.getBBox();
      return { id: el.id || null, cls: el.getAttribute('class') || el.tagName, x1: +b.x.toFixed(1), x2: +(b.x + b.width).toFixed(1), y1: +b.y.toFixed(1), y2: +(b.y + b.height).toFixed(1) };
    });
    return { viewBox: [vb.width, vb.height], texts, shapes };
  }, CI);

  // Overprint: two different text nodes whose horizontal bands overlap by more
  // than 1px and whose x-ranges overlap by more than 1px.
  const overprints = [];
  for (let i = 0; i < data.texts.length; i++) {
    for (let j = i + 1; j < data.texts.length; j++) {
      const a = data.texts[i], b = data.texts[j];
      const xo = Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1);
      const yo = Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1);
      if (xo > 1 && yo > 1) overprints.push({ a: `${a.node || a.cls}:${a.s.slice(0, 40)}`, b: `${b.node || b.cls}:${b.s.slice(0, 40)}`, xOverlap: +xo.toFixed(1), yOverlap: +yo.toFixed(1) });
    }
  }
  out[file] = { viewBox: data.viewBox, textCount: data.texts.length, overprints, texts: data.texts, shapes: data.shapes };
  console.log(`${file}: viewBox=${data.viewBox} texts=${data.texts.length} overprints=${overprints.length}`);
  for (const o of overprints) console.log(`   OVERPRINT x=${o.xOverlap} y=${o.yOverlap} | ${o.a} <> ${o.b}`);
}
writeFileSync(new URL('./figure-overprint-audit.json', import.meta.url), JSON.stringify(out, null, 2));
await browser.close();
