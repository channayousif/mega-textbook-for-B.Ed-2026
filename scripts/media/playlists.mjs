#!/usr/bin/env node
// One YouTube playlist per course and language (owner, 2026-12-12): "<CODE> <full course name>
// (English)" and "(Urdu)". Each holds that course's lessons, Shorts and audio briefs in that
// language. A video may also stay in the audio-brief and teaser playlists. A playlist is created
// the first time a course needs one. Every upload is added through `youtube.mjs upload-done`, and
// `backfill` adds the videos already on the channel.
//
//   node scripts/media/playlists.mjs list                  the registry
//   node scripts/media/playlists.mjs add <video id> <COURSE> <en|ur>
//   node scripts/media/playlists.mjs backfill [--max N] [--dry-run]
//
// Every API write (creating a playlist, adding a video) is a `youtube.update` under media pacing,
// so it runs only in media hours, with gaps and the hourly and daily caps. On a hold the command
// stops; backfill picks up where it left off. Unlisted videos are left out: they are site embeds and
// drafts, kept out of public lists on purpose. The registry is host state
// (~/studio-media/youtube/playlists.json, override YT_PLAYLISTS_FILE), seeded with EFMP-301's pair
// (owner, 2026-11-09). Do not import this file from any content gate.
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { LICENCE_LECTURES, parseKey } from './lecture/youtube-package.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const API = 'https://www.googleapis.com/youtube/v3';
const CHANNEL = 'UC7cQfkGkdNABCiyjmV5ZaFQ';
export const REGISTRY_FILE = () => process.env.YT_PLAYLISTS_FILE || join(homedir(), 'studio-media', 'youtube', 'playlists.json');
export const SEED = { 'EFMP-301': { en: 'PLBPGR4jAnhh4', ur: 'PLZVdgN09a2qs' } };
export const LANG_NAME = { en: 'English', ur: 'Urdu' };

/** Course code and language of a video from its title. Urdu script means Urdu. Pure. */
export function videoFacts(title = '') {
  const code = String(title).match(/\b([A-Z]{4}-\d{3})\b/)?.[1] ?? null;
  return { code, lang: /[؀-ۿ]/.test(title) ? 'ur' : 'en' };
}

/** Course and language of a governed upload key (`efmp-301-4:t3-ur-video`, `efmp-406-ur`). Pure. */
export function keyFacts(key = '') {
  const lecture = parseKey(String(key));
  if (lecture) return { code: LICENCE_LECTURES, lang: lecture.lang };
  const code = String(key).match(/^([a-z]{4}-\d{3})/i)?.[1]?.toUpperCase() ?? null;
  return { code, lang: /(^|[-:_])ur([-:_.]|$)/i.test(String(key)) ? 'ur' : 'en' };
}

/** The playlist's title and description for a course and language. Pure. */
export function playlistMeta(code, lang, courses) {
  if (code === LICENCE_LECTURES) {
    return {
      title: `Teaching Licence lectures (${LANG_NAME[lang]})`,
      description: `${lang === 'ur' ? 'ٹیچنگ لائسنس کی تیاری کے مختصر لیکچر، آسان اردو میں۔ ' : ''}Short lectures for the teaching licence in ${LANG_NAME[lang]}, from the free textbook at https://textbook.com.pk/licence/.`,
    };
  }
  const c = courses.find((x) => x.code === code);
  if (!c) return null;
  return {
    title: `${code} ${c.title_en} (${LANG_NAME[lang]})`,
    description: `${code} ${c.title_en}${lang === 'ur' ? ` (${c.title_ur ?? ''})`.replace(' ()', '') : ''}: lessons, Shorts and audio briefs in ${LANG_NAME[lang]}, from the free B.Ed textbook at https://textbook.com.pk.`,
  };
}

/** Which videos backfill must add: public or private, with a known course, not yet in its list. Pure. */
export function backfillPlan(videos, registry, members, knownCodes) {
  const out = [];
  for (const v of videos) {
    if (!['public', 'private'].includes(v.privacy)) continue;
    const { code, lang } = videoFacts(v.title);
    if (!code || !knownCodes.has(code)) continue;
    const pl = registry[code]?.[lang];
    if (pl && members.get(pl)?.has(v.id)) continue;
    out.push({ id: v.id, code, lang, title: v.title });
  }
  return out;
}

export function courses() {
  const c = JSON.parse(readFileSync(join(ROOT, 'catalog', 'courses.json'), 'utf8'));
  return c.semesters.flatMap((s) => s.courses ?? []);
}

export function readRegistry(file = REGISTRY_FILE()) {
  let reg = {};
  try { reg = JSON.parse(readFileSync(file, 'utf8')).courses ?? {}; } catch { /* first run */ }
  for (const [code, ids] of Object.entries(SEED)) reg[code] = { ...ids, ...(reg[code] ?? {}) };
  return reg;
}

function saveRegistry(reg, file = REGISTRY_FILE()) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(`${file}.tmp`, JSON.stringify({ courses: reg }, null, 2) + '\n');
  renameSync(`${file}.tmp`, file);
}

async function api(path, init = {}) {
  const { accessToken } = await import('../notebook-studio/yt-describe.mjs');
  const r = await fetch(`${API}${path}`, { ...init, headers: { Authorization: `Bearer ${await accessToken()}`, 'Content-Type': 'application/json', ...(init.headers ?? {}) } });
  const body = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${init.method ?? 'GET'} ${path.split('?')[0]} -> ${r.status} ${body.error?.message ?? ''}`);
  return body;
}

class Held extends Error {}
async function paced() {
  const { paceCheck } = await import('./pacing.mjs');
  const d = paceCheck('youtube.update');
  if (!d.ok) throw new Held(`hold: ${d.reason ?? 'youtube.update'}${d.resetAt ? ` (next ${d.resetAt})` : ''}`);
}
const record = async () => (await import('./pacing.mjs')).paceRecord('youtube.update');

async function pages(path) {
  const items = []; let tok = '';
  do { const b = await api(`${path}${tok ? `&pageToken=${tok}` : ''}`); items.push(...(b.items ?? [])); tok = b.nextPageToken ?? ''; } while (tok);
  return items;
}

/** The playlist a course and language already has, from the registry or by its title on the channel; or null. */
export async function findPlaylist(code, lang, { reg = readRegistry(), list = courses() } = {}) {
  if (reg[code]?.[lang]) return reg[code][lang];
  const meta = playlistMeta(code, lang, list);
  return (await pages('/playlists?part=snippet&mine=true&maxResults=50')).find((p) => p.snippet.title === meta?.title)?.id ?? null;
}

export const inPlaylist = async (videoId, pl) => Boolean((await api(`/playlistItems?part=id&maxResults=1&playlistId=${pl}&videoId=${encodeURIComponent(videoId)}`)).items?.length);

/** YouTube answers 404 for a few seconds after a playlist is made (seen 2026-12-30). Wait until it can be read. */
export async function untilListed(pl, { look = () => api(`/playlistItems?part=id&maxResults=1&playlistId=${pl}`), tries = 12, sleep = (ms) => new Promise((r) => setTimeout(r, ms)) } = {}) {
  for (let i = 1; ; i += 1) {
    try { await look(); return i; } catch (e) { if (!/-> 404 /.test(e.message) || i >= tries) throw e; }
    await sleep(5000);
  }
}

/** The playlist for a course and language, created (paced) when it does not exist yet. */
export async function ensurePlaylist(code, lang, { reg = readRegistry(), list = courses() } = {}) {
  if (reg[code]?.[lang]) return reg[code][lang];
  const meta = playlistMeta(code, lang, list);
  if (!meta) throw new Error(`${code} is not in catalog/courses.json`);
  // An earlier run may have created it and died before saving: look on the channel first.
  let id = await findPlaylist(code, lang, { reg, list });
  if (!id) {
    await paced();
    const { createPlaylist } = await import('./youtube.mjs');
    id = await createPlaylist({ title: meta.title, description: meta.description, lang });
    await record();
    await untilListed(id);
  }
  reg[code] = { ...(reg[code] ?? {}), [lang]: id };
  saveRegistry(reg);
  return id;
}

/** Add one video to its course playlist (paced); a video already there is left alone. */
export async function addVideo(videoId, code, lang, opts = {}) {
  if (code === LICENCE_LECTURES) {
    // A lecture may be unlisted on purpose; it joins its public playlist only once it is public itself.
    const { videoStatus } = await import('./youtube.mjs');
    if ((await videoStatus(videoId))?.privacyStatus !== 'public') throw new Error(`${videoId} is not public; a lecture joins its playlist only then`);
  }
  const pl = await ensurePlaylist(code, lang, opts);
  if (await inPlaylist(videoId, pl)) return `${videoId} is already in ${code} ${LANG_NAME[lang]} (${pl})`;
  await paced();
  await api('/playlistItems?part=snippet', { method: 'POST', body: JSON.stringify({ snippet: { playlistId: pl, resourceId: { kind: 'youtube#video', videoId } } }) });
  await record();
  return `added ${videoId} to ${code} ${LANG_NAME[lang]} (${pl})`;
}

/** After a governed upload: add the video to its course playlist, never failing the upload. */
export async function afterUpload(key, videoId) {
  const { code, lang } = keyFacts(key);
  if (!code) return `no course in ${key}; playlist left to backfill`;
  if (code === LICENCE_LECTURES) return 'the licence-lecture playlist waits until the video is public (lecture/after-publish.mjs)';
  try { return await addVideo(videoId, code, lang); } catch (e) { return `playlist add deferred to backfill: ${e.message}`; }
}

export async function backfill({ max = 5, dry = false } = {}) {
  // Spend no API quota on listing while a write could not happen anyway (outside media hours, caps).
  if (!dry) await paced();
  const reg = readRegistry(); const list = courses();
  const known = new Set(list.map((c) => c.code));
  const ids = (await pages(`/playlistItems?part=contentDetails&maxResults=50&playlistId=UU${CHANNEL.slice(2)}`)).map((i) => i.contentDetails.videoId);
  const videos = [];
  for (let i = 0; i < ids.length; i += 50) {
    const b = await api(`/videos?part=snippet,status&id=${ids.slice(i, i + 50).join(',')}`);
    for (const v of b.items ?? []) videos.push({ id: v.id, title: v.snippet.title, privacy: v.status.privacyStatus });
  }
  const members = new Map();
  for (const pl of new Set(Object.values(reg).flatMap((x) => Object.values(x)))) {
    members.set(pl, new Set((await pages(`/playlistItems?part=contentDetails&maxResults=50&playlistId=${pl}`)).map((i) => i.contentDetails.videoId)));
  }
  const plan = backfillPlan(videos, reg, members, known);
  if (dry) return [`${plan.length} video(s) to add:`, ...plan.map((p) => `  ${p.code} ${p.lang} ${p.id} ${p.title.slice(0, 70)}`)].join('\n');
  const done = [];
  for (const p of plan.slice(0, max)) {
    try { done.push(await addVideo(p.id, p.code, p.lang, { reg, list })); } catch (e) {
      if (e instanceof Held) { done.push(e.message); break; }
      throw e;
    }
  }
  return [`backfill: ${plan.length} to add, ${done.filter((d) => d.startsWith('added')).length} added this run`, ...done].join('\n');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, ...a] = process.argv.slice(2);
  const opt = (n) => { const i = a.indexOf(n); return i >= 0 ? a[i + 1] : undefined; };
  try {
    if (cmd === 'list') console.log(JSON.stringify(readRegistry(), null, 2));
    else if (cmd === 'add') {
      if (!a[0] || !a[1] || !LANG_NAME[a[2]]) throw new Error('usage: playlists.mjs add <video id> <COURSE> <en|ur>');
      console.log(await addVideo(a[0], a[1].toUpperCase(), a[2]));
    } else if (cmd === 'backfill') console.log(await backfill({ max: Number(opt('--max') ?? 5), dry: a.includes('--dry-run') }));
    else throw new Error('usage: playlists.mjs list | add <video id> <COURSE> <en|ur> | backfill [--max N] [--dry-run]');
  } catch (e) {
    console.error(`playlists: ${e.message}`);
    process.exit(e instanceof Held ? 4 : 1);
  }
}
