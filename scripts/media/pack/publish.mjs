#!/usr/bin/env node
/**
 * From a pack the owner checked to a pack that is public (Feature 038, stage 11):
 *   1. upload    the lesson, then each Short, all PRIVATE (the youtube-uploader MCP; paced, a few a day)
 *   2. gate      the owner sees the private links, titles and descriptions on the Decisions page
 *   3. release   after the yes: the lesson first, then one Short a day, each through youtube.mjs
 *   4. done      links.json has every public video; the topic page and cross-posting read it
 *
 *   node scripts/media/pack/publish.mjs next <course> <unit> <topic>                       what to upload now, as JSON
 *   node scripts/media/pack/publish.mjs uploaded <course> <unit> <topic> <item> <video id>  record a private upload
 *   node scripts/media/pack/publish.mjs release <course> <unit> <topic>                    make the next due video public
 *
 * The record is `uploads.json` beside the pack's texts. The owner's yes is `crew approve-pack ... publish`, tied to the
 * digest of every video id, title and description. Only youtube.mjs makes a video public, and it checks that yes again.
 * Do not import this file from any content gate.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, mediaDir, pad2, parseTopic, specDir } from './paths.mjs';
import { checkMetadata, youtubeArgs } from './metadata.mjs';

const PKT = 5 * 36e5;
const day = (t) => new Date(t + PKT).toISOString().slice(0, 10);
const json = (f) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } };
export const videoLink = (id) => `https://youtu.be/${id}`;

/** The uploader's key for an item. A video sent back after its upload is kept under `withdrawn`, and its successor needs a new key: under the old one the uploader answers "done" with the old video. Pure. */
export const uploadKey = (c, u, t, id, record) => { const n = (record?.withdrawn ?? []).filter((w) => w.item === id).length; return `${c}-${u}-${t}:pack-${id}${n ? `-v${n + 1}` : ''}`; };

/** What goes out, lesson first: [{ id, title, description, args }]. A Short names its lesson once that has an id. Pure. */
export function publishItems(meta, uploads = {}) {
  const lesson = uploads.longform?.youtube_id;
  const withLesson = lesson ? { ...meta, related_line: `Full lesson: ${videoLink(lesson)}` } : meta;
  return ['longform', ...(meta.shorts ?? []).map((s) => s.id)].map((id) => {
    const args = youtubeArgs(withLesson, id === 'longform' ? {} : { kind: 'short', shortId: id });
    return { id, title: args.upload_video.title, description: args.upload_video.description, args };
  });
}

/** The digest the owner's yes is tied to. Pure. */
export const publishDigest = (items, uploads) => createHash('sha256').update(JSON.stringify(items.map((i) => [i.id, uploads[i.id]?.youtube_id ?? null, i.title, i.description]))).digest('hex');

/** Everything the planner and the page need about a pack at this stage. Pure over its two files. */
export function publishFacts(meta, record) {
  const uploads = record?.items ?? {}; const items = publishItems(meta, uploads);
  const up = items.filter((i) => uploads[i.id]?.youtube_id); const out = items.filter((i) => uploads[i.id]?.published_at);
  return {
    sha: up.length === items.length ? publishDigest(items, uploads) : null,
    missing: items.filter((i) => !uploads[i.id]?.youtube_id).map((i) => i.id), waiting: items.filter((i) => !uploads[i.id]?.published_at).map((i) => i.id),
    last: out.map((i) => uploads[i.id].published_at).sort().at(-1) ?? null, progress: `up:${up.length} out:${out.length} of ${items.length}`,
    items: items.map((i) => ({ id: i.id, title: i.title, description: i.description, youtube_id: uploads[i.id]?.youtube_id ?? null })),
  };
}

/** Where the pack stands: upload, gate, rework, release, tomorrow or done. `decision` is the owner's latest on the pack. Pure. */
export function publishPhase(f, decision, now) {
  if (f.missing.length) return 'upload';
  if (!f.waiting.length) return 'done';
  const mine = decision?.gate === 'publish' && decision.sha === f.sha ? decision : null;
  if (!mine) return 'gate';
  if (mine.verdict !== 'approve') return 'rework';
  return f.last && day(Date.parse(f.last)) === day(now) ? 'tomorrow' : 'release';
}

const files = (c, u, t) => { const dir = specDir(c, u, t); return { dir, meta: join(dir, 'metadata.json'), record: join(dir, 'uploads.json'), links: join(dir, 'links.json') }; };
export const refOf = (c, u, t) => `${c}-${u}-${t}`;
/** A pack's facts from this checkout, or null without metadata. */
export function loadPublish(c, u, t) { const f = files(c, u, t); const meta = json(f.meta); return meta ? publishFacts(meta, json(f.record)) : null; }

/** The owner's yes for one video of a pack: `<course>-<unit>-<topic>:<item>`. Used by youtube.mjs. Pure. */
export function packGate(approvals, key, videoId, facts) {
  const m = /^([a-z]{2,6}-\d{3}-\d+-\d+):(longform|short-\d{2})$/.exec(key);
  if (!m) return { ok: false, why: '--pack must be <course>-<unit>-<topic>:<item>, e.g. geng-300-1-2:short-01' };
  const a = approvals?.packs?.[m[1]];
  if (a?.gate !== 'publish' || a.verdict !== 'approve') return { ok: false, why: `no "crew approve-pack ${m[1].replace(/-(\d+)-(\d+)$/, ' $1 $2')} publish" from the owner` };
  if (!facts?.sha || a.sha !== facts.sha) return { ok: false, why: `a video, title or description of ${m[1]} changed after the owner's yes; ask again` };
  if (facts.items.find((i) => i.id === m[2])?.youtube_id !== videoId) return { ok: false, why: `${videoId} is not the ${m[2]} the owner approved` };
  return { ok: true, key: `pack:${key}` };
}

/** Why a video on YouTube is not the private upload it should be, or null. Pure. */
export function uploadProblem(v, item) {
  if (!v) return 'no such video on this channel';
  if (v.status?.privacyStatus !== 'private') return `it is ${v.status?.privacyStatus}, not private: set it private first`;
  if (v.snippet?.title !== item.title) return `its title is "${v.snippet?.title}", not "${item.title}"`;
  if ((v.snippet?.description ?? '').trim() !== item.description.trim()) return 'its description is not the one in the metadata';
  // YouTube often leaves this field out of its answer even when it is set (seen 2027-01-01), so only a plain "no" counts.
  // The release sends it again with the switch to public.
  if (v.status?.containsSyntheticMedia === false) return 'the AI disclosure is not set: update_video with contains_synthetic_media true';
  return null;
}

/** links.json from what is public now. Pure. */
export function linksFrom(items, uploads, assets = {}) {
  const pub = items.filter((i) => uploads[i.id]?.published_at); const shorts = pub.filter((i) => i.id !== 'longform');
  return { ...(pub.some((i) => i.id === 'longform') ? { longform: videoLink(uploads.longform.youtube_id) } : {}),
    shorts: Object.fromEntries(shorts.map((i) => [i.id, `https://youtube.com/shorts/${uploads[i.id].youtube_id}`])), ...assets };
}

async function thumbnail(c, u, t, meta) {
  const out = join(mediaDir(c, u, t), 'thumbnail.jpg');
  if (!existsSync(out)) {
    const { buildThumbnail } = await import('../../notebook-studio/thumbnail.mjs');
    await buildThumbnail({ out, hook: meta.thumbnail_text?.[0] ?? meta.titles[0], badge: `${c.toUpperCase()} ${u}.${t}`, kind: 'video', locale: 'en', frameFrom: [{ file: join(mediaDir(c, u, t), 'longform.mp4'), skipEnd: 15 }] });
  }
  return out;
}

async function main([cmd, c, u, t, item, videoId]) {
  const { course, unit, topic } = parseTopic([c ?? '', u ?? '', t ?? '']);
  const f = files(course, unit, topic); const meta = json(f.meta);
  if (!meta) throw new Error('this pack has no metadata.json');
  const bad = checkMetadata(meta); if (bad.length) throw new Error(`fix the metadata first: ${bad.join('; ')}`);
  const record = json(f.record) ?? { items: {} }; const items = publishItems(meta, record.items);
  const save = () => writeFileSync(f.record, `${JSON.stringify(record, null, 2)}\n`);
  if (cmd === 'next') {
    const missing = items.find((i) => !record.items[i.id]?.youtube_id);
    if (!missing) { console.log(JSON.stringify({ done: 'every video is uploaded; the owner decides next' })); return; }
    const { digestNow } = await import('./preview.mjs');
    const qa = json(join(f.dir, 'qa.json'));
    if (qa?.verdict !== 'pass' || qa.digest !== digestNow(course, unit, topic)) throw new Error('the owner has not approved exactly these files; upload nothing');
    const key = uploadKey(course, unit, topic, missing.id, record);
    console.log(JSON.stringify({ item: missing.id, key, file_path: missing.id === 'longform' ? join(mediaDir(course, unit, topic), 'longform.mp4') : join(mediaDir(course, unit, topic), 'shorts', `${missing.id}.mp4`),
      upload_video: { ...missing.args.upload_video, contains_synthetic_media: true }, ...(missing.id === 'longform' ? { thumbnail: await thumbnail(course, unit, topic, meta) } : {}),
      then: `node scripts/media/pack/publish.mjs uploaded ${course} ${unit} ${topic} ${missing.id} <video id>` }, null, 1));
  } else if (cmd === 'uploaded') {
    const it = items.find((i) => i.id === item);
    if (!it || !/^[\w-]{11}$/.test(videoId ?? '')) throw new Error('usage: uploaded <course> <unit> <topic> <longform|short-NN> <video id>');
    if (Object.entries(record.items).some(([k, v]) => k !== item && v.youtube_id === videoId) || (record.withdrawn ?? []).some((w) => w.youtube_id === videoId)) throw new Error(`${videoId} is another or a withdrawn item of this pack`);
    const { videoFacts } = await import('../youtube.mjs');
    const why = uploadProblem(await videoFacts(videoId), it); if (why) throw new Error(`${item} is not recorded: ${why}`);
    record.items[item] = { youtube_id: videoId, uploaded_at: new Date().toISOString() }; save(); console.log(`recorded ${item}: ${videoId}, private`);
  } else if (cmd === 'release') {
    const facts = publishFacts(meta, record); const yt = await import('../youtube.mjs');
    const phase = publishPhase(facts, yt.crewApprovals().packs?.[refOf(course, unit, topic)], Date.now());
    if (phase !== 'release') { console.log(`nothing to release: ${phase}`); return; }
    const id = facts.waiting[0];
    // What the owner read must be what is on YouTube. Already public means an earlier run did it and was not recorded.
    const v = await yt.videoFacts(record.items[id].youtube_id);
    const why = v?.status?.privacyStatus === 'public' ? null : uploadProblem(v, items.find((i) => i.id === id)); if (why) throw new Error(`refused: ${id} stays private: ${why}`);
    console.log(await yt.publish(record.items[id].youtube_id, { pack: `${refOf(course, unit, topic)}:${id}`, facts }));
    record.items[id].published_at = new Date().toISOString(); save();
    const base = join('static', 'studio', course, `unit-${pad2(unit)}`, `topic-${pad2(topic)}`);
    const asset = (k, n) => (existsSync(join(ROOT, base, n)) ? { [k]: `/${join(base, n).replace(/^static\//, '')}` } : {});
    writeFileSync(f.links, `${JSON.stringify(linksFrom(items, record.items, { ...asset('infographic', 'infographic.en.webp'), ...asset('deck_pdf', 'deck.en.pdf') }), null, 2)}\n`);
    console.log(`${id} is public; links.json updated`);
  } else throw new Error('usage: publish.mjs next|uploaded|release <course> <unit> <topic> ...');
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2)).catch((e) => { console.error(`${e.constructor.name === 'Hold' ? 'hold: ' : ''}${e.message}`); process.exitCode = e.constructor.name === 'Hold' ? 4 : 1; });
