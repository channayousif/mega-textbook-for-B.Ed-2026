/**
 * Lecture edit engine, the timeline half (Feature 041, T007): a script and its cut list to the props of
 * the Remotion `Lecture` composition, and to subtitles. Pure functions.
 */
import { FPS, linesWithPause } from './align.mjs';

const frames = (s) => Math.round(s * FPS);
/** Frames a row lasts: its pieces, the recorded silence kept after it, and any held last frame. */
export const rowFrames = (r) => r.parts.reduce((n, [a, b]) => n + frames(b - a), 0) + frames(r.hold_s ?? 0) + frames(r.freeze_s ?? 0);

/** Rows for a video played `speed` times faster: the answer pauses get longer first, so they come out at full length. */
export const forSpeed = (rows, speed = 1) => (speed === 1 ? rows : rows.map((r) => (r.freeze_s === undefined ? r : { ...r, freeze_s: r.freeze_s + (speed - 1) * ((r.hold_s ?? 0) + r.freeze_s) })));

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

/** Lines of the script that the cut list covers, on one timeline: [{ line, row, from, to }]. `rows` are as recorded. */
export function timeline(script, recorded, speed = 1) {
  const rows = forSpeed(recorded, speed); const s = (n) => Math.round(n / speed) / FPS;
  let at = 0;
  return linesWithPause(script).flatMap((line) => {
    const row = rows.find((r) => r.id === line.id); if (!row) return [];
    const from = at; at += rowFrames(row);
    return [{ line, row, from: s(from), to: s(at) }];
  });
}

/** Seconds into a line when its picture ends: where the words were heard, or their place in the text. */
export function turnOf(line, row, until) {
  const heard = row.turn === undefined ? null : inRow(row, row.turn);
  if (heard) return heard;
  const talk = row.parts.reduce((n, [a, b]) => n + (b - a), 0);
  return (talk * Math.max(1, line.say.indexOf(until))) / line.say.length;
}

/** The last seconds a YouTube end screen may cover. */
export const END_ROOM_S = 20;

export function lectureProps(script, rows, { camera = null, sample = false, stand, speed = 1 } = {}) {
  const t = timeline(script, rows, speed);
  if (!t.length) throw new Error('the cut list has no lines');
  const roomFrom = +Math.max(0, t.at(-1).to - END_ROOM_S).toFixed(3);
  return {
    duration_s: t.at(-1).to, end_room_from: roomFrom, camera, placeholder: 'نمونہ', ...(sample ? { sample: true } : {}), ...(stand ? { stand } : {}),
    beats: t.flatMap(({ line, row, from, to }) => {
      const cues = row.cues?.map((c) => inRow(row, c));
      const beat = { id: line.id, from, to, title: line.section.title_ur, ...viewOf(line), ...(line.pause_s ? { pause_s: line.pause_s } : {}),
        ...(cues?.length && cues.every((c) => c !== null) ? { cues: cues.map((c) => +(c / speed).toFixed(3)) } : {}) };
      const [picture, after] = line.show;
      if (!picture?.until || !after) return [beat];
      // The picture covers the example; the presenter comes back with the second drawing on the words of `until`.
      const at = frames(from + turnOf(line, row, picture.until) / speed) / FPS;
      return [{ ...beat, to: at }, { id: `${line.id}b`, from: at, to, title: beat.title, layout: line.section.layout, show: after }];
    }),
  };
}

/** Subtitles from the script's own words, a sentence at a time, sharing each line's time by length. */
export function subtitles(script, rows, speed = 1) {
  return timeline(script, rows, speed).flatMap(({ line, row, from }) => {
    const talk = row.parts.reduce((n, [a, b]) => n + (b - a), 0) / speed;
    const bits = line.say.split(/(?<=[۔؟!])\s+/u); const size = bits.reduce((n, b) => n + b.length, 0);
    let at = from;
    return bits.map((text) => { const start = at; at += (talk * text.length) / size; return { start, end: at, text }; });
  });
}
