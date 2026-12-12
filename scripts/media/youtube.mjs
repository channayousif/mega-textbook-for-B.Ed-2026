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
//   node scripts/media/youtube.mjs pending                          actions with an unknown outcome
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { begin, finish, abandon, resolve as settle, unresolved, get, actionId } from './actions.mjs';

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
export function publishGate(approvals, { teaser, studio }, videoId) {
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
  return { ok: false, why: 'name the approval: --teaser <key> or --studio <COURSE>#<unit>:<item>' };
}

/** An uploaded video with this title, published (uploaded) at or after `sinceIso`, among recent uploads. */
export function matchUpload(items, title, sinceIso) {
  const since = Date.parse(sinceIso) - 60e3;
  const hit = (items ?? []).find((i) => i.snippet?.title === title && Date.parse(i.snippet?.publishedAt) >= since);
  return hit ? { youtube_id: hit.snippet.resourceId?.videoId ?? hit.contentDetails?.videoId } : null;
}

async function api(path, init = {}) {
  const { accessToken } = await import('../notebook-studio/yt-describe.mjs');
  const r = await fetch(`${API}${path}`, { ...init, headers: { Authorization: `Bearer ${await accessToken()}`, 'Content-Type': 'application/json', ...(init.headers ?? {}) } });
  const body = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${init.method ?? 'GET'} ${path.split('?')[0]} -> ${r.status} ${body.error?.message ?? ''}`);
  return body;
}

const recentUploads = async () => (await api(`/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId=${UPLOADS_PLAYLIST}`)).items;
const videoStatus = async (id) => (await api(`/videos?part=status&id=${encodeURIComponent(id)}`)).items?.[0]?.status ?? null;

async function paced(channel) {
  const { pace, PaceHold } = await import('./pacing.mjs');
  try { await pace(channel); return null; } catch (e) { if (e instanceof PaceHold) return e.message; throw e; }
}

const hold = (msg) => { console.log(`hold: ${msg}`); process.exit(4); };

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
  const approvals = JSON.parse(readFileSync(join(STATE_DIR(), 'media.json'), 'utf8')).approvals ?? {};
  const g = publishGate(approvals, ref, videoId);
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
    await api('/videos?part=status', { method: 'PUT', body: JSON.stringify({ id: videoId, status: publicStatus(cur) }) });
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

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2);
  const opt = (n) => { const i = a.indexOf(`--${n}`); return i >= 0 ? a[i + 1] : undefined; };
  const [cmd, x, y] = a;
  const run = async () => {
    if (cmd === 'upload-intent') return uploadIntent(x, opt('title'));
    if (cmd === 'upload-done') return uploadDone(x, y);
    if (cmd === 'upload-failed') { abandon(actionId('youtube.upload', x), y ?? 'refused by the uploader'); return `released ${x}; a retry is safe`; }
    if (cmd === 'publish') return publish(x, { teaser: opt('teaser'), studio: opt('studio') });
    if (cmd === 'pending') return unresolved().map((r) => `${r.id} since ${r.at}`).join('\n') || 'no action with an unknown outcome';
    throw new Error('usage: youtube.mjs upload-intent|upload-done|upload-failed|publish|pending (see the header)');
  };
  run().then((out) => console.log(out)).catch((e) => { console.error(e.message); process.exit(1); });
}
