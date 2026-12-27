/**
 * Gemini app producer (Feature 038, D-2026-0105): images and Task runs in gemini.google.com, driven over
 * Chrome DevTools in the davinci workspace Chromes, one per Google Pro account:
 *   gemini  -> profile 1, CDP 127.0.0.1:18802 (the same Chrome as Meta AI and nlm)
 *   gemini2 -> profile 2, CDP 127.0.0.1:18803 (davinci workspace-chrome-2, port 9223)
 *
 * Images: a new chat, optional reference images dropped on the composer, the brief typed, Send, the first
 * new large image exported through a canvas (an async blob fetch returns nothing on this page).
 * Tasks: a new chat in Task mode (Neon by default), files dropped on the composer (the "Upload files"
 * menu opens no interceptable chooser), the prompt typed, Send, polled until the answer is complete,
 * then every returned video and image fetched in chunks. Files must exist on davinci, so they are copied
 * there over ssh first. Measured in the spike (specs/studio/gemini/spike-2026-11-28.md): a 60 s lesson
 * segment in about 6 minutes; Gemini tasks have no text-to-speech.
 *
 * Only scripts/media/producers/image.mjs imports the image path (ADR-0029 point 4); the task path is
 * called by scripts/media/pack/gemini-task.mjs. Never import from a content gate (FR-018).
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromeLock } from './cdp-lock.mjs';
import { basename, join } from 'node:path';
import { randomUUID } from 'node:crypto';

export const GEMINI_HOME = 'https://gemini.google.com/app';
export const GEMINI_CDP = { gemini: process.env.GEMINI_CDP_URL || 'http://127.0.0.1:18802', gemini2: process.env.GEMINI2_CDP_URL || 'http://127.0.0.1:18803' };
export const DAVINCI = process.env.GEMINI_DAVINCI_HOST || 'davinci';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** What the page says: `signed-out`, `limited` (a usage message) or `ok`. Pure, for tests. */
export function pageState({ text = '', hasComposer = false }) {
  // A signed-out session still shows a composer, then answers "You might be signed out" (seen 2026-11-29 on profile 2).
  if (/you might be signed out|sign in to connect to google apps|can't create any for you at the moment/i.test(text)) return 'signed-out';
  if (/(sign in|log in) to (continue|use gemini)|^sign in$/im.test(text) && !hasComposer) return 'signed-out';
  if (/(reached|hit) (your|the) (daily |image |task )?limit|limit (resets|for today)|try again (later|tomorrow)|you('ve| have) used (all|your)/i.test(text)) return 'limited';
  return hasComposer ? 'ok' : 'signed-out';
}

/**
 * Whether the Chat/Task switch is where we want it. `m` is the wanted button ({ pressed }) or null when
 * it is not on the page. Returns `ok`, `pending` (click and look again) or, once `final`, `no-task-mode`.
 * A page with no switch is fine for Chat (accounts without Tasks), never for a Task. Pure, for tests.
 */
export function modeState(m, task, { final = false } = {}) {
  if (m?.pressed === 'true') return 'ok';
  if (!m && !task) return 'ok';
  return final ? (task ? 'no-task-mode' : 'ok') : 'pending';
}

/** The image prompt: one image, the aspect, the brief unchanged. */
export function imagePrompt(brief, aspect = '16:9 landscape') {
  return `Create one image, ${aspect}. ${brief.replace(/\s*\n\s*/g, ' ')}`;
}

/** Whether a task's answer text shows it has finished. Pure, for tests. */
export function taskDone(text) {
  const tail = text.slice(-600);
  return /Gemini said/.test(text) && /\bComplete\b/.test(tail) && !/Stop response|Working on it|Rendering|In progress/i.test(tail);
}

async function session(cdpUrl) {
  const list = await (await fetch(`${cdpUrl}/json/list`, { signal: AbortSignal.timeout(5000) })).json();
  let tab = list.find((t) => t.type === 'page' && t.url.startsWith(GEMINI_HOME));
  if (!tab) tab = await (await fetch(`${cdpUrl}/json/new?${GEMINI_HOME}`, { method: 'PUT' })).json();
  const host = new URL(cdpUrl).host;
  const ws = new WebSocket(tab.webSocketDebuggerUrl.replace(/\/\/[^/]+/, `//${host}`));
  let id = 0; const pending = new Map();
  ws.onmessage = (m) => { const d = JSON.parse(m.data); const p = pending.get(d.id); if (p) { pending.delete(d.id); d.error ? p.reject(new Error(d.error.message)) : p.resolve(d.result); } };
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = () => reject(new Error('CDP websocket failed')); });
  const send = (method, params = {}) => new Promise((resolve, reject) => { const i = ++id; pending.set(i, { resolve, reject }); ws.send(JSON.stringify({ id: i, method, params })); });
  const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result?.value;
  const click = async ({ x, y }) => { for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }); };
  return { send, evaluate, click, close: () => ws.close() };
}

const CENTRE = (sel) => `(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; })()`;
const BY_TEXT = (t) => `(() => { const e = [...document.querySelectorAll('button, [role=tab], [role=radio], span, div')].find((x) => x.innerText && x.innerText.trim() === ${JSON.stringify(t)} && x.offsetParent); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; })()`;
const STATE_JS = `JSON.stringify({ text: (document.querySelector('main') || document.body).innerText.slice(-4000), hasComposer: !!document.querySelector('rich-textarea') })`;
const SEND_JS = `(() => { const b = [...document.querySelectorAll('button')].find((x) => /send/i.test(x.getAttribute('aria-label') || '') && !x.disabled); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`;

/** Copy local files to davinci (where the Chrome runs) and return their remote paths. */
export function stageOnDavinci(paths, host = DAVINCI) {
  if (!paths.length) return [];
  const dir = `gemini-inbox/${randomUUID()}`;
  execFileSync('ssh', [host, 'mkdir', '-p', dir]);
  execFileSync('scp', ['-q', ...paths, `${host}:${dir}/`]);
  const home = execFileSync('ssh', [host, 'printf', '%s', '$HOME'], { encoding: 'utf8' });
  return paths.map((p) => `${home}/${dir}/${basename(p)}`);
}

/** Pick a model (Hydrogen, Neon, Carbon) from the composer's model menu. Tasks need Neon or Carbon:
 * the Hydrogen sandbox has no ffmpeg (found 2026-11-28 on profile 2, which defaulted to Hydrogen). */
async function pickModel(s, model) {
  const FIND = `(() => { const b = [...document.querySelectorAll('button')].find((x) => /^(Hydrogen|Neon|Carbon)$/.test(x.innerText.trim()) && x.offsetParent); if (!b) return null; const r = b.getBoundingClientRect(); return { name: b.innerText.trim(), x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`;
  let current = null;
  for (let w = 0; w < 15000 && !current; w += 1000) { current = await s.evaluate(FIND); if (!current) await sleep(1000); } // appears after the Task switch renders
  if (!current) throw new Error('Gemini model menu not found');
  if (current.name === model) return;
  await s.click(current);
  await sleep(1200);
  const item = await s.evaluate(`(() => { const e = [...document.querySelectorAll('[role=menuitem], [role=option], [role=menuitemradio]')].find((x) => x.innerText.includes(${JSON.stringify(model)}) && x.offsetParent); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
  if (!item) throw new Error(`Gemini model ${model} not offered on this account`);
  await s.click(item);
  await sleep(1200);
}

/** True while Gemini is still answering: a stop button is on screen. */
const BUSY_JS = `[...document.querySelectorAll('button')].some((b) => /stop/i.test(b.getAttribute('aria-label') || '') && b.offsetParent)`;

async function newChat(s, { task = false } = {}) {
  await s.send('Page.enable');
  await s.send('Page.bringToFront');
  await s.send('Page.navigate', { url: GEMINI_HOME });
  let st = { text: '', hasComposer: false };
  for (let w = 0; w < 30000 && !st.hasComposer; w += 1500) { await sleep(1500); st = JSON.parse(await s.evaluate(STATE_JS)); }
  const state = pageState(st);
  if (state !== 'ok') return state;
  const want = task ? 'Task' : 'Chat';
  // The Chat/Task switch is a segmented control that reports aria-pressed (checked on profile 1,
  // 2026-12-10). Click until the wanted mode is pressed. A Task run that stays in Chat mode has no
  // shell or Computer tool and only times out (EFMP-301 4.1 pack_make, 2026-12-08), so it fails fast.
  const MODE_JS = `(() => { const b = [...document.querySelectorAll('button')].find((x) => x.innerText.trim() === ${JSON.stringify(want)} && x.offsetParent); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, pressed: b.getAttribute('aria-pressed') }; })()`;
  let mode = 'pending';
  for (let w = 0; w < 20000; w += 1500) {
    const m = await s.evaluate(MODE_JS);
    mode = modeState(m, task);
    if (mode !== 'pending') break;
    if (m) await s.click(m);
    await sleep(1500);
  }
  if (mode === 'pending') mode = modeState(await s.evaluate(MODE_JS), task, { final: true });
  return mode;
}

async function dropFiles(s, remote) {
  if (!remote.length) return;
  const at = await s.evaluate(CENTRE('rich-textarea'));
  const data = { items: [], files: remote, dragOperationsMask: 1 };
  for (const type of ['dragEnter', 'dragOver', 'drop']) { await s.send('Input.dispatchDragEvent', { type, x: at.x, y: at.y, data }); await sleep(300); }
  await sleep(2500 + 1500 * remote.length); // uploads show as chips; give them time to finish
}

async function typeAndSend(s, text) {
  await s.click(await s.evaluate(CENTRE('rich-textarea')));
  await sleep(400);
  await s.send('Input.insertText', { text });
  await sleep(1200);
  let btn = null;
  for (let w = 0; w < 60000 && !btn; w += 2000) { btn = await s.evaluate(SEND_JS); if (!btn) await sleep(2000); } // waits for uploads
  if (!btn) throw new Error('Gemini Send button not found or never enabled');
  await s.click(btn);
}

/** Bytes of a same-origin or credentialed URL on the page, in chunks (videos run to tens of MB). */
async function fetchBytes(s, url) {
  const size = await s.evaluate(`fetch(${JSON.stringify(url)}, { credentials: 'include' }).then((r) => r.arrayBuffer()).then((b) => { window.__gx = new Uint8Array(b); return window.__gx.length; }).catch((e) => -1)`);
  if (!(size > 0)) throw new Error(`fetch failed for ${url.slice(0, 80)}`);
  const parts = [];
  for (let off = 0; off < size; off += 3e6) {
    const b64 = await s.evaluate(`(() => { const a = window.__gx.subarray(${off}, ${off + 3e6}); let t = ''; for (let i = 0; i < a.length; i += 32768) t += String.fromCharCode.apply(null, a.subarray(i, i + 32768)); return btoa(t); })()`);
    parts.push(Buffer.from(b64, 'base64'));
  }
  await s.evaluate('delete window.__gx');
  return Buffer.concat(parts);
}

/** The first new image in Gemini's answer. An uploaded reference also shows in the chat, inside the user's own message. */
export const ANSWER_IMG = (before) => `[...document.querySelectorAll('main img')].find((x) => x.naturalWidth >= 400 && x.complete && !x.closest('user-query, rich-textarea') && !${JSON.stringify([...before])}.includes(x.src))`;

/** True when two images are the same picture, at any size: a small grey copy of each is compared. */
export async function sameImage(a, b) {
  const { default: sharp } = await import('sharp');
  const [x, y] = await Promise.all([a, b].map((f) => sharp(f).greyscale().resize(32, 32, { fit: 'fill' }).raw().toBuffer()));
  return x.reduce((n, v, i) => n + Math.abs(v - y[i]), 0) / x.length < 3;
}

/** One image. `refs` are local reference images (cast sheets) dropped with the prompt. */
export async function geminiImage({ brief, png, aspect = '16:9 landscape', refs = [], name = 'gemini', errors, waitMs = 4 * 60e3 }) {
  const { QuotaError, UnavailableError } = errors;
  const cdpUrl = GEMINI_CDP[name];
  const release = chromeLock(cdpUrl);
  let s;
  try {
    try { s = await session(cdpUrl); } catch (e) { throw new UnavailableError(name, `Gemini Chrome unreachable at ${cdpUrl}: ${e.message}`); }
    const state = await newChat(s);
    if (state === 'signed-out') throw new UnavailableError(name, 'Gemini is not signed in in this Chrome profile');
    if (state === 'limited') throw new QuotaError(name, 'Gemini usage limit reached');
    const before = new Set(await s.evaluate('[...document.images].map((i) => i.src)'));
    await dropFiles(s, stageOnDavinci(refs));
    await typeAndSend(s, imagePrompt(brief, aspect) + (refs.length ? ' Keep the character exactly as in the attached reference image(s), but make a new picture of the scene described; never return the attached image.' : ''));
    const t0 = Date.now(); let found = null;
    while (Date.now() - t0 < waitMs && !found) {
      await sleep(5000);
      const st = pageState(JSON.parse(await s.evaluate(STATE_JS)));
      if (st === 'limited') throw new QuotaError(name, 'Gemini image limit reached');
      if (st === 'signed-out') throw new UnavailableError(name, 'Gemini is signed out in this Chrome profile (sign in on the davinci desktop)');
      found = await s.evaluate(`(() => { const i = ${ANSWER_IMG(before)}; return i ? { w: i.naturalWidth, h: i.naturalHeight } : null; })()`);
    }
    if (!found) throw new Error(`Gemini made no image within ${Math.round(waitMs / 1000)} s`);
    const dataUrl = await s.evaluate(`(() => { const i = ${ANSWER_IMG(before)}; const c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/png'); })()`);
    const bytes = Buffer.from(dataUrl.split(',')[1], 'base64');
    for (const r of refs) if (await sameImage(bytes, r)) throw new Error(`Gemini gave back the reference image ${basename(r)}, not a new picture`);
    writeFileSync(png, bytes);
    return { model: `Gemini app image (${name}, ${found.w}x${found.h})` };
  } finally {
    s?.close();
    release();
  }
}

/**
 * One Task run. `files` are local paths (skill, narration, references). Returns { url, text, outputs[] }
 * with every returned video and image saved to `outDir`.
 */
export async function geminiTask({ files = [], prompt, outDir, name = 'gemini', model = 'Neon', waitMs = 45 * 60e3, onProgress = () => {} }) {
  const cdpUrl = GEMINI_CDP[name];
  const release = chromeLock(cdpUrl, { waitMs: 30 * 60e3 });
  let s;
  try {
    s = await session(cdpUrl);
    const state = await newChat(s, { task: true });
    if (state !== 'ok') throw new Error(`Gemini ${name}: ${state === 'no-task-mode' ? 'Task mode would not switch on (no Chat/Task switch pressed after 20 s)' : state}`);
    await pickModel(s, model);
    await dropFiles(s, stageOnDavinci(files));
    await typeAndSend(s, prompt);
    await sleep(8000);
    const url = await s.evaluate('location.href');
    const t0 = Date.now(); let text = '';
    while (Date.now() - t0 < waitMs) {
      await sleep(20000);
      // A task may outlast a page's attention; re-focus the tab each poll.
      await s.send('Page.bringToFront');
      text = await s.evaluate(`(() => { const m = (document.querySelector('main') || document.body).innerText; const i = m.lastIndexOf('You said'); return m.slice(i < 0 ? 0 : i); })()`);
      onProgress(Math.round((Date.now() - t0) / 1000), text.split('\n').filter(Boolean).slice(-2).join(' | '));
      if (pageState({ text, hasComposer: true }) === 'limited') throw new Error(`Gemini ${name}: task limit reached`);
      if (/Gemini said/.test(text) && !(await s.evaluate(BUSY_JS))) break;
    }
    if (!/Gemini said/.test(text) || await s.evaluate(BUSY_JS)) throw new Error(`Gemini task did not finish within ${Math.round(waitMs / 60e3)} min (${url})`);
    mkdirSync(outDir, { recursive: true });
    const media = await s.evaluate(`[...document.querySelectorAll('main video')].map((v) => v.currentSrc || v.src).filter(Boolean)`);
    const outputs = [];
    for (const [n, src] of media.entries()) {
      const file = join(outDir, `task-video-${n + 1}.mp4`);
      writeFileSync(file, await fetchBytes(s, src));
      outputs.push(file);
    }
    writeFileSync(join(outDir, 'task-answer.txt'), `${url}\n\n${text}\n`);
    return { url, text, outputs };
  } finally {
    s?.close();
    release();
  }
}

export const geminiReachable = async (name = 'gemini') => {
  try { return (await fetch(`${GEMINI_CDP[name]}/json/version`, { signal: AbortSignal.timeout(3000) })).ok; } catch { return false; }
};
