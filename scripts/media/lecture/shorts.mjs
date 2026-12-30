#!/usr/bin/env node
/**
 * One or two Shorts from a finished lecture (Feature 041, FR-19).
 *
 *   node scripts/media/lecture/shorts.mjs propose <key> [--top 2]     write specs/studio/lectures/<key>/shorts.json
 *   scripts/heavy.sh node scripts/media/lecture/shorts.mjs cut <key> <short-01>   the draft video, for the owner to watch
 *
 * A Short is 20 to 40 seconds of whole script lines, so it starts and ends on a full thought. The cut puts the lecture
 * picture on the brand green, whole, with the script's words burned in large below it. Both commands work on this
 * host only. A Short is uploaded like any other video, with the key lecture-<key>-short-01-ur, after the owner has
 * watched it; its youtube_id and published_at then go into shorts.json, and its Related Video is set to the lecture.
 */
import { mkdtempSync, readFileSync, rmSync, existsSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LECTURES, allLines } from './script.mjs';
import { fullKey } from './after-publish.mjs';
import { loadPackage, outFile, srtCues } from './youtube-package.mjs';

export const SECONDS = { min: 20, max: 40 };
const DANGLING = /^(تو|پھر|اور|مگر|لیکن|یہ|وہ|اس|دوسرا|تیسرا|جواب)(?=\s)/u;
const HOOK = /؟|غلطی|ایک سوال|سوچیں|کیوں|اگر/u;

/** Script lines with their times in the video, from the subtitles (same words, same order). Pure. */
export function timedLines(script, cues) {
  let i = 0;
  return allLines(script).map((l) => {
    const from = i; let said = ''; const want = l.say.replace(/\s+/g, ' ').trim();
    while (i < cues.length && said.length < want.length) { said = said ? `${said} ${cues[i].text}` : cues[i].text; i += 1; }
    if (said !== want) throw new Error(`line ${l.id} does not match the subtitles`);
    return { id: l.id, section: l.section, say: want, start: cues[from].start, end: cues[i - 1].end };
  });
}

/** Runs of whole lines, scored and without overlap, best first. Pure. */
export function propose(lines, { top = 2 } = {}) {
  const all = [];
  for (let i = 0; i < lines.length; i += 1) for (let j = i; j < lines.length; j += 1) {
    const run = lines.slice(i, j + 1); const seconds = run.at(-1).end - run[0].start;
    if (seconds > SECONDS.max || (j > i && lines[j].start - lines[j - 1].end > 2)) break; // never across an answer pause
    if (seconds < SECONDS.min || /^(promise|recap|hook|exam)$/.test(run[0].section) || run.at(-1).say.endsWith('؟') || run[0].section !== run.at(-1).section) continue;
    const first = run[0].say; const why = []; let score = 0;
    if (DANGLING.test(first)) { score -= 3; why.push('starts in the middle of a thought'); }
    if (HOOK.test(first)) { score += 3; why.push('opens with a question or a common mistake'); }
    if (run.length > 1) { score += 1; why.push('has a turn'); }
    if (seconds >= 25 && seconds <= 35) { score += 1; why.push('good length'); }
    all.push({ start: +run[0].start.toFixed(2), end: +run.at(-1).end.toFixed(2), lines: run.map((l) => l.id), score, why, text: run.map((l) => l.say).join(' ') });
  }
  const out = [];
  for (const c of all.sort((a, b) => b.score - a.score || a.start - b.start)) if (out.length < top && !out.some((o) => c.start < o.end && o.start < c.end)) out.push(c);
  return out.map((c, n) => ({ id: `short-${String(n + 1).padStart(2, '0')}`, ...c }));
}

const ass = (s) => { const c = Math.max(0, Math.round(s * 100)); return `${Math.floor(c / 360000)}:${String(Math.floor(c / 6000) % 60).padStart(2, '0')}:${String(Math.floor(c / 100) % 60).padStart(2, '0')}.${String(c % 100).padStart(2, '0')}`; };
/** The Short's own subtitles, large Nastaliq under the picture. Pure. */
export function burnIn(cues, { start, end }) {
  const rows = cues.filter((c) => c.start >= start - 0.05 && c.end <= end + 0.05).map((c) => `Dialogue: 0,${ass(c.start - start)},${ass(c.end - start)},S,,0,0,0,,${c.text.replace(/[{}\\]/g, '')}`);
  return `[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 0\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, OutlineColour, BackColour, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV\nStyle: S,Noto Nastaliq Urdu,150,&H00EFF5F8,&H00433E12,&H00000000,1,0,0,8,60,60,1010\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n${rows.join('\n')}\n`;
}

function main([cmd, key, ...rest]) {
  if (!['propose', 'cut'].includes(cmd) || !key) throw new Error('usage: shorts.mjs propose <key> [--top 2] | cut <key> <short-01>');
  const p = loadPackage(fullKey(key));
  if (p.srt === null) throw new Error(`no ${p.srtFile}`);
  const cues = srtCues(p.srt); const file = join(LECTURES, p.key, 'shorts.json');
  if (cmd === 'propose') {
    if (existsSync(file)) throw new Error(`${file} is there already; edit it by hand`);
    const i = rest.indexOf('--top'); const shorts = propose(timedLines(p.script, cues), { top: i >= 0 ? Number(rest[i + 1]) : 2 });
    writeFileSync(file, `${JSON.stringify({ lecture: p.yt.upload_key, related_video: p.yt.youtube_id, shorts: shorts.map((s) => ({ ...s, title: '', youtube_id: null, published_at: null })) }, null, 2)}\n`);
    shorts.forEach((s) => console.log(`${s.id} ${s.start} to ${s.end} (${(s.end - s.start).toFixed(0)} s, score ${s.score}: ${s.why.join(', ')})\n  ${s.text}`));
    return;
  }
  const s = JSON.parse(readFileSync(file, 'utf8')).shorts.find((x) => x.id === rest[0]);
  if (!s) throw new Error(`no ${rest[0]} in ${file}`);
  const dir = mkdtempSync(join(tmpdir(), 'lecture-short-'));
  try {
    const subs = join(dir, 's.ass'); const out = outFile(p.key, `${s.id}.mp4`);
    writeFileSync(subs, burnIn(cues, s));
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(s.start), '-i', outFile(p.key, 'master.mp4'), '-t', (s.end - s.start + 0.25).toFixed(2),
      '-vf', `scale=1080:608,pad=1080:1920:0:340:color=0x123e43,setsar=1,ass=${subs}`, '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', out]);
    console.log(out);
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) { try { main(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exitCode = 1; } }
