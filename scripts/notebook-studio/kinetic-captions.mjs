// teaser@5 (D-2026-0113): word-by-word kinetic captions with no box, and the big hook text.
// Pure planning and SVG helpers; assemble-teaser.mjs renders the states with sharp and feeds them to
// ffmpeg through one concat input per segment (one input per word would queue every frame in memory,
// see the note on buildFilter).
import { BRAND } from '../media/brand.mjs';
import { wrap } from './text-layout.mjs';

export const W = 1080;
export const BAND = { y: 1120, h: 400 }; // captions: inside the safe zone, clear of the bottom 400 px
export const HOOK_BAND = { y: 380, h: 420 }; // hook text, below the shoutout pill
export const KEY_COLOR = '#7cf5d2';
export const POP_SECONDS = 0.1;
export const HOOK_SECONDS = 2.5;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);
const FONT = "'Nunito', 'DejaVu Sans', sans-serif";

/** "Pehla *qadam* hai" to words with a `key` flag; `*two words*` marks both. */
export function parseMarked(line) {
  const out = [];
  let key = false;
  for (const raw of String(line).trim().split(/\s+/).filter(Boolean)) {
    let t = raw;
    const opens = t.startsWith('*');
    if (opens) { key = true; t = t.replace(/^\*+/, ''); }
    const closes = /\*[^\w]*$/.test(t);
    const text = t.replace(/\*/g, '');
    if (text) out.push({ text, key });
    if (closes) key = false;
  }
  return out;
}

/**
 * Word start and end times (in the shot clip's own time) spread over the shot's speech spans by
 * character weight. `spans` are [a, b] seconds of speech inside the clip; pauses between spans take
 * no words.
 */
export function wordTimes(words, spans) {
  const total = spans.reduce((s, [a, b]) => s + (b - a), 0);
  const weights = words.map((w) => w.text.length + 1);
  const wsum = weights.reduce((a, b) => a + b, 0) || 1;
  const at = (p, isEnd = false) => { // position in speech time (0..total) to clip time; a start on a span's end moves to the next span
    let rest = Math.max(0, Math.min(total, p));
    for (const [a, b] of spans) {
      if (isEnd ? rest <= b - a : rest < b - a) return a + rest;
      rest -= b - a;
    }
    return spans.at(-1)[1];
  };
  let cum = 0;
  return words.map((w, i) => {
    const start = at((cum / wsum) * total);
    cum += weights[i];
    return { ...w, start: +start.toFixed(3), end: +at((cum / wsum) * total, true).toFixed(3) };
  });
}

const BREAK = /[.,!?;:]$/;
/** Group words into phrases of at most `maxWords` words and `maxChars` characters, breaking after punctuation. */
export function phrases(words, { maxWords = 4, maxChars = 28 } = {}) {
  const out = [];
  let cur = [];
  let chars = 0;
  words.forEach((w, i) => {
    if (cur.length && (cur.length >= maxWords || chars + 1 + w.text.length > maxChars)) { out.push(cur); cur = []; chars = 0; }
    cur.push(i);
    chars += (chars ? 1 : 0) + w.text.length;
    if (BREAK.test(w.text)) { out.push(cur); cur = []; chars = 0; }
  });
  if (cur.length) out.push(cur);
  return out;
}

/** Index of the last word of the first sentence (the hook), or the last word when there is no full stop. */
export function firstSentenceEnd(words) {
  const i = words.findIndex((w) => /[.!?]$/.test(w.text));
  return i < 0 ? words.length - 1 : i;
}

/**
 * Split speech segments of one shot so the picture changes: at `at` (seconds in clip time, the end of
 * the hook sentence) and wherever a piece is still longer than `maxLen`, at the nearest word boundary
 * from `bounds` (word end times). Pieces stay contiguous, so lip sync is untouched; the assembler
 * alternates the punch-in on each piece.
 */
export function splitSegments(segments, bounds, { at = null, maxLen = 5.5, minLen = 1.2 } = {}) {
  const out = [];
  const cut = (a, b, depth = 0) => {
    const cand = bounds.filter((t) => t - a >= minLen && b - t >= minLen);
    let t = null;
    if (at != null && at > a && at < b && at - a >= minLen && b - at >= minLen && depth === 0) t = at;
    else if (b - a > maxLen && cand.length) t = cand.reduce((best, x) => (Math.abs(x - (a + b) / 2) < Math.abs(best - (a + b) / 2) ? x : best));
    if (t == null || depth > 6) { out.push({ a: +a.toFixed(3), b: +b.toFixed(3) }); return; }
    cut(a, t, depth + 1); cut(t, b, depth + 1);
  };
  for (const s of segments) cut(s.a, s.b);
  return out;
}

/**
 * Caption states for one segment [a, b] of a shot: which phrase shows, which word is active and
 * whether it is in its pop. Returns [{ key, phrase, active, pop, dur }] where dur is output seconds
 * (clip seconds divided by the pace speed) and the durations sum to (b - a) / speed.
 */
export function captionStates(words, groups, seg, speed, { gapBlank = 0.6 } = {}) {
  const phraseOf = new Map();
  groups.forEach((g, pi) => g.forEach((wi) => phraseOf.set(wi, pi)));
  const ev = []; // [t, state]
  words.forEach((w, i) => {
    if (w.end <= seg.a || w.start >= seg.b) return;
    const t = Math.max(w.start, seg.a);
    const pi = phraseOf.get(i);
    const pop = w.start >= seg.a;
    ev.push([t, { phrase: pi, active: groups[pi].indexOf(i), pop: pop && true }]);
    if (pop) ev.push([Math.min(seg.b, t + POP_SECONDS * speed), { phrase: pi, active: groups[pi].indexOf(i), pop: false }]);
    const next = words[i + 1];
    if (!next || next.start - w.end > gapBlank) ev.push([Math.min(seg.b, w.end + 0.15), null]);
  });
  ev.sort((x, y) => x[0] - y[0]);
  const states = [];
  let t = seg.a;
  let cur = null;
  const push = (until, s) => {
    const dur = (until - t) / speed;
    if (dur > 1e-4) states.push({ ...(s ?? { phrase: -1, active: -1, pop: false }), dur });
    t = until;
  };
  for (const [et, s] of ev) { push(et, cur); cur = s; }
  push(seg.b, cur);
  const merged = [];
  for (const s of states) {
    const key = s.phrase < 0 ? 'blank' : `${s.phrase}-${s.active}-${s.pop ? 1 : 0}`;
    const last = merged.at(-1);
    if (last && last.key === key) last.dur += s.dur; else merged.push({ key, ...s });
  }
  return merged;
}

/** Break a phrase's words into at most two lines of about `budget` characters. */
export function phraseLines(items, budget = 15) {
  const lines = [];
  let cur = [];
  let chars = 0;
  for (const it of items) {
    if (cur.length && chars + 1 + it.w.text.length > budget) { lines.push(cur); cur = []; chars = 0; }
    cur.push(it); chars += (chars ? 1 : 0) + it.w.text.length;
  }
  if (cur.length) lines.push(cur);
  return lines;
}

/** One caption state as a transparent W x BAND.h SVG: no box, white words with a heavy outline, the
 *  active word amber and bigger, key words mint. */
export function stateSvg(words, group, active, pop, { size = 96 } = {}) {
  const items = group.map((wi, k) => ({ w: words[wi], k }));
  const lines = phraseLines(items, 15);
  const lh = Math.round(size * 1.25);
  const top = (BAND.h - lines.length * lh) / 2;
  const row = (it) => {
    const on = it.k === active;
    const fill = on ? BRAND.amber : it.w.key ? KEY_COLOR : '#ffffff';
    const sz = on ? Math.round(size * (pop ? 1.2 : 1.1)) : size;
    return { text: esc(it.w.text), fill, sz };
  };
  const layer = (stroke) => lines.map((l, i) => {
    // librsvg drops the space between tspans, so each word after the first carries an explicit dx.
    const spans = l.map(row).map((r, j) => `<tspan font-size="${r.sz}"${j ? ` dx="${Math.round(size * 0.3)}"` : ''} ${stroke ? '' : `fill="${r.fill}"`}>${r.text}</tspan>`).join('');
    const common = `x="${W / 2}" y="${top + (i + 0.8) * lh}" text-anchor="middle" font-weight="900" font-family="${FONT}"`;
    return stroke
      ? `<text ${common} fill="none" stroke="#000" stroke-opacity="0.92" stroke-width="16" stroke-linejoin="round">${spans}</text>`
      : `<text ${common}>${spans}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${BAND.h}" viewBox="0 0 ${W} ${BAND.h}">${layer(true)}${layer(false)}</svg>`;
}

/** The big on-screen hook (3 to 6 words, frame 0 to HOOK_SECONDS): capitals, amber, heavy outline. */
export function hookSvg(text) {
  // The layout with the biggest letters that fits the band: wide capitals take about 0.75 em, and three lines
  // at 124 px just fit its height. A hook that fits at 11 letters a line keeps that layout.
  const best = [11, 13, 15, 18, 22].map((budget) => {
    const lines = wrap(String(text).trim().toUpperCase(), budget, 99);
    const long = Math.max(...lines.map((l) => l.length));
    const wide = long > 11 ? Math.floor(1000 / (0.75 * long)) : long > 9 ? 124 : 144;
    return { lines, size: Math.min(wide, Math.floor(372 / lines.length)) };
  }).reduce((a, b) => (b.size > a.size ? b : a));
  const { lines, size } = best;
  const lh = Math.round(size * 1.2);
  const top = (HOOK_BAND.h - lines.length * lh) / 2;
  const t = (stroke) => lines.map((l, i) => {
    const common = `x="${W / 2}" y="${top + (i + 0.82) * lh}" text-anchor="middle" font-size="${size}" font-weight="900" font-family="${FONT}"`;
    return stroke
      ? `<text ${common} fill="none" stroke="#000" stroke-width="22" stroke-linejoin="round">${esc(l)}</text>`
      : `<text ${common} fill="${BRAND.amber}">${esc(l)}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${HOOK_BAND.h}" viewBox="0 0 ${W} ${HOOK_BAND.h}">${t(true)}${t(false)}</svg>`;
}

/** Text of an ffmpeg concat-demuxer list: each PNG for its duration (the last one repeated, as the demuxer needs). */
export function concatList(entries) {
  const lines = entries.flatMap((e) => [`file '${e.file}'`, `duration ${e.dur.toFixed(4)}`]);
  if (entries.length) lines.push(`file '${entries.at(-1).file}'`);
  return `${lines.join('\n')}\n`;
}
