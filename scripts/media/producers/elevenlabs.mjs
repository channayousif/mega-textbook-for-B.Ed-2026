/**
 * ElevenLabs producer (Feature 038, D-2026-0106): sound effects and short voice lines on the owner's FREE
 * ElevenLabs account, signed in in the davinci workspace Chrome (profile 1, CDP 127.0.0.1:18802, shared
 * with Meta, nlm and Gemini through the Chrome lock).
 *
 * Free plan rules (owner choice 2026-11-28): 10,000 credits a month, no commercial licence, credit
 * "elevenlabs.io" in descriptions. So: sound effects, Short hooks, cast skit lines and occasional Urdu Short
 * voices only; long-form narration stays with NotebookLM. Only while the channel is not monetised.
 *
 * Text to speech: the tiptap editor is filled and "Generate speech" clicked; the MP3 is taken from the
 * page's own `text-to-dialogue/stream` response (Network.getResponseBody), so nothing is downloaded to
 * davinci. Sound effects: the prompt is typed, "Generate sound effect" clicked (four variants), and the
 * chosen variant's audio is taken from its playback response (Opus, converted to WAV here).
 * Measured 2026-11-28: a 1.5 s whoosh (4 variants) about 68 credits; an 86-character English line 5.6 s;
 * an Urdu line 8.1 s, transcribed back exactly. Never import from a content gate (FR-018).
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync, unlinkSync } from 'node:fs';
import { chromeLock } from './cdp-lock.mjs';

export const EL_CDP_URL = process.env.ELEVENLABS_CDP_URL || 'http://127.0.0.1:18802';
export const EL_TTS = 'https://elevenlabs.io/app/speech-synthesis/text-to-speech';
export const EL_SFX = 'https://elevenlabs.io/app/sound-effects';
export const ATTRIBUTION = 'Some voices and sound effects: elevenlabs.io';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Credits a request is expected to use, for pacing: TTS one per character, SFX about 45 a second (min 50). */
export function estimateCredits({ text = null, seconds = null }) {
  if (text != null) return Math.max(1, [...text].length);
  return Math.max(50, Math.ceil(45 * (seconds ?? 2)));
}

/** What the page says: `signed-out`, `limited` (out of credits or plan wall) or `ok`. Pure, for tests. */
export function pageState(text) {
  if (/\b(sign in|log in)\b.*\b(continue|elevenlabs)\b/i.test(text) && !/credits/i.test(text)) return 'signed-out';
  if (/(not|n't) (have )?enough credits|insufficient credits|out of credits|quota (exceeded|reached)|exceeds your (remaining )?quota/i.test(text)) return 'limited';
  return 'ok';
}

async function session(cdpUrl, url) {
  const list = await (await fetch(`${cdpUrl}/json/list`, { signal: AbortSignal.timeout(5000) })).json();
  let tab = list.find((t) => t.type === 'page' && t.url.startsWith('https://elevenlabs.io/app'));
  if (!tab) tab = await (await fetch(`${cdpUrl}/json/new?${url}`, { method: 'PUT' })).json();
  const host = new URL(cdpUrl).host;
  const ws = new WebSocket(tab.webSocketDebuggerUrl.replace(/\/\/[^/]+/, `//${host}`));
  let id = 0; const pending = new Map(); const events = [];
  ws.onmessage = (m) => { const d = JSON.parse(m.data); const p = pending.get(d.id); if (p) { pending.delete(d.id); d.error ? p.reject(new Error(d.error.message)) : p.resolve(d.result); } else if (d.method) events.push(d); };
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = () => reject(new Error('CDP websocket failed')); });
  const send = (method, params = {}) => new Promise((resolve, reject) => { const i = ++id; pending.set(i, { resolve, reject }); ws.send(JSON.stringify({ id: i, method, params })); });
  const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result?.value;
  const click = async ({ x, y }) => { for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }); };
  return { send, evaluate, click, events, close: () => ws.close() };
}

const RECT = (js) => `(() => { const e = ${js}; if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`;

async function open(s, url) {
  await s.send('Page.enable');
  await s.send('Page.bringToFront');
  await s.send('Page.navigate', { url });
  await s.send('Network.enable', { maxResourceBufferSize: 50e6, maxTotalBufferSize: 200e6 });
  for (let w = 0; w < 20000; w += 1000) {
    await sleep(1000);
    const ready = await s.evaluate(url === EL_TTS ? `!!document.querySelector('.ProseMirror')` : `!!document.querySelector('textarea[aria-label="Sound effect prompt"]')`);
    if (ready) break;
  }
  const state = pageState(await s.evaluate('document.body.innerText.slice(0, 4000)'));
  if (state !== 'ok') throw new Error(`ElevenLabs ${state}`);
}

/** Wait for an audio response that started after `since` (event index) and return its bytes. */
async function audioAfter(s, since, { mime = /audio|mpeg|opus|wav/i, waitMs = 90e3 } = {}) {
  const t0 = Date.now(); let hit = null;
  while (Date.now() - t0 < waitMs && !hit) { await sleep(300); hit = s.events.slice(since).find((e) => e.method === 'Network.responseReceived' && mime.test(e.params.response.mimeType)); }
  if (!hit) throw new Error('no audio response from ElevenLabs');
  while (Date.now() - t0 < waitMs) {
    await sleep(300);
    if (s.events.slice(since).some((e) => e.method === 'Network.loadingFinished' && e.params.requestId === hit.params.requestId)) {
      const b = await s.send('Network.getResponseBody', { requestId: hit.params.requestId });
      return { bytes: Buffer.from(b.body, b.base64Encoded ? 'base64' : 'utf8'), mime: hit.params.response.mimeType };
    }
  }
  throw new Error('ElevenLabs audio never finished loading');
}

/**
 * Pick a voice from "My voices" by its name (the part before " - "), and check it took. Path found by hand
 * on 2026-11-28: the settings-panel voice control opens the voice browser; its "My voices" tab lists the
 * account's voices; clicking a row only previews it, and the row's "Use" button selects it.
 */
async function selectVoice(s, voice) {
  const tag = `${voice} - `;
  const SHOWN = `[...document.querySelectorAll('button')].some((b) => /^Select voice - /.test(b.getAttribute('aria-label') || '') && (b.getAttribute('aria-label') || '').includes(${JSON.stringify(tag)}))`;
  if (await s.evaluate(SHOWN)) return;
  await s.click(await s.evaluate(RECT(`[...document.querySelectorAll('button')].find((b) => /^Select voice - /.test(b.getAttribute('aria-label') || ''))`)));
  let tab = null;
  for (let w = 0; w < 8000 && !tab; w += 800) {
    await sleep(800);
    tab = await s.evaluate(RECT(`[...document.querySelectorAll('button, [role=tab]')].find((b) => b.offsetParent && /^my voices$/i.test(b.innerText.trim()))`));
  }
  if (!tab) throw new Error('ElevenLabs voice browser did not open');
  await s.click(tab);
  await sleep(1500);
  const ROW = `(() => { const n = [...document.querySelectorAll('*')].find((e) => e.childElementCount === 0 && e.offsetParent && e.textContent.trim().startsWith(${JSON.stringify(tag)})); let r = n; for (let i = 0; i < 6 && r && r.getBoundingClientRect().width < 600; i++) r = r.parentElement; return r; })()`;
  const row = await s.evaluate(RECT(ROW));
  if (!row) throw new Error(`voice "${voice}" is not in My voices`);
  await s.click(row); // shows the row's Use button (and plays a preview)
  await sleep(1200);
  const use = await s.evaluate(RECT(`[...(${ROW}).querySelectorAll('button')].find((b) => b.innerText.trim() === 'Use')`));
  if (!use) throw new Error(`no Use button for "${voice}"`);
  await s.click(use);
  await sleep(1500);
  if (!(await s.evaluate(SHOWN))) throw new Error(`voice "${voice}" did not get selected`);
}

/** One voice line to an MP3 file, with `voice` from My Voices (or the selected voice when omitted). */
export async function elevenTts({ text, out, voice = null, cdpUrl = EL_CDP_URL }) {
  const release = chromeLock(cdpUrl);
  let s;
  try {
    s = await session(cdpUrl, EL_TTS);
    await open(s, EL_TTS);
    if (voice) await selectVoice(s, voice);
    await s.click(await s.evaluate(RECT(`document.querySelector('.ProseMirror')`)));
    await s.evaluate(`(() => { const p = document.querySelector('.ProseMirror'); const r = document.createRange(); r.selectNodeContents(p); const g = getSelection(); g.removeAllRanges(); g.addRange(r); })()`);
    for (const type of ['keyDown', 'keyUp']) await s.send('Input.dispatchKeyEvent', { type, key: 'Delete', code: 'Delete' });
    await s.send('Input.insertText', { text });
    await sleep(800);
    const typed = await s.evaluate(`document.querySelector('.ProseMirror').innerText`);
    if (!typed.includes(text.slice(0, 20))) throw new Error('text did not reach the ElevenLabs editor');
    const since = s.events.length;
    await s.click(await s.evaluate(RECT(`[...document.querySelectorAll('button')].find((b) => /Generate speech/.test(b.innerText))`)));
    const { bytes } = await audioAfter(s, since, { mime: /mpeg|audio/i });
    writeFileSync(out, bytes);
    return { model: `ElevenLabs text to speech (free plan, ${voice ?? 'selected voice'})`, credits: estimateCredits({ text }) };
  } finally {
    s?.close();
    release();
  }
}

/** One sound effect: generates four variants and keeps variant `pick` (1-4) as WAV. */
export async function elevenSfx({ prompt, out, seconds = null, pick = 1, cdpUrl = EL_CDP_URL }) {
  const release = chromeLock(cdpUrl);
  let s;
  try {
    s = await session(cdpUrl, EL_SFX);
    await open(s, EL_SFX);
    const box = await s.evaluate(RECT(`document.querySelector('textarea[aria-label="Sound effect prompt"]')`));
    await s.click(box);
    await s.evaluate(`(() => { const t = document.querySelector('textarea[aria-label="Sound effect prompt"]'); t.select(); })()`);
    await s.send('Input.insertText', { text: seconds ? `${prompt}, ${seconds} seconds` : prompt });
    await sleep(600);
    const full = seconds ? `${prompt}, ${seconds} seconds` : prompt;
    await s.click(await s.evaluate(RECT(`[...document.querySelectorAll('button')].find((b) => b.getAttribute('aria-label') === 'Generate sound effect')`)));
    // The new result panel is headed by the prompt and lists #1-#4, each with its own play button.
    const FIND_ROW = `(() => {
      const head = [...document.querySelectorAll('*')].find((e) => e.childElementCount === 0 && e.textContent.trim().startsWith(${JSON.stringify(full.slice(0, 40))}) && e.closest('textarea') === null && e.tagName !== 'TEXTAREA');
      if (!head) return null;
      let box = head; for (let i = 0; i < 10 && box && !box.textContent.includes('#4'); i++) box = box.parentElement;
      if (!box) return null;
      const label = [...box.querySelectorAll('*')].find((e) => e.childElementCount === 0 && e.textContent.trim() === '#${pick}');
      let row = label; for (let i = 0; i < 5 && row && !row.querySelector('button'); i++) row = row.parentElement;
      const b = row && row.querySelector('button'); if (!b) return null;
      const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
    })()`;
    let row = null;
    for (let w = 0; w < 90000 && !row; w += 1500) { await sleep(1500); row = await s.evaluate(FIND_ROW); }
    if (!row) throw new Error('ElevenLabs made no sound effect');
    const since = s.events.length;
    await s.click(row);
    const { bytes } = await audioAfter(s, since);
    const tmp = `${out}.src`;
    writeFileSync(tmp, bytes);
    execFileSync(process.env.FFMPEG_DIR ? `${process.env.FFMPEG_DIR}/ffmpeg` : 'ffmpeg', ['-v', 'error', '-y', '-i', tmp, '-ar', '48000', out]);
    unlinkSync(tmp);
    return { model: `ElevenLabs sound effects (free plan, variant ${pick})`, credits: estimateCredits({ seconds }) };
  } finally {
    s?.close();
    release();
  }
}
