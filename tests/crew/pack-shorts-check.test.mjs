// A Short starts on an idea of its own and ends on a finished one, and its sound is clear (owner, 2027-01-01).
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { cutProblems, findHighlights, sentences } from '../../scripts/media/pack/highlights.mjs';
import { follows, packProblems, planProblems, readMeasure, soundProblems, voiceProblems } from '../../scripts/media/pack/shorts-check.mjs';
import { captionFile } from '../../scripts/media/pack/captions.mjs';
import { storageAccess } from '../../scripts/media/pack/preview.mjs';
import { SOUND_CHAIN } from '../../scripts/media/pack/frame.mjs';
import { uploadKey } from '../../scripts/media/pack/publish.mjs';
import { decidePack, mediaTask, packNeeds } from '../../scripts/crew/media.mjs';

const say = (text, t0 = 0, step = 0.5) => text.split(' ').map((word, i) => ({ word, start: +(t0 + i * step).toFixed(2), end: +(t0 + i * step + 0.4).toFixed(2) }));
const LINES = ['So that brings us to part two.', 'Slim sounds healthy to most readers of English.', 'The word thin can sound weak or even ill to the same readers in the same class on the same day.',
  'A pupil who knows both words can choose the one that fits the letter they are writing to a friend or to the head teacher.', 'Choose the word for its feeling and not only for its meaning.', 'Why?', 'Because words carry feelings.', 'Okay, moving on to part three.'];
const words = say(LINES.join(' ')); const S = sentences(words); const at = (i, j) => ({ start: S[i].start, end: S[j].end });
const good = { ...at(1, 4), id: 'short-01', idea: 'Two words with one meaning can carry different feelings.' };

test('a range on whole sentences with a closed idea is clean, and the real faults are named', () => {
  assert.deepEqual(cutProblems(S, good).filter((x) => !/the idea goes on/.test(x)), []);
  const why = (r) => cutProblems(S, r).join('|');
  assert.match(why({ start: good.start + 1, end: good.end }), /starts in the middle/); assert.match(why({ start: good.start, end: good.end - 1 }), /ends in the middle/);
  assert.match(why(at(0, 4)), /needs the sentence before/); assert.match(why(at(5, 6)), /opens with "Why\?"/);
  assert.match(why(at(1, 5)), /promises more/); assert.match(why(at(1, 7)), /promises more/); assert.match(why({ start: null, end: null }), /no start and end/);
  assert.match(why(at(1, 5)), /promises more/); assert.match(cutProblems(sentences(say('One idea stands here. But it goes on after that.')), { start: 0, end: 1.9 }).join('|'), /goes on after the end/);
});

test('a stretch without full stops cannot be cut, and a broken sentence is not a start', () => {
  const lost = sentences(say(Array(70).fill('word').join(' ') + '.')); assert.match(cutProblems(lost, { start: 0, end: 34.9 })[0], /no full stops/);
  const broken = sentences(say('Pupils rely on direct. translations of idioms in their work.')); assert.match(cutProblems(broken, { start: broken[1].start, end: broken[1].end }).join('|'), /starts in the middle/);
});

test('a plan needs an idea for each Short and no two on the same stretch', () => {
  const clean = { ...good }; assert.deepEqual(planProblems(words, [clean]).filter((x) => !/goes on after/.test(x)), []);
  assert.match(planProblems(words, [{ ...clean, idea: '' }]).join('|'), /no "idea"/);
  assert.match(planProblems(words, [clean, { ...clean, id: 'short-02' }]).join('|'), /short-01 and short-02 share/);
  assert.match(planProblems(null, [clean])[0], /no transcript/);
});

test('the ranking offers only clean ranges', () => {
  const text = Array.from({ length: 12 }, (_, i) => (i % 3 === 0 ? 'So this goes on from before.' : `Teachers in class ${i} praise the work and name the one thing that made it good.`)).join(' ');
  const w = say(text); const s = sentences(w); const list = findHighlights(w, { top: 3 }); assert.ok(list.length); for (const h of list) assert.deepEqual(cutProblems(s, h), []);
});

test('the finished file must say the planned words, clearly and without clipping', () => {
  const plan = 'slim sounds healthy but thin can sound weak to the same reader today'.split(' ');
  assert.deepEqual(soundProblems('short-01', { peak: -1.5, loudness: -14 }, plan, ['slim,', ...plan.slice(1), 'Thank', 'you.']), []);
  assert.match(soundProblems('short-07', { peak: 3.4, loudness: -13.9 }, plan, plan)[0], /distorts/);
  const other = soundProblems('short-03', { peak: -2, loudness: -14 }, plan, 'they run two heavy tasks on one workbench and the basketball'.split(' ')).join('|');
  assert.match(other, /does not start/); assert.match(other, /does not end/); assert.match(other, /can be made out/);
  assert.ok(soundProblems('x', { peak: NaN, loudness: NaN }).length === 2, 'no number is not a pass'); assert.equal(follows([], []).ratio, 0);
  assert.deepEqual(readMeasure('[x] I: -9.0 LUFS\nSummary:\n  Integrated loudness:\n    I:         -14.3 LUFS\n  True peak:\n    Peak:       -2.2 dBFS\n'), { loudness: -14.3, peak: -2.2 });
});

test('a lesson whose voice runs away from the picture is found, also when it can no longer be heard', () => {
  const many = (n) => Array.from({ length: n }, (_, i) => `w${i}`).join(' ');
  const narration = say(many(400)); assert.deepEqual(voiceProblems(narration, narration.map((w) => ({ ...w, start: w.start + 0.3 }))), []);
  assert.match(voiceProblems(narration, narration.map((w) => (w.start > 90 ? { ...w, start: w.start - 5 } : w)))[0], /from about 90 s the voice is 5\.0 s ahead/);
  assert.match(voiceProblems(narration, narration.filter((w) => w.start < 130))[0], /cannot be made out/);
});

test('packProblems: a pack is clean only for the checked files, ranges and metadata', () => {
  const d = mkdtempSync(join(tmpdir(), 'pc-')); const spec = join(d, 's'); const media = join(d, 'm'); mkdirSync(spec); mkdirSync(join(media, 'shorts'), { recursive: true });
  const put = (f, x) => writeFileSync(f, typeof x === 'string' ? x : JSON.stringify(x)); const run = () => packProblems('geng-300', 1, 2, { spec, media });
  const w = say([...LINES.slice(0, 5), 'Good teachers do this every day in class.'].join(' ')); const s = sentences(w); const pick = { ...good, start: s[1].start, end: s[4].end, approved: true };
  put(join(media, 'longform.mp4'), 'v'); assert.match(run()[0], /no transcript of its present file/);
  put(join(media, 'longform.en.words.json'), { words: w }); put(join(media, 'shorts', 'short-01.mp4'), 'v'); put(join(spec, 'highlights.json'), { candidates: [pick, { id: 'short-02', approved: false }] });
  put(join(spec, 'metadata.json'), { shorts: [{ id: 'short-01', start: pick.start, end: pick.end }] }); assert.match(run().join('|'), /short-01: the finished file is not checked/);
  const stamp = (f) => { const t = new Date(1e12); utimesSync(f, t, t); return `1:${1e12}`; };
  const files = { longform: { stamp: stamp(join(media, 'longform.mp4')) }, 'short-01': { stamp: stamp(join(media, 'shorts', 'short-01.mp4')), range: `${pick.start}-${pick.end}` } };
  put(join(spec, 'shorts-check.json'), { files }); assert.deepEqual(run(), []);
  put(join(spec, 'metadata.json'), { shorts: [{ id: 'short-01', start: 1, end: 9 }, { id: 'short-02' }] }); assert.match(run().join('|'), /other times.*short-02: in metadata/);
  put(join(media, 'shorts', 'short-01.mp4'), 'vv'); assert.match(run().join('|'), /short-01: the finished file is not checked/);
});

test('a transcript that lost its full stops is made again with other cuts, and the best is kept', async () => {
  const tried = []; const timed = async () => ({ segments: [{ start: 0, end: 60, text: '', words: say(tried.at(-1) === 100 ? 'Short one. Short two.' : Array(80).fill('word').join(' ')) }] });
  const r = await captionFile('x', { split: (f, dir, size) => { tried.push(size); const p = join(dir, 'a'); writeFileSync(p, ''); return [{ path: p, seconds: 60 }]; }, timed });
  assert.deepEqual(tried, [120, 100]); assert.equal(r.words.length, 4);
});

const STAGES = ['intake', 'angle', 'script', 'notebooklm', 'flow', 'longform', 'shorts', 'static', 'metadata', 'qa', 'publish', 'learn'];
const pack = (problems) => ({ course: 'geng-300', unit: 1, topic: 1, title: 'x', hasLinks: false, gateSha: { qa: 'a'.repeat(64) }, videos: [], stages: STAGES.map((stage) => ({ stage, status: ['qa', 'publish', 'learn'].includes(stage) ? 'todo' : 'done', note: '' })), problems });
const decide = (verdict) => { const A = {}; decidePack(A, { course: 'geng-300', unit: 1, topic: 1, gate: 'qa', waiting: 'qa', verdict, note: verdict === 'reject' ? 'check the cuts again' : '', sha: 'a'.repeat(64), via: 'web', at: '2027-01-01T20:22:44Z' }); return A; };

test('a pack with faults goes to work with the list and the note, and is never shown or passed', () => {
  for (const A of [{}, decide('reject'), decide('approve')]) {
    const r = packNeeds([pack(['short-01: it starts in the middle of a sentence'])], A); assert.equal(r.gates.length, 0); assert.equal(r.jobs.length, 1); assert.equal(r.jobs[0].stage, 'pack_make');
    const t = mediaTask(r.jobs[0]); assert.match(t, /- short-01: it starts in the middle/); assert.match(t, /never type a time of your own/); assert.match(t, /Never make a video public/); assert.doesNotMatch(t, /preview\.mjs pass/);
  }
  assert.match(mediaTask(packNeeds([pack(['x: y'])], decide('reject')).jobs[0]), /sent it BACK .*"check the cuts again"/);
  assert.notEqual(packNeeds([pack(['a'])]).jobs[0].progress, packNeeds([pack(['b'])]).jobs[0].progress, 'the loop guard sees progress');
  assert.equal(packNeeds([pack([])]).gates[0].gate, 'qa', 'a clean pack is shown to the owner');
});

test('the copies find their key without .env.local, and a recut Short gets a new upload key', () => {
  assert.deepEqual(storageAccess({ SUPABASE_URL: 'u', SUPABASE_SERVICE_ROLE_KEY: 'k' }, '/nonexistent'), { url: 'u', key: 'k' }); assert.throws(() => storageAccess({}, '/nonexistent'), /no SUPABASE_URL/);
  const tick = readFileSync(new URL('../../scripts/crew/tick.sh', import.meta.url), 'utf8'); assert.match(tick.slice(0, tick.indexOf('pack/preview.mjs next')).slice(-260), /signoff\.env/);
  assert.equal(uploadKey('geng-300', 1, 2, 'short-01', { items: {} }), 'geng-300-1-2:pack-short-01'); assert.equal(uploadKey('geng-300', 1, 2, 'short-01', { withdrawn: [{ item: 'short-01' }] }), 'geng-300-1-2:pack-short-01-v2');
  assert.match(SOUND_CHAIN, /alimiter/);
});
