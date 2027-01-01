#!/usr/bin/env node
// Feature 029 studio-teaser stage 6: the script's Veo shots (5 to 7 under teaser@4) + per-shot
// captions + an end card -> one Short.
//
//   node scripts/notebook-studio/assemble-teaser.mjs <id> <locale> <out.mp4> <shot1.mp4> ... <shotN.mp4> [--platform youtube|tiktok|instagram|facebook|linkedin] [--speed 1.25]
//
// Each shot is scaled/cropped to 1080x1920 at 30 fps and gets its narration line as a burned-in
// caption (Veo speaks the line; the caption makes it readable with sound off, and keeps Urdu
// legible as Nastaliq RTL). Fast pace (owner, 2026-11-17: the 43 s cross-fade cut felt "slow and
// lame"): pauses of 0.45 s or more inside a shot and its dead head/tail are cut, the voice runs
// 12% faster, segments join with hard cuts plus a whoosh, alternate segments are punched in and
// every segment slowly pushes in, a beat bed ducks under the voice, and a 3 s end card zooms in
// with the course title, the call to action and the exact page address.
import { execFileSync, spawnSync } from 'node:child_process';
import { resolve, join } from 'node:path';
import { mkdtempSync, writeFileSync, rmSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { wrap, bidiUr, fitSteps } from './text-layout.mjs';
import { buildThumbnail } from './thumbnail.mjs';
import { loadScript, teaserRoute } from './teaser.mjs';
import { recipeFor, brandingOf, shotRange } from '../media/recipes.mjs';

const bin = (t) => (process.env.FFMPEG_DIR ? join(process.env.FFMPEG_DIR, t) : t);
import { BRAND, HOST, brandMark } from '../media/brand.mjs';
import {
  parseMarked, wordTimes, phrases, firstSentenceEnd, splitSegments, captionStates, stateSvg, hookSvg, concatList, BAND, HOOK_BAND, HOOK_SECONDS,
} from './kinetic-captions.mjs'; // Feature 030: one source of truth for house colours
export const END_SECONDS = 3;
export const PACE = { speed: 1.12, gap: 0.45, keep: 0.12, punch: 1.1, push: 0.0025, bpm: 124 };
const FPS = 30;
const AUDIO_OUT = 'loudnorm=I=-15.5:TP=-2:LRA=11,alimiter=limit=0.7:level=disabled';
const W = 1080;
const H = 1920;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);
const fontFor = (locale) => (locale === 'ur' ? "'Noto Nastaliq Urdu', 'Noto Naskh Arabic', serif" : "'Nunito', 'DejaVu Sans', sans-serif");
// librsvg: under direction="rtl" the anchor still centres on x with "middle", which is what captions use.
const dirAttr = (locale) => (locale === 'ur' ? ' direction="rtl" unicode-bidi="embed"' : '');
export { bidiUr }; // moved to text-layout.mjs; re-exported for existing callers
const lineText = (l, locale) => (locale === 'ur' ? `\u200F${esc(l)}` : esc(l));

/** Transparent 1080x1920 overlay with the caption in a dark box in the lower third. */
export function captionSvg(text, locale) {
  const ur = locale === 'ur';
  // Never truncate a spoken line: wrap without an ellipsis, and step the size down for long lines.
  const src = ur ? bidiUr(text) : text;
  let lines = wrap(src, ur ? 26 : 24, 9);
  const long = lines.length > 3;
  if (long) lines = wrap(src, ur ? 30 : 28, 9);
  const size = ur ? (long ? 48 : 54) : (long ? 48 : 54);
  const lh = ur ? Math.round(size * 2.2) : Math.round(size * 1.35);
  const boxH = lines.length * lh + 60;
  const top = 1560 - boxH;
  const t = lines.map((l, i) => `<text x="${W / 2}" y="${top + 30 + (i + 0.8) * lh}" font-size="${size}" font-weight="700" fill="${BRAND.paper}" text-anchor="middle"${dirAttr(locale)} font-family="${fontFor(locale)}">${lineText(l, locale)}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect x="60" y="${top}" width="${W - 120}" height="${boxH}" rx="28" fill="#000" fill-opacity="0.55"/>${t}</svg>`;
}

/** teaser@5 circle layout: the presenter in a round bubble over the corner of the shown page. */
export const PIP = { size: 300, x: 60, y: 790, box: { x: 40, y: 340, w: 1000, h: 760 } };
/** The full-frame picture of a pip shot: the screenshot in a rounded paper frame on the brand teal. */
export async function pipBackground(png, out, { note = null } = {}) {
  const { box } = PIP;
  const meta = await sharp(png).metadata();
  const scale = Math.min(box.w / meta.width, box.h / meta.height);
  const w = Math.round(meta.width * scale);
  const h = Math.round(meta.height * scale);
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="28" fill="#fff"/></svg>`);
  const shot = await sharp(png).resize(w, h).ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  const left = Math.round(box.x + (box.w - w) / 2);
  const top = Math.round(box.y + (box.h - h) / 2);
  const frame = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${BRAND.teal}"/><rect x="${left - 10}" y="${top - 10}" width="${w + 20}" height="${h + 20}" rx="36" fill="${BRAND.paper}"/>${note ? `<text x="${W / 2}" y="${top + h + 62}" font-size="32" font-weight="700" fill="${BRAND.pale}" text-anchor="middle" font-family="'Nunito', 'DejaVu Sans', sans-serif">${esc(note)}</text>` : ''}</svg>`);
  await sharp(frame).composite([{ input: shot, left, top }]).png().toFile(out);
  return out;
}

/** Brand end card: course title, call to action, and the address (split so it never overflows). */
export function endCardSvg({ title, cta, url, locale, bio = false, question = null, subscribe = false }) {
  const ur = locale === 'ur';
  // A long headline gets wider lines, then smaller type; it is never cut.
  const steps = ur ? [[76, 18], [76, 30], [64, 36], [54, 42]] : [[84, 20], [70, 24], [58, 29], [48, 35]];
  const { lines: titleLines, size: tSize } = fitSteps(ur ? bidiUr(title) : title, steps.map((s) => [...s, question || subscribe ? 2 : 3]));
  const tLh = ur ? Math.round(tSize * 2.4) : Math.round(tSize * 1.25);
  const host = 'textbook.com.pk';
  const path = url.replace(/^https:\/\/textbook\.com\.pk/, '') || '/';
  const tTop = question || subscribe ? 500 : 640;
  const tt = titleLines.map((l, i) => `<text x="${W / 2}" y="${tTop + i * tLh}" font-size="${tSize}" font-weight="700" fill="${BRAND.paper}" text-anchor="middle"${dirAttr(locale)} font-family="${fontFor(locale)}">${lineText(l, locale)}</text>`).join('');
  const ctaY = tTop + titleLines.length * tLh + (ur ? 90 : 70);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="${BRAND.teal}"/>
<rect x="0" y="0" width="${W}" height="24" fill="${BRAND.amber}"/>
${tt}
<text x="${W / 2}" y="${ctaY}" font-size="${ur ? 60 : 56}" fill="${BRAND.amber}" font-weight="700" text-anchor="middle"${dirAttr(locale)} font-family="${fontFor(locale)}">${lineText(ur ? bidiUr(cta) : cta, locale)}</text>
${question ? questionSvg(question) : ''}${subscribe ? subscribeButtonSvg(ur ? 'سبسکرائب' : 'Subscribe', ur) : ''}
<rect x="110" y="1380" width="${W - 220}" height="250" rx="36" fill="${BRAND.paper}"/>
<text x="${W / 2}" y="1480" font-size="72" font-weight="800" fill="${BRAND.teal}" text-anchor="middle" font-family="'Nunito', 'DejaVu Sans', sans-serif">${host}</text>
${bio ? `<text x="${W / 2}" y="1578" font-size="${ur ? 46 : 44}" font-weight="700" fill="${BRAND.teal}" text-anchor="middle"${dirAttr(locale)} font-family="${fontFor(locale)}">${lineText(ur ? 'لنک بائیو میں' : 'Link in bio', locale)}</text>`
    : pathSvg(path)}
</svg>`;
}

/** The page path inside the 860 px panel: one line while it fits, else two lines split at the slash nearest the middle. */
function pathSvg(path) {
  const line = (t, y, size) => `<text x="${W / 2}" y="${y}" font-size="${size}" fill="${BRAND.teal}" text-anchor="middle" font-family="'DejaVu Sans Mono', monospace">${esc(t)}</text>`;
  if (path.length <= 41) return line(path, 1570, path.length > 34 ? 34 : 40);
  const cuts = [...path.matchAll(/\//g)].map((m) => m.index + 1).filter((i) => i > 1 && i < path.length);
  const cut = cuts.sort((x, y) => Math.abs(x - path.length / 2) - Math.abs(y - path.length / 2))[0] ?? Math.ceil(path.length / 2);
  const parts = [path.slice(0, cut), path.slice(cut)];
  const size = Math.min(36, Math.floor(800 / (0.61 * Math.max(...parts.map((p) => p.length)))));
  return line(parts[0], 1548, size) + line(parts[1], 1596, size);
}

/** teaser@5 end card: the A-or-B question the Short raised (Roman Urdu or English, drawn left to right). */
function questionSvg(question) {
  const { lines, size } = fitSteps(question, [[52, 30, 2], [44, 35, 3], [38, 41, 3]]);
  const lh = Math.round(size * 1.2);
  const y = lines.length < 3 ? 1150 : 1212 - 2 * lh; // the last line stays above the subscribe button
  return lines.map((l, i) => `<text x="${W / 2}" y="${y + i * lh}" font-size="${size}" font-weight="800" fill="${BRAND.paper}" text-anchor="middle" font-family="'Nunito', 'DejaVu Sans', sans-serif">${esc(l)}</text>`).join('');
}
/** teaser@5 end card: a red subscribe button with a bell. */
function subscribeButtonSvg(label, ur) {
  const w = 460;
  const x = (W - w) / 2;
  return `<rect x="${x}" y="1235" width="${w}" height="104" rx="52" fill="#d62828" stroke="${BRAND.paper}" stroke-width="5"/>
<g transform="translate(${x + 26} 1253) scale(0.68)">${ICONS.bell('#ffffff')}</g>
<text x="${x + 262}" y="${ur ? 1305 : 1304}" font-size="${ur ? 50 : 44}" font-weight="800" fill="#ffffff" text-anchor="middle"${dirAttr(ur ? 'ur' : 'en')} font-family="${fontFor(ur ? 'ur' : 'en')}">${esc(label)}</text>`;
}

/**
 * Platform-aware follow reminder (owner, 2026-11-17: a periodic layer, text and icons only). Generic
 * drawn icons, never platform logos. `bio` platforms cannot show a clickable link, so their end card
 * points to the profile bio instead of printing the page path.
 */
export const PLATFORM_CTA = {
  youtube: { icon: 'bell', bio: false, ur: 'چینل سبسکرائب کریں', en: 'Subscribe to the channel' },
  tiktok: { icon: 'follow', bio: true, ur: 'مزید کورسز کے لیے فالو کریں', en: 'Follow for more courses' },
  instagram: { icon: 'follow', bio: true, ur: 'مزید کورسز کے لیے فالو کریں', en: 'Follow for more courses' },
  facebook: { icon: 'follow', bio: false, ur: 'پیج فالو کریں', en: 'Follow the page' },
  linkedin: { icon: 'follow', bio: false, ur: 'مزید کورسز کے لیے فالو کریں', en: 'Follow for more courses' },
};
export const CTA_BOX = { w: 860, h: 150, y: 300 };
const ICONS = {
  bell: (c) => `<path d="M50 12c-15 0-26 12-26 27v18l-8 12v4h68v-4l-8-12V39c0-15-11-27-26-27z" fill="${c}"/><circle cx="50" cy="84" r="8" fill="${c}"/>`,
  follow: (c) => `<circle cx="40" cy="34" r="15" fill="${c}"/><path d="M12 84c0-17 12-28 28-28s28 11 28 28z" fill="${c}"/><rect x="70" y="42" width="26" height="9" rx="3" fill="${c}"/><rect x="78.5" y="33.5" width="9" height="26" rx="3" fill="${c}"/>`,
};

export function ctaSvg(platform, locale) {
  const P = PLATFORM_CTA[platform];
  if (!P) throw new Error(`unknown platform ${platform}`);
  const ur = locale === 'ur';
  const { w, h } = CTA_BOX;
  const r = h / 2;
  // Icon disc on the reading-start side: right for Urdu, left for English.
  const cx = ur ? w - r : r;
  const textX = ur ? (w - h) / 2 + 6 : h + (w - h) / 2 - 6; // centre of the space beside the icon
  const icon = `<g transform="translate(${cx - 44} ${r - 44}) scale(0.88)">${ICONS[P.icon](BRAND.amber)}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<rect x="3" y="3" width="${w - 6}" height="${h - 6}" rx="${r - 3}" fill="${BRAND.amber}" stroke="${BRAND.paper}" stroke-width="6"/>
<circle cx="${cx}" cy="${r}" r="${r - 14}" fill="${BRAND.teal}"/>${icon}
<text x="${textX}" y="${ur ? r + 22 : r + 18}" font-size="${ur ? 50 : 40}" font-weight="800" fill="${BRAND.teal}" text-anchor="middle"${dirAttr(locale)} font-family="${fontFor(locale)}">${lineText(P[locale] ?? P.en, locale)}</text>
</svg>`;
}

/** Three reminder windows across the shots (not the end card), as [start, end] seconds. */
export function ctaWindows(contentSeconds, { at = [0.15, 0.5, 0.8], show = 2.2 } = {}) {
  return at.map((f) => {
    const a = +Math.max(0.5, Math.min(f * contentSeconds, contentSeconds - show - 0.3)).toFixed(2);
    return [a, +(a + show).toFixed(2)];
  });
}

/** Small brand shoutout pill for teaser@4: the kit mark and the address, no ask (D-2026-0107). */
export const SHOUTOUT_BOX = { w: 640, h: 104, y: 232 };
export function shoutoutPillSvg({ locale = 'ur', text = HOST } = {}) {
  const { w, h } = SHOUTOUT_BOX;
  const r = h / 2;
  const mark = brandMark();
  const size = h - 26;
  const scale = size / mark.size;
  // Mark on the reading-start side: right for Urdu, left for English.
  const mx = locale === 'ur' ? w - 13 - size : 13;
  const textX = locale === 'ur' ? (w - size) / 2 : (w + size) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<rect x="3" y="3" width="${w - 6}" height="${h - 6}" rx="${r - 3}" fill="${BRAND.paper}" fill-opacity="0.94" stroke="${BRAND.amber}" stroke-width="5"/>
<g transform="translate(${mx} ${(h - size) / 2}) scale(${scale.toFixed(4)})"><g ${mark.attrs}>${mark.inner}</g></g>
<text x="${textX}" y="${r + 15}" font-size="44" font-weight="800" fill="${BRAND.teal}" text-anchor="middle" font-family="'Nunito', 'DejaVu Sans', sans-serif">${esc(text)}</text>
</svg>`;
}

/**
 * Speech spans of one shot from ffmpeg silencedetect output: pauses shorter than `gap` stay, longer
 * ones split the shot, and each span keeps `keep` seconds of air on both sides.
 */
export function speechSegments(stderr, duration, { gap = PACE.gap, keep = PACE.keep } = {}) {
  const sil = [];
  let open = null;
  for (const m of stderr.matchAll(/silence_(start|end): ([\d.]+)/g)) {
    if (m[1] === 'start') open = +m[2];
    else { sil.push([open ?? 0, +m[2]]); open = null; }
  }
  if (open !== null) sil.push([open, duration]);
  const speech = [];
  let t = 0;
  for (const [a, b] of sil) { if (a > t) speech.push([t, a]); t = b; }
  if (t < duration) speech.push([t, duration]);
  const merged = [];
  for (const [a, b] of speech.filter(([a, b]) => b - a > 0.08)) {
    const last = merged.at(-1);
    if (last && a - last[1] < gap) last[1] = b; else merged.push([a, b]);
  }
  if (!merged.length) merged.push([0, duration]);
  return merged.map(([a, b]) => ({ a: +Math.max(0, a - keep).toFixed(3), b: +Math.min(duration, b + keep).toFixed(3) }));
}

/**
 * Filter graphs for the fast cut, in two passes so ffmpeg never holds more than one segment
 * (one graph over every segment queued the decoded frames of all later inputs: 9-15 segments of
 * a Veo Lite teaser ran past 3.5 GB, 2026-11-22).
 * - `parts[k]`: one segment. Inputs: [0] its shot, seeked to the segment (so its trim starts at 0),
 *   [1] its caption PNG. Outputs [v] and [a].
 * - `endPart`: the end card. Input [0] the end-card PNG (one frame; zoompan makes the frames).
 * - `graph`: the final pass. Inputs: [0] the parts and the end card joined by the concat demuxer,
 *   [1] the reminder PNG. Outputs [vout] and [aout].
 * `segments` are {shot (0-based), a, b} in play order.
 */
export function buildFilter(segments, { crops = [], endSeconds = END_SECONDS, pace = PACE, cta = false, kinetic = null } = {}) {
  if (segments.length < 2) throw new Error('need at least two segments');
  const parts = [];
  const cuts = [];
  const ticks = [];
  let total = 0;
  const zoom = (z, d = 1) => `scale=${W * 1.2}:${H * 1.2},zoompan=z='${z}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=${d}:s=${W}x${H}:fps=${FPS}`;
  segments.forEach((s, k) => {
    const c = crops[s.shot];
    const pre = c ? `crop=${c.w}:${c.h}:${c.x}:${c.y},` : '';
    const frames = Math.ceil(((s.b - s.a) / pace.speed) * FPS);
    const secs = frames / FPS;
    const len = +(s.b - s.a).toFixed(3);
    const z0 = k % 2 ? pace.punch : 1;
    // teaser@5: the first segment opens with a 6% punch that settles in 0.3 s and a white flash frame.
    const zStart = kinetic && k === 0 ? `1+0.06*max(0,1-on/9)` : String(z0);
    const capY = kinetic ? BAND.y : 0;
    const overlay = kinetic && k === 0 && kinetic.hook
      ? `[z][1:v]overlay=0:${capY}:shortest=1[zc];[2:v]format=rgba,fade=t=in:st=0:d=0.04:alpha=1,fade=t=out:st=${(HOOK_SECONDS - 0.3).toFixed(2)}:d=0.3:alpha=1[hk];[zc]drawbox=x=0:y=0:w=iw:h=ih:color=white@0.6:t=fill:enable='lt(t,0.07)'[zf];[zf][hk]overlay=0:${HOOK_BAND.y}:shortest=1`
      : `[z][1:v]overlay=0:${capY}:shortest=1`;
    // teaser@5 pip shot: input [2] is the screenshot picture; the presenter (input [0]) becomes a
    // round bubble with an amber ring, sliding in from the left on the first piece of the shot.
    const r = PIP.size / 2;
    const out = `hypot(X-${r},Y-${r})`;
    const bx = s.pipIn ? `'-${PIP.size}+(${PIP.x}+${PIP.size})*min(1,t/0.25)'` : String(PIP.x);
    const first = s.pip
      ? [`[2:v]${zoom(`1+${pace.push}*on`)},setsar=1,format=yuv420p[bg]`,
        `[0:v]trim=0:${len},setpts=(PTS-STARTPTS)/${pace.speed},${pre}crop=iw:iw:0:(ih-iw)*0.12,scale=${PIP.size}:${PIP.size},fps=${FPS},format=rgba,` +
          `geq=r='if(gt(${out},${r - 12}),229,r(X,Y))':g='if(gt(${out},${r - 12}),163,g(X,Y))':b='if(gt(${out},${r - 12}),51,b(X,Y))':a='if(lte(${out},${r}),255,0)'[bub]`,
        `[bg][bub]overlay=x=${bx}:y=${PIP.y}:shortest=1[z]`].join(';')
      : `[0:v]trim=0:${len},setpts=(PTS-STARTPTS)/${pace.speed},${pre}scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},fps=${FPS},` +
        `${zoom(`${zStart}+${pace.push}*on`)},setsar=1,format=yuv420p[z]`;
    parts.push([
      first,
      `${overlay},tpad=stop_mode=clone:stop_duration=1,trim=end_frame=${frames},setpts=PTS-STARTPTS[v]`,
      `[0:a]atrim=0:${len},asetpts=PTS-STARTPTS,atempo=${pace.speed},aresample=48000,aformat=channel_layouts=stereo,` +
        `afade=t=in:d=0.02,afade=t=out:st=${Math.max(0, secs - 0.05).toFixed(3)}:d=0.03,apad,atrim=end=${secs.toFixed(4)}[a]`,
    ].join(';'));
    cuts.push(total);
    for (const t of s.keyTimes ?? []) ticks.push(+(total + Math.max(0, (t - s.a) / pace.speed)).toFixed(3));
    total += secs;
  });
  const endPart = [
    `[0:v]${zoom('max(1,1.15-0.01*on)', endSeconds * FPS)},setsar=1,format=yuv420p,tpad=stop_mode=clone:stop_duration=1,trim=end_frame=${endSeconds * FPS}[v]`,
    `anullsrc=r=48000:cl=stereo,atrim=end=${endSeconds}[a]`,
  ].join(';');
  cuts.push(total);
  total += endSeconds;
  const content = total - endSeconds;
  // `cta` is true for the teaser@1-@3 follow reminder, or the recipe's own pill options: teaser@4
  // shows a small logo shoutout in the top band instead of a spoken or on-screen ask (D-2026-0107).
  const pill = typeof cta === 'object' && cta ? cta : {};
  const windows = cta ? ctaWindows(content, pill) : [];
  const pillY = pill.y ?? CTA_BOX.y;
  const p = [];
  if (windows.length) {
    // Input 1 is the reminder PNG: each window fades in while sliding down 40 px, then fades out.
    p.push(`[1:v]format=rgba,split=${windows.length}${windows.map((_, i) => `[c${i}]`).join('')}`);
    let prev = '0:v';
    windows.forEach(([a, b], i) => {
      p.push(`[c${i}]fade=t=in:st=${a}:d=0.25:alpha=1,fade=t=out:st=${(b - 0.25).toFixed(2)}:d=0.25:alpha=1[cf${i}]`);
      const outL = i === windows.length - 1 ? 'vout' : `vc${i}`;
      p.push(`[${prev}][cf${i}]overlay=x=(W-w)/2:y='${pillY}-40*max(0,1-(t-${a})/0.25)':enable='between(t,${a},${b})'[${outL}]`);
      prev = outL;
    });
  } else p.push('[0:v]null[vout]');
  p.push('[0:a]asplit=2[voice][sc]');
  // Beat bed: kick on the beat, hat on the off-beat, a plucked bass on eighths over four chords.
  const B = +(60 / pace.bpm).toFixed(5);
  const bass = `if(lt(mod(t,${8 * B}),${2 * B}),55,if(lt(mod(t,${8 * B}),${4 * B}),65.41,if(lt(mod(t,${8 * B}),${6 * B}),49,58.27)))`;
  p.push(`aevalsrc='0.9*sin(2*PI*52*mod(t,${B})*(1+2.5*exp(-mod(t,${B})*28)))*exp(-mod(t,${B})*10)` +
    `+0.18*(random(0)*2-1)*exp(-mod(t+${B / 2},${B})*70)+0.35*sin(2*PI*${bass}*2*t)*exp(-mod(t,${B / 2})*7)'` +
    `:s=48000:d=${total.toFixed(2)},aformat=channel_layouts=stereo,lowpass=f=6000,volume=0.5,afade=t=in:d=0.3,afade=t=out:st=${(total - 1.2).toFixed(2)}:d=1.2[bed]`);
  const wh = cuts.slice(1).map((t, i) => `anoisesrc=d=0.28:c=pink:a=0.35:r=48000,highpass=f=900,lowpass=f=5000,` +
    `afade=t=in:d=0.18,afade=t=out:st=0.18:d=0.1,aformat=channel_layouts=stereo,adelay=${Math.max(0, Math.round((t - 0.18) * 1000))}:all=1[w${i}]`);
  p.push(...wh);
  // teaser@5 attention cues, synthesised here: an impact hit under the hook text, a soft tick on each
  // key word, and a rising pad under the end card.
  const cues = [];
  if (kinetic) {
    p.push(`aevalsrc='0.9*sin(2*PI*58*t*(1+3*exp(-t*18)))*exp(-t*8)+0.35*(random(0)*2-1)*exp(-t*45)':s=48000:d=0.7,aformat=channel_layouts=stereo[hit]`);
    cues.push('hit');
    ticks.slice(0, 12).forEach((t, i) => {
      p.push(`aevalsrc='0.22*sin(2*PI*1760*t)*exp(-t*38)':s=48000:d=0.12,aformat=channel_layouts=stereo,adelay=${Math.round(t * 1000)}:all=1[tk${i}]`);
      cues.push(`tk${i}`);
    });
    p.push(`aevalsrc='0.10*sin(2*PI*(196+60*t/${endSeconds})*t)*min(1,t/0.5)':s=48000:d=${endSeconds},aformat=channel_layouts=stereo,adelay=${Math.round(content * 1000)}:all=1[pad]`);
    cues.push('pad');
  }
  p.push('[bed][sc]sidechaincompress=threshold=0.03:ratio=8:attack=15:release=250[duck]');
  p.push(`[voice][duck]${wh.map((_, i) => `[w${i}]`).join('')}${cues.map((c) => `[${c}]`).join('')}amix=inputs=${2 + wh.length + cues.length}:normalize=0:duration=first,${AUDIO_OUT}[aout]`);
  return { parts, endPart, graph: p.join(';'), video: '[vout]', audio: '[aout]', duration: +total.toFixed(3), cuts, windows, ticks };
}

/**
 * Letterbox bars Veo burned into a clip, from ffmpeg cropdetect (most frequent box). Returns null
 * when the picture already fills the frame or the bars are thin (under 2% of the height).
 */
export function parseCropdetect(stderr, width, height) {
  const counts = new Map();
  for (const m of stderr.matchAll(/crop=(\d+):(\d+):(\d+):(\d+)/g)) counts.set(m[0], (counts.get(m[0]) ?? 0) + 1);
  if (!counts.size) return null;
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0];
  const [w, h, x, y] = top.slice(5).split(':').map(Number);
  if (height - h < height * 0.02 && width - w < width * 0.02) return null;
  return { w, h, x, y };
}

const detectCrop = (f) => {
  const r = spawnSync(bin('ffmpeg'), ['-hide_banner', '-i', f, '-vf', 'cropdetect=24:2:0', '-f', 'null', '-'], { encoding: 'utf8' });
  const dim = execFileSync(bin('ffprobe'), ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', f], { encoding: 'utf8' }).trim().split(',').map(Number);
  return parseCropdetect(r.stderr ?? '', dim[0], dim[1]);
};

/**
 * Silence threshold for one shot: its mean loudness minus 8 dB, kept within -35..-22 dB. A fixed
 * -35 dB found no pause at all in Veo Lite shots, which carry an ambience bed under the voice
 * (batch 3, 2026-11-21: every Short came out at the uncut 34.8 s).
 */
export function silenceThreshold(volumedetectStderr) {
  const m = /mean_volume: (-?[\d.]+) dB/.exec(volumedetectStderr ?? '');
  if (!m) return -35;
  return Math.round(Math.max(-35, Math.min(-22, Number(m[1]) - 8)));
}

const detectSilence = (f) => {
  const vol = spawnSync(bin('ffmpeg'), ['-hide_banner', '-nostats', '-i', f, '-af', 'volumedetect', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  return spawnSync(bin('ffmpeg'), ['-hide_banner', '-nostats', '-i', f, '-af', `silencedetect=n=${silenceThreshold(vol)}dB:d=0.25`, '-f', 'null', '-'], { encoding: 'utf8' }).stderr ?? '';
};

const probeDuration = (f) => Number(execFileSync(bin('ffprobe'), ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }).trim());

/**
 * QG1 length rule of the script's recipe (Feature 030, T019; the 30-60 s band is the reviewer's
 * direction of 2026-12-02). Over `max_seconds` it fails when the recipe enforces it (teaser@2 onward)
 * and only warns for teaser@1. Under `min_seconds` it warns whatever the recipe enforces: the clips
 * are already paid for and one short shot cannot be recovered without spending again. Returns the
 * warning, or null.
 */
export function lengthCheck(recipe, seconds) {
  const label = `${recipe.name}@${recipe.version}`;
  if (seconds > recipe.max_seconds) {
    const msg = `${seconds.toFixed(1)} s is over the ${recipe.max_seconds} s limit of ${label}`;
    if (recipe.enforce_max_seconds) throw new Error(`QG1: ${msg}; shorten the lines or raise the pace in a new recipe version`);
    return msg;
  }
  if (recipe.min_seconds != null && seconds < recipe.min_seconds) {
    return `${seconds.toFixed(1)} s is under the ${recipe.min_seconds} s floor of ${label}; the viewer gets less of the unit than the recipe aims for`;
  }
  return null;
}

/** @param script an in-memory script for a local sample; `sample` skips the recipe's shot-count range. */
export async function assemble({ id, locale, out, shots, platform = 'youtube', speed, script: given = null, sample = false, pipDir = null }) {
  if (!PLATFORM_CTA[platform]) throw new Error(`unknown platform ${platform}`);
  const script = given ?? loadScript(id);
  const recipe = recipeFor(script);
  const [lo, hi] = shotRange(recipe);
  const n = script.shots.length;
  if (shots.length !== n) throw new Error(`${id}: the script has ${n} shots, got ${shots.length} clip file(s)`);
  if (!sample && (n < lo || n > hi)) throw new Error(`${id}: ${n} shots is outside the ${lo}-${hi} of ${recipe.name}@${recipe.version}`);
  speed ??= recipe.speed;
  const L = script.locales[locale];
  if (!L) throw new Error(`${id} has no ${locale} locale`);
  const url = `https://textbook.com.pk${locale === 'ur' ? '/ur' : ''}${teaserRoute(script)}`;
  const kineticOn = recipe.captions?.style === 'kinetic';
  const caps = [];
  if (!kineticOn) {
    for (let i = 0; i < n; i++) {
      const p = `${out}.cap${i + 1}.png`;
      await sharp(Buffer.from(captionSvg(L.narration[i], locale))).png().toFile(p);
      caps.push(p);
    }
  } else if (recipe.captions.script === 'roman' && (!L.narration_roman || L.narration_roman.length !== n)) {
    throw new Error(`${id}: ${recipe.name}@${recipe.version} needs narration_roman with ${n} lines in ${locale}`);
  }
  const end = `${out}.end.png`;
  await sharp(Buffer.from(endCardSvg({
    title: L.end_card.headline, cta: L.end_card.cta, url, locale, bio: PLATFORM_CTA[platform].bio,
    ...(kineticOn ? { question: L.comment_question ?? null, subscribe: true } : {}),
  }))).png().toFile(end);
  // The recipe decides what the mid-roll layer is: the platform ask (teaser@1-@3) or a small brand
  // shoutout pill with the kit mark (teaser@4, D-2026-0107).
  const brand = brandingOf(recipe);
  const logoPill = brand.pill.style === 'logo';
  const ctaPng = `${out}.cta.png`;
  await sharp(Buffer.from(logoPill
    ? shoutoutPillSvg({ locale, text: brand.pill.text?.[locale] ?? HOST })
    : ctaSvg(platform, locale))).png().toFile(ctaPng);
  const crops = shots.map(detectCrop);
  let segments;
  const work = mkdtempSync(join(tmpdir(), 'teaser-'));
  const inputs = []; // per segment: the ffmpeg args for its caption input
  let hookPng = null;
  const pipBg = new Map(); // shot index to its composed background
  for (const sh of script.shots.filter((x) => x.layout === 'pip')) {
    const src = join(pipDir ?? `${out}.pip`, `pip-${sh.n}.png`);
    if (!existsSync(src)) throw new Error(`${id}: shot ${sh.n} is a pip shot but ${src} is missing (run scripts/media/screenshot.mjs ${id})`);
    if (sh.n === 1 || sh.n === script.shots.length) throw new Error(`${id}: shot ${sh.n} cannot be a pip shot`);
    const bg = join(work, `pip-bg-${sh.n}.png`);
    await pipBackground(src, bg, { note: sh.show?.source_note ?? null });
    pipBg.set(sh.n - 1, bg);
  }
  if (!kineticOn) {
    segments = shots.flatMap((f, shot) => speechSegments(detectSilence(f), probeDuration(f)).map((s, i) => ({ shot, ...s, ...(pipBg.has(shot) ? { pip: true, pipIn: i === 0 } : {}) })));
  } else {
    // Word times come from the speech spans of each clip, then the picture is split at the end of the
    // hook sentence and wherever a piece runs past 5.5 s, so it changes at least every few seconds.
    const planned = [];
    const stateFiles = new Map();
    for (let shot = 0; shot < n; shot++) {
      const spans = speechSegments(detectSilence(shots[shot]), probeDuration(shots[shot]));
      const words = wordTimes(parseMarked(L.narration_roman[shot]), spans.map((x) => [x.a, x.b]));
      const groups = phrases(words);
      const hookEnd = shot === 0 ? words[firstSentenceEnd(words)].end : null;
      const pieces = splitSegments(spans, words.map((w) => w.end), { at: hookEnd });
      for (const piece of pieces) {
        const states = captionStates(words, groups, piece, speed ?? recipe.speed);
        const entries = [];
        for (const st of states) {
          const fk = `${shot}-${st.key}`;
          if (!stateFiles.has(fk)) {
            const f = join(work, `st-${fk}.png`);
            const svg = st.phrase < 0 ? `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${BAND.h}"/>` : stateSvg(words, groups[st.phrase], st.active, st.pop);
            await sharp(Buffer.from(svg)).png().toFile(f);
            stateFiles.set(fk, f);
          }
          entries.push({ file: stateFiles.get(fk), dur: st.dur });
        }
        const list = join(work, `cap-${planned.length}.txt`);
        writeFileSync(list, concatList(entries));
        inputs.push(['-f', 'concat', '-safe', '0', '-i', list]);
        planned.push({ shot, ...piece, ...(pipBg.has(shot) ? { pip: true, pipIn: piece === pieces[0] } : {}), keyTimes: words.filter((w) => w.key && w.start >= piece.a && w.start < piece.b).map((w) => w.start) });
      }
    }
    segments = planned;
    if (L.hook_text) {
      hookPng = join(work, 'hook.png');
      await sharp(Buffer.from(hookSvg(L.hook_text))).png().toFile(hookPng);
    }
  }
  const built = buildFilter(segments, {
    kinetic: kineticOn ? { hook: Boolean(hookPng) } : null,
    crops,
    cta: { at: brand.pill.windows, show: brand.pill.show_seconds, ...(logoPill ? { y: SHOUTOUT_BOX.y } : {}) },
    endSeconds: brand.end_card_seconds,
    pace: { ...PACE, speed },
  });
  const { parts, endPart, graph, video, audio, duration } = built;
  // Pass 1: each segment and the end card to a near-lossless intermediate, one ffmpeg at a time.
  const ff = (args) => execFileSync(bin('ffmpeg'), ['-nostdin', '-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: ['ignore', 'inherit', 'inherit'] });
  const MID = ['-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '10', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-c:a', 'pcm_s16le', '-ar', '48000'];
  const files = [];
  try {
    segments.forEach((s, k) => {
      const f = join(work, `part-${String(k).padStart(2, '0')}.mkv`);
      const secs = Math.ceil(((s.b - s.a) / speed) * FPS) / FPS;
      const capIn = kineticOn ? inputs[k] : ['-framerate', '1', '-loop', '1', '-t', (secs + 1).toFixed(3), '-i', caps[s.shot]];
      const hookIn = kineticOn && k === 0 && hookPng ? ['-framerate', '1', '-loop', '1', '-t', (secs + 1).toFixed(3), '-i', hookPng] : [];
      const pipIn = s.pip ? ['-framerate', String(FPS), '-loop', '1', '-t', (secs + 1).toFixed(3), '-i', pipBg.get(s.shot)] : [];
      ff(['-ss', String(s.a), '-t', (s.b - s.a).toFixed(3), '-i', shots[s.shot], ...capIn, ...hookIn, ...pipIn,
        '-filter_complex', parts[k], '-map', '[v]', '-map', '[a]', ...MID, f]);
      files.push(f);
    });
    const endFile = join(work, 'part-end.mkv');
    ff(['-framerate', '1', '-loop', '1', '-t', '1', '-i', end, '-filter_complex', endPart, '-map', '[v]', '-map', '[a]', ...MID, endFile]);
    files.push(endFile);
    const list = join(work, 'parts.txt');
    writeFileSync(list, files.map((f) => `file '${f}'`).join('\n') + '\n');
    // Pass 2: the joined parts, the follow reminder, the beat bed and the whooshes.
    ff(['-f', 'concat', '-safe', '0', '-i', list, '-loop', '1', '-t', String(duration), '-i', ctaPng,
      '-filter_complex', graph, '-map', video, '-map', audio,
      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', String(FPS),
      '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-t', String(duration), '-movflags', '+faststart', out]);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
  const warning = lengthCheck(recipe, probeDuration(out));
  if (warning) console.warn(`warning: ${warning}`);
  // Thumbnail (thumbnail.mjs): best frame across the raw shots except the last one (no captions), the
  // title's question as the hook, the course badge, the "free course" ribbon and a watch pill. The
  // last shot is the shared closing shot, the same in every teaser, so it is left out to keep each
  // thumbnail distinct however many shots this script picked.
  const hook = L.youtube_title.split(' | ')[0];
  const thumb = out.replace(/\.mp4$/, '') + '.thumb.jpg';
  await buildThumbnail({
    out: thumb, hook, badge: `${script.course_code ? `${script.course_code} · ` : ''}${script.title[locale].replace(/\s*\([^)]*\)\s*/g, ' ').trim()}`,
    kind: 'short', locale, aspect: 'portrait', frameFrom: [shots.slice(0, -1).map((f) => ({ file: f, samples: 5 }))],
  });
  return { encoded_file: out, thumbnail_file: thumb, recipe: { name: recipe.name, version: recipe.version }, speed, length_warning: warning, platform, end_card: end, captions: caps, expected_duration_s: duration, url, crops, segments, cta_windows: built.windows };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2);
  const pi = argv.indexOf('--platform');
  const platform = pi >= 0 ? argv.splice(pi, 2)[1] : 'youtube';
  // The script's recipe sets the voice speed (teaser@1 1.12x, teaser@2 1.25x, teaser@3 1.4x); --speed overrides it.
  const si = argv.indexOf('--speed');
  const speed = si >= 0 ? Number(argv.splice(si, 2)[1]) : undefined;
  // --script <file.json> assembles an in-memory script (a local sample); it skips the recipe's shot-count range.
  const pdi = argv.indexOf('--pip-dir');
  const pipDir = pdi >= 0 ? resolve(argv.splice(pdi, 2)[1]) : null;
  const sci = argv.indexOf('--script');
  const scriptFile = sci >= 0 ? argv.splice(sci, 2)[1] : null;
  const [id, locale, out, ...shots] = argv;
  // assemble() compares the count with the script and its recipe; here only the outer bound, so a
  // wrong number of paths fails with the usage line rather than a stack trace.
  if (!id || !['en', 'ur'].includes(locale) || !out || shots.length < 5 || shots.length > 10 || !PLATFORM_CTA[platform] || (speed !== undefined && !(speed >= 1 && speed <= 1.5))) {
    console.error(`usage: assemble-teaser.mjs <id> <en|ur> <out.mp4> <shot1> ... <shotN> [--platform ${Object.keys(PLATFORM_CTA).join('|')}] [--speed 1-1.5]`);
    process.exit(2);
  }
  assemble({ id, locale, out: resolve(out), shots: shots.map((s) => resolve(s)), platform, speed, pipDir, ...(scriptFile ? { script: JSON.parse(readFileSync(resolve(scriptFile), 'utf8')), sample: true } : {}) })
    .then((r) => console.log(JSON.stringify(r, null, 1)))
    .catch((e) => { console.error(`assemble-teaser: ${e.message}`); process.exit(1); });
}
