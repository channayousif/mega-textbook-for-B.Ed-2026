// Feature 041, T007: the lecture edit engine, without ffmpeg or the network.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { cutList, edges, linesWithPause, norm, parts, places, charsOf, settle, silences } from '../../scripts/media/lecture/align.mjs';
import { lectureProps, rowFrames, subtitles } from '../../scripts/media/lecture/props.mjs';
import { checkPicture, chunkPoints, describe as describeFile, problemsOf } from '../../scripts/media/lecture/edit.mjs';
import { level, pictureFilters, readLoudness, voiceFilters } from '../../scripts/media/lecture/sound.mjs';
import { checksFrom, previewProblem } from '../../scripts/media/lecture/sync.mjs';
import { SHOW_TYPES, check, load } from '../../scripts/media/lecture/script.mjs';

const line = (id, say, show = [{ type: 'keyword', text: 'x' }]) => ({ id, say, show, do: 'x', source: 'illustration' });
const A = 'پہلے حاضری لیں پھر کاپیاں جمع کریں اور شور رکنے کا انتظار کریں';
const B = 'اب امتحان کی بات کرتے ہیں کہ نمبر کب ملتے ہیں اور کب کٹتے ہیں';
/** Words 0.3 s each with 0.1 s between, from `at`. */
const speak = (text, at) => text.split(' ').map((word, i) => ({ word, start: +(at + i * 0.4).toFixed(2), end: +(at + i * 0.4 + 0.3).toFixed(2) }));
const file = (words, over = {}) => ({ name: 'a.mp4', sha256: 'a', duration: words.at(-1).end + 1, words, quiet: [], ...over });
const len = (t) => t.split(' ').length * 0.4;

describe('matching the recording to the script', () => {
  it('treats digits, letter variants and borrowed words as equal', () => {
    expect(norm('40')).toBe(norm('چالیس'));
    expect(norm('كاپي،')).toBe(norm('کاپی'));
    expect(norm('روٹین')).toBe('routine');
    expect(norm('ٹائنی')).toBe('tiny');
  });
  it('finds a line although recognition split or joined its words', () => {
    const c = charsOf(speak('شکریہ پہ لے حاضری لیں پھر کاپیاں جمعکریں اور شور رکنے کا انتظار کریں اچھا', 0));
    const [p] = places(A, c);
    expect(p.score).toBeGreaterThan(0.95);
    expect(c.at[p.from]).toBe(1);
  });
  it('keeps the last complete take, not the last attempt', () => {
    const broken = A.split(' ').slice(0, 7).join(' ');
    const t2 = len(A) + 1; const t3 = t2 + len(A) + 1;
    const f = file([...speak(A, 0), ...speak(A, t2), ...speak(broken, t3), ...speak(B, t3 + 5)]);
    const { rows, retake } = cutList([line('1', A), line('2', B)], [f]);
    expect(retake).toEqual([]);
    expect(rows[0].takes).toBe(2);
    expect(rows[0].parts[0][0]).toBeGreaterThan(t2 - 0.3);
    expect(rows[0].parts.at(-1)[1]).toBeLessThan(t3);
  });
  it('asks again for a line that is missing or cut short', () => {
    const f = file(speak(`${A.split(' ').slice(0, 9).join(' ')} ${B}`, 0));
    expect(cutList([line('1', A), line('2', B), line('3', 'یہ جملہ کسی نے بولا ہی نہیں تھا')], [f]).retake).toEqual(['1', '3']);
  });
  it('keeps a locked row while its file is the same, and only then', () => {
    const f = file(speak(A, 0)); const mine = { id: '1', file: 'a.mp4', file_sha256: 'a', locked: true, parts: [[1, 2]] };
    expect(cutList([line('1', A)], [f], [mine]).rows[0]).toBe(mine);
    expect(cutList([line('1', A)], [{ ...f, sha256: 'b' }], [mine]).rows[0]).not.toBe(mine);
  });
  it('uses a draft row only until the line is recorded properly', () => {
    const f = file(speak(B, 0)); const mine = { id: '1', file: 'a.mp4', file_sha256: 'a', locked: true, draft: true, parts: [[1, 2]] };
    const gap = cutList([line('1', A)], [f], [mine]);
    expect(gap.rows).toEqual([mine]); expect(gap.retake).toEqual(['1']);
    const good = cutList([line('1', A)], [f, file(speak(A, 0), { name: 'b.mp4', sha256: 'b' })], [mine]);
    expect(good.rows[0].file).toBe('b.mp4'); expect(good.retake).toEqual([]);
  });
  it('passes on where the presenter sat, and lifts the shadows only when asked', () => {
    const { script } = load('c06-1'); const id = linesWithPause(script)[0].id; const rows = [{ id, parts: [[0, 3]] }];
    expect(lectureProps(script, rows, { stand: 0.5 }).stand).toBe(0.5);
    expect(lectureProps(script, rows)).not.toHaveProperty('stand');
    const size = { width: 1280, height: 720 };
    expect(pictureFilters({ height: 720 }, size, { gamma: 1.35 })).toContain('eq=gamma=1.35');
    expect(pictureFilters({ height: 720 }, size)).not.toContain('eq=');
  });
  it('plays faster with everything in step and the answer pause at its full length', () => {
    const { script } = load('c06-1'); const lines = linesWithPause(script); const q = lines.find((x) => x.pause_s);
    const rows = [{ id: lines[0].id, parts: [[0, 11.5]] }, { id: q.id, parts: [[20, 31.5]], hold_s: 2, freeze_s: 3 }];
    const { beats, duration_s } = lectureProps(script, rows, { speed: 1.15 });
    expect(beats[0].to).toBeCloseTo(10, 1); expect(duration_s).toBeCloseTo(25, 1);
    expect(subtitles(script, rows, 1.15).at(-1).end).toBeCloseTo(20, 1);
  });
  it('never plays the join of two lines twice', () => {
    const words = [...speak(A, 0), ...speak(B, len(A) - 0.1)];
    const { rows } = cutList([line('1', A), line('2', B)], [file(words, { quiet: [{ start: len(A) - 0.15, end: len(A) + 0.35 }] })]);
    expect(rows[1].parts[0][0]).toBeGreaterThanOrEqual(rows[0].parts.at(-1)[1]);
  });
  it('shortens a long pause, keeps a short one, and never cuts into the next word', () => {
    expect(parts(0, 10, [{ start: 2, end: 5 }, { start: 7, end: 7.5 }])).toEqual([[0, 2.1667], [4.8333, 10]]);
    const w = speak('ایک دو تین', 0);
    const [a, b] = edges(w, 1, 1, [], 5);
    expect(a).toBeGreaterThanOrEqual(w[0].end); expect(b).toBeLessThanOrEqual(w[2].start);
  });
  it('keeps the answer pause and holds the picture only for what was not recorded', () => {
    const q = { ...line('1', A), pause_s: 5 };
    const end = speak(A, 0).at(-1).end;
    const long = cutList([q], [file(speak(A, 0), { duration: end + 8 })]).rows[0];
    expect([long.hold_s, long.freeze_s]).toEqual([5, 0]);
    const short = cutList([q], [file(speak(A, 0), { duration: end + 2 })]).rows[0];
    expect(short.freeze_s).toBeGreaterThan(3); expect(short.hold_s + short.freeze_s).toBeCloseTo(5, 3);
  });
  it('keeps the final hold on the closing card, as long as it was recorded', () => {
    const end = line('1', A, [{ type: 'endcard', text: 'x' }]); const stop = speak(A, 0).at(-1).end;
    expect(cutList([end], [file(speak(A, 0), { duration: stop + 9 })]).rows[0]).toMatchObject({ hold_s: 3 });
    const short = cutList([end], [file(speak(A, 0), { duration: stop + 1 })]).rows[0];
    expect(short.hold_s).toBeLessThan(1); expect(short.freeze_s).toBeUndefined();
  });
  it('finds pauses over a noisy room', () => {
    const levels = [...Array(20).fill(-20), ...Array(10).fill(-38), ...Array(20).fill(-21)];
    expect(silences(levels, 0.05)).toEqual([{ start: 1, end: 1.5 }]);
  });
  it('moves a word that recognition put inside a pause back to where it was said', () => {
    const quiet = [{ start: 13.9, end: 17.8 }, { start: 18.6, end: 19.75 }];
    const w = (word, start, end) => ({ word, start, end });
    const one = settle([w('ہے', 13.7, 13.88), w('اچھا', 18.68, 19.4), w('یعنی', 19.4, 20.12)], quiet, 25);
    expect(one[1]).toMatchObject({ start: 17.8, end: 18.6 });
    expect(one[2].start).toBe(19.75);
    const two = settle([w('پاس', 10.92, 11.2), w('یہ', 12.3, 13.02), w('لائسنس', 13.02, 13.74)], [{ start: 11.25, end: 13.2 }], 25);
    expect(two[1].start).toBe(13.2); expect(two[0]).toMatchObject({ start: 10.92, end: 11.2 });
  });
  it('splits a long file for recognition in its pauses', () => {
    expect(chunkPoints(150, [{ start: 80, end: 82 }, { start: 100, end: 100.4 }])).toEqual([0, 81, 150]);
    expect(chunkPoints(60, [])).toEqual([0, 60]);
  });
});

describe('the timeline', () => {
  const l = load('c06-1');
  let at = 0;
  const all = linesWithPause(l.script).map((x) => { const s = speak(x.say.replace(/\s+/g, ' '), at); at = s.at(-1).end + (x.pause_s ?? 0) + 1.5; return s; }).flat();
  const { rows, retake } = cutList(linesWithPause(l.script), [file(all)]);
  const p = lectureProps(l.script, rows, { camera: 'camera.mp4' });
  it('covers the pilot from first line to last without a gap', () => {
    expect(retake).toEqual([]);
    expect(p.beats.filter((b) => !b.id.endsWith('b'))).toHaveLength(34);
    p.beats.slice(1).forEach((b, i) => expect(b.from).toBe(p.beats[i].to));
    expect(Math.round(p.duration_s * 30)).toBe(rows.reduce((n, r) => n + rowFrames(r), 0));
  });
  it('fills the screen on the line that asks for it, and times items to their words', () => {
    const b = (id) => p.beats.find((x) => x.id === id);
    expect(b('21')).toMatchObject({ layout: 'full', show: { type: 'keyword' } });
    expect(b('17').pause_s).toBe(5);
    expect(b('6').cues).toHaveLength(5);
    b('6').cues.reduce((was, c) => { expect(c).toBeGreaterThan(was); return c; }, 0);
  });
  it('ends a picture on the words that end it, and brings the presenter back with the card', () => {
    const b = (id) => p.beats.find((x) => x.id === id);
    for (const [id, type] of [['10', 'keyword'], ['12', 'card'], ['13', 'card'], ['14', 'card']]) {
      const line = linesWithPause(l.script).find((x) => x.id === id); const row = rows.find((r) => r.id === id);
      expect(row.turn, id).toBeGreaterThan(row.parts[0][0]);
      expect([b(id).layout, b(`${id}b`).layout, b(`${id}b`).show.type]).toEqual(['picture', 'corner', type]);
      const before = line.say.split(line.show[0].until)[0].trim().split(/\s+/).length * 0.4;
      expect(Math.abs(b(id).to - b(id).from - before), id).toBeLessThan(0.8);
    }
    b('13').cues.forEach((c) => expect(c).toBeLessThan(b('13').to - b('13').from));
    const unheard = rows.map(({ turn, ...r }) => r);
    expect(lectureProps(l.script, unheard).beats).toHaveLength(p.beats.length);
  });
  it('writes subtitles in order from the script words', () => {
    const s = subtitles(l.script, rows);
    s.slice(1).forEach((c, i) => expect(c.start).toBeGreaterThanOrEqual(s[i].end - 1e-6));
    expect(s.map((c) => c.text).join(' ')).toBe(linesWithPause(l.script).map((x) => x.say).join(' '));
  });
  it('has a drawing for every effect a script may use', () => {
    const tsx = readFileSync(new URL('../../video-studio/remotion/src/lecture/Shows.tsx', import.meta.url), 'utf8');
    for (const t of SHOW_TYPES.filter((x) => x !== 'fullscreen')) expect(tsx, t).toContain(`case '${t}':`);
  });
});

describe('the script rules of 2026-12-25', () => {
  const l = load('c06-1');
  const broken = (fn) => { const s = structuredClone(l.script); fn(s); return check(s, l.page).join('\n'); };
  const at = (s, id) => s.sections.flatMap((x) => x.lines).find((x) => x.id === id);
  it('refuses a line that quotes the guide', () => {
    expect(broken((s) => { at(s, '8').say = 'گائیڈ کہتی ہے کہ یہ کام وقت لیتے ہیں۔'; })).toMatch(/line 8: mentions the guide/);
  });
  it('refuses a term without its English, spoken or on screen', () => {
    expect(broken((s) => { at(s, '12').say = 'یہ قاعدہ ہے۔'; })).toMatch(/first use of "قاعدہ" needs its English/);
    expect(broken((s) => { delete at(s, '17').show[0].items_en; })).toMatch(/line 17: "طریقہ" is on screen without its English/);
    expect(broken((s) => { delete s.terms; })).toMatch(/no terms listed/);
  });
});

describe('full-screen pictures', () => {
  const l = load('c06-1');
  const pic = (over = {}) => ({ point: 'stopping is not a choice', brief: 'A car stops at a red signal', alt: 'A car waiting at a red signal', sha256: 'a'.repeat(64), ...over });
  const at = (s, id) => s.sections.flatMap((x) => x.lines).find((x) => x.id === id);
  const drawn = (ids, over) => { const s = structuredClone(l.script); s.pictures = { 'signal.png': pic(over) }; for (const x of s.sections.flatMap((q) => q.lines)) if (x.show[0].type === 'picture') x.show = [{ type: 'keyword', text: 'مثال' }]; for (const id of ids) at(s, id).show = [{ type: 'picture', picture: 'signal.png', text: 'قاعدہ', en: 'rule' }]; return s; };
  const wrong = (ids, over) => check(drawn(ids, over), l.page).join('\n');
  it('takes the whole screen for its line and gives the presenter back after it', () => {
    const s = drawn(['12']); expect(check(s, l.page)).toEqual([]);
    const rows = linesWithPause(s).map((x) => ({ id: x.id, file: 'a.mp4', parts: [[0, 4]] }));
    const { beats } = lectureProps(s, rows); const b = (id) => beats.find((x) => x.id === id);
    expect(b('12')).toMatchObject({ layout: 'picture', show: { type: 'picture', picture: 'signal.png' } });
    expect([b('11').layout, b('13').layout]).toEqual(['corner', 'corner']);
  });
  it('refuses a picture with no point, no hash or no listing, and one that hides the presenter too long', () => {
    expect(wrong(['12'], { point: '' })).toMatch(/say in "point"/);
    expect(wrong(['12'], { sha256: null })).toMatch(/no sha256 yet/);
    const cut = drawn(['12']); Object.assign(at(cut, '12').show[0], { until: 'یہ لفظ نہیں' });
    expect(check(cut, l.page).join('\n')).toMatch(/"until" must be words said once[\s\S]*one other drawing follows it/);
    expect(wrong(['12', '13'])).toMatch(/line 13: pictures hide you for about \d+ s in a row/);
    expect(wrong(['2', '6', '8', '10', '12', '14', '16', '20', '22', '24', '26', '30'])).toMatch(/pictures take \d+% of the talk/);
    const s = drawn(['12']); s.pictures = {};
    expect(check(s, l.page).join()).toMatch(/not listed under "pictures"/);
  });
  it('renders only the picture that was approved', () => {
    const self = new URL(import.meta.url).pathname;
    expect(() => checkPicture(self, 'b'.repeat(64))).toThrow(/not the approved picture/);
    expect(() => checkPicture('/nowhere/x.png', 'b'.repeat(64))).toThrow(/no picture/);
  });
});

describe('files, sound and the page', () => {
  it('reads a turned phone file and says what is wrong in plain words', () => {
    const v = { codec_type: 'video', width: 1280, height: 720, avg_frame_rate: '30/1', side_data_list: [{ rotation: -90 }] };
    const info = describeFile({ streams: [v, { codec_type: 'audio' }], format: { duration: '9' } });
    expect(info).toMatchObject({ width: 720, height: 1280 });
    const good = { speech_db: -20, room_db: -55, clipped: 0 };
    expect(problemsOf('a', info, good)[0]).toMatch(/upright/);
    expect(problemsOf('a', { ...info, width: 1280, height: 720 }, good)).toEqual([]);
    expect(problemsOf('a', { ...info, width: 640, height: 480 }, { speech_db: -20, room_db: -28, clipped: 900 })).toHaveLength(3);
  });
  it('only corrects sound and colour: nothing changes pitch, speed or the face', () => {
    const all = [voiceFilters('strong').join(), pictureFilters({ transfer: 'arib-std-b67', height: 720 }, { width: 1280, height: 720 }, { exposure: 0.2, temperature: 6000 }, true)].join();
    expect(all).not.toMatch(/atempo|rubberband|asetrate|(?<!a)setpts|smartblur|minterpolate/);
    expect(() => voiceFilters('loud')).toThrow(/noise is/);
    const m = readLoudness('x\n{\n"input_i" : "-30.1",\n"input_tp" : "-9",\n"input_lra" : "5",\n"input_thresh" : "-40",\n"target_offset" : "0.1"\n}');
    expect(level('light', m)).toContain('measured_I=-30.1');
  });
  it('tells the page what to record again, and never offers a test video as a preview', () => {
    const ingest = { files: [{ name: 'a.mp4', problems: ['a.mp4: noisy'] }] };
    expect(checksFrom(ingest, null, 'now')).toEqual({ received: ['a.mp4'], problems: ['a.mp4: noisy'], retake_lines: [] });
    expect(checksFrom(ingest, { retake_lines: ['3'] }, 'now')).toMatchObject({ retake_lines: ['3'], at: 'now' });
    expect(previewProblem({ sample: true, preview_sha256: 'x' }, 'x')).toMatch(/test video/);
    expect(previewProblem({ sample: false, preview_sha256: 'x' }, 'y')).toMatch(/not the last render/);
    expect(previewProblem({ sample: false, preview_sha256: 'x' }, 'x')).toBeNull();
  });
});
