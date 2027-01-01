#!/usr/bin/env node
// Cross-posting queue (owner, 2026-12-12, D-2026-0111): every public YouTube Short and lesson is
// offered to the other platforms, the owner approves each video, and the crew posts it one
// platform at a time, at least five hours after that platform's previous post.
//
//   node scripts/social/crossposts.mjs sync              add new candidates as `proposed`
//   node scripts/social/crossposts.mjs list [--all]      the queue
//   node scripts/social/crossposts.mjs approve <key> [--via <who>]
//   node scripts/social/crossposts.mjs reject <key> <note>
//   node scripts/social/crossposts.mjs run [--dry-run]   post at most one platform of one video
//
// Candidates:
//   - teaser Shorts that are public (specs/studio/teasers/media-teasers.json) go to Instagram Reels,
//     Facebook Reels, TikTok and LinkedIn. A platform the teaser ledger already records is done.
//   - Study Studio videos that are public or placed (specs/studio/<course>/media-unit-NN.json) are
//     landscape lessons, so they go to Facebook (Page video) and LinkedIn.
//     A lecture's own `crew publish` is its yes here too (Feature 041, FR-20); `postLecture` posts it.
//   - licence lectures that are public (published_at in specs/studio/lectures/<key>/youtube.json) go to Facebook
//     and LinkedIn; their Shorts (shorts.json) go to all four platforms.
//   - content pack lessons and Shorts listed in a pack's links.json go out the same way.
// TikTok's API only saves an inbox draft: the owner taps Post in the app.
//
// Each platform post is an outward action with a durable ID, `crosspost:<key>:<platform>`, in the
// action ledger (scripts/media/actions.mjs). A run that dies mid-call leaves it `unknown`, and it is
// not posted again until someone settles it. Posting also passes social pacing (media hours, caps).
// State is host state: ~/studio-media/social/crossposts.json (override CROSSPOSTS_FILE). Do not
// import this file from any content gate.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lectureCaption, outFile, publishedLectures } from '../media/lecture/youtube-package.mjs';
import { withLock } from '../media/ledger.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SITE = 'https://textbook.com.pk';
export const STATE_FILE = () => process.env.CROSSPOSTS_FILE || join(homedir(), 'studio-media', 'social', 'crossposts.json');
export const GAP_MS = 5 * 3600e3; // owner, 2026-12-12: at least five hours between posts on a platform
export const SHORT_PLATFORMS = ['instagram', 'facebook', 'tiktok', 'linkedin'];
export const LESSON_PLATFORMS = ['facebook', 'linkedin'];
export const KEY_RE = /^(teaser|studio|pack|lecture):[a-z0-9#:-]+$/i;
const MAX_TRIES = 3;
const home = (p) => String(p ?? '').replace(/^~(?=\/)/, homedir());
const readJson = (f, fallback) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return fallback; } };
const pad = (n) => String(n).padStart(2, '0');

/** Where a topic or unit lives on the site. Pure. */
export function pageUrl(code, semester, unit, topic, locale) {
  if (!semester) return SITE;
  return `${SITE}${locale === 'ur' ? '/ur' : ''}/semester-${semester}/${code.toLowerCase()}/unit-${pad(unit)}/${topic ? `topic-${pad(topic)}` : ''}`;
}

/** The caption for a Study Studio or pack video. Pure. */
export function videoCaption({ title, code, courseTitle, unit, youtubeId, url, locale }) {
  const ur = locale === 'ur';
  return [
    title,
    `${code} ${courseTitle}${unit ? `, ${ur ? 'یونٹ' : 'Unit'} ${unit}` : ''}`,
    `${ur ? 'مکمل سبق مفت پڑھیں' : 'Read the full lesson free'}: ${url}`,
    `YouTube: https://youtu.be/${youtubeId}`,
    '#BEd #TeacherEducation #textbookcompk',
  ].join('\n\n');
}

/** A public lecture and its public Shorts as cross-post candidates. Pure apart from `exists`. */
export function lectureCandidates({ key, lang, yt, script, shorts = [] }, exists = existsSync) {
  const base = { done: [], course: 'LICENCE', locale: lang };
  const own = { ...base, key: `lecture:${key}-${lang}`, kind: 'lesson', vertical: false, platforms: LESSON_PLATFORMS, file: outFile(key, 'master.mp4'), youtube_id: yt.youtube_id, title: script.title_ur, caption: lectureCaption({ yt, script }) };
  const cut = shorts.filter((s) => s.youtube_id && s.published_at).map((s) => ({ ...base, key: `lecture:${key}-${s.id}-${lang}`, kind: 'short', vertical: true, platforms: SHORT_PLATFORMS,
    file: outFile(key, `${s.id}.mp4`), youtube_id: s.youtube_id, title: s.title, caption: lectureCaption({ yt, script }, `${s.title}\nYouTube: https://youtu.be/${yt.youtube_id}`) }));
  return [own, ...cut].filter((c) => exists(c.file));
}

/**
 * The cross-posts of a lecture that has just turned public (Feature 041, FR-20). The owner's `crew publish lecture-...`
 * showed exactly this caption, so it is the yes for these posts too; `approved()` throws when that yes is missing or
 * the texts changed. Only this lecture is posted. A platform that must wait goes out later from the crew tick.
 */
export async function postLecture(p, { approved, file = STATE_FILE(), post = run, exists = existsSync } = {}) {
  approved();
  const c = lectureCandidates(p, exists)[0];
  if (!c) return `no video file for ${p.key} on this host; not posted`;
  const at = new Date().toISOString();
  const it = change((s) => {
    const next = syncState(s, [c], at); const cur = next.items[c.key];
    return cur.state === 'proposed' && cur.caption === c.caption ? decide(next, c.key, 'approve', { via: 'crew publish', now: at }) : next;
  }, file).items[c.key];
  if (it.state === 'rejected') return `the owner rejected the cross-posts${it.note ? ` (${it.note})` : ''}; nothing posted`;
  const said = [];
  if (it.state === 'approved') for (let i = 0; i < c.platforms.length; i += 1) said.push(await post({ key: c.key }));
  const now = readState(file).items[c.key];
  const line = Object.entries(now.platforms).map(([name, s]) => `${name} ${s.state}${s.url ? ` ${s.url}` : ''}`).join(', ');
  if (Object.values(now.platforms).some((s) => s.state === 'failed')) throw new Error(`${line}. ${said.join(' | ')}`);
  return `${line}${Object.values(now.platforms).some((s) => s.state === 'waiting') ? `. The rest goes out from the crew tick (${said.at(-1)})` : ''}`;
}

/**
 * Every video that may be cross-posted, from the repository ledgers. Pure apart from `exists`.
 * @returns {{key, kind, vertical, platforms, done, file, youtube_id, title, caption, course, locale}[]}
 */
export function candidatesFrom({ teasers = [], studioLedgers = [], packs = [], lectures = [], courses = [], teaserMeta = () => null, exists = existsSync }) {
  const course = (code) => courses.find((c) => c.code === code) ?? {};
  const out = [];
  for (const t of teasers) {
    if (t.state !== 'public' || !t.youtube_id || !exists(home(t.encoded_file))) continue;
    const meta = teaserMeta(t);
    if (!meta?.caption) continue;
    const done = Object.keys(t.crossposts ?? {}).filter((p) => SHORT_PLATFORMS.includes(p));
    out.push({ key: `teaser:${t.key}`, kind: 'short', vertical: true, platforms: SHORT_PLATFORMS, done, file: home(t.encoded_file),
      youtube_id: t.youtube_id, title: meta.title ?? t.key, caption: meta.caption, course: String(t.key).slice(0, 8).toUpperCase(), locale: t.locale });
  }
  for (const L of studioLedgers) {
    const code = L.course.toUpperCase(); const c = course(code);
    for (const i of L.items) {
      if (i.kind !== 'video' || !['public', 'placed'].includes(i.state) || !i.youtube_id || !exists(home(i.encoded_file))) continue;
      const url = pageUrl(code, c.semester, L.unit, i.topic, i.locale);
      out.push({ key: `studio:${code.toLowerCase()}-${L.unit}:${i.key}`, kind: 'lesson', vertical: false, platforms: LESSON_PLATFORMS, done: [],
        file: home(i.encoded_file), youtube_id: i.youtube_id, title: i.title ?? i.key, course: code, locale: i.locale,
        caption: videoCaption({ title: i.title ?? i.key, code, courseTitle: c.title_en ?? '', unit: L.unit, youtubeId: i.youtube_id, url, locale: i.locale }) });
    }
  }
  for (const p of packs) {
    const code = p.course.toUpperCase(); const c = course(code);
    const url = pageUrl(code, c.semester, p.unit, p.topic, 'en');
    const ref = `pack:${p.course.toLowerCase()}-${p.unit}-${p.topic}`;
    const idOf = (u) => String(u ?? '').match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{6,})/)?.[1] ?? null;
    const lid = idOf(p.links?.longform);
    if (lid && exists(join(p.media, 'longform.mp4'))) {
      const title = p.meta?.titles?.[0] ?? `${code} ${p.unit}.${p.topic}`;
      out.push({ key: `${ref}:longform`, kind: 'lesson', vertical: false, platforms: LESSON_PLATFORMS, done: [], file: join(p.media, 'longform.mp4'),
        youtube_id: lid, title, course: code, locale: 'en', caption: videoCaption({ title, code, courseTitle: c.title_en ?? '', unit: p.unit, youtubeId: lid, url, locale: 'en' }) });
    }
    for (const [sid, u] of Object.entries(p.links?.shorts ?? {})) {
      const yid = idOf(u); const f = join(p.media, 'shorts', `${sid}.mp4`);
      if (!yid || !exists(f)) continue;
      const title = (p.meta?.shorts ?? []).find((s) => s.id === sid)?.title ?? `${code} ${p.unit}.${p.topic} ${sid}`;
      out.push({ key: `${ref}:${sid}`, kind: 'short', vertical: true, platforms: SHORT_PLATFORMS, done: [], file: f, youtube_id: yid, title, course: code, locale: 'en',
        caption: videoCaption({ title, code, courseTitle: c.title_en ?? '', unit: p.unit, youtubeId: yid, url, locale: 'en' }) });
    }
  }
  for (const l of lectures) out.push(...lectureCandidates(l, exists));
  return out.filter((x) => KEY_RE.test(x.key) && x.platforms.some((pl) => !x.done.includes(pl)));
}

/** Add new candidates as `proposed`; a changed caption on a proposed item updates it. Pure. */
export function syncState(state, cands, now) {
  const items = { ...(state.items ?? {}) };
  for (const c of cands) {
    const digest = createHash('sha256').update(`${c.youtube_id}\n${c.caption}`).digest('hex').slice(0, 16);
    const cur = items[c.key];
    const platforms = Object.fromEntries(c.platforms.map((p) => [p, cur?.platforms?.[p] ?? (c.done.includes(p) ? { state: 'posted', via: 'earlier' } : { state: 'waiting' })]));
    if (!cur) items[c.key] = { ...c, digest, state: 'proposed', proposed_at: now, platforms };
    else if (cur.state === 'proposed' && cur.digest !== digest) items[c.key] = { ...cur, ...c, digest, platforms };
    else items[c.key] = { ...cur, file: c.file, platforms };
  }
  return { items };
}

/** The owner's decision on one video. Pure; throws when it does not fit. */
export function decide(state, key, verdict, { note = '', via = 'cli', now }) {
  const it = state.items?.[key];
  if (!it) throw new Error(`no cross-post ${key}`);
  if (it.state !== 'proposed') throw new Error(`${key} is already ${it.state}`);
  if (verdict === 'reject' && String(note).trim().length < 3) throw new Error('say why');
  return { items: { ...state.items, [key]: { ...it, state: verdict === 'approve' ? 'approved' : 'rejected', decided_at: now, via, ...(verdict === 'reject' ? { note: String(note).trim().slice(0, 500) } : {}) } } };
}

/**
 * The next post to make: the oldest approved video with a platform still waiting whose last post
 * (any cross-post, or `lastPost(platform)` from pacing, which includes the daily cards) is at least
 * GAP_MS ago. With `key`, only that video. Pure.
 */
export function nextPost(state, nowMs, lastPost = () => 0, key = null) {
  const posted = {};
  for (const it of Object.values(state.items ?? {})) for (const [p, s] of Object.entries(it.platforms ?? {})) {
    if (s.at && ['posted', 'draft'].includes(s.state)) posted[p] = Math.max(posted[p] ?? 0, Date.parse(s.at) || 0);
  }
  const ready = (p) => nowMs - Math.max(posted[p] ?? 0, lastPost(p) ?? 0) >= GAP_MS;
  const approved = Object.values(state.items ?? {}).filter((i) => i.state === 'approved' && (!key || i.key === key)).sort((a, b) => String(a.decided_at).localeCompare(String(b.decided_at)));
  for (const it of approved) {
    for (const p of it.platforms ? Object.keys(it.platforms) : []) {
      const s = it.platforms[p];
      if (s.state === 'waiting' || (s.state === 'failed' && (s.tries ?? 0) < MAX_TRIES)) { if (ready(p)) return { key: it.key, platform: p }; }
    }
  }
  return null;
}

// ------------------------------------------------------------ host side

function readState(file = STATE_FILE()) { return readJson(file, { items: {} }); }
function saveState(s, file = STATE_FILE()) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(`${file}.tmp`, JSON.stringify(s, null, 1) + '\n');
  renameSync(`${file}.tmp`, file);
}
/** Read, change and save in one step: the crew tick and a publish-day run may work on the queue at the same time. */
function change(fn, file = STATE_FILE()) {
  mkdirSync(dirname(file), { recursive: true });
  return withLock(file, () => { const s = fn(readState(file)); saveState(s, file); return s; });
}
/** Record what happened on one platform, on the queue as it stands now. */
const settle = (key, platform, s) => change((st) => {
  const it = st.items[key]; it.platforms[platform] = s;
  if (Object.values(it.platforms).every((x) => ['posted', 'draft', 'skipped'].includes(x.state))) it.state = 'done';
  return st;
});

export function courses() {
  const c = readJson(join(ROOT, 'catalog', 'courses.json'), { semesters: [] });
  return c.semesters.flatMap((s) => (s.courses ?? []).map((x) => ({ ...x, semester: s.number })));
}

export async function repoCandidates() {
  const teasers = readJson(join(ROOT, 'specs/studio/teasers/media-teasers.json'), { items: [] }).items ?? [];
  const studioLedgers = [];
  const sd = join(ROOT, 'specs/studio');
  for (const c of existsSync(sd) ? readdirSync(sd, { withFileTypes: true }) : []) {
    if (!c.isDirectory() || ['teasers', 'packs', 'slides', 'flashcards'].includes(c.name)) continue;
    for (const f of readdirSync(join(sd, c.name))) {
      const m = f.match(/^media-unit-(\d+)\.json$/);
      const L = m ? readJson(join(sd, c.name, f), null) : null;
      if (L) studioLedgers.push({ course: L.course ?? c.name, unit: Number(L.unit ?? m[1]), items: L.items ?? [] });
    }
  }
  const packs = [];
  const pd = join(sd, 'packs');
  for (const c of existsSync(pd) ? readdirSync(pd) : []) for (const u of readdirSync(join(pd, c))) for (const t of readdirSync(join(pd, c, u))) {
    const dir = join(pd, c, u, t); const links = readJson(join(dir, 'links.json'), null);
    if (!links) continue;
    packs.push({ course: c, unit: Number(u.slice(5)), topic: Number(t.slice(6)), links, meta: readJson(join(dir, 'metadata.json'), {}),
      media: join(homedir(), 'studio-media', 'packs', c, u, t) });
  }
  const { socialMeta, loadScript } = await import('../notebook-studio/teaser.mjs');
  const teaserMeta = (t) => { try { return socialMeta(loadScript(t.id), t.locale, 'instagram'); } catch { return null; } };
  const lectures = publishedLectures().map((l) => ({ ...l, shorts: readJson(join(sd, 'lectures', l.key, 'shorts.json'), {}).shorts ?? [] }));
  return candidatesFrom({ teasers, studioLedgers, packs, lectures, courses: courses(), teaserMeta });
}

async function lastPacedPost(platform) {
  const { events } = await import('../media/pacing.mjs');
  const ev = events(`social.${platform}`);
  return ev.length ? Math.max(...ev.map((e) => Number(e.at) || Date.parse(e.at) || 0)) : 0;
}

/** Post at most one platform of one approved video; with `key`, of that video only. */
export async function run({ dry = false, now = Date.now(), key = null } = {}) {
  const state = readState();
  const last = {};
  for (const p of SHORT_PLATFORMS) last[p] = await lastPacedPost(p);
  const next = nextPost(state, now, (p) => last[p], key);
  if (!next) return 'crossposts: nothing due (no approved video, or every platform posted within 5 h)';
  const it = state.items[next.key];
  if (dry) return `[dry-run] would post ${next.key} to ${next.platform}`;
  const actions = await import('../media/actions.mjs');
  const { paceSocial, postVideo } = await import('../notebook-studio/social-post.mjs');
  const id = actions.actionId('crosspost', `${next.key}:${next.platform}`);
  const prev = actions.get(id);
  if (prev?.state === 'intent') return `crossposts: ${next.key} on ${next.platform} has an unsettled earlier attempt (${prev.at}); check ${next.platform}, then settle ${id}`;
  if (prev?.state === 'done') { settle(next.key, next.platform, { state: 'posted', ...prev.outcome, at: prev.doneAt }); return `crossposts: ${next.key} was already on ${next.platform}`; }
  // Social pacing first (media hours, caps): a hold writes no intent.
  try { await paceSocial(next.platform); } catch (e) { return `crossposts: ${next.platform} held: ${e.message}`; }
  const a = actions.begin('crosspost', `${next.key}:${next.platform}`, { key: next.key, platform: next.platform });
  if (a.state !== 'new') return `crossposts: ${next.key} on ${next.platform} is being posted by another run`;
  try {
    const r = await postVideo(next.platform, it.file, { caption: it.caption, title: it.title, vertical: it.vertical });
    actions.finish(a.id, { post_id: r.post_id ?? null, url: r.url ?? null });
    settle(next.key, next.platform, { state: r.state, post_id: r.post_id ?? null, url: r.url ?? null, at: new Date().toISOString() });
    return `crossposts: ${next.key} -> ${next.platform} ${r.state}${r.url ? ` ${r.url}` : ''}${r.state === 'draft' ? ' (TikTok inbox draft: post it from the app)' : ''}`;
  } catch (e) {
    // An error the platform returned before anything was posted is safe to retry; anything else
    // (a dropped connection mid-upload) may have posted, so the action stays unknown.
    const refused = / -> [45]\d\d /.test(e.message) || /takes vertical|unknown platform|not signed in/.test(e.message);
    if (refused) actions.abandon(a.id, e.message);
    const s = it.platforms[next.platform];
    settle(next.key, next.platform, { ...s, state: 'failed', tries: (s.tries ?? 0) + 1, error: e.message.slice(0, 300), at_failed: new Date().toISOString() });
    return `crossposts: ${next.key} -> ${next.platform} failed: ${e.message.slice(0, 200)}${refused ? '' : ' (outcome unknown: check the platform)'}`;
  }
}

/** What the owner queue shows: proposed videos waiting for the owner. */
export function proposed(state = readState()) {
  return Object.values(state.items ?? {}).filter((i) => i.state === 'proposed');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, key, ...rest] = process.argv.slice(2);
  const opt = (n) => { const i = rest.indexOf(n); return i >= 0 ? rest[i + 1] : undefined; };
  const now = new Date().toISOString();
  try {
    if (cmd === 'sync') {
      const cands = await repoCandidates(); const before = readState(); const after = change((s) => syncState(s, cands, now));
      const n = Object.keys(after.items).length - Object.keys(before.items ?? {}).length;
      console.log(`crossposts: ${n} new, ${proposed(after).length} waiting for the owner`);
    } else if (cmd === 'list') {
      for (const i of Object.values(readState().items)) if (process.argv.includes('--all') || i.state !== 'done') console.log(`${i.state.padEnd(9)} ${i.key} ${Object.entries(i.platforms).map(([p, s]) => `${p}:${s.state}`).join(' ')}`);
    } else if (cmd === 'approve' || cmd === 'reject') {
      if (!KEY_RE.test(key ?? '')) throw new Error('give a cross-post key (see list)');
      change((s) => decide(s, key, cmd, { note: rest.filter((x, i) => rest[i - 1] !== '--via' && x !== '--via').join(' '), via: opt('--via') ?? 'cli', now }));
      console.log(cmd === 'approve' ? `approved ${key}: posted one platform at a time, at least 5 h apart` : `rejected ${key}`);
    } else if (cmd === 'drafts-done') {
      let n = 0;
      change((s) => { for (const i of Object.values(s.items)) { const t = i.platforms?.tiktok; if (t?.state === 'draft' && !t.cleared_at) { t.cleared_at = now; n += 1; } } return s; });
      console.log(`cleared ${n} TikTok draft(s) from the list; nothing was posted`);
    } else if (cmd === 'run') console.log(await run({ dry: process.argv.includes('--dry-run') }));
    else throw new Error('usage: crossposts.mjs sync | list [--all] | approve <key> | reject <key> <note> | drafts-done | run [--dry-run]');
  } catch (e) { console.error(`crossposts: ${e.message}`); process.exit(1); }
}
