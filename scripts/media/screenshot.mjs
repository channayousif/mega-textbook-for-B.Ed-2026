#!/usr/bin/env node
// teaser@5 (D-2026-0113): page screenshots for circle-layout shots, taken in the davinci workspace
// Chrome over its DevTools port (media tunnel, 127.0.0.1:18802). A fresh browser context is opened for
// every shot: signed out, no cookies, so no account, avatar or tab of the owner's profile can appear,
// and only the page is captured (never the browser window). See scripts/media/screenshot-policy.mjs.
//
//   screenshot.mjs <script-id> [--dir <out>] [--cdp http://127.0.0.1:18802] [--only N]
//
// Writes <dir>/pip-<n>.png for every shot with layout "pip" (default dir: ~/studio-media/teasers/<id>/shots).
import { mkdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { showProblems } from './screenshot-policy.mjs';

export const VIEWPORT = { width: 540, height: 960 };
export const DEFAULT_CDP = 'http://127.0.0.1:18802';

/** A minimal CDP client. Playwright's connectOverCDP hangs against the davinci workspace Chrome
 *  (it attaches to every open tab), so this talks to the browser target directly. */
async function connect(cdp) {
  const v = await (await fetch(`${cdp}/json/version`)).json();
  const ws = new WebSocket(v.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.addEventListener('open', res, { once: true }); ws.addEventListener('error', () => rej(new Error('could not open the DevTools websocket')), { once: true }); });
  let id = 0;
  const waiting = new Map();
  const listeners = [];
  ws.addEventListener('message', (m) => {
    const d = JSON.parse(String(m.data));
    if (d.id && waiting.has(d.id)) { const w = waiting.get(d.id); waiting.delete(d.id); d.error ? w.rej(new Error(`${d.error.message}`)) : w.res(d.result); }
    else listeners.forEach((l) => l(d));
  });
  const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
    const n = ++id;
    waiting.set(n, { res, rej });
    ws.send(JSON.stringify({ id: n, method, params, ...(sessionId ? { sessionId } : {}) }));
    setTimeout(() => { if (waiting.delete(n)) rej(new Error(`${method} timed out`)); }, 60000);
  });
  const waitEvent = (pred, ms) => new Promise((res, rej) => {
    const t = setTimeout(() => rej(new Error('timed out waiting for the page')), ms);
    listeners.push((d) => { if (pred(d)) { clearTimeout(t); res(d); } });
  });
  return { send, waitEvent, close: () => ws.close() };
}

/** Take one screenshot; returns the PNG path. `show` is a script shot's `show` object. */
export async function shoot(show, out, { cdp = DEFAULT_CDP, locale = 'ur' } = {}) {
  const problems = showProblems(show);
  if (problems.length) throw new Error(`screenshot refused: ${problems.join('; ')}`);
  const c = await connect(cdp);
  let contextId;
  let targetId;
  try {
    // A new browser context has no cookies or storage: signed out, no account or avatar.
    ({ browserContextId: contextId } = await c.send('Target.createBrowserContext', { disposeOnDetach: true }));
    ({ targetId } = await c.send('Target.createTarget', { url: 'about:blank', browserContextId: contextId, width: VIEWPORT.width, height: VIEWPORT.height }));
    const { sessionId } = await c.send('Target.attachToTarget', { targetId, flatten: true });
    const S = (m, p) => c.send(m, p, sessionId);
    await S('Page.enable');
    await S('Page.setLifecycleEventsEnabled', { enabled: true });
    await S('Emulation.setDeviceMetricsOverride', { width: VIEWPORT.width, height: VIEWPORT.height, deviceScaleFactor: 2, mobile: true });
    await S('Emulation.setLocaleOverride', { locale: locale === 'ur' ? 'ur-PK' : 'en-GB' }).catch(() => {});
    const idle = c.waitEvent((d) => d.sessionId === sessionId && d.method === 'Page.lifecycleEvent' && d.params.name === 'networkIdle', 60000);
    await S('Page.navigate', { url: show.url });
    await idle;
    const ev = (expression) => S('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }).then((r) => r.result.value);
    await ev('document.fonts ? document.fonts.ready.then(() => 1) : 1');
    await ev(`(() => { const s = document.createElement('style'); s.textContent = '[class*="cookie" i],[id*="cookie" i],[class*="announcementBar"]{display:none!important}'; document.head.appendChild(s); return 1; })()`);
    let clip;
    if (show.selector) {
      // Figures mount lazily as the page scrolls: scroll in steps until the selector appears and any
      // image inside it has finished loading (a half-loaded SVG measures a fraction of its height). Only visible images count: a figure
      // also carries a hidden dark-theme image that never loads.
      const measure = `(() => { const e = document.querySelector(${JSON.stringify(show.selector)}); if (!e) { scrollBy(0, innerHeight * 0.8); return null; } e.scrollIntoView({ block: 'center' }); const imgs = e.tagName === 'IMG' ? [e] : [...e.querySelectorAll('img')]; if (imgs.filter((m) => m.getClientRects().length).some((m) => !m.complete || m.naturalWidth === 0)) return null; const r = e.getBoundingClientRect(); return r.height < 40 ? null : { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height }; })()`;
      let box = null;
      for (let i = 0; i < 30 && !box; i++) {
        box = await ev(measure);
        if (!box) await new Promise((r) => setTimeout(r, 500));
      }
      // A wide figure (a 780 px diagram, a wide table) overflows the phone-width layout and is cut off by its
      // container. Re-lay the page out at a width that holds it and measure again; the Short frames the picture.
      if (box && box.width > VIEWPORT.width - 8) {
        const W = Math.min(1400, Math.ceil(box.width / 0.85));
        await S('Emulation.setDeviceMetricsOverride', { width: W, height: VIEWPORT.height, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 800));
        box = await ev(measure) ?? box;
      }
      if (box) await new Promise((r) => setTimeout(r, 600));
      if (!box || box.width < 10 || box.height < 10) throw new Error(`selector ${show.selector} not found on ${show.url}`);
      clip = { ...box, scale: 1 };
    } else if (show.crop) clip = { x: show.crop.x, y: show.crop.y, width: show.crop.w, height: show.crop.h, scale: 1 };
    const { data } = await S('Page.captureScreenshot', { format: 'png', captureBeyondViewport: Boolean(clip), ...(clip ? { clip } : {}) });
    writeFileSync(out, Buffer.from(data, 'base64'));
  } finally {
    // Closing the target and disposing the context leaves the owner's profile untouched.
    if (targetId) await c.send('Target.closeTarget', { targetId }).catch(() => {});
    if (contextId) await c.send('Target.disposeBrowserContext', { browserContextId: contextId }).catch(() => {});
    c.close();
  }
  return out;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2);
  const take = (flag, d) => { const i = argv.indexOf(flag); return i >= 0 ? argv.splice(i, 2)[1] : d; };
  const cdp = take('--cdp', DEFAULT_CDP);
  const only = take('--only', null);
  const id = argv[0];
  const dir = resolve(take('--dir', join(homedir(), 'studio-media', 'teasers', id ?? 'x', 'shots')));
  if (!id) { console.error('usage: screenshot.mjs <script-id> [--dir out] [--cdp url] [--only N]'); process.exit(2); }
  const { loadScript } = await import('../notebook-studio/teaser.mjs');
  const script = loadScript(id);
  mkdirSync(dir, { recursive: true });
  const todo = script.shots.filter((s) => s.layout === 'pip' && (!only || s.n === Number(only)));
  if (!todo.length) { console.log('no pip shots'); process.exit(0); }
  for (const s of todo) {
    const out = join(dir, `pip-${s.n}.png`);
    try { await shoot(s.show, out, { cdp, locale: 'ur' }); console.log(`shot ${s.n}: ${out}`); }
    catch (e) { console.error(`shot ${s.n}: ${e.message}`); process.exitCode = 1; }
  }
}
