#!/usr/bin/env node
/**
 * Sharing a public lecture in the owner's Facebook groups (Feature 041, FR-21, D-2026-0123).
 *
 *   node scripts/social/fb-groups.mjs read                 read the joined groups into the list; changes nothing on Facebook
 *   node scripts/social/fb-groups.mjs list [--all]         the list, with suggestions
 *   node scripts/social/fb-groups.mjs use  <n> [<n> ...]   the owner's choice, in this order
 *   node scripts/social/fb-groups.mjs skip <n> [<n> ...]   not these
 *   node scripts/social/fb-groups.mjs as <name>            the Facebook profile that posts, as Facebook writes it
 *   node scripts/social/fb-groups.mjs next <key>           open the next group with the text filled in, and stop
 *   node scripts/social/fb-groups.mjs due                  the same for the newest public lecture, twice a day (tick.sh)
 *   node scripts/social/fb-groups.mjs done <key>           the owner pressed Post
 *   node scripts/social/fb-groups.mjs pass <key> <why>     not in this group
 *   node scripts/social/fb-groups.mjs status <key>
 *   node scripts/social/fb-groups.mjs resume               the owner says to go on after a Facebook warning
 *
 * THE OWNER SENDS EVERY POST. Facebook has no API for groups any more (April 2024) and limits accounts that repeat
 * themselves, so this script fills in the box on the davinci desktop, keeps the tab open and lets go. It has no code
 * that sends. It reads the names and links on the joined-groups page and the post box, nothing else.
 *
 * Each group gets a video once (action ledger), one at a time, five a day over all videos and an hour apart (pacing
 * `social.facebook-group`), and no wording twice on a day. Nothing is filled in when another profile is active. The texts are `group_texts` in youtube.json, under the
 * owner's `crew publish lecture-...`. The group list is private: ~/.config/mega-book/facebook-groups.json, never in
 * git, and no group name goes into a commit, a pull request or a work record.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { actionId, begin, finish, get } from '../media/actions.mjs';
import { withLock } from '../media/ledger.mjs';
import { groupStopped, readStops } from '../crew/stops.mjs';

const KIND = 'fb-group';
const CHANNEL = 'social.facebook-group';
export const GROUPS_FILE = () => process.env.FB_GROUPS_FILE || join(homedir(), '.config', 'mega-book', 'facebook-groups.json');
const EMPTY = { as: null, groups: [], pending: null, passed: {}, warning: null };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const flat = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const pktDay = (ms) => new Date(ms + 5 * 3600e3).toISOString().slice(0, 10);

export function readGroups(file = GROUPS_FILE()) { return { ...EMPTY, ...(existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}) }; }
export function changeGroups(fn, file = GROUPS_FILE()) {
  mkdirSync(dirname(file), { recursive: true });
  return withLock(file, () => {
    const s = readGroups(file); const out = fn(s);
    writeFileSync(`${file}.tmp`, `${JSON.stringify(s, null, 1)}\n`, { mode: 0o600 }); renameSync(`${file}.tmp`, file);
    return out;
  });
}

// ------------------------------------------------------------ pure parts

const NOT_A_GROUP = /^(feed|discover|joins|create|notifications|search|membership_approval)$/;
const NOT_A_NAME = /^(view group|see more|more|last active|you last visited|\d+\+?$|\d+ (new|notification|unread|minute|hour|day|week)|(about )?an? (minute|hour|day|week))/i;
/** Groups from the links of the joined-groups page: [{ id, name, url }]. Pure. */
export function groupsFrom(links) {
  const out = new Map();
  for (const { href, text } of links) {
    const id = /facebook\.com\/groups\/([\w.-]+)\/?(?:[?#].*)?$/.exec(href ?? '')?.[1];
    if (!id || NOT_A_GROUP.test(id)) continue;
    const name = String(text ?? '').split('\n').map(flat).find((l) => l && !NOT_A_NAME.test(l));
    if (name && !out.has(id)) out.set(id, { id, name, url: `https://www.facebook.com/groups/${id}/` });
  }
  return [...out.values()];
}

/** How many groups Facebook says were joined, from the page's heading; null when it does not say. Pure. */
export const joinedCount = (text) => Number(/All groups you.ve joined \(([\d,]+)\)/.exec(text)?.[1]?.replace(/,/g, '')) || null;

/** Add what was read to the list. Numbers and choices stay; a new name is updated. Pure. */
export function mergeGroups(old, seen) {
  const now = new Map(seen.map((g) => [g.id, g]));
  const known = new Set(old.map((g) => g.id));
  return [...old.map((g) => (now.has(g.id) ? { ...g, name: now.get(g.id).name } : g)), ...seen.filter((g) => !known.has(g.id)).map((g) => ({ ...g, use: null, order: null }))];
}

/** Whether a group's name reads like a group of teachers. A suggestion only; the owner chooses. Pure. */
export const looksLikeTeachers = (name) => /teach|educat|b\.?\s?ed\b|m\.?\s?ed\b|\b(pst|jest|est|sst|hst|ecst)\b|licen[cs]e|school|pedagog|استاد|اساتذہ|معلم|ٹیچ|تعلیم|لائسنس/iu.test(name);

/** Record the owner's choice; `use` keeps the order given. Pure. */
export function choose(groups, numbers, use) {
  for (const n of numbers) if (!Number.isInteger(n) || !groups[n - 1]) throw new Error(`no group ${n} in the list`);
  let last = Math.max(0, ...groups.map((g) => g.order ?? 0));
  const order = new Map(numbers.map((n) => [n - 1, use ? (last += 1) : null]));
  return groups.map((g, i) => (order.has(i) ? { ...g, use, order: order.get(i) } : g));
}

/** The next chosen group that has not had this video. `state(id)` is done | passed | null. Pure. */
export const nextGroup = (groups, state) => groups.filter((g) => g.use === true && !state(g.id)).sort((a, b) => a.order - b.order)[0] ?? null;

/** The wording to use now: the least used one that did not go out today; null when all five did. Pure. */
export function pickText(texts, used, nowMs) {
  const today = new Set(used.filter((u) => pktDay(u.at) === pktDay(nowMs)).map((u) => u.text));
  const times = (i) => used.filter((u) => u.text === i).length;
  return texts.map((_, i) => i).filter((i) => !today.has(i)).sort((a, b) => times(a) - times(b) || a - b)[0] ?? null;
}

/** Why the page cannot be used. `dialog` is the text of open dialogs only, so a member's post never counts. Pure. */
export function fbProblem({ url = '', password = false, dialog = '' }) {
  if (password || /\/login|login\.php/.test(url)) return { why: 'Facebook asks for a sign-in' };
  if (/checkpoint|two_step|two_factor/.test(url)) return { why: 'Facebook asks for a check' };
  if (/temporarily (blocked|restricted)|you can.t (post|use this feature)|we limit how often|going too fast|misusing this feature|account restricted/i.test(dialog)) return { why: 'Facebook shows a warning or a limit', warning: true };
  return null;
}

/** Whether the open post box belongs to this profile: its name stands alone on a line, above the text. Pure. */
export const postsAs = (dialog, name) => Boolean(flat(name)) && String(dialog ?? '').split('\n').some((l) => flat(l) === flat(name));

// ------------------------------------------------------------ state of one video

const shared = (key, id) => { const r = get(actionId(KIND, `${key}:${id}`)); return r?.state === 'done' ? r : null; };
const stateOf = (s, key) => (id) => (shared(key, id) ? 'done' : s.passed[key]?.[id] ? 'passed' : null);
const usedTexts = (s, key) => s.groups.map((g) => shared(key, g.id)).filter(Boolean).map((r) => ({ text: r.outcome.text, at: Date.parse(r.doneAt) }));

/** Counts only: names stay in the private list. */
export function groupLines(key, s = readGroups()) {
  const chosen = s.groups.filter((g) => g.use === true); const st = chosen.map((g) => stateOf(s, key)(g.id));
  const n = (x) => st.filter((y) => y === x).length;
  return [`${'facebook groups'.padEnd(18)} ${chosen.length ? `${n('done')} of ${chosen.length} shared${n('passed') ? `, ${n('passed')} passed over` : ''}${s.pending?.key === key ? ', 1 waiting for the owner to press Post' : ''}` : 'none chosen yet'}${s.warning ? `. STOPPED: ${s.warning.why}` : ''}`];
}

/** Record the prepared post as sent by the owner. */
export function markDone(key, { nowMs = Date.now(), record } = {}) {
  return changeGroups((s) => {
    if (s.pending?.key !== key) throw new Error(`no prepared post for ${key}`);
    const { id, text } = s.pending; const k = `${key}:${id}`;
    if (get(actionId(KIND, k))?.state !== 'done') { begin(KIND, k, {}, { nowMs }); finish(actionId(KIND, k), { text, by: 'owner' }, { nowMs }); record?.(); }
    s.pending = null;
    return s.groups.find((g) => g.id === id)?.name ?? id;
  });
}
export function markPassed(key, why) {
  if (flat(why).length < 3) throw new Error('say why');
  return changeGroups((s) => {
    if (s.pending?.key !== key) throw new Error(`no prepared post for ${key}`);
    const { id } = s.pending; (s.passed[key] ??= {})[id] = flat(why).slice(0, 200); s.pending = null;
    return s.groups.find((g) => g.id === id)?.name ?? id;
  });
}

/** What comes next for a video, or why nothing does. Reads only. */
export function plan(key, texts, { s = readGroups(), nowMs = Date.now() } = {}) {
  if (s.warning) return { stop: `stopped since ${s.warning.at}: ${s.warning.why}. The owner says when to go on (resume)` };
  if (s.pending) return { stop: `a prepared post is still open (${s.pending.key}); record it with done or pass first` };
  if (!s.as) return { stop: 'the profile that posts is not set (as <name>)' };
  if (!s.groups.some((g) => g.use === true)) return { stop: 'no group is chosen yet (read, list, use)' };
  const group = nextGroup(s.groups, stateOf(s, key));
  if (!group) return { stop: 'every chosen group has had this video' };
  const text = pickText(texts, usedTexts(s, key), nowMs);
  return text === null ? { stop: 'all five wordings went out today; go on tomorrow' } : { group, text };
}

// ------------------------------------------------------------ twice a day (Feature 042, D-2026-0125)

/** Pakistan times from which one post is prepared, outside the hours 09:00 to 15:00 of D-2026-0100. */
export const SLOTS = ['15:30', '20:00'];

/** The slot that is open now ("2027-01-01 15:30"), or null. A slot lasts until the next one or midnight. Pure. */
export function slotAt(nowMs) {
  const pkt = new Date(nowMs + 5 * 3600e3).toISOString(); const open = SLOTS.filter((t) => t <= pkt.slice(11, 16)).at(-1);
  return open ? `${pkt.slice(0, 10)} ${open}` : null;
}

/** The published lecture to go on with: the newest one that `plan` has a group and a wording for. Pure but for `planFor`. */
export const pickLecture = (lectures, planFor) => [...lectures].sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at)).find((y) => y.group_texts?.length && !planFor(y).stop) ?? null;

function publishedLectures(dir = resolve(fileURLToPath(new URL('../../specs/studio/lectures', import.meta.url)))) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).map((d) => join(dir, d, 'youtube.json')).filter((f) => existsSync(f)).map((f) => JSON.parse(readFileSync(f, 'utf8'))).filter((y) => y.published_at && y.youtube_id);
}

/**
 * Prepare one post when a slot is open and unused. A pause of the pacing leaves the slot open for the next tick; any
 * other result uses it up, so a broken page is tried twice a day and not every 15 minutes. The message to the owner
 * carries no group name.
 */
export async function due({ nowMs = Date.now(), stops = readStops(), lectures = publishedLectures(), isPublic, prepare = next, tell } = {}) {
  const slot = slotAt(nowMs); const s = readGroups();
  if (!slot || s.slot === slot || groupStopped('social', stops)) return null;
  const open = [];
  for (const y of lectures) if (!plan(y.upload_key, y.group_texts ?? [], { s, nowMs }).stop && await isPublic(y.youtube_id)) open.push(y);
  const lecture = pickLecture(open, (y) => plan(y.upload_key, y.group_texts, { s, nowMs }));
  if (!lecture) return null;
  let error = null; let result = '';
  try { result = await prepare(lecture.upload_key); } catch (e) { if (e.resetAt) return `hold: ${e.message}`; error = flat(e.message); }
  changeGroups((x) => { x.slot = slot; });
  if (!error && !/^READY/.test(result)) return 'nothing was prepared';
  tell(error ? `The Facebook group post for ${lecture.upload_key} was not prepared: ${error}. Nothing was posted; the next try is at the next slot.`
    : `A Facebook group post for ${lecture.upload_key} is filled in on the davinci desktop. Read the group's rules, check the text and press Post. Then reply "crew group done", or "crew group skip <why>".`);
  return error ? 'not prepared; the owner was told' : 'one post is ready; the owner was told';
}

/** `crew group done | skip <why> | status | resume`: the owner's answer from a phone. No group name in the reply. */
export function groupCommand(arg, { record } = {}) {
  const [, verb = 'status', why = ''] = /^(\S+)?\s*([\s\S]*)$/.exec(flat(arg)) ?? []; const s = readGroups();
  const left = () => { const now = readGroups(); return now.pending ? `One post for ${now.pending.key} waits for you to press Post.` : 'No post is waiting for you.'; };
  if (verb === 'status') return `${left()}${s.warning ? ` Stopped: ${s.warning.why}. "crew group resume" goes on.` : ''}`;
  if (verb === 'resume') { changeGroups((x) => { x.warning = null; }); return 'Group posts go on at the next slot.'; }
  if (verb !== 'done' && verb !== 'skip') return 'usage: crew group done | skip <why> | status | resume';
  if (!s.pending) return left();
  if (verb === 'skip' && why.length < 3) return 'Say why: crew group skip <why>';
  const { key } = s.pending;
  if (verb === 'done') markDone(key, { record }); else markPassed(key, why);
  return `${verb === 'done' ? 'Recorded as posted' : 'Passed over'} for ${key}. ${groupLines(key)[0].replace(/\s+/g, ' ')}`;
}

// ------------------------------------------------------------ the davinci desktop

const JOINED = 'https://www.facebook.com/groups/joins/?nav_source=tab&ordering=viewer_added';
/** The names of the button that opens the post box. It is the only thing on a group page this script presses. */
const OPEN_BOX = ['Write something...', 'Write something…', 'Create a public post…', 'Create a public post...'];

async function check(page, Handoff) {
  const p = fbProblem(await page.ev('return {url:location.href,password:all.some((e)=>e.tagName==="INPUT"&&e.type==="password"&&vis(e)),dialog:all.filter((e)=>/^(dialog|alertdialog|alert)$/.test(e.getAttribute("role")||"")&&vis(e)).map((e)=>e.innerText).join(" ")}'));
  if (!p) return;
  if (p.warning) changeGroups((s) => { s.warning = { why: p.why, at: new Date().toISOString() }; });
  throw new Handoff(`${p.why}. Nothing was posted`);
}

async function read() {
  const { CDP, Handoff, openPage } = await import('../media/lecture/studio.mjs');
  const { chromeLock } = await import('../media/producers/cdp-lock.mjs');
  const release = chromeLock(CDP); let page;
  try {
    page = await openPage(JOINED); await sleep(9000); await check(page, Handoff);
    let seen = new Map(); let still = 0;
    const total = joinedCount(await page.text());
    // The page loads more groups as it is scrolled, and may drop the ones above. The notifications can open over it.
    for (let i = 0; i < 100 && still < 10 && !(total && seen.size >= total); i += 1) {
      const before = seen.size;
      const links = await page.ev('return all.filter((e)=>e.tagName==="A"&&/\\/groups\\//.test(e.href)&&e.closest("[role=main]")&&!e.closest("[role=navigation],[role=dialog]")).map((e)=>({href:e.href,text:e.innerText||e.getAttribute("aria-label")||""}))');
      for (const g of groupsFrom(links)) if (!seen.has(g.id)) seen.set(g.id, g);
      still = seen.size === before ? still + 1 : 0;
      await page.ev('window.scrollTo(0,document.documentElement.scrollHeight)'); await sleep(1800 + Math.random() * 900);
    }
    seen = [...seen.values()];
    if (!seen.length) throw new Handoff('the joined-groups page shows no group this script can read');
    changeGroups((s) => { s.groups = mergeGroups(s.groups, seen); });
    return `${seen.length}${total ? ` of ${total}` : ''} groups read${total && seen.length < total ? ' (Facebook counts more than its page showed; read again to be sure)' : ''}; ${seen.filter((g) => looksLikeTeachers(g.name)).length} look like teacher groups. See: fb-groups.mjs list`;
  } finally { if (page) await page.close(); release(); }
}

async function next(k) {
  const door = await import('../media/youtube.mjs');
  const { CDP, Handoff, openPage } = await import('../media/lecture/studio.mjs');
  const { chromeLock } = await import('../media/producers/cdp-lock.mjs');
  const { pace } = await import('../media/pacing.mjs');
  const { outFile } = await import('../media/lecture/youtube-package.mjs');
  const p = door.approvedLecture(k);
  if ((await door.videoStatus(p.yt.youtube_id))?.privacyStatus !== 'public') throw new Error('the video is not public yet');
  const first = plan(k, p.yt.group_texts);
  if (first.stop) return first.stop;
  await pace(CHANNEL);
  const release = chromeLock(CDP); let page; let open = false;
  try {
    const s = readGroups(); const { group, text, stop } = plan(k, p.yt.group_texts, { s }); // the wait for the browser may have been long
    if (stop) return stop;
    const words = p.yt.group_texts[text];
    page = await openPage(group.url); await sleep(9000); await check(page, Handoff);
    let box = null;
    for (const name of OPEN_BOX) if (!box && await page.find(name, { nth: 1, waitS: 2 })) box = name;
    if (!box) throw new Handoff('no post box in this group (it may be a selling group, or posting is closed to members)');
    await page.press(box, { nth: 1 }); await sleep(2500); await check(page, Handoff);
    const FIELD = 'all.filter((e)=>e.isContentEditable&&e.getAttribute("role")==="textbox"&&e.closest("[role=dialog]")&&vis(e))[0]';
    if (!await page.ev(`const f=${FIELD};if(!f)return false;f.focus();return true`)) throw new Handoff('the post box did not open');
    if (!postsAs(await page.ev(`return ${FIELD}.closest("[role=dialog]").innerText`), s.as)) throw new Handoff(`Facebook is not switched to "${s.as}"; switch the profile and run next again. Nothing was filled in`);
    if (flat(await page.ev(`return ${FIELD}.innerText`))) throw new Handoff('the post box already holds a text; look at it first');
    await page.type(words); await sleep(6000); await check(page, Handoff);
    if (flat(await page.ev(`return (${FIELD}||{}).innerText||''`)) !== flat(words)) throw new Handoff('the post box does not hold the approved text; do not send it');
    const dir = outFile(p.key, '../studio'); mkdirSync(dir, { recursive: true });
    const picture = await page.shot(join(dir, `group-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.png`));
    changeGroups((s) => { s.pending = { key: k, id: group.id, text, at: new Date().toISOString() }; });
    open = true;
    return `READY: "${group.name}" with wording ${text + 1}. Nothing is posted.\nOwner: read the group's rules, check the text on the davinci desktop and press Post.\nPicture: ${picture}\nThen: fb-groups.mjs done ${p.key}   or   pass ${p.key} <why>`;
  } finally { if (page) { if (open) page.leave(); else await page.close(); } release(); }
}

async function main([cmd, ...a]) {
  const lecture = async () => { const { fullKey } = await import('../media/lecture/after-publish.mjs'); if (!a[0]) throw new Error(`usage: fb-groups.mjs ${cmd} <key>`); return fullKey(a[0]); };
  if (cmd === 'read') return read();
  if (cmd === 'list') return readGroups().groups.map((g, i) => ({ g, n: i + 1 })).filter(({ g }) => a.includes('--all') || g.use || (g.use === null && looksLikeTeachers(g.name))).map(({ g, n }) => `${String(n).padStart(3)} ${g.use === true ? `use ${g.order}` : g.use === false ? 'skip' : looksLikeTeachers(g.name) ? 'suggested' : '-'}  ${g.name}  ${g.url}`).join('\n') || 'the list is empty (read)';
  if (cmd === 'use' || cmd === 'skip') { if (!a.length) throw new Error(`usage: fb-groups.mjs ${cmd} <n> ...`); changeGroups((s) => { s.groups = choose(s.groups, a.map(Number), cmd === 'use'); }); return `${cmd}: ${a.length} group(s)`; }
  if (cmd === 'as') { const name = flat(a.join(' ')); if (!name) throw new Error('usage: fb-groups.mjs as <name>'); changeGroups((s) => { s.as = name; }); return `posts go out as "${name}"`; }
  if (cmd === 'resume') { changeGroups((s) => { s.warning = null; }); return 'going on'; }
  if (cmd === 'next') return next(await lecture());
  if (cmd === 'due') {
    const [door, { send }] = [await import('../media/youtube.mjs'), await import('../crew/notify.mjs')];
    return (await due({ isPublic: async (id) => (await door.videoStatus(id))?.privacyStatus === 'public', tell: (m) => send(m, { urgent: true }) })) ?? '';
  }
  if (cmd === 'done') { const { paceRecord } = await import('../media/pacing.mjs'); return `recorded: shared in "${markDone(await lecture(), { record: () => paceRecord(CHANNEL) })}"`; }
  if (cmd === 'pass') return `passed over "${markPassed(await lecture(), a.slice(1).join(' '))}"`;
  if (cmd === 'status') return groupLines(await lecture()).join('\n');
  throw new Error('usage: fb-groups.mjs read | list [--all] | use <n>... | skip <n>... | as <name> | due | next|done|status <key> | pass <key> <why> | resume');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).then((x) => { if (x) console.log(x); }).catch((e) => {
    if (e.resetAt) { console.log(`hold: ${e.message}`); process.exitCode = 4; return; }
    if ('unsent' in e) { console.log(`HANDOFF groups: ${e.message}. Look at the davinci desktop (VNC, see media-studio "davinci")`); process.exitCode = 5; return; }
    console.error(e.message); process.exitCode = 1;
  });
}
