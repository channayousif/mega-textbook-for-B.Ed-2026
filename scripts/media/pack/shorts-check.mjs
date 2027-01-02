#!/usr/bin/env node
/**
 * The check a pack's videos must pass before the owner sees them (Feature 038; owner, 2027-01-01: "make sure the short
 * video starts with unique idea and ends properly", and "unclear audio").
 *
 *   node scripts/media/pack/shorts-check.mjs ranges <course> <unit> <topic> [--from S] [--to S]   clean ranges to choose from
 *   node scripts/media/pack/shorts-check.mjs plan <course> <unit> <topic>     the chosen ranges, before anything is made
 *   node scripts/media/pack/shorts-check.mjs run <course> <unit> <topic>      the finished files; writes shorts-check.json
 *
 * `plan` reads only text. `run` also listens: it measures each file's sound and has every Short transcribed again, so a
 * file that differs from its plan, or speech nobody can make out, is found. The crew reads `packProblems` on every tick
 * and sends a pack with problems back to work instead of asking the owner. Do not import this file from any content gate.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mediaDir, parseTopic, specDir } from './paths.mjs';
import { cutProblems, norm, sentences, windows } from './highlights.mjs';

const json = (f) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; } };
const bin = (t) => (process.env.FFMPEG_DIR ? join(process.env.FFMPEG_DIR, t) : t);
/** True peak above this distorts on phones and after YouTube's own encoding; speech is clear when most words are heard. */
export const SOUND = { peak: -0.5, loud: [-16, -12.5], heard: 0.85 };
export const MAX_OVERLAP_S = 3;

/** The words spoken inside a range. Pure. */
export const wordsIn = (words, { start, end }) => words.filter((w) => w.word && w.start >= start - 0.1 && w.end <= end + 0.1).map((w) => w.word);
const tokens = (list) => list.flatMap((w) => norm(w).split(' ')).filter(Boolean);

/** What is wrong with the chosen ranges. `picks`: the approved candidates. Pure. */
export function planProblems(words, picks) {
  if (!words?.length) return ['the lesson has no transcript: run captions.mjs on longform.mp4 first'];
  const sents = sentences(words); const out = [];
  for (const p of picks) {
    for (const why of cutProblems(sents, p)) out.push(`${p.id}: ${why}`);
    if (String(p.idea ?? '').trim().split(/\s+/).length < 5) out.push(`${p.id}: no "idea": say in one sentence the one thing this Short teaches from start to end`);
  }
  const timed = picks.filter((p) => Number.isFinite(p.start) && p.start !== null && p.end > p.start);
  timed.forEach((a, i) => timed.slice(i + 1).forEach((b) => {
    const both = Math.min(a.end, b.end) - Math.max(a.start, b.start);
    if (both > MAX_OVERLAP_S) out.push(`${a.id} and ${b.id} share ${Math.round(both)} s of the lesson: each Short needs its own idea`);
  }));
  return out;
}

/**
 * Whether the lesson still says the narration at the right moments. The assembly can change the speed of the voice while
 * the picture keeps the narration's times (EFMP-301 4.1, 2026-12-09: 17 s ahead by minute 5, no word to be made out
 * after that), and every Short cut from it is wrong too. Compared in windows of 45 s. Pure.
 */
export function voiceProblems(narration, lesson, { window = 45, drift = 1.5 } = {}) {
  const key = (ws, i) => [0, 1, 2, 3].map((k) => norm(ws[i + k]?.word ?? '')).join(' ');
  const n = narration.filter((w) => norm(w.word ?? '')); const l = lesson.filter((w) => norm(w.word ?? ''));
  const at = new Map(); l.forEach((w, i) => { const k = key(l, i); at.set(k, at.has(k) ? null : w.start); });
  const bins = [];
  n.forEach((w, i) => { const b = (bins[Math.floor(w.start / window)] ??= { words: 0, off: [] }); b.words++; const t = at.get(key(n, i)); if (t != null) b.off.push(t - w.start); });
  for (let i = 0; i < bins.length; i++) {
    const b = bins[i]; if (!b || b.words < 20) continue;
    const off = b.off.sort((x, y) => x - y)[b.off.length >> 1];
    if (b.off.length < b.words * 0.3 || Math.abs(off) > drift) return [`longform: from about ${i * window} s the voice ${b.off.length < b.words * 0.3 ? 'cannot be made out' : `is ${Math.abs(off).toFixed(1)} s ${off < 0 ? 'ahead of' : 'behind'} the picture`}: put the sound of narration.mp4 back on the lesson, then make the transcript and every Short again`];
  }
  return [];
}

/** How far a heard Short follows its plan: { ratio, starts, ends }. Order matters, extra words do not. Pure. */
export function follows(planned, heard) {
  const a = tokens(planned); const b = tokens(heard);
  const row = new Array(b.length + 1).fill(0);
  for (const x of a) { let prev = 0; for (let j = 1; j <= b.length; j++) { const up = row[j]; row[j] = x === b[j - 1] ? prev + 1 : Math.max(up, row[j - 1]); prev = up; } }
  const near = (want, got) => want.filter((w) => got.includes(w)).length >= Math.ceil(want.length * 0.6);
  return { ratio: a.length ? row[b.length] / a.length : 0, starts: near(a.slice(0, 5), b.slice(0, 7)), ends: near(a.slice(-5), b.slice(-8)) };
}

/** What is wrong with a finished file's sound and speech. `planned` and `heard` are word lists, null for the lesson. Pure. */
export function soundProblems(label, { peak, loudness }, planned = null, heard = null) {
  const out = [];
  if (!(peak <= SOUND.peak)) out.push(`${label}: the sound peaks at ${peak} dB and distorts (limit ${SOUND.peak}): run frame.mjs again`);
  if (!(loudness >= SOUND.loud[0] && loudness <= SOUND.loud[1])) out.push(`${label}: loudness is ${loudness} LUFS, not about -14`);
  if (planned) {
    const f = follows(planned, heard ?? []);
    if (!f.starts) out.push(`${label}: the file does not start with the planned words "${planned.slice(0, 6).join(' ')}"`);
    if (!f.ends) out.push(`${label}: the file does not end with the planned words "${planned.slice(-6).join(' ')}"`);
    if (f.ratio < SOUND.heard) out.push(`${label}: only ${Math.round(f.ratio * 100)}% of the planned words can be made out: the speech is unclear or not the planned text`);
  }
  return out;
}

const packVideos = (media, picks) => [{ id: 'longform', file: join(media, 'longform.mp4') }, ...picks.map((p) => ({ id: p.id, file: join(media, 'shorts', `${p.id}.mp4`) }))];
const stamp = (file) => { const s = statSync(file); return `${s.size}:${Math.round(s.mtimeMs)}`; };

/** Everything that keeps a pack from the owner's final check. Cheap: it reads texts and file dates, never a video. */
export function packProblems(course, unit, topic, { spec = specDir(course, unit, topic), media = mediaDir(course, unit, topic) } = {}) {
  const picks = (json(join(spec, 'highlights.json'))?.candidates ?? []).filter((c) => c.approved);
  const lesson = join(media, 'longform.mp4'); const script = join(media, 'longform.en.words.json');
  if (!existsSync(script) || (existsSync(lesson) && statSync(script).mtimeMs < statSync(lesson).mtimeMs)) return ['longform: the lesson has no transcript of its present file: run captions.mjs on longform.mp4'];
  const words = json(script)?.words; const narration = json(join(media, 'narration.en.words.json'))?.words;
  const out = [...(words && narration ? voiceProblems(narration, words) : []), ...planProblems(words, picks)];
  const meta = new Map((json(join(spec, 'metadata.json'))?.shorts ?? []).map((s) => [s.id, s]));
  for (const p of picks) { const m = meta.get(p.id); if (!m || m.start !== p.start || m.end !== p.end) out.push(`${p.id}: metadata.json has other times than highlights.json`); }
  for (const id of meta.keys()) if (!picks.some((p) => p.id === id)) out.push(`${id}: in metadata.json but not an approved Short`);
  const rec = json(join(spec, 'shorts-check.json'))?.files ?? {};
  for (const v of packVideos(media, picks)) {
    if (!existsSync(v.file)) out.push(`${v.id}: not made yet`);
    else if (rec[v.id]?.stamp !== stamp(v.file) || (v.id !== 'longform' && rec[v.id].range !== picks.filter((p) => p.id === v.id).map((p) => `${p.start}-${p.end}`)[0])) out.push(`${v.id}: the finished file is not checked: run shorts-check.mjs run`);
  }
  return out;
}

/** Integrated loudness and true peak of a file's sound. */
export function measure(file) {
  const t = execFileSync('bash', ['-c', `"$0" -hide_banner -nostats -i "$1" -map 0:a:0 -af ebur128=peak=true -f null - 2>&1`, bin('ffmpeg'), file], { encoding: 'utf8', maxBuffer: 1 << 26 });
  return readMeasure(t);
}
/** The two numbers from ffmpeg's ebur128 summary. Pure. */
export function readMeasure(text) {
  const s = text.slice(text.lastIndexOf('Summary:'));
  const n = (re) => { const m = re.exec(s); return m ? Number(m[1]) : NaN; };
  return { loudness: n(/I:\s+(-?[\d.]+) LUFS/), peak: n(/Peak:\s+(-?[\d.]+) dBFS/) };
}

async function run(course, unit, topic) {
  const spec = specDir(course, unit, topic); const media = mediaDir(course, unit, topic);
  const picks = (json(join(spec, 'highlights.json'))?.candidates ?? []).filter((c) => c.approved);
  const words = json(join(media, 'longform.en.words.json'))?.words;
  const narration = json(join(media, 'narration.en.words.json'))?.words;
  const plan = [...(words && narration ? voiceProblems(narration, words) : []), ...planProblems(words, picks)]; if (plan.length) return plan;
  const { captionFile } = await import('./captions.mjs');
  const out = []; const files = {};
  for (const v of packVideos(media, picks)) {
    if (!existsSync(v.file)) { out.push(`${v.id}: not made yet`); continue; }
    const before = stamp(v.file); const m = measure(v.file); const p = picks.find((x) => x.id === v.id);
    const heard = p ? (await captionFile(v.file)).words.map((w) => w.word) : null;
    const bad = soundProblems(v.id, m, p ? wordsIn(words, p) : null, heard); out.push(...bad);
    if (!bad.length && stamp(v.file) === before) files[v.id] = { stamp: before, ...(p ? { range: `${p.start}-${p.end}` } : {}), ...m };
  }
  writeFileSync(join(spec, 'shorts-check.json'), `${JSON.stringify({ at: new Date().toISOString(), files }, null, 2)}\n`);
  return out;
}

async function main([cmd, c, u, t, ...rest]) {
  const { course, unit, topic } = parseTopic([c ?? '', u ?? '', t ?? '']);
  const opt = (n, d) => { const i = rest.indexOf(n); return i >= 0 ? Number(rest[i + 1]) : d; };
  const words = json(join(mediaDir(course, unit, topic), 'longform.en.words.json'))?.words;
  if (!words?.length) throw new Error('no longform.en.words.json: run captions.mjs on longform.mp4 first');
  if (cmd === 'ranges') {
    const sents = sentences(words); const from = opt('--from', 0); const to = opt('--to', Infinity);
    const list = windows(sents).filter((w) => w.start >= from && w.end <= to && !cutProblems(sents, w).length);
    for (const w of list) { const s = sents.filter((x) => x.start >= w.start && x.end <= w.end); console.log(`${w.start} ${w.end} (${Math.round(w.end - w.start)} s)\n  starts: ${s[0].text}\n  ends:   ${s.at(-1).text}`); }
    console.log(`${list.length} clean range(s)`);
    return;
  }
  const bad = cmd === 'plan' ? planProblems(words, (json(join(specDir(course, unit, topic), 'highlights.json'))?.candidates ?? []).filter((x) => x.approved)) : cmd === 'run' ? await run(course, unit, topic) : null;
  if (!bad) throw new Error('usage: shorts-check.mjs ranges|plan|run <course> <unit> <topic> [--from S] [--to S]');
  for (const b of bad) console.log(`- ${b}`);
  console.log(bad.length ? `${bad.length} problem(s)` : cmd === 'plan' ? 'the ranges are clean' : 'every file passes; wrote shorts-check.json');
  if (bad.length) process.exitCode = 1;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2)).catch((e) => { console.error(e.message); process.exitCode = 2; });
