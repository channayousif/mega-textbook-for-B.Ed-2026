import { describe, it, expect } from 'vitest';
import {
  parseMarked, wordTimes, phrases, firstSentenceEnd, splitSegments, captionStates, stateSvg, hookSvg, concatList, BAND, HOOK_BAND,
} from '../../scripts/notebook-studio/kinetic-captions.mjs';
import { buildFilter, endCardSvg, PACE, PIP } from '../../scripts/notebook-studio/assemble-teaser.mjs';

const words = (line) => parseMarked(line);

describe('parseMarked', () => {
  it('flags *key* words and strips the stars', () => {
    expect(words('Pehla *qadam* hai.')).toEqual([{ text: 'Pehla', key: false }, { text: 'qadam', key: true }, { text: 'hai.', key: false }]);
  });
  it('marks every word of a multi-word key', () => {
    expect(words('a *do teen* char').map((w) => w.key)).toEqual([false, true, true, false]);
  });
});

describe('wordTimes', () => {
  const w = words('aa bb cc dd');
  it('spreads words over the speech and keeps them inside the spans', () => {
    const t = wordTimes(w, [[0.2, 2.2]]);
    expect(t[0].start).toBeCloseTo(0.2, 2);
    expect(t.at(-1).end).toBeCloseTo(2.2, 2);
    t.forEach((x, i) => { if (i) expect(x.start).toBeCloseTo(t[i - 1].end, 2); });
  });
  it('skips the pause between two spans', () => {
    const t = wordTimes(w, [[0, 1], [3, 4]]);
    expect(t.every((x) => x.start < 1 || x.start >= 3)).toBe(true);
    expect(t.at(-1).end).toBeCloseTo(4, 2);
  });
});

describe('phrases', () => {
  it('groups at most 4 words and breaks after punctuation', () => {
    const w = words('Ek do teen char paanch chhe, saat aath.');
    const g = phrases(w);
    expect(g.every((x) => x.length <= 4)).toBe(true);
    expect(g.flat()).toEqual(w.map((_, i) => i));
    expect(g.some((x) => x.at(-1) === 5)).toBe(true); // "chhe," ends a phrase
  });
});

describe('splitSegments', () => {
  it('splits at the hook sentence end and inside long pieces, staying contiguous', () => {
    const out = splitSegments([{ a: 0, b: 12 }], [2, 4, 6, 8, 10], { at: 3 });
    expect(out[0]).toEqual({ a: 0, b: 3 });
    expect(out.length).toBeGreaterThan(2);
    out.forEach((x, i) => { if (i) expect(x.a).toBe(out[i - 1].b); expect(x.b - x.a).toBeLessThanOrEqual(5.6); });
    expect(out.at(-1).b).toBe(12);
  });
  it('keeps a short segment whole', () => {
    expect(splitSegments([{ a: 1, b: 3 }], [2])).toEqual([{ a: 1, b: 3 }]);
  });
});

describe('captionStates', () => {
  const w = wordTimes(words('aa bb cc dd ee ff'), [[0, 3]]);
  const g = phrases(w);
  it('durations sum to the segment length over the speed', () => {
    const st = captionStates(w, g, { a: 0, b: 3 }, 1.5);
    expect(st.reduce((s, x) => s + x.dur, 0)).toBeCloseTo(2, 3);
  });
  it('activates each word in turn with a short pop first', () => {
    const st = captionStates(w, g, { a: 0, b: 3 }, 1);
    expect(st[0]).toMatchObject({ phrase: 0, active: 0, pop: true });
    expect(st[1]).toMatchObject({ phrase: 0, active: 0, pop: false });
    expect(st.filter((x) => x.pop).length).toBe(6);
  });
  it('covers only the words of a later piece', () => {
    const st = captionStates(w, g, { a: 1.7, b: 3 }, 1);
    expect(st.reduce((s, x) => s + x.dur, 0)).toBeCloseTo(1.3, 3);
    expect(st[0].pop).toBe(false); // the word began in the previous piece
  });
});

describe('SVG output', () => {
  const w = words('Pehla *qadam* hai');
  it('draws no box and colours the active and key words', () => {
    const svg = stateSvg(w, [0, 1, 2], 0, false);
    expect(svg).not.toMatch(/<rect/);
    expect(svg).toContain('#e5a333'); // active
    expect(svg).toContain('#7cf5d2'); // key
    expect(svg).toContain(`height="${BAND.h}"`);
    expect(svg).toContain('dx='); // librsvg drops spaces between tspans
  });
  it('escapes markup and capitalises the hook', () => {
    expect(hookSvg('Ek <tap> poora sabaq')).toContain('&lt;TAP&gt;');
  });
  it('keeps every hook inside its band, and leaves one that already fits alone', () => {
    const read = (svg) => ({ size: Number(/font-size="(\d+)"/.exec(svg)[1]), ys: [...new Set([...svg.matchAll(/ y="([\d.-]+)"/g)].map((m) => Number(m[1])))], text: [...svg.matchAll(/>([^<>]+)<\/text>/g)].map((m) => m[1]) });
    for (const hook of ['Mujhe parwah nahi! Sach mein?', 'Sawal poocha, jawab khud diya?', 'Walidain school kyun nahi aate?', 'Ghanti baji, shor mach gaya!']) {
      const { size, ys, text } = read(hookSvg(hook));
      expect(ys[0] - 0.73 * size - 11).toBeGreaterThanOrEqual(0);
      expect(ys.at(-1) + 11).toBeLessThanOrEqual(HOOK_BAND.h);
      expect(Math.max(...text.map((t) => t.length)) * 0.75 * size).toBeLessThanOrEqual(1030);
      expect(text.slice(0, text.length / 2).join(' ')).toBe(hook.toUpperCase());
      expect(size).toBeGreaterThanOrEqual(90);
    }
    expect(read(hookSvg('Ratta ya samajh?')).size).toBe(144);
  });
  it('never cuts the end card headline or question, and keeps the page path in its panel', () => {
    const question = 'Aisa bachcha aap ki class mein hai? Pehle kya badlein ge: position list ya feedback?';
    const svg = endCardSvg({ title: 'ٹیچنگ لائسنس: بچوں کی نشوونما اور نفسیات', cta: 'پورا صفحہ مفت پڑھیں', url: 'https://textbook.com.pk/ur/licence/pedagogy/e-school-community-teacher/', locale: 'ur', question, subscribe: true });
    expect(svg).not.toContain('…');
    const texts = [...svg.matchAll(/y="([\d.]+)" font-size="(\d+)"[^>]*>([^<]+)<\/text>/g)].map((m) => ({ y: Number(m[1]), size: Number(m[2]), t: m[3] }));
    const asked = texts.filter((x) => question.includes(x.t));
    expect(asked.map((x) => x.t).join(' ')).toBe(question);
    expect(Math.max(...asked.map((x) => x.y))).toBeLessThan(1235);
    const path = texts.filter((x) => x.t.includes('/'));
    expect(path.map((x) => x.t).join('')).toBe('/ur/licence/pedagogy/e-school-community-teacher/');
    for (const p of path) expect(p.t.length * 0.61 * p.size).toBeLessThanOrEqual(860);
    expect(endCardSvg({ title: 'تعلیم', cta: 'مفت', url: 'https://textbook.com.pk/x/', locale: 'ur' })).toContain('y="1570" font-size="40"');
  });
  it('writes a concat list that repeats the last file', () => {
    const t = concatList([{ file: '/a.png', dur: 0.5 }, { file: '/b.png', dur: 1 }]);
    expect(t.trim().split('\n').slice(-1)[0]).toBe("file '/b.png'");
    expect(t).toContain('duration 0.5000');
  });
  it('adds the question and subscribe button to the end card', () => {
    const svg = endCardSvg({ title: 'تعلیم', cta: 'مفت', url: 'https://textbook.com.pk/x/', locale: 'ur', question: 'Aap kya karte hain: A ya B?', subscribe: true });
    expect(svg).toContain('Aap kya karte hain');
    expect(svg).toContain('#d62828');
  });
});

describe('buildFilter with kinetic captions', () => {
  const segs = [{ shot: 0, a: 0, b: 3, keyTimes: [1] }, { shot: 0, a: 3, b: 6, keyTimes: [4] }, { shot: 1, a: 0, b: 4, keyTimes: [] }];
  const f = buildFilter(segs, { kinetic: { hook: true }, pace: { ...PACE, speed: 1.4 } });
  it('overlays captions at the band, punches and flashes the first part, and shows the hook', () => {
    expect(f.parts[0]).toContain(`overlay=0:${BAND.y}`);
    expect(f.parts[0]).toContain('max(0,1-on/9)');
    expect(f.parts[0]).toContain('[2:v]');
    expect(f.parts[0]).toContain('white@0.6');
    expect(f.parts[1]).not.toContain('[2:v]');
  });
  it('places a tick at each key word and adds the hit and the end pad', () => {
    expect(f.ticks).toHaveLength(2);
    expect(f.ticks[0]).toBeCloseTo(1 / 1.4, 1);
    expect(f.graph).toContain('[hit]');
    expect(f.graph).toContain('[tk1]');
    expect(f.graph).toContain('[pad]');
  });
  it('leaves the old box-caption graph unchanged without kinetic', () => {
    const old = buildFilter(segs, { pace: { ...PACE, speed: 1.4 } });
    expect(old.parts[0]).toContain('[z][1:v]overlay=0:0:shortest=1,tpad');
    expect(old.graph).not.toContain('[hit]');
  });
});

describe('buildFilter with a pip shot', () => {
  const segs = [{ shot: 0, a: 0, b: 3, keyTimes: [] }, { shot: 1, a: 0, b: 3, keyTimes: [], pip: true, pipIn: true }, { shot: 1, a: 3, b: 5, keyTimes: [], pip: true, pipIn: false }];
  const f = buildFilter(segs, { kinetic: { hook: false }, pace: { ...PACE, speed: 1.4 } });
  it('draws the presenter as a ringed circle over the screenshot picture', () => {
    expect(f.parts[1]).toContain('[2:v]');
    expect(f.parts[1]).toContain('geq=');
    expect(f.parts[1]).toContain(`scale=${PIP.size}:${PIP.size}`);
    expect(f.parts[1]).toContain('[bg][bub]overlay');
  });
  it('slides the bubble in on the first piece only', () => {
    expect(f.parts[1]).toContain('min(1,t/0.25)');
    expect(f.parts[2]).not.toContain('min(1,t/0.25)');
  });
  it('keeps the captions on top and a normal shot untouched', () => {
    expect(f.parts[1]).toContain(`[z][1:v]overlay=0:${BAND.y}`);
    expect(f.parts[0]).not.toContain('geq=');
  });
});
