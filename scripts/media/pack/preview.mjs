#!/usr/bin/env node
/**
 * The final check of a content pack, on the Decisions page (Feature 042). A finished pack's videos exist only on
 * this host, so the owner had nothing to watch. This puts small copies of the lesson and its Shorts in the private
 * `lecture-previews` bucket (admins only, through signed links) and deletes them once the check is decided.
 *
 *   node scripts/media/pack/preview.mjs next                 make the copies of one waiting pack, tidy old ones
 *   node scripts/media/pack/preview.mjs pass <course> <unit> <topic> --sha <digest> --by "<who>"
 *                                                            write qa.json for the owner's yes; refuses changed files
 *
 * The owner's yes is tied to `digest`: the lesson, every Short and the metadata. Nothing here uploads to YouTube.
 * Do not import this file from any content gate.
 */
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, mediaDir, specDir } from './paths.mjs';
import { derive, nextStep, view } from './pack.mjs';
import { packProblems } from './shorts-check.mjs';

const BUCKET = 'lecture-previews';
const MAX_BYTES = 80 * 1024 * 1024;
const FILE = () => join(process.env.CREW_STATE_DIR || join(homedir(), '.crew', 'mega-book'), 'pack-previews.json');
const json = (f) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } };
export const packRef = (course, unit, topic) => `${course.toLowerCase()}-${unit}-${topic}`;

/** What the owner checks: the lesson, then the Shorts as made. */
export function packFiles(course, unit, topic, media = mediaDir(course, unit, topic)) {
  const shorts = existsSync(join(media, 'shorts')) ? readdirSync(join(media, 'shorts')).filter((f) => /^short-\d{2}\.mp4$/.test(f)).sort() : [];
  return [{ label: 'Lesson', file: join(media, 'longform.mp4') }, ...shorts.map((f) => ({ label: `Short ${Number(f.slice(6, 8))}`, file: join(media, 'shorts', f) }))].filter((x) => existsSync(x.file));
}
const metaFile = (c, u, t) => join(specDir(c, u, t), 'metadata.json');
/** Cheap test for "the same files as before": names, sizes and times. The digest is the real one. */
const signature = (files) => files.map((x) => { const s = statSync(x.file); return `${x.label}:${s.size}:${Math.round(s.mtimeMs)}`; }).join('|');
const digestOf = (files, meta) => { const h = createHash('sha256'); for (const x of files) h.update(createHash('sha256').update(readFileSync(x.file)).digest('hex')); return h.update(existsSync(meta) ? readFileSync(meta) : '').digest('hex'); };
const metaSha = (meta) => createHash('sha256').update(existsSync(meta) ? readFileSync(meta) : '').digest('hex');

/** The copies the page can show for a pack, or null when there are none for its present files. */
export function previewOf(course, unit, topic, { store = json(FILE()), files = packFiles(course, unit, topic), meta = metaFile(course, unit, topic) } = {}) {
  const p = store?.[packRef(course, unit, topic)];
  return p && p.signature === signature(files) && p.meta === metaSha(meta) ? { digest: p.digest, videos: p.videos } : null;
}

/** Where the copies go. The tick passes it in the environment, as for decisions-sync; the crew's checkout has no .env.local. */
export function storageAccess(env = process.env, file = join(ROOT, '.env.local')) {
  const local = existsSync(file) ? Object.fromEntries(readFileSync(file, 'utf8').split('\n').map((l) => l.match(/^([A-Z_]+)=(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].replace(/^"|"$/g, '')])) : {};
  const url = env.SUPABASE_URL || env.DOCUSAURUS_SUPABASE_URL || local.DOCUSAURUS_SUPABASE_URL; const key = env.SUPABASE_SERVICE_ROLE_KEY || local.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('no SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, in the environment or .env.local');
  return { url, key };
}

function client() {
  const { url, key } = storageAccess();
  const call = async (method, path, body, type) => {
    const res = await fetch(`${url}/storage/v1/object/${BUCKET}${path}`, { method, headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': type, 'x-upsert': 'true' }, body });
    if (!res.ok) throw new Error(`${method} preview: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`);
  };
  return { put: (path, file) => call('POST', `/${path}`, readFileSync(file), 'video/mp4'), remove: (paths) => call('DELETE', '', JSON.stringify({ prefixes: paths }), 'application/json') };
}

/** A small copy for a phone: the lesson at 480p. Shorts are small already. */
function small(file, out) {
  const r = spawnSync(join(ROOT, 'scripts/heavy.sh'), ['nice', '-n', '10', process.env.FFMPEG_DIR ? join(process.env.FFMPEG_DIR, 'ffmpeg') : 'ffmpeg', '-v', 'error', '-y', '-i', file,
    '-vf', 'scale=-2:480', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28', '-maxrate', '700k', '-bufsize', '1400k', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', out], { encoding: 'utf8' });
  if (r.status !== 0 || !existsSync(out)) throw new Error(`small copy failed: ${(r.stderr || `exit ${r.status}`).slice(-200)}`);
}

/** Every pack folder whose next step is the final check: [{ course, unit, topic }]. */
export function waitingPacks(root = join(ROOT, 'specs/studio/packs')) {
  const out = [];
  for (const c of existsSync(root) ? readdirSync(root) : []) for (const u of readdirSync(join(root, c))) for (const t of readdirSync(join(root, c, u))) {
    const unit = Number(u.replace('unit-', '')); const topic = Number(t.replace('topic-', ''));
    if (Number.isInteger(unit) && Number.isInteger(topic) && nextStep(derive(view(c, unit, topic)))?.stage === 'qa') out.push({ course: c, unit, topic });
  }
  return out;
}

/** The digest of the pack's files as they are now. */
export const digestNow = (c, u, t) => digestOf(packFiles(c, u, t), metaFile(c, u, t));

async function next() {
  const store = json(FILE()) ?? {}; const waiting = waitingPacks();
  const save = () => { writeFileSync(`${FILE()}.tmp`, `${JSON.stringify(store, null, 1)}\n`, { mode: 0o600 }); renameSync(`${FILE()}.tmp`, FILE()); };
  const refs = new Set(waiting.map((p) => packRef(p.course, p.unit, p.topic)));
  const gone = Object.keys(store).filter((k) => !refs.has(k));
  const todo = waiting.find((p) => packFiles(p.course, p.unit, p.topic).length && !previewOf(p.course, p.unit, p.topic, { store })
    && !packProblems(p.course, p.unit, p.topic).length); // a pack with known faults goes back to work first
  if (!gone.length && !todo) return;
  const api = client();
  for (const k of gone) { await api.remove(store[k].videos.map((v) => v.path)); delete store[k]; save(); console.log(`${k}: decided, its copies are deleted`); }
  if (!todo) return;
  const { course, unit, topic } = todo; const ref = packRef(course, unit, topic);
  const files = packFiles(course, unit, topic); const meta = metaFile(course, unit, topic);
  const before = signature(files); const digest = digestOf(files, meta); const dir = mkdtempSync(join(tmpdir(), 'pack-preview-'));
  try {
    const videos = [];
    for (const x of files) {
      let send = x.file;
      if (x.label === 'Lesson') { send = join(dir, 'lesson.mp4'); small(x.file, send); }
      if (statSync(send).size > MAX_BYTES) throw new Error(`${x.label} is over 80 MB`);
      const path = `packs/${ref}/${digest.slice(0, 16)}/${x.label.toLowerCase().replace(' ', '-')}.mp4`;
      await api.put(path, send); videos.push({ label: x.label, path });
    }
    if (signature(packFiles(course, unit, topic)) !== before) throw new Error('the files changed while the copies were made; the next run makes them again');
    const old = (store[ref]?.videos ?? []).map((v) => v.path).filter((p) => !videos.some((v) => v.path === p));
    store[ref] = { digest, signature: before, meta: metaSha(meta), videos, at: new Date().toISOString() }; save();
    if (old.length) await api.remove(old);
    console.log(`${ref}: ${videos.length} video(s) ready to watch on the Decisions page`);
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

/** The record of the owner's yes. Refuses when any file is not the one the owner watched. */
export function passRecord({ digest, sha, by, at }) {
  if (!by) throw new Error('--by is missing');
  if (!sha || sha !== digest) throw new Error('the pack changed after the owner decided; change nothing and leave it for a new check');
  return { verdict: 'pass', by, at, digest: sha, notes: '' };
}

async function main([cmd, course, unit, topic, ...rest]) {
  if (cmd === 'next') return next();
  const opt = (n) => { const i = rest.indexOf(`--${n}`); return i >= 0 ? rest[i + 1] : undefined; };
  if (cmd !== 'pass' || !/^[a-z]{2,6}-\d{3}$/.test(course ?? '') || !(Number(unit) >= 0) || !(Number(topic) > 0)) throw new Error('usage: preview.mjs next | pass <course> <unit> <topic> --sha <digest> --by "<who>"');
  const rec = passRecord({ digest: digestNow(course, Number(unit), Number(topic)), sha: opt('sha'), by: opt('by'), at: new Date().toISOString() });
  writeFileSync(join(specDir(course, Number(unit), Number(topic)), 'qa.json'), `${JSON.stringify(rec, null, 2)}\n`);
  console.log('wrote qa.json');
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2)).catch((e) => { console.error(e.message); process.exitCode = 1; });
