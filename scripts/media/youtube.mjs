#!/usr/bin/env node
// YouTube governed door (Feature 040, FR-009, #1096). Every outward YouTube step passes the same
// checks in code instead of in prose: the owner's stop switch and the anti-bot pacing (pace()),
// the action ledger (intent before, outcome after, never twice), and for going public the owner's
// recorded approval in the crew's media.json.
//
// The upload itself still runs through the youtube-uploader MCP (resumable upload, playlist,
// thumbnail); this script brackets it. Going public runs here, through the Data API, with the
// saved sign-in yt-describe.mjs already uses.
//
//   node scripts/media/youtube.mjs upload-intent <key> --title "<title>"
//       go <id>      -> call upload_video now, then upload-done
//       done <vid>   -> already uploaded (reconciled or recorded); do not upload again
//       hold: ...    -> exit 4, paced or stopped; hand off with the time
//   node scripts/media/youtube.mjs upload-done <key> <youtube_id>
//   node scripts/media/youtube.mjs upload-failed <key> "<error>"    (the MCP refused; nothing was uploaded)
//   node scripts/media/youtube.mjs publish <youtube_id> --teaser <key>
//   node scripts/media/youtube.mjs publish <youtube_id> --studio <COURSE>#<unit>:<item key>
//   node scripts/media/youtube.mjs publish <youtube_id> --lecture lecture-c06-1-ur
//   node scripts/media/youtube.mjs publish <youtube_id> --pack geng-300-1-2:short-01    (pack/publish.mjs release calls it)
//   node scripts/media/youtube.mjs captions <lecture key> <file.srt> --lang ur     once per video and language
//   node scripts/media/youtube.mjs comment  <lecture key>                          the drafted comment, once
//   node scripts/media/youtube.mjs playlist <lecture key>                          only when the video is public
//   node scripts/media/youtube.mjs pending                          actions with an unknown outcome
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { begin, finish, abandon, resolve as settle, unresolved, get, actionId } from './actions.mjs';
import { LICENCE_LECTURES, lectureGate, loadPackage } from './lecture/youtube-package.mjs';
import { loadPublish, packGate } from './pack/publish.mjs';

const API = 'https://www.googleapis.com/youtube/v3';
export const CHANNEL = 'UC7cQfkGkdNABCiyjmV5ZaFQ';
export const UPLOADS_PLAYLIST = `UU${CHANNEL.slice(2)}`;
const STATE_DIR = () => process.env.CREW_STATE_DIR || join(process.env.HOME, '.crew', 'mega-book');

/** Writable status fields; videos.update resets any it is not sent, so all are carried over. */
const WRITABLE = ['privacyStatus', 'embeddable', 'license', 'publicStatsViewable', 'selfDeclaredMadeForKids', 'containsSyntheticMedia'];

export function publicStatus(cur) {
  const s = {};
  for (const k of WRITABLE) if (cur?.[k] !== undefined) s[k] = cur[k];
  s.privacyStatus = 'public'; // publishAt is dropped: it schedules a private video, the opposite of now
  return s;
}

/**
 * The owner's approval to make `videoId` public, from the crew's media.json approvals.
 * Returns { ok: true, key } or { ok: false, why }.
 */
export function publishGate(approvals, { teaser, studio, lecture, pack, facts, digest }, videoId) {
  if (pack) return packGate(approvals, pack, videoId, facts);
  if (lecture) {
    const g = lectureGate(approvals, lecture, { digest, youtube_id: videoId });
    return g.ok ? { ok: true, key: `lecture:${lecture}` } : g;
  }
  if (teaser) {
    const p = approvals?.[teaser]?.publish;
    if (!p) return { ok: false, why: `no "crew publish ${teaser}" from the owner` };
    if (p.youtube_id && p.youtube_id !== videoId) return { ok: false, why: `the owner approved ${p.youtube_id} for ${teaser}, not ${videoId}` };
    return { ok: true, key: `teaser:${teaser}` };
  }
  if (studio) {
    const m = String(studio).match(/^([A-Z]{2,5}-\d{3})#(\d+):([\w-]+)$/);
    if (!m) return { ok: false, why: `--studio must be COURSE#unit:item, e.g. EFMP-301#4:t3-en-video` };
    const a = approvals?.studio?.[`${m[1]}#${m[2]}`];
    if (!a) return { ok: false, why: `no "crew approve-studio ${m[1]} ${m[2]}" from the owner` };
    if (!a.keys?.includes(m[3])) return { ok: false, why: `${m[3]} is not among the items the owner approved for ${m[1]} Unit ${m[2]}` };
    return { ok: true, key: `studio:${m[1].toLowerCase()}-${m[2]}:${m[3]}` };
  }
  return { ok: false, why: 'name the approval: --teaser <key>, --studio <COURSE>#<unit>:<item>, --lecture <key> or --pack <pack>:<item>' };
}

/** An uploaded video with this title, published (uploaded) at or after `sinceIso`, among recent uploads. */
export function matchUpload(items, title, sinceIso) {
  const since = Date.parse(sinceIso) - 60e3;
  const hit = (items ?? []).find((i) => i.snippet?.title === title && Date.parse(i.snippet?.publishedAt) >= since);
  return hit ? { youtube_id: hit.snippet.resourceId?.videoId ?? hit.contentDetails?.videoId } : null;
}

const UPLOAD_API = 'https://www.googleapis.com/upload/youtube/v3';
async function api(path, init = {}, base = API) {
  const { accessToken } = await import('../notebook-studio/yt-describe.mjs');
  const r = await fetch(`${base}${path}`, { ...init, headers: { Authorization: `Bearer ${await accessToken()}`, 'Content-Type': 'application/json', ...(init.headers ?? {}) } });
  const body = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${init.method ?? 'GET'} ${path.split('?')[0]} -> ${r.status} ${body.error?.message ?? ''}`);
  return body;
}

const recentUploads = async () => (await api(`/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId=${UPLOADS_PLAYLIST}`)).items;
export const videoStatus = async (id) => (await api(`/videos?part=status&id=${encodeURIComponent(id)}`)).items?.[0]?.status ?? null;

/** Title, description and status of one video, or null. */
export const videoFacts = async (id) => (await api(`/videos?part=snippet,status&id=${encodeURIComponent(id)}`)).items?.[0] ?? null;

async function paced(channel) {
  const { pace, PaceHold } = await import('./pacing.mjs');
  try { await pace(channel); return null; } catch (e) { if (e instanceof PaceHold) return e.message; throw e; }
}

/** A pacing hold: the command line prints it and exits 4; a caller in code catches it and stops there. */
export class Hold extends Error {}
const hold = (msg) => { throw new Hold(msg); };
export const crewApprovals = () => { try { return JSON.parse(readFileSync(join(STATE_DIR(), 'media.json'), 'utf8')).approvals ?? {}; } catch { return {}; } };

/**
 * Create a course playlist (owner, 2026-12-12: one per course and language). A playlist is public so
 * viewers can find it; the videos in it keep their own privacy, so a private video stays private.
 * The only place a playlist is created, here in the governed door. Pacing is the caller's
 * (playlists.mjs, `youtube.update`).
 */
export async function createPlaylist({ title, description, lang }) {
  const body = { snippet: { title, description, defaultLanguage: lang }, status: { privacyStatus: 'public' } };
  return (await api('/playlists?part=snippet,status', { method: 'POST', body: JSON.stringify(body) })).id;
}

export async function uploadIntent(key, title) {
  if (!title) throw new Error('upload-intent needs --title "<the exact upload title>"');
  const id = actionId('youtube.upload', key);
  const prev = get(id);
  if (prev?.state === 'done') return `done ${prev.outcome?.youtube_id ?? ''}`.trim();
  if (prev?.state === 'intent') {
    // An earlier upload never reported back: look before uploading again.
    const found = matchUpload(await recentUploads(), prev.payload?.title ?? title, prev.at);
    settle(id, found);
    if (found) return `done ${found.youtube_id}`;
  }
  const held = await paced('youtube.upload');
  if (held) hold(held);
  const b = begin('youtube.upload', key, { title });
  if (b.state === 'done') return `done ${b.record.outcome?.youtube_id ?? ''}`.trim();
  if (b.state === 'unknown') hold(`${id} is being uploaded by another run; check again later`);
  return `go ${b.id}`;
}

export async function uploadDone(key, youtubeId) {
  if (!/^[\w-]{6,}$/.test(youtubeId ?? '')) throw new Error('upload-done needs the new youtube_id');
  const { paceRecord } = await import('./pacing.mjs');
  finish(actionId('youtube.upload', key), { youtube_id: youtubeId });
  paceRecord('youtube.upload');
  // Every upload joins its course playlist (owner, 2026-12-12); a hold leaves it to the backfill.
  const { afterUpload } = await import('./playlists.mjs');
  return `recorded ${key} -> ${youtubeId}; ${await afterUpload(key, youtubeId)}`;
}

export async function publish(videoId, ref) {
  const approvals = crewApprovals();
  const pkg = ref.lecture ? loadPackage(ref.lecture) : null;
  if (pkg?.problems.length) throw new Error(`refused: ${pkg.problems.join('; ')}`);
  const packOf = ref.pack && !ref.facts ? /^(.+)-(\d+)-(\d+):/.exec(ref.pack) : null;
  const facts = ref.facts ?? (packOf ? loadPublish(packOf[1], Number(packOf[2]), Number(packOf[3])) : undefined);
  const g = publishGate(approvals, { ...ref, facts, digest: pkg?.digest }, videoId);
  if (!g.ok) throw new Error(`refused: ${g.why}; the video stays private`);
  const id = actionId('youtube.publish', g.key);
  const prev = get(id);
  if (prev?.state === 'done') return `done ${videoId} was already made public at ${prev.doneAt}`;
  if (prev?.state === 'intent') {
    const st = await videoStatus(videoId);
    settle(id, st?.privacyStatus === 'public' ? { youtube_id: videoId } : null);
    if (st?.privacyStatus === 'public') return `done ${videoId} is public (an earlier run set it)`;
  }
  const held = await paced('youtube.publish');
  if (held) hold(held);
  const cur = await videoStatus(videoId);
  if (!cur) throw new Error(`video ${videoId} not found on this channel`);
  const b = begin('youtube.publish', g.key, { youtube_id: videoId });
  if (b.state !== 'new') return `done ${videoId} (${b.state})`;
  try {
    await api('/videos?part=status', { method: 'PUT', body: JSON.stringify({ id: videoId, status: publicStatus(pkg ? { ...cur, containsSyntheticMedia: pkg.yt.contains_synthetic_media } : ref.pack ? { ...cur, containsSyntheticMedia: true } : cur) }) });
  } catch (e) {
    // A 4xx means YouTube refused the change; anything else leaves the outcome unknown for the next run.
    if (/-> 4\d\d /.test(e.message)) abandon(b.id, e.message);
    throw e;
  }
  const { paceRecord } = await import('./pacing.mjs');
  finish(b.id, { youtube_id: videoId });
  paceRecord('youtube.publish');
  return `published ${videoId} (${g.key})`;
}

// ------------------------------------------------------------ after a lecture is public (Feature 041, FR-14)

/** An unreported attempt younger than this may still be running, or not listed by YouTube yet. */
const SETTLE_MS = 15 * 60e3;

/**
 * One outward change that must never happen twice. `find` looks at YouTube first: what is already there is
 * recorded, not repeated. `call` makes the change and returns its outcome.
 */
export async function once(kind, key, payload, { find, call, wait = paced, records = true, nowMs = Date.now() }) {
  const id = actionId(kind, key); const prev = get(id);
  if (prev?.state === 'done') return { state: 'done', outcome: prev.outcome };
  if (prev?.state === 'intent' && nowMs - Date.parse(prev.at) < SETTLE_MS) hold(`${id} started ${prev.at} and has not reported back; look again in 15 minutes`);
  const found = await find();
  if (found) {
    if (prev?.state !== 'intent') begin(kind, key, payload);
    settle(id, found);
    return { state: 'found', outcome: found };
  }
  if (prev?.state === 'intent') settle(id, null);
  const held = await wait('youtube.update');
  if (held) hold(held);
  const b = begin(kind, key, payload);
  if (b.state !== 'new') hold(`${id} is being done by another run`);
  let outcome;
  try { outcome = await call(); } catch (e) {
    // Refused by YouTube, or held by pacing before it was sent: nothing changed, so a retry is safe.
    if (/-> 4\d\d /.test(e.message) || e.resetAt || e.unsent) abandon(b.id, e.message);
    if (e.resetAt) hold(e.message);
    throw e;
  }
  finish(b.id, outcome);
  if (records) { const { paceRecord } = await import('./pacing.mjs'); paceRecord('youtube.update'); }
  return { state: 'new', outcome };
}

/** The checked package of a lecture, with the owner's recorded yes for exactly these texts and files. */
export function approvedLecture(key) {
  const p = loadPackage(key);
  if (p.problems.length) throw new Error(`refused: ${p.problems.join('; ')}`);
  const g = lectureGate(crewApprovals(), key, { digest: p.digest, youtube_id: p.yt.youtube_id });
  if (!g.ok) throw new Error(`refused: ${g.why}; nothing was sent`);
  return p;
}

const mustBePublic = async (id) => { const st = await videoStatus(id); if (st?.privacyStatus !== 'public') throw new Error(`${id} is ${st?.privacyStatus ?? 'not on this channel'}; this step waits until it is public`); };

/** A caption track the channel uploaded in `lang`. YouTube's own automatic track ("asr") does not count. Pure. */
export const ownTrack = (items, lang) => (items ?? []).find((t) => t.snippet?.trackKind !== 'asr' && t.snippet?.language === lang) ?? null;

/** Upload the subtitles, about 400 API units, once per video and language. */
export async function captions(key, file, lang) {
  const p = approvedLecture(key);
  if (lang !== p.yt.captions.lang) throw new Error(`${key}: the approved subtitles are "${p.yt.captions.lang}", not "${lang}"`);
  const text = readFileSync(file, 'utf8');
  if (text !== p.srt) throw new Error(`${file} is not the subtitle file that was read and approved`);
  const id = p.yt.youtube_id;
  const r = await once('youtube.captions', `${key}:${lang}`, { youtube_id: id, sha256: p.yt.captions.sha256 }, {
    find: async () => { const t = ownTrack((await api(`/captions?part=snippet&videoId=${id}`)).items, lang); return t && { caption_id: t.id }; },
    call: async () => {
      const mark = randomUUID(); const meta = { snippet: { videoId: id, language: lang, name: '', isDraft: false } };
      const body = `--${mark}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${mark}\r\nContent-Type: application/octet-stream\r\n\r\n${text}\r\n--${mark}--`;
      return { caption_id: (await api('/captions?part=snippet&uploadType=multipart', { method: 'POST', body, headers: { 'Content-Type': `multipart/related; boundary=${mark}` } }, UPLOAD_API)).id };
    },
  });
  return r.state === 'new' ? `uploaded the ${lang} subtitles` : `the ${lang} subtitles are already on the video; nothing sent`;
}

const same = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
/** The channel's own top-level comment with this text. Pure. */
export function ownComment(items, text) {
  return (items ?? []).find((t) => { const s = t.snippet?.topLevelComment?.snippet; return s?.authorChannelId?.value === CHANNEL && same(s.textOriginal ?? s.textDisplay) === same(text); }) ?? null;
}

/** Post the drafted comment from the channel. Pinning it is a Studio step (lecture/studio.mjs). */
export async function comment(key) {
  const p = approvedLecture(key); const id = p.yt.youtube_id; const text = p.yt.pinned_comment;
  await mustBePublic(id);
  const r = await once('youtube.comment', key, { youtube_id: id }, {
    find: async () => { const t = ownComment((await api(`/commentThreads?part=snippet&videoId=${id}&maxResults=100&order=time&textFormat=plainText`)).items, text); return t && { comment_id: t.id }; },
    call: async () => ({ comment_id: (await api('/commentThreads?part=snippet', { method: 'POST', body: JSON.stringify({ snippet: { videoId: id, topLevelComment: { snippet: { textOriginal: text } } } }) })).id }),
  });
  return `${r.state === 'new' ? 'posted the comment' : 'the comment is already there; nothing sent'} (${r.outcome.comment_id})`;
}

/** Add a public lecture to the licence-lecture playlist, creating the playlist the first time. */
export async function lecturePlaylist(key) {
  const p = approvedLecture(key); const id = p.yt.youtube_id;
  await mustBePublic(id);
  const pl = await import('./playlists.mjs');
  // playlists.mjs records its own pacing; the wait before each change happens in once().
  const made = await once('youtube.playlist-create', `${LICENCE_LECTURES}-${p.lang}`, {}, { records: false,
    find: async () => { const x = await pl.findPlaylist(LICENCE_LECTURES, p.lang); return x && { playlist_id: x }; },
    call: async () => ({ playlist_id: await pl.ensurePlaylist(LICENCE_LECTURES, p.lang) }) });
  const list = made.outcome.playlist_id;
  const r = await once('youtube.playlist', key, { youtube_id: id, playlist_id: list }, { records: false,
    find: async () => ((await pl.inPlaylist(id, list)) ? { playlist_id: list } : null),
    call: async () => { await pl.addVideo(id, LICENCE_LECTURES, p.lang); return { playlist_id: list }; } });
  return `${r.state === 'new' ? 'added to' : 'already in'} the licence-lecture playlist (${list})`;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2);
  const opt = (n) => { const i = a.indexOf(`--${n}`); return i >= 0 ? a[i + 1] : undefined; };
  const [cmd, x, y] = a;
  const run = async () => {
    if (cmd === 'upload-intent') return uploadIntent(x, opt('title'));
    if (cmd === 'upload-done') return uploadDone(x, y);
    if (cmd === 'upload-failed') { abandon(actionId('youtube.upload', x), y ?? 'refused by the uploader'); return `released ${x}; a retry is safe`; }
    if (cmd === 'publish') return publish(x, { teaser: opt('teaser'), studio: opt('studio'), lecture: opt('lecture'), pack: opt('pack') });
    if (cmd === 'captions') return captions(x, y, opt('lang'));
    if (cmd === 'comment') return comment(x);
    if (cmd === 'playlist') return lecturePlaylist(x);
    if (cmd === 'pending') return unresolved().map((r) => `${r.id} since ${r.at}`).join('\n') || 'no action with an unknown outcome';
    throw new Error('usage: youtube.mjs upload-intent|upload-done|upload-failed|publish|captions|comment|playlist|pending (see the header)');
  };
  run().then((out) => console.log(out)).catch((e) => { if (e instanceof Hold) { console.log(`hold: ${e.message}`); process.exit(4); } console.error(e.message); process.exit(1); });
}
