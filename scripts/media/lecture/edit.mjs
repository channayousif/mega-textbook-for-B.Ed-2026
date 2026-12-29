#!/usr/bin/env node
/**
 * Lecture edit engine (Feature 041, T007): the owner's recording to a finished video.
 *
 *   node scripts/media/lecture/edit.mjs ingest <key> <files or folder...>   copy in, check picture and sound
 *   node scripts/media/lecture/edit.mjs align  <key>                        find every line, write the cut list
 *   node scripts/media/lecture/edit.mjs cut    <key>                        one camera file, one clean voice file
 *   node scripts/media/lecture/edit.mjs render <key> [--from <s> --to <s>]  the video, a small preview, subtitles
 *   node scripts/media/lecture/edit.mjs status <key>                        what to do next
 *
 * Add --sample to work on a script the owner has not approved, for tests only: the picture then says so,
 * and sync.mjs refuses to put it on the page.
 *
 * Media lives in ~/studio-media/lectures/<key>/{raw,work,out,pictures} and never enters git; the cut list,
 * specs/studio/lectures/<key>/edit.json, does. To correct a cut by hand, change its "parts" and set
 * "locked": true on that row; align then leaves it alone. Add "draft": true for a faulty line that a test
 * video may use until it is recorded again. If the presenter was not in the middle of
 * the frame, set "stand" (0 is the left edge, 1 the right), so the circle is centred on the face.
 * "speed": 1.15 plays voice and picture faster together with the pitch kept; only at the owner's word. The recording is only cut, framed and
 * corrected for light, colour and sound (FR-5). Nothing here uploads or publishes a video. Run cut and
 * render through scripts/heavy.sh.
 */
import { createHash } from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { captionFile, toSrt } from '../pack/captions.mjs';
import { fileSha, runOnKaggle } from '../kaggle-encode.mjs';
import { FPS, cutList, linesWithPause, silences } from './align.mjs';
import { forSpeed, lectureProps, subtitles } from './props.mjs';
import { load } from './script.mjs';
import { level, measure, pictureFilters, readLoudness } from './sound.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const STUDIO = join(ROOT, 'video-studio');
const MEDIA = process.env.LECTURE_MEDIA || join(homedir(), 'studio-media', 'lectures');
const VIDEO = new Set(['.mp4', '.mov', '.m4v', '.mkv', '.webm']);
const STEP = 0.05;
/** Longer renders go to Kaggle; the host also serves the live site. */
const LOCAL_SECONDS = 60;

const bin = (t) => (process.env.FFMPEG_DIR ? join(process.env.FFMPEG_DIR, t) : t);
/** A webcam file's sound can start later than its picture; this fills the gap, so both share one clock. */
export const ON_CLOCK = 'aresample=async=1:first_pts=0';
const readJson = (f) => JSON.parse(readFileSync(f, 'utf8'));
const writeJson = (f, v) => writeFileSync(f, `${JSON.stringify(v, null, 2)}\n`);
function ffmpeg(args) {
  const r = spawnSync(bin('ffmpeg'), ['-hide_banner', '-nostdin', '-y', ...args], { encoding: 'utf8', maxBuffer: 1 << 28 });
  if (r.status !== 0) throw new Error(`ffmpeg failed: ${(r.stderr ?? String(r.error)).slice(-900)}`);
  return r.stderr;
}
const seconds = (f) => Number(execFileSync(bin('ffprobe'), ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }));

const frameCount = (f) => Number(execFileSync(bin('ffprobe'), ['-v', 'error', '-count_packets', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f], { encoding: 'utf8' }).trim());

export const place = (key) => { const d = join(MEDIA, key); return { raw: join(d, 'raw'), work: join(d, 'work'), out: join(d, 'out'), pictures: join(d, 'pictures') }; };

/** Loudness of a file in dB, one value every STEP seconds, from its first audio track. */
export function levels(file) {
  const r = spawnSync(bin('ffmpeg'), ['-v', 'error', '-nostdin', '-i', file, '-map', '0:a:0', '-af', `${ON_CLOCK},highpass=f=80`, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], { maxBuffer: 1 << 30 });
  if (r.status !== 0) throw new Error(`could not read the sound of ${basename(file)}`);
  const pcm = new Int16Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.length >> 1); const size = 16000 * STEP;
  const out = []; let peak = 0; let clipped = 0;
  for (let i = 0; i + size <= pcm.length; i += size) {
    let sum = 0;
    for (let k = i; k < i + size; k++) { const v = Math.abs(pcm[k]); sum += v * v; if (v > peak) peak = v; if (v >= 32700) clipped += 1; }
    out.push(10 * Math.log10(sum / size / 32768 ** 2 + 1e-9));
  }
  return { levels: out, peak_db: 20 * Math.log10(peak / 32768 + 1e-9), clipped };
}

/** What a phone file is, from ffprobe. */
export function describe(probe) {
  const v = probe.streams.find((s) => s.codec_type === 'video'); const a = probe.streams.find((s) => s.codec_type === 'audio');
  if (!v) return { video: false, audio: !!a };
  const turn = Math.abs(Number(v.side_data_list?.find((s) => s.rotation !== undefined)?.rotation ?? v.tags?.rotate ?? 0)) % 180 === 90;
  const [n, d] = (v.avg_frame_rate ?? '0/1').split('/').map(Number);
  return { video: true, audio: !!a, width: turn ? v.height : v.width, height: turn ? v.width : v.height, fps: +(n / (d || 1)).toFixed(2), transfer: v.color_transfer ?? null, duration: Number(probe.format.duration) };
}

/** What is wrong with a recording, in words for the presenter. `sound`: { speech_db, room_db, clipped }. */
export function problemsOf(name, info, sound) {
  const out = []; const say = (t) => out.push(`${name}: ${t}`);
  if (!info.video) say('there is no picture in this file');
  else {
    if (info.height > info.width) say('the phone was upright; turn it sideways');
    else if (info.height < 720) say(`the picture is only ${info.height} lines high; record at 720p or higher`);
    if (info.fps && info.fps < 24) say(`only ${info.fps} pictures a second; set the phone to 30`);
  }
  if (!info.audio) { say('there is no sound in this file'); return out; }
  if (sound.clipped > 200) say('the voice is too loud and breaks up; move the microphone a little away');
  if (sound.speech_db < -42) say('the voice is very quiet; come closer to the microphone');
  if (sound.speech_db - sound.room_db < 14) say('the room is noisy; switch off the fan and AC, and close the windows');
  return out;
}

function guard(l, sample) {
  if (!l.approved && !sample) throw new Error(`the owner has not approved this version of ${l.script.key}. Run sync.mjs pull ${l.script.key} after the approval, or add --sample for a test.`);
}

async function ingest(l, paths, where) {
  const files = paths.flatMap((p) => (statSync(p).isDirectory() ? readdirSync(p).sort().map((f) => join(p, f)) : [p])).filter((f) => VIDEO.has(extname(f).toLowerCase()));
  if (!files.length) throw new Error('no video files there');
  mkdirSync(where.raw, { recursive: true }); mkdirSync(where.work, { recursive: true });
  const list = join(where.work, 'ingest.json'); const had = existsSync(list) ? readJson(list).files : [];
  for (const src of files) {
    const sha256 = await fileSha(src); const same = had.find((f) => f.sha256 === sha256);
    if (same) { console.log(`${basename(src)}: already here as ${same.name}`); continue; }
    let name = basename(src).replace(/[^\w.-]+/g, '-');
    // A second file under the same name is a new take, not a replacement.
    for (let n = 2; had.some((f) => f.name === name); n += 1) name = basename(src).replace(/[^\w.-]+/g, '-').replace(/(\.\w+)$/, `-${n}$1`);
    const to = join(where.raw, name);
    if (resolve(src) !== resolve(to)) copyFileSync(src, to);
    const info = describe(JSON.parse(execFileSync(bin('ffprobe'), ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', to], { encoding: 'utf8', maxBuffer: 1 << 26 })));
    let sound = null;
    if (info.audio) {
      const s = levels(to); const sorted = [...s.levels].sort((a, b) => a - b); const q = (p) => +(sorted[Math.floor(p * (sorted.length - 1))] ?? -90).toFixed(1);
      sound = { speech_db: q(0.9), room_db: q(0.08), peak_db: +s.peak_db.toFixed(1), clipped: s.clipped };
    }
    had.push({ name, sha256, ...info, sound, problems: problemsOf(name, info, sound) });
    console.log(`${name}: ${info.duration ? `${info.duration.toFixed(1)} s, ` : ''}${info.width ?? '-'}x${info.height ?? '-'}`);
  }
  writeJson(list, { key: l.script.key, files: had });
  const bad = had.flatMap((f) => f.problems); bad.forEach((p) => console.log(`  - ${p}`));
  console.log(bad.length ? `${bad.length} thing(s) to look at` : 'the files are good');
}

/** Cut points for speech recognition: in the longest pause of each stretch, so no word is split. */
export function chunkPoints(duration, quiet, most = 110) {
  const at = [0];
  while (duration - at.at(-1) > most) {
    const from = at.at(-1); const near = quiet.map((q) => ({ mid: (q.start + q.end) / 2, long: q.end - q.start })).filter((q) => q.mid > from + most * 0.35 && q.mid <= from + most);
    at.push(near.length ? near.sort((a, b) => b.long - a.long)[0].mid : from + most);
  }
  return [...at, duration];
}

async function wordsOf(f, where) {
  const cache = join(where.work, `words-${f.sha256.slice(0, 16)}.json`);
  if (existsSync(cache)) return readJson(cache);
  const src = join(where.raw, f.name); const quiet = silences(levels(src).levels, STEP);
  const split = (file, dir) => {
    const at = chunkPoints(f.duration, quiet);
    return at.slice(1).map((end, i) => {
      const path = join(dir, `part-${i}.mp3`);
      ffmpeg(['-v', 'error', '-ss', String(at[i]), '-i', file, '-t', String(end - at[i]), '-map', '0:a:0', '-af', `${ON_CLOCK},highpass=f=80`, '-ac', '1', '-ar', '16000', '-b:a', '48k', path]);
      return { path, seconds: end - at[i] };
    });
  };
  const r = await captionFile(src, { lang: 'ur', split });
  if (!r.words.length) throw new Error(`${f.name}: speech recognition gave no word times; try again later`);
  const v = { words: r.words, quiet }; writeJson(cache, v); return v;
}

const cutFile = (l) => join(dirname(l.file), 'edit.json');

async function align(l, where) {
  const { files } = readJson(join(where.work, 'ingest.json'));
  const usable = files.filter((f) => f.video && f.audio);
  if (!usable.length) throw new Error('no file has both picture and sound');
  const heard = [];
  for (const f of usable) heard.push({ ...f, ...(await wordsOf(f, where)) });
  const old = existsSync(cutFile(l)) ? readJson(cutFile(l)) : null;
  const { rows, retake, look } = cutList(linesWithPause(l.script), heard, old?.script_sha256 === l.sha256 ? old.lines : []);
  writeJson(cutFile(l), {
    key: l.script.key, script_sha256: l.sha256, ...(l.approved ? {} : { sample: true }),
    ...(old?.stand ? { stand: old.stand } : {}), ...(old?.speed ? { speed: old.speed } : {}), noise: old?.noise ?? 'light', picture: old?.picture ?? { exposure: 0, temperature: 6500 }, lines: rows, retake_lines: retake, look_at: look,
  });
  const twice = rows.filter((r) => r.takes > 1).map((r) => r.id);
  const drafts = rows.filter((r) => r.draft).length;
  console.log(`${rows.length - drafts} of ${rows.length - drafts + retake.length} lines found`);
  if (twice.length) console.log(`repeated lines, last good take used: ${twice.join(', ')}`);
  if (look.length) console.log(`check these by ear: ${look.join(', ')}`);
  for (const r of rows.filter((x) => x.freeze_s > 0.05)) console.log(`line ${r.id}: the silence was ${r.freeze_s.toFixed(1)} s short; the last picture is held`);
  if (retake.length) console.log(`record again: ${retake.join(', ')}`);
}

function readCut(l) {
  const e = existsSync(cutFile(l)) ? readJson(cutFile(l)) : null;
  if (!e) throw new Error('no cut list yet; run align first');
  if (e.script_sha256 !== l.sha256) throw new Error('the script changed after align; run align again');
  if (e.sample && l.approved) throw new Error('the cut list is from a test run; run align again');
  return e;
}
/** `stand` (where the face is across the frame, 0 to 1) changes the render only, not the cut. */
const renderDigest = (e) => `${digestOf(e)}${e.stand ? `-${e.stand}` : ''}`;
const digestOf = (e) => createHash('sha256').update(JSON.stringify([e.lines, e.noise, e.picture, ...(e.speed ? [e.speed] : [])])).digest('hex');

/** Each piece is cut on its own and then joined, so a long lecture never needs much memory. */
function cut(l, where, partial) {
  const e = readCut(l);
  if (e.retake_lines.length && !partial) throw new Error(`lines ${e.retake_lines.join(', ')} are missing; record them, or add --partial for a draft`);
  const files = Object.fromEntries(readJson(join(where.work, 'ingest.json')).files.map((f) => [f.name, f]));
  const used = [...new Set(e.lines.map((r) => r.file))];
  for (const n of used) if (!files[n] || !existsSync(join(where.raw, n))) throw new Error(`${n} is missing from ${where.raw}`);
  const size = used.every((n) => files[n].height >= 1080) ? { width: 1920, height: 1080 } : { width: 1280, height: 720 };
  const full = new Set(lectureProps(l.script, e.lines).beats.filter((b) => b.layout === 'full').map((b) => b.id));
  const dir = join(where.work, 'pieces'); rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  const names = []; let total = 0; const speed = e.speed ?? 1;
  if (!(speed >= 1 && speed <= 1.25)) throw new Error('speed is 1 to 1.25; faster no longer sounds like the presenter');
  for (const r of forSpeed(e.lines, speed)) r.parts.forEach(([a, b], i) => {
    const last = i === r.parts.length - 1;
    const real = Math.round((b - a) * FPS) + (last ? Math.round((r.hold_s ?? 0) * FPS) : 0); const n = real + (last ? Math.round((r.freeze_s ?? 0) * FPS) : 0);
    const t = n / FPS; const name = String(names.length).padStart(3, '0'); total += n;
    // Ten milliseconds of fade on each side, so a join never clicks.
    const sound = `aresample=48000:async=1:first_pts=0,atrim=end=${(real / FPS).toFixed(5)},afade=t=in:d=0.01,afade=t=out:st=${Math.max(0, real / FPS - 0.01).toFixed(4)}:d=0.01,apad,atrim=end=${t.toFixed(5)}`;
    ffmpeg(['-v', 'error', '-ss', a.toFixed(4), '-i', join(where.raw, r.file), '-map', '0:v:0',
      '-vf', `${pictureFilters(files[r.file], size, e.picture, full.has(r.id))},trim=end_frame=${real},tpad=stop=-1:stop_mode=clone`, '-frames:v', String(n),
      // Picture and sound apart, no B-frames, a clock that divides by 30: nothing is rounded when they are joined.
      '-map_metadata', '-1', '-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-g', '30', '-bf', '0', '-video_track_timescale', '30000', join(dir, `${name}.mp4`),
      '-map', '0:a:0', '-vn', '-af', sound, '-ac', '1', '-c:a', 'pcm_s16le', join(dir, `${name}.wav`)]);
    names.push(name);
  });
  for (const x of ['mp4', 'wav']) writeFileSync(join(dir, `${x}.txt`), names.map((n) => `file '${n}.${x}'\n`).join(''));
  const [camera, joined, voice] = ['camera.mp4', 'joined.wav', 'voice.wav'].map((n) => join(where.work, n));
  ffmpeg(['-v', 'error', '-f', 'concat', '-i', join(dir, 'mp4.txt'), '-map', '0:v', ...(speed === 1 ? ['-c', 'copy'] : ['-vf', `setpts=PTS/${speed},fps=${FPS},tpad=stop=-1:stop_mode=clone`, '-frames:v', String(Math.round(total / speed)), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-g', '30', '-bf', '0', '-video_track_timescale', '30000']), '-movflags', '+faststart', camera]);
  const want = Math.round(total / speed);
  if (frameCount(camera) !== want) throw new Error(`the camera file has ${frameCount(camera)} pictures, not ${want}; the voice would drift`);
  ffmpeg(['-v', 'error', '-f', 'concat', '-i', join(dir, 'wav.txt'), '-map', '0:a', ...(speed === 1 ? ['-c', 'copy'] : ['-af', `atempo=${speed},apad,atrim=end=${(want / FPS).toFixed(5)}`, '-c:a', 'pcm_s16le']), joined]);
  const m = readLoudness(ffmpeg(['-i', joined, '-af', measure(e.noise), '-f', 'null', '-']));
  ffmpeg(['-v', 'error', '-i', joined, '-af', level(e.noise, m), '-c:a', 'pcm_s16le', voice]);
  rmSync(dir, { recursive: true, force: true }); rmSync(joined, { force: true });
  writeJson(join(where.work, 'cut.json'), { digest: digestOf(e), size, sample: !!e.sample, loudness_before: Number(m.input_i) });
  console.log(`camera ${seconds(camera).toFixed(2)} s, voice ${seconds(voice).toFixed(2)} s, loudness ${m.input_i} to -16 LUFS`);
}

/** The picture on disk must be the one the owner approved with the script. */
export function checkPicture(file, sha256) {
  if (!existsSync(file)) throw new Error(`no picture ${file}`);
  if (createHash('sha256').update(readFileSync(file)).digest('hex') !== sha256) throw new Error(`${basename(file)} is not the approved picture; record its new hash in the script and ask again`);
}

/** The folder Remotion serves: the site's own fonts and logo, and the camera file. */
function stage(dir, camera, pictures = {}, from = '') {
  rmSync(dir, { recursive: true, force: true });
  for (const d of ['fonts', 'kit', 'pictures']) mkdirSync(join(dir, d), { recursive: true });
  for (const f of ['NotoNastaliqUrdu-Regular.woff2', 'Nunito-latin-variable.woff2']) copyFileSync(join(ROOT, 'static', 'fonts', f), join(dir, 'fonts', f));
  copyFileSync(join(ROOT, 'static', 'img', 'kit', 'horizontal-reverse.svg'), join(dir, 'kit', 'horizontal-reverse.svg'));
  if (camera) copyFileSync(camera, join(dir, 'camera.mp4'));
  for (const [name, p] of Object.entries(pictures)) { checkPicture(join(from, name), p.sha256); copyFileSync(join(from, name), join(dir, 'pictures', name)); }
}

/** Everything the Kaggle kernel needs in one file. Not named .tar: Kaggle unpacks archives itself. */
function bundle(where, props) {
  const dir = join(where.work, 'bundle'); rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  for (const f of ['package.json', 'package-lock.json', 'tsconfig.json']) copyFileSync(join(STUDIO, f), join(dir, f));
  cpSync(join(STUDIO, 'remotion', 'src'), join(dir, 'remotion', 'src'), { recursive: true });
  copyFileSync(join(ROOT, 'scripts', 'media', 'kaggle', 'render_animations.py'), join(dir, 'render_animations.py'));
  renameSync(join(where.work, 'public'), join(dir, 'public')); writeJson(join(dir, 'props.json'), props);
  const file = join(where.work, 'bundle.bin');
  // Fixed order and times, so the same edit gives the same bytes and an interrupted job is found again.
  execFileSync('tar', ['--sort=name', '--mtime=@0', '--owner=0', '--group=0', '--numeric-owner', '-cf', file, '-C', dir, '.']);
  rmSync(dir, { recursive: true, force: true });
  return file;
}

async function render(l, where, { from, to }) {
  const e = readCut(l); const done = join(where.work, 'cut.json');
  if (!existsSync(done) || readJson(done).digest !== digestOf(e)) throw new Error('the cut list changed; run cut again');
  const props = lectureProps(l.script, e.lines, { camera: 'camera.mp4', sample: !!e.sample, stand: e.stand, speed: e.speed });
  const part = from !== undefined || to !== undefined; const a = Math.max(0, from ?? 0); const b = Math.min(props.duration_s, to ?? props.duration_s);
  if (!(b > a)) throw new Error('--to must be after --from');
  mkdirSync(where.out, { recursive: true });
  const pub = join(where.work, 'public'); stage(pub, join(where.work, 'camera.mp4'), l.script.pictures, where.pictures);
  const silent = join(where.work, 'silent.mp4');
  if (b - a <= LOCAL_SECONDS) {
    const pf = join(where.work, 'props.json'); writeJson(pf, props);
    execFileSync('npx', ['remotion', 'render', 'remotion/src/index.ts', 'Lecture', silent, `--props=${pf}`, `--public-dir=${pub}`, `--frames=${Math.round(a * FPS)}-${Math.round(b * FPS) - 1}`, '--muted', '--crf=18', '--concurrency=1', '--log=error'], { cwd: STUDIO, stdio: 'inherit' });
    rmSync(pub, { recursive: true, force: true });
  } else {
    if (part) throw new Error(`a part longer than ${LOCAL_SECONDS} s is not rendered here; leave out --from and --to`);
    const file = bundle(where, props);
    await runOnKaggle(['-i', file, '-sha256', await fileSha(file), silent], { kernel: 'render_lecture.py', internet: true, maxMin: 300 });
    rmSync(file, { force: true });
  }
  const name = part ? `part-${Math.round(a)}-${Math.round(b)}` : 'master';
  const master = join(where.out, `${name}.mp4`);
  // The voice joins here, after the picture, so nothing in the render can move it.
  ffmpeg(['-v', 'error', '-i', silent, '-ss', a.toFixed(4), '-t', (b - a).toFixed(4), '-i', join(where.work, 'voice.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', master]);
  rmSync(silent, { force: true });
  if (!part) {
    ffmpeg(['-v', 'error', '-i', master, '-vf', 'scale=-2:480', '-c:v', 'libx264', '-preset', 'medium', '-crf', '27', '-maxrate', '900k', '-bufsize', '1800k', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', join(where.out, 'preview.mp4')]);
    writeFileSync(join(where.out, 'captions.ur.srt'), toSrt(subtitles(l.script, e.lines, e.speed)));
    writeJson(join(where.out, 'render.json'), { key: l.script.key, sample: !!e.sample, digest: renderDigest(e), master_sha256: await fileSha(master), preview_sha256: await fileSha(join(where.out, 'preview.mp4')) });
  }
  console.log(`${master} (${seconds(master).toFixed(1)} s)`);
}

function status(l, where) {
  const e = existsSync(cutFile(l)) ? readJson(cutFile(l)) : null; const k = l.script.key;
  const has = (f) => (existsSync(f) ? readJson(f) : null); const c = has(join(where.work, 'cut.json')); const r = has(join(where.out, 'render.json'));
  if (!l.approved) return `the script waits for the owner; then sync.mjs pull ${k}`;
  if (!has(join(where.work, 'ingest.json'))) return `edit.mjs ingest ${k} <folder>`;
  if (!e || e.sample || e.script_sha256 !== l.sha256) return `edit.mjs align ${k}`;
  if (e.retake_lines.length) return `sync.mjs checks ${k}, then wait for lines ${e.retake_lines.join(', ')}`;
  if (c?.digest !== digestOf(e)) return `heavy.sh edit.mjs cut ${k}`;
  if (r?.digest !== renderDigest(e)) return `heavy.sh edit.mjs render ${k}`;
  return `sync.mjs preview ${k} ${join(where.out, 'preview.mp4')} --round <n>`;
}

async function main(argv) {
  const flag = (n) => { const i = argv.indexOf(n); if (i < 0) return false; argv.splice(i, 1); return true; };
  const num = (n) => { const i = argv.indexOf(n); if (i < 0) return undefined; const v = Number(argv.splice(i, 2)[1]); if (!Number.isFinite(v)) throw new Error(`${n} needs seconds`); return v; };
  const sample = flag('--sample'); const partial = flag('--partial'); const range = { from: num('--from'), to: num('--to') };
  const [cmd, key, ...rest] = argv;
  const l = load(key); const where = place(key);
  if (cmd === 'status') { console.log(`next: ${status(l, where)}`); return; }
  if (cmd === 'ingest' && rest.length) { await ingest(l, rest, where); return; }
  if (!['align', 'cut', 'render'].includes(cmd)) throw new Error('usage: edit.mjs ingest <key> <files> | align|cut|render|status <key>');
  guard(l, sample);
  if (cmd === 'align') await align(l, where);
  else if (cmd === 'cut') cut(l, where, partial);
  else await render(l, where, range);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2)).catch((e) => { console.error(e.message); process.exitCode = 1; });
