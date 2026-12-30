#!/usr/bin/env node
/**
 * YouTube Studio steps for a lecture that the API cannot do (Feature 041, FR-15), in the davinci workspace
 * Chrome, which is signed in to the channel.
 *
 *   node scripts/media/lecture/studio.mjs pin|poll|end-screen|cards|compare <key>
 *   node scripts/media/lecture/studio.mjs realtime <key>      reads only; saved outside git
 *   node scripts/media/lecture/studio.mjs done <step> <key>   after a step was finished by hand
 *
 * Every step but `realtime` needs the owner's recorded yes for these texts, waits for media pacing, and is in the
 * action ledger, so it never happens twice. One step a run. A picture of the result is kept in
 * ~/studio-media/lectures/<key>/studio/. The script only presses controls it recognises by name. If one is missing,
 * or Google asks for a check, it stops and hands the step over (exit 5): the owner finishes it on the davinci
 * desktop, then `done` records it. It never types a password or answers a check.
 *
 * All steps but cards ran for real on C06-1, 2026-12-30. Choosing one named video or playlist for the end screen, and
 * cards, are still always handed over.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { actionId, begin, finish, get } from '../actions.mjs';
import { chromeLock } from '../producers/cdp-lock.mjs';
import { CHANNEL, Hold, approvedLecture, once } from '../youtube.mjs';
import { fullKey } from './after-publish.mjs';
import { loadPackage, outFile, pollText } from './youtube-package.mjs';

export const CDP = process.env.STUDIO_CDP_URL || 'http://127.0.0.1:18802';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const STEPS = ['pin', 'poll', 'end-screen', 'cards', 'compare'];
export const REALTIME_DIR = join(homedir(), '.cache', 'mega-book', 'lecture-analytics');

/** The step goes to the owner. `unsent` is true while nothing on YouTube has changed. */
export class Handoff extends Error { constructor(msg, { unsent = true } = {}) { super(msg); this.unsent = unsent; } }

/** Whether the page is ready, or what the owner must do. Pure. */
export function pageProblem({ url = '', text = '' }) {
  if (/accounts\.google\.com|\/signin/.test(url)) return 'Google asks for a sign-in';
  if (/verify (that )?it.s you|confirm it.s you|unusual (traffic|activity)|not a robot/i.test(text)) return 'Google asks for a check';
  if (/don.t have permission|oops, something went wrong/i.test(text)) return 'YouTube Studio did not open this video for the channel';
  return null;
}

/** Whether the end screen form shows an element, by the start of its name on a line of its own. Pure. */
export const endScreenHolds = (text, label) => String(text).split('\n').some((l) => l.trim().startsWith(label));

/** What the owner reads when a step is handed over. Pure. */
export function handoffText(step, key, why, picture) {
  return [`HANDOFF ${step}: ${why}`, `Open the davinci desktop (VNC, see media-studio "davinci") and finish the step in YouTube Studio.${picture ? ` Picture: ${picture}` : ''}`,
    `Then: node scripts/media/lecture/studio.mjs done ${step} ${key}`].join('\n');
}

/** Numbers of the analytics overview, from the text of its cards. Pure. */
export function realtimeFrom(cards) {
  const after = (name) => { const c = cards.find((x) => x.startsWith(name)); return c ? c.slice(name.length).replace(/^\s*Since published\s*/, '').trim() : null; };
  return { impressions: after('Impressions'), click_through_rate: after('Click-through rate'), average_view_duration: after('Average view duration'), last_60_minutes: after('60 minute views'),
    sources: cards.filter((c) => c.startsWith('How viewers found this video')).map((c) => c.replace(/[\u200E\u200F\u2066-\u2069]/g, '')) };
}

// Studio is built from nested shadow roots, so every search walks them all. A control is known by its visible name.
const LIB = `const all=[];const walk=(r)=>{for(const e of r.querySelectorAll('*')){all.push(e);if(e.shadowRoot)walk(e.shadowRoot)}};walk(document);
const vis=(e)=>{const b=e.getBoundingClientRect();return b.width>0&&b.height>0};
const lab=(e)=>(e.getAttribute('aria-label')||e.innerText||e.getAttribute('placeholder')||'').trim().replace(/\\s+/g,' ');
const off=(e)=>!!e.disabled||e.getAttribute('aria-disabled')==='true';
const ctl=(e)=>/^(button|input|textarea)$/i.test(e.tagName)||/button|menuitem|option|tab|textbox|radio|gridcell/.test(e.getAttribute('role')||'')||e.isContentEditable;
const named=(n)=>all.filter((e)=>ctl(e)&&vis(e)&&lab(e)===n);`;

/** A page in the davinci Chrome. `close` shuts the tab; `leave` lets go and keeps it open for the owner. */
export async function openPage(url) {
  const tab = await (await fetch(`${CDP}/json/new?${encodeURIComponent(url)}`, { method: 'PUT' })).json();
  const ws = new WebSocket(tab.webSocketDebuggerUrl.replace(/\/\/[^/]+/, `//${new URL(CDP).host}`));
  let id = 0; const waiting = new Map(); const heard = [];
  ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.method) heard.push(d); const p = waiting.get(d.id); if (p) { waiting.delete(d.id); if (d.error) p.no(new Error(d.error.message)); else p.yes(d.result); } };
  await new Promise((yes, no) => { ws.onopen = yes; ws.onerror = () => no(new Error('the davinci Chrome did not answer')); });
  const send = (method, params = {}) => new Promise((yes, no) => { const i = ++id; waiting.set(i, { yes, no }); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (js) => { const r = await send('Runtime.evaluate', { expression: `(()=>{${LIB}${js}})()`, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Handoff(`the page could not be read: ${r.exceptionDetails.exception?.description?.slice(0, 120)}`); return r.result.value; };
  await send('Page.enable'); await send('DOM.enable'); await send('Page.bringToFront');

  const s = { send, ev, heard };
  s.text = () => ev('return document.body.innerText');
  s.ready = async () => { const p = pageProblem({ url: await ev('return location.href'), text: await s.text() }); if (p) throw new Handoff(p); };
  /** Wait for a control by name; its centre, or null. `nth` counts from 1, or from the end when negative. */
  s.find = async (name, { nth = -1, waitS = 15 } = {}) => {
    for (let t = 0; ; t += 1) {
      const at = await ev(`const c=named(${JSON.stringify(name)}).filter((e)=>!off(e));const e=c.at(${nth > 0 ? nth - 1 : nth});if(!e)return null;e.scrollIntoView({block:'center'});const b=e.getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2}`);
      if (at || t >= waitS) return at;
      await sleep(1000);
    }
  };
  s.press = async (name, o) => {
    const at = await s.find(name, o);
    if (!at) { await s.ready(); throw new Handoff(`no "${name}" control on the page`); }
    await sleep(600 + Math.random() * 900);
    o?.sent?.(); // from here the change may have happened, whatever fails next
    for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x: at.x, y: at.y, button: 'left', clickCount: 1 });
    await sleep(2500);
  };
  s.type = async (text) => { await send('Input.insertText', { text }); await sleep(800); };
  s.shot = async (file) => { writeFileSync(file, Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64')); return file; };
  s.leave = () => ws.close();
  s.close = async () => { ws.close(); await fetch(`${CDP}/json/close/${tab.id}`).catch(() => {}); };
  return s;
}

const details = (id) => `https://studio.youtube.com/video/${id}/edit`;
const POSTS = `https://www.youtube.com/channel/${CHANNEL}/posts`;
const flat = (x) => String(x).replace(/\s+/g, ' ');

/** Each step: the page, how to see that it is already done, and the work. `sent` is called just before the press that changes YouTube. */
const WORK = {
  pin: {
    url: (p) => { const c = get(actionId('youtube.comment', p.yt.upload_key))?.outcome?.comment_id; if (!c) throw new Error('the comment is not posted yet; run after-publish.mjs run first'); return `https://www.youtube.com/watch?v=${p.yt.youtube_id}&lc=${c}`; },
    async before(s) { for (let i = 0; i < 6; i += 1) { await s.ev('document.querySelector("video")?.pause();window.scrollTo(0,700)'); await sleep(1500); } },
    // Our comment is the one the link opens on, so it is the first thread on the page.
    done: async (s) => (await s.ev('const t=all.find((e)=>e.tagName==="YTD-COMMENT-THREAD-RENDERER");return t?/Pinned by/.test(t.innerText):false')),
    async go(s, p, sent) {
      const first = flat(p.yt.pinned_comment.split('\n')[0]);
      const at = await s.ev(`const t=all.find((e)=>e.tagName==='YTD-COMMENT-THREAD-RENDERER');if(!t||!t.innerText.replace(/\\s+/g,' ').includes(${JSON.stringify(first)}))return null;const b=[...t.querySelectorAll('button')].find((e)=>/^Action menu/.test(lab(e)));if(!b)return null;b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}`);
      if (!at) throw new Handoff('our comment or its menu is not on the page');
      for (const type of ['mousePressed', 'mouseReleased']) await s.send('Input.dispatchMouseEvent', { type, x: at.x, y: at.y, button: 'left', clickCount: 1 });
      await sleep(1500);
      await s.press('Pin', { sent });
      if (await s.find('Pin', { waitS: 3 })) await s.press('Pin'); // the "Pin this comment?" question
    },
  },
  poll: {
    url: () => POSTS,
    done: async (s, p) => flat(await s.text()).includes(flat(p.yt.community_poll.question)),
    async go(s, p, sent) {
      const { options } = p.yt.community_poll;
      await s.press('Add a text poll');
      await s.type(pollText(p.yt));
      for (let i = 2; i < options.length; i += 1) await s.press('Add another option');
      for (const [i, o] of options.entries()) {
        const ok = await s.ev(`const b=all.filter((e)=>e.tagName==='INPUT'&&vis(e)&&/^Add option/.test(e.getAttribute('aria-label')||e.placeholder||''))[${i}];if(!b)return false;b.focus();return true`);
        if (!ok) throw new Handoff(`no field for option ${i + 1}`);
        await s.type(o);
      }
      // Read the form back before anything is posted.
      const got = await s.ev(`return JSON.stringify({q:(all.find((e)=>e.id==='contenteditable-root'&&vis(e))||{}).innerText||'',o:all.filter((e)=>e.tagName==='INPUT'&&vis(e)&&${JSON.stringify(options)}.includes(e.value)).map((e)=>e.value)})`);
      const { q, o } = JSON.parse(got);
      if (!flat(q).includes(flat(p.yt.community_poll.question)) || JSON.stringify(o) !== JSON.stringify(options)) throw new Handoff('the poll form does not hold the approved text');
      await s.press('Post', { sent });
    },
    // The form keeps the text for a moment, so only a freshly loaded page shows that the post is there.
    check: async (s, p) => { await s.send('Page.navigate', { url: POSTS }); await sleep(10000); await s.ev('window.scrollTo(0,300)'); await sleep(1500); return WORK.poll.done(s, p); },
  },
  'end-screen': {
    url: (p) => details(p.yt.youtube_id),
    async before(s) { await s.press('End screen'); await sleep(4000); },
    done: async () => false, // an end screen that is already there shows no templates, and go() then hands over
    async go(s, p, sent) {
      const e = p.yt.end_screen;
      await s.press(e.template, { nth: e.position });
      if (e.playlist || !['best_for_viewer', 'most_recent'].includes(e.video)) throw new Handoff('choosing one video or playlist is done by hand');
      // A template already holds "Best for viewer" (seen 2026-12-30); the choice only has to be made when it does not.
      const [label, option] = e.video === 'best_for_viewer' ? ['Video: Best for viewer', 'Best for viewer'] : ['Video: Most recent upload', 'Most recent upload'];
      const form = () => s.ev('return all.filter(vis).map(lab).join("\\n")');
      if (!endScreenHolds(await form(), label)) await s.press(option);
      const now = await form();
      if (!endScreenHolds(now, label) || (e.subscribe !== false && !endScreenHolds(now, 'Subscribe:'))) throw new Handoff('the end screen form does not hold the approved elements');
      await s.press('Save', { sent });
    },
    check: async (s) => !(await s.find('Discard changes', { waitS: 2 })),
  },
  cards: { url: (p) => details(p.yt.youtube_id), done: async (s, p) => p.yt.cards.length === 0, async go(s, p) { throw new Handoff(`add these cards by hand: ${p.yt.cards.map((c) => `${c.at} ${c.youtube_id} (${c.why})`).join('; ')}`); } },
  compare: {
    url: (p) => details(p.yt.youtube_id),
    done: async () => false,
    async go(s, p, sent) {
      const { stageOnDavinci } = await import('../producers/gemini-web.mjs');
      const others = p.yt.thumbnails.slice(1);
      if (!others.length) throw new Error('no second thumbnail in youtube.json');
      const files = stageOnDavinci(others.map((t) => outFile(p.key, t.file)));
      await s.press('Experiments'); await s.press('Select'); await s.press('Thumbnail only');
      await s.send('Page.setInterceptFileChooserDialog', { enabled: true });
      for (const [i, f] of files.entries()) {
        const n = s.heard.length;
        await s.press(`Upload thumbnail ${i + 2}`);
        const ask = s.heard.slice(n).find((x) => x.method === 'Page.fileChooserOpened');
        if (!ask?.params.backendNodeId) throw new Handoff(`no file window for thumbnail ${i + 2}`);
        await s.send('DOM.setFileInputFiles', { files: [f], backendNodeId: ask.params.backendNodeId });
        await sleep(5000);
      }
      // "Set test" only fills the form of the page; the test starts with the page's own Save (seen 2026-12-30).
      await s.press('Set test');
      if (await s.find('Set test', { waitS: 2 })) throw new Handoff('the test form did not close');
      await s.press('Save', { sent });
    },
    // Saved means the page has nothing left to save; the picture then shows the test as YouTube holds it.
    check: async (s, p) => {
      for (let i = 0; i < 20 && await s.find('Undo changes', { waitS: 0 }); i += 1) await sleep(2000);
      if (await s.find('Undo changes', { waitS: 0 })) return false;
      await s.send('Page.navigate', { url: details(p.yt.youtube_id) }); await sleep(10000);
      await s.press('Experiments'); await sleep(3000);
      return !(await s.find('Set test', { waitS: 1 })) && !(await s.find('Select', { waitS: 1 }));
    },
  },
};

const pictures = (key) => { const d = outFile(key, '../studio'); mkdirSync(d, { recursive: true }); return d; };
const stamp = () => new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');

async function step(name, p) {
  const w = WORK[name]; const key = p.yt.upload_key; const dir = pictures(p.key); let s; let sent = false;
  if (get(actionId(`studio.${name}`, key))?.state === 'done') return `${name}: already done`;
  const url = w.url(p);
  const release = chromeLock(CDP);
  try {
    s = await openPage(url); await sleep(9000); await s.ready();
    if (w.before) await w.before(s, p);
    const r = await once(`studio.${name}`, key, { youtube_id: p.yt.youtube_id }, {
      find: async () => ((await w.done(s, p)) ? { seen: true } : null),
      call: async () => {
        try { await w.go(s, p, () => { sent = true; }); } catch (e) { e.unsent = !sent; throw e; }
        await sleep(5000);
        const ok = await (w.check ?? w.done)(s, p);
        const picture = await s.shot(join(dir, `${name}-${stamp()}.png`));
        if (!ok) throw new Handoff('the last button was pressed but the result did not show; look before trying again', { unsent: false });
        return { picture };
      },
    });
    return r.state === 'new' ? `${name}: done. Look at ${r.outcome.picture}` : `${name}: already done on YouTube`;
  } catch (e) {
    if (e instanceof Hold) throw e;
    // After the pressing button nothing is certain, whatever went wrong.
    const why = e instanceof Handoff ? e.message : `stopped: ${e.message}`;
    const picture = s ? await s.shot(join(dir, `${name}-handoff-${stamp()}.png`)).catch(() => null) : null;
    throw new Handoff(handoffText(name, p.key, `${why}.${sent ? ' It may have gone through: check YouTube first' : ' Nothing was changed'}`, picture), { unsent: !sent });
  } finally { if (s) await s.close(); release(); }
}

async function realtime(p) {
  const release = chromeLock(CDP); let s;
  try {
    s = await openPage(`https://studio.youtube.com/video/${p.yt.youtube_id}/analytics/tab-overview/period-default`);
    await sleep(14000); await s.ready();
    const cards = await s.ev('return [...new Set(all.filter((e)=>e.getAttribute("role")==="button"&&e.tagName==="DIV"&&vis(e)).map(lab).filter(Boolean))]');
    const r = { key: p.yt.upload_key, at: new Date().toISOString(), ...realtimeFrom(cards) };
    if (!r.impressions && !r.sources.length) throw new Handoff('the analytics page shows none of the known cards');
    mkdirSync(REALTIME_DIR, { recursive: true });
    const file = join(REALTIME_DIR, `${p.key}-realtime-${stamp()}.json`);
    writeFileSync(file, `${JSON.stringify(r, null, 1)}\n`, { mode: 0o600 });
    return `${JSON.stringify(r, null, 1)}\nwritten to ${file} (outside git)`;
  } finally { if (s) await s.close(); release(); }
}

async function main([cmd, ...a]) {
  if (cmd === 'realtime' && a[0]) { console.log(await realtime(loadPackage(fullKey(a[0])))); return; }
  if (cmd === 'done' && STEPS.includes(a[0]) && a[1]) {
    const p = approvedLecture(fullKey(a[1])); const kind = `studio.${a[0]}`; const id = actionId(kind, p.yt.upload_key);
    if (get(id)?.state !== 'done') { if (get(id)?.state !== 'intent') begin(kind, p.yt.upload_key, {}); finish(id, { by_hand: true }); }
    console.log(`${a[0]}: recorded as done by hand`); return;
  }
  if (!STEPS.includes(cmd) || !a[0]) throw new Error(`usage: studio.mjs ${STEPS.join('|')}|realtime <key> | done <step> <key>`);
  console.log(await step(cmd, approvedLecture(fullKey(a[0]))));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((e) => {
    if (e instanceof Hold) { console.log(`hold: ${e.message}`); process.exitCode = 4; return; }
    if (e instanceof Handoff) { console.log(e.message); process.exitCode = 5; return; }
    console.error(e.message); process.exitCode = 1;
  });
}
