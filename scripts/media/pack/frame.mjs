#!/usr/bin/env node
// Brand frame for a pack video (Feature 038): a small logo bug and a short closing card, nothing more.
//
//   node scripts/media/pack/frame.mjs <in.mp4> --out <out.mp4> [--closer "Free notes, slides and mind map: textbook.com.pk"] [--no-closer]
//
// Works for 16:9 lessons and 9:16 Shorts (sizes follow the input). The logo bug sits top-right at about
// 70% opacity inside the safe zone the Gemini skill keeps empty; the closer (3 s, paper background,
// logo and one line) comes after the content, never before the hook (spec FR-004). Audio is normalised to
// -14 LUFS. Visible third-party marks are left as they are (ADR-0040 point 5, owner ruling on the
// NotebookLM corner mark). An input over a minute is encoded on Kaggle CPU (kaggle-encode.mjs,
// D-2026-0110): a 1080p lesson peaks above the crew's 3 GB cap here. Shorts encode locally.
// Do not import this file from any content gate.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runEncode } from '../kaggle-encode.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const bin = (t) => (process.env.FFMPEG_DIR ? join(process.env.FFMPEG_DIR, t) : t);
export const LOGO = join(ROOT, 'static', 'img', 'kit', 'horizontal-color.svg');
export const PAPER = '#f8f5ef';
export const TEAL = '#123e43';
// loudnorm's own peak limit does not survive the AAC encode (EFMP-301 4.1 Short 7 left here at +3.4 dB, 2026-12-13), so a
// real limiter follows it, at 192 kHz to catch the peaks between samples.
export const SOUND_CHAIN = 'loudnorm=I=-14:TP=-1.5:LRA=11,aresample=192000,alimiter=limit=0.708:level=false:attack=2:release=50,aresample=48000';
export const DEFAULT_CLOSER = 'Free notes, slides and mind map: textbook.com.pk';

/** Logo bug geometry for a frame size: width about 13% of the short side doubled, margin 3%. Pure. */
export function bugBox(w, h) {
  const vertical = h > w;
  const bw = Math.round((vertical ? w * 0.34 : w * 0.13) / 2) * 2;
  const margin = Math.round(Math.min(w, h) * (vertical ? 0.05 : 0.03));
  // Shorts: keep clear of the platform's top bar (about 250 px of 1920).
  const top = vertical ? Math.round(h * 0.135) : margin;
  return { bw, x: w - bw - margin, y: top };
}

/** The closing card as SVG text (the line is escaped). Pure. */
export function closerSvg(w, h, line, logoSvg) {
  const esc = String(line).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const vertical = h > w;
  const logoW = Math.round(w * (vertical ? 0.7 : 0.42));
  const inner = logoSvg.replace(/^[\s\S]*?<svg/, '<svg').replace(/<svg([^>]*)>/, (m, a) => `<svg${a.replace(/\s(width|height)="[^"]*"/g, '')} x="${Math.round((w - logoW) / 2)}" y="${Math.round(h * 0.32)}" width="${logoW}" height="${Math.round(logoW / 3.2)}">`);
  const fs = Math.round(Math.min(w, h) * (vertical ? 0.045 : 0.04));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="${PAPER}"/>${inner}<text x="50%" y="${Math.round(h * (vertical ? 0.56 : 0.66))}" text-anchor="middle" font-family="Inter, DejaVu Sans, sans-serif" font-size="${fs}" fill="${TEAL}">${esc}</text></svg>`;
}

export function probe(file) {
  const out = execFileSync(bin('ffprobe'), ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'csv=p=0', file], { encoding: 'utf8' }).trim().split(',');
  const dur = Number(execFileSync(bin('ffprobe'), ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8' }).trim());
  return { w: Number(out[0]), h: Number(out[1]), fps: out[2], durationS: Number.isFinite(dur) ? dur : 0 };
}

export async function frame(input, { out, closer = DEFAULT_CLOSER, closerSeconds = 3 } = {}) {
  const sharp = (await import('sharp')).default;
  const { w, h, fps, durationS } = probe(input);
  const dir = mkdtempSync(join(tmpdir(), 'frame-'));
  try {
    const { bw, x, y } = bugBox(w, h);
    const logoPng = join(dir, 'bug.png');
    await sharp(readFileSync(LOGO), { density: 300 }).resize({ width: bw }).png().toFile(logoPng);
    const steps = [`[1:v]format=rgba,colorchannelmixer=aa=0.7[bug];[0:v][bug]overlay=${x}:${y},format=yuv420p[v0]`];
    const args = ['-v', 'error', '-y', '-i', input, '-i', logoPng];
    let vOut = '[v0]'; let aOut = '[0:a]';
    if (closer) {
      const card = join(dir, 'closer.png');
      await sharp(Buffer.from(closerSvg(w, h, closer, readFileSync(LOGO, 'utf8')))).png().toFile(card);
      args.push('-loop', '1', '-t', String(closerSeconds), '-framerate', fps, '-i', card, '-f', 'lavfi', '-t', String(closerSeconds), '-i', 'anullsrc=r=48000:cl=stereo');
      steps.push(`[2:v]scale=${w}:${h},format=yuv420p,setsar=1[c]`, `[0:a]aresample=48000[a0]`, `[v0]setsar=1[v1]`, `[v1][a0][c][3:a]concat=n=2:v=1:a=1[vc][ac]`);
      vOut = '[vc]'; aOut = '[ac]';
    }
    steps.push(`${aOut}${SOUND_CHAIN}[aout]`);
    args.push('-filter_complex', steps.join(';'), '-map', vOut, '-map', '[aout]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-movflags', '+faststart', out);
    const r = await runEncode(args, { durationS });
    return { out, w, h, where: r.wallMin ? 'kaggle' : 'local' };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2);
  const opt = (n) => { const i = a.indexOf(n); return i >= 0 ? a[i + 1] : undefined; };
  const out = opt('--out');
  if (!a[0] || !out) { console.error('usage: frame.mjs <in.mp4> --out <out.mp4> [--closer "<line>"] [--no-closer]'); process.exit(2); }
  try {
    const r = await frame(resolve(a[0]), { out: resolve(out), closer: a.includes('--no-closer') ? null : (opt('--closer') ?? DEFAULT_CLOSER) });
    console.log(`wrote ${r.out} (${r.w}x${r.h}, logo bug${a.includes('--no-closer') ? '' : ' and closer'}, -14 LUFS, encoded ${r.where})`);
  } catch (e) { console.error(`frame: ${e.message}`); process.exit(/^KAGGLE-WAIT/.test(e.message) ? 75 : 1); }
}
