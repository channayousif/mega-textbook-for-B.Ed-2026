/**
 * Lecture edit engine, the timeline half (Feature 041, T007): a script and its cut list to the props of
 * the Remotion `Lecture` composition, and to subtitles. Pure functions.
 */
import { FPS, linesWithPause } from './align.mjs';

const frames = (s) => Math.round(s * FPS);
/** Frames a row lasts: its pieces, the recorded silence kept after it, and any held last frame. */
export const rowFrames = (r) => r.parts.reduce((n, [a, b]) => n + frames(b - a), 0) + frames(r.hold_s ?? 0) + frames(r.freeze_s ?? 0);

/** A moment of the recording as seconds from the start of its row, or null when it was cut out. */
export function inRow(row, t) {
  let n = 0;
  for (const [a, b] of row.parts) { if (t < a - 0.05) return n; if (t <= b) return n + Math.max(0, t - a); n += b - a; }
  return null;
}

/** The effect to draw and the layout of a line: "fullscreen" is a layout, not a drawing; a picture takes the whole screen. */
export function viewOf(line) {
  const full = line.show.some((s) => s.type === 'fullscreen');
  const drawn = line.show.filter((s) => s.type !== 'fullscreen');
  return { layout: full ? 'full' : drawn[0]?.type === 'picture' ? 'picture' : line.section.layout, show: drawn[0] ?? { type: 'none' } };
}

/** Lines of the script that the cut list covers, on one timeline: [{ line, row, from, to }]. */
export function timeline(script, rows) {
  let at = 0;
  return linesWithPause(script).flatMap((line) => {
    const row = rows.find((r) => r.id === line.id); if (!row) return [];
    const from = at; at += rowFrames(row);
    return [{ line, row, from: from / FPS, to: at / FPS }];
  });
}

export function lectureProps(script, rows, { camera = null, sample = false } = {}) {
  const t = timeline(script, rows);
  if (!t.length) throw new Error('the cut list has no lines');
  return {
    duration_s: t.at(-1).to, camera, placeholder: 'نمونہ', ...(sample ? { sample: true } : {}),
    beats: t.map(({ line, row, from, to }) => {
      const cues = row.cues?.map((c) => inRow(row, c));
      return { id: line.id, from, to, title: line.section.title_ur, ...viewOf(line), ...(line.pause_s ? { pause_s: line.pause_s } : {}),
        ...(cues?.length && cues.every((c) => c !== null) ? { cues: cues.map((c) => +c.toFixed(3)) } : {}) };
    }),
  };
}

/** Subtitles from the script's own words, a sentence at a time, sharing each line's time by length. */
export function subtitles(script, rows) {
  return timeline(script, rows).flatMap(({ line, row, from }) => {
    const talk = row.parts.reduce((n, [a, b]) => n + (b - a), 0);
    const bits = line.say.split(/(?<=[۔؟!])\s+/u); const size = bits.reduce((n, b) => n + b.length, 0);
    let at = from;
    return bits.map((text) => { const start = at; at += (talk * text.length) / size; return { start, end: at, text }; });
  });
}
