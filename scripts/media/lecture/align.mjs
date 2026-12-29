/**
 * Lecture edit engine, the matching half (Feature 041, T007): which words of the recording are which
 * line of the script, which take to keep, and where to cut. Pure functions: no files, no network.
 *
 * Rules: the last complete take of a line wins, because the presenter repeats a line after a mistake.
 * A line that is missing or cut short is asked for again, never guessed.
 */
export const FPS = 30;
/** Below OK a line is recorded again; between OK and SURE it is used but listed for a manual look. */
export const OK = 0.72;
export const SURE = 0.85;
/** Pauses inside a line, from the first real recording: longer than the first sounds slow, so it becomes the second. */
const LONG_PAUSE = 0.5;
const KEPT_PAUSE = 0.35;
/** Seconds of the presenter's last look kept after the closing words, so the video does not stop dead. */
const CLOSING = 3;

const UNITS = ['صفر', 'ایک', 'دو', 'تین', 'چار', 'پانچ', 'چھ', 'سات', 'آٹھ', 'نو', 'دس', 'گیارہ', 'بارہ', 'تیرہ', 'چودہ', 'پندرہ', 'سولہ', 'سترہ', 'اٹھارہ', 'انیس', 'بیس'];
const NUMBERS = { ...Object.fromEntries(UNITS.map((w, i) => [i, w])), 30: 'تیس', 40: 'چالیس', 45: 'پینتالیس', 50: 'پچاس', 60: 'ساٹھ', 70: 'ستر', 80: 'اسی', 90: 'نوے', 100: 'سو' };
/** English words the scripts use, as speech recognition may write them in Urdu letters. */
const SPOKEN = { روٹین: 'routine', روٹینز: 'routine', پروسیجر: 'procedure', پروسیجرز: 'procedure', رول: 'rule', رولز: 'rule', ٹائنی: 'tiny', ایڈمنسٹریٹو: 'administrative', ایڈمنیسٹریٹیو: 'administrative', ایڈمنسٹریٹیو: 'administrative', ایکشنز: 'actions', ڈیزائن: 'design', ڈسٹنگوش: 'distinguish', ڈسٹنگویش: 'distinguish', ٹیکسٹ: 'text', بک: 'book' };

const SPOKEN_AS = new Map();

/** One word as compared: letter variants, marks, punctuation, digits and borrowed words made equal. */
function letters(word) {
  return word.normalize('NFKC').toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200B-\u200F]/g, '')
    .replace(/[يى]/g, 'ی').replace(/ئ/g, 'ی').replace(/ك/g, 'ک').replace(/[هةۂۃھ]/g, 'ہ').replace(/[أإآ]/g, 'ا').replace(/ؤ/g, 'و')
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06F0)).replace(/[^\p{L}\p{N}]/gu, '');
}
for (const [k, v] of Object.entries(SPOKEN)) SPOKEN_AS.set(letters(k), v);
export function norm(word) {
  const w = letters(word);
  if (/^\d+$/.test(w) && NUMBERS[Number(w)]) return norm(NUMBERS[Number(w)]);
  return SPOKEN_AS.get(w) ?? w;
}

/** The recording as one string of characters, each knowing its word. Word breaks are not trusted. */
export function charsOf(words) {
  const text = []; const at = [];
  words.forEach((w, i) => { for (const c of String(w.word).split(/\s+/).map(norm).join('')) { text.push(c); at.push(i); } });
  return { text, at };
}

/**
 * Every place `said` could be in `chars`: [{ first, last, score, lead, trail }], word indexes and a 0-1
 * similarity. `lead` and `trail` count the characters missing at its start and end: a take cut short.
 */
export function places(said, chars, floor = OK) {
  const a = [...said.split(/\s+/).map(norm).join('')]; const b = chars.text;
  const m = a.length; const n = b.length;
  if (!m || !n) return [];
  let prev = Array.from({ length: n + 1 }, (_, j) => ({ d: 0, start: j, lead: 0, trail: 0, hit: false }));
  for (let i = 1; i <= m; i++) {
    const row = [{ d: i, start: 0, lead: i, trail: i, hit: false }];
    for (let j = 1; j <= n; j++) {
      const same = a[i - 1] === b[j - 1];
      const x = prev[j - 1]; const up = prev[j]; const left = row[j - 1];
      const sub = x.d + (same ? 0 : 1); const del = up.d + 1; const ins = left.d + 1;
      if (sub <= del && sub <= ins) row.push({ d: sub, start: x.start, lead: x.lead, trail: same ? 0 : x.trail + 1, hit: x.hit || same });
      else if (del <= ins) row.push({ d: del, start: up.start, lead: up.hit ? up.lead : up.lead + 1, trail: up.trail + 1, hit: up.hit });
      else row.push({ ...left, d: ins });
    }
    prev = row;
  }
  const found = [];
  for (let j = 1; j <= n; j++) {
    const c = prev[j]; const score = 1 - c.d / m;
    if (score < floor || c.start >= j) continue;
    const p = { first: chars.at[c.start], last: chars.at[j - 1], score, lead: c.lead, trail: c.trail, from: c.start, to: j };
    const rival = found.findIndex((f) => Math.min(f.to, p.to) - Math.max(f.from, p.from) > 0.3 * Math.min(f.to - f.from, p.to - p.from));
    if (rival < 0) found.push(p); else if (p.score > found[rival].score) found[rival] = p;
  }
  return found;
}

/**
 * Is the line there from its first words to its last? A whole-line score cannot tell: when a take breaks
 * off, the words that follow stand in for the missing ones and the score stays high.
 */
export function complete(said, chars, p) {
  if (p.lead > 2 || p.trail > 2) return false;
  const a = said.split(/\s+/).map(norm).join(''); const n = Math.min(12, a.length);
  const has = (bit, from, to) => places(bit, { text: chars.text.slice(Math.max(0, from), to), at: chars.at.slice(Math.max(0, from), to) }, 0.6).length > 0;
  return has(a.slice(0, n), p.from - 3, p.from + n + 5) && has(a.slice(-n), p.to - n - 5, p.to + 3);
}

/** Quiet stretches [{ start, end }] in a list of loudness values (dB), one every `step` seconds. */
export function silences(levels, step, shortest = 0.2) {
  if (!levels.length) return [];
  const sorted = [...levels].sort((x, y) => x - y);
  const q = (p) => sorted[Math.min(sorted.length - 1, Math.floor(p * sorted.length))];
  // Relative to this room and this voice, so a fan does not turn every pause into speech.
  const limit = q(0.08) + 0.35 * (q(0.9) - q(0.08));
  const out = []; let from = null;
  for (let i = 0; i <= levels.length; i++) {
    const quiet = i < levels.length && levels[i] < limit;
    if (quiet && from === null) from = i;
    if (!quiet && from !== null) { if ((i - from) * step >= shortest) out.push({ start: +(from * step).toFixed(3), end: +(i * step).toFixed(3) }); from = null; }
  }
  return out;
}

/**
 * Word times corrected against the sound. Recognition is up to a second out beside a pause: it may put
 * the first word after a pause inside that pause, and a cut made there would lose the word. A word that
 * lies in silence moves to the nearest stretch of speech that has no word, or else to the edge of the pause.
 */
export function settle(words, quiet, duration) {
  const speech = []; let at = 0;
  for (const q of quiet) { if (q.start - at >= 0.12) speech.push({ start: at, end: q.start }); at = q.end; }
  if (duration - at >= 0.12) speech.push({ start: at, end: duration });
  const over = (a, b) => Math.max(0, Math.min(a.end, b.end) - Math.max(a.start, b.start));
  const heard = (w) => speech.reduce((n, b) => n + over(w, b), 0);
  const out = words.map((w) => ({ ...w }));
  out.forEach((w, i) => {
    const hush = quiet.find((q) => over(w, q) > 0.05);
    if (!hush) return;
    const [before, after] = [out[i - 1]?.end ?? 0, words[i + 1]?.start ?? duration];
    if (heard(w) < 0.4 * (w.end - w.start)) {
      const alone = speech.filter((b) => b.start >= before - 0.15 && b.end <= after + 0.15 && b.end > w.start - 1.5 && b.start < w.end + 1.5 && !out.some((x, k) => k !== i && over(x, b) > 0.05))
        .sort((a, b) => Math.abs(a.start - w.start) - Math.abs(b.start - w.start))[0];
      if (alone) { w.start = alone.start; w.end = alone.end; return; }
    }
    // Speech goes on after the pause: the word starts there. Otherwise it ended where the pause began.
    if ((w.end > hush.end + 0.1 || after - hush.end < 0.6) && hush.start < w.start + 0.05) { w.start = hush.end; w.end = Math.max(w.end, hush.end + 0.05); }
    else if (hush.end >= w.end) { w.end = Math.max(hush.start, before + 0.02); w.start = Math.min(w.start, w.end - 0.02); }
  });
  return out;
}

const grid = (s) => Math.round(s * FPS) / FPS;
const r3 = (n) => +n.toFixed(4);

/** Cut points around words first..last: in the silence beside them, never into the neighbouring word. */
export function edges(words, first, last, quiet, duration) {
  const [s, e] = [words[first].start, words[last].end];
  const [before, after] = [words[first - 1]?.end ?? 0, words[last + 1]?.start ?? duration];
  const lead = quiet.filter((q) => q.end > s - 0.5 && q.end < s + 0.35).sort((a, b) => Math.abs(a.end - s) - Math.abs(b.end - s))[0];
  const tail = quiet.filter((q) => q.start > e - 0.35 && q.start < e + 0.6).sort((a, b) => Math.abs(a.start - e) - Math.abs(b.start - e))[0];
  const from = lead ? Math.max(lead.start, lead.end - 0.12) : Math.max((before + s) / 2, s - 0.12);
  const to = tail ? Math.min(tail.end, tail.start + 0.2) : Math.min((after + e) / 2, e + 0.2);
  return [Math.max(0, from), Math.min(duration, Math.max(to, from + 0.2))];
}

/** One line's span as pieces, with every long pause inside it shortened. Lengths are whole frames. */
export function parts(from, to, quiet) {
  const out = []; let at = from;
  for (const q of quiet) {
    if (q.start <= at + 0.1 || q.end >= to - 0.1 || q.end - q.start <= LONG_PAUSE) continue;
    out.push([at, q.start + KEPT_PAUSE / 2]); at = q.end - KEPT_PAUSE / 2;
  }
  out.push([at, to]);
  return out.map(([a, b]) => [r3(grid(a)), r3(grid(b))]).filter(([a, b]) => b > a);
}

const itemsOf = (line) => (line.show.find((s) => s.items?.length)?.items ?? []).map((t) => t.split(':')[0].trim());

/** When each item on screen is said, in seconds of the recording, or null when that is not clear. */
export function cuesFor(line, words, first, last) {
  const items = itemsOf(line);
  if (!items.length) return null;
  const chars = charsOf(words.slice(first, last + 1)); const out = []; let after = 0;
  for (const it of items) {
    const p = places(it, { text: chars.text.slice(after), at: chars.at.slice(after) }, 0.75)[0];
    if (!p) return null;
    out.push(r3(words[first + p.first].start)); after += p.from + 1;
  }
  return out;
}

/** When the words that end a picture are said (its `until`), in seconds of the recording, or null. */
export function turnFor(line, words, first, last) {
  const until = line.show.find((s) => s.until)?.until;
  if (!until) return null;
  const p = places(until, charsOf(words.slice(first, last + 1)), 0.75)[0];
  return p ? r3(words[first + p.first].start) : null;
}

/**
 * The cut list. `lines`: script lines with their section's pause. `files`: [{ name, sha256, duration,
 * words, quiet }] in recording order. `old`: the rows of an earlier cut list; a locked row is kept while
 * its file is unchanged. One marked `draft` as well is used only until the line is recorded properly.
 */
export function cutList(lines, recordings, old = []) {
  const files = recordings.map((f) => ({ ...f, words: settle(f.words, f.quiet, f.duration) }));
  const rows = []; const retake = []; const look = [];
  const chars = files.map((f) => charsOf(f.words));
  const options = lines.map((l) => files.flatMap((f, i) => places(l.say, chars[i]).map((p) => ({ ...p, file: i }))));
  // A stretch of speech belongs to the line it fits best, so two similar lines cannot both claim it.
  const free = options.map((list, n) => list.filter((p) => !options.some((o, k) => k !== n && o.some((x) => x.file === p.file && x.score > p.score + 0.02
    && Math.min(x.to, p.to) - Math.max(x.from, p.from) > 0.5 * Math.min(x.to - x.from, p.to - p.from)))));
  lines.forEach((l, n) => {
    const kept = old.find((r) => r.id === l.id && r.locked && files.some((f) => f.name === r.file && f.sha256 === r.file_sha256));
    if (kept && !kept.draft) { rows.push(kept); return; }
    const whole = free[n].filter((p) => complete(l.say, chars[p.file], p));
    const best = Math.max(0, ...whole.map((p) => p.score));
    const pick = whole.filter((p) => p.score >= best - 0.06).sort((a, b) => a.file - b.file || a.from - b.from).pop();
    // A draft row fills the gap in a test video; the line is still asked for again.
    if (!pick) { retake.push(l.id); if (kept) rows.push(kept); return; }
    const f = files[pick.file];
    const [from, to] = edges(f.words, pick.first, pick.last, f.quiet, f.duration);
    const row = { id: l.id, file: f.name, file_sha256: f.sha256, score: +pick.score.toFixed(3), takes: free[n].filter((p) => p.score >= OK).length, parts: parts(from, to, f.quiet) };
    const cues = cuesFor(l, f.words, pick.first, pick.last); if (cues) row.cues = cues;
    const turn = turnFor(l, f.words, pick.first, pick.last); if (turn !== null) row.turn = turn;
    const still = l.pause_s ?? (l.show?.some((s) => s.type === 'endcard') ? CLOSING : 0);
    if (still) {
      const end = row.parts.at(-1)[1]; const next = f.words[pick.last + 1]?.start ?? f.duration;
      const have = Math.min(still, Math.max(0, Math.floor((next - 0.15 - end) * FPS) / FPS));
      row.hold_s = r3(have); if (l.pause_s) row.freeze_s = r3(l.pause_s - have);
    }
    if (pick.score < SURE) look.push(l.id);
    rows.push(row);
  });
  // Two lines said without a break: the second starts where the first ends, so no sound is heard twice.
  rows.forEach((r, i) => {
    const end = rows[i - 1]?.parts.at(-1)[1];
    if (!i || r.locked || rows[i - 1].file !== r.file || r.parts[0][0] >= end || r.parts.at(-1)[1] <= end) return;
    r.parts = r.parts.filter(([, b]) => b > end + 0.1).map(([a, b]) => [Math.max(a, end), b]);
  });
  return { rows, retake, look };
}

/** Script lines with the answer pause attached to the question that it follows. */
export const linesWithPause = (script) => script.sections.flatMap((s) => s.lines.map((l) => ({ ...l, section: s, ...(s.pause_s && l.show.some((x) => x.type === 'question') ? { pause_s: s.pause_s } : {}) })));
