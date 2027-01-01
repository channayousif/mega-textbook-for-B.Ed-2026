#!/usr/bin/env node
/**
 * Lecture scripts (Feature 041): check one, print its shooting script, record the owner's approval.
 *
 *   node scripts/media/lecture/script.mjs check  <key> [--draft]   --draft: the images may still be missing
 *   node scripts/media/lecture/script.mjs sheet  <key> --out <file.html>
 *   node scripts/media/lecture/script.mjs status <key>
 *
 * A script is specs/studio/lectures/<key>/script.json. Every line names where it comes from: a `###`
 * heading (or `## What the test asks`) of the source page, or `illustration` for an invented classroom
 * example, which must never be presented as a finding. The approval is tied to the file's sha256, so
 * any edit needs a new one. Approvals come from the owner through the Decisions route; this file only
 * reads them. Do not import it from any content gate (FR-018 of Feature 030).
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
/** LECTURES_DIR lets the edit engine be tried on a stand-in script outside the repository. */
export const LECTURES = process.env.LECTURES_DIR || join(ROOT, 'specs', 'studio', 'lectures');
export const SHOW_TYPES = ['answer', 'bar', 'board', 'calendar', 'card', 'checklist', 'clock', 'columns', 'counter', 'crosslist',
  'endcard', 'fullscreen', 'icons', 'keyword', 'list', 'picture', 'progress', 'question', 'quote', 'scene', 'steps', 'strike', 'task'];
const DASHES = /[\u2014\u2015\u2E3A\u2E3B]/;
/** First-person verbs that fix the speaker's gender; the scripts say "ہم" or drop the subject instead. */
const GENDERED = /(?<=^|\s)(?:کروں|بتاؤں|سکھاؤں|دکھاؤں|رہا|رہی)\s+(?:گا|گی|ہوں)(?=[\s۔،؟!]|$)/u;
/** Owner, 2026-12-25: a script states the idea itself and never quotes "the guide" (FR-10). */
const GUIDE = /گائیڈ|رہنما کتاب|\bguide\b/iu;
/** What the viewer reads: the text of each effect with its English, one entry per card, column or step. */
const shown = (s) => [{ ur: s.text, en: s.en }, ...(s.items ?? []).map((ur, i) => ({ ur, en: s.items_en?.[i] }))].filter((x) => x.ur);

/** Every term is heard and seen in Urdu and English (FR-11). */
function termProblems(script, lines) {
  if (!script.terms?.length) return ['no terms listed: name each one in Urdu and English under "terms"'];
  return script.terms.flatMap(({ ur, en }) => {
    const out = [];
    const first = lines.find((l) => l.say.includes(ur));
    if (!first) out.push(`term "${en}": never said in Urdu`);
    else if (!first.say.toLowerCase().includes(en.toLowerCase())) out.push(`line ${first.id}: the first use of "${ur}" needs its English, "${en}"`);
    for (const l of lines) for (const s of l.show ?? []) for (const x of shown(s)) {
      if (x.ur.split(':')[0].trim() === ur && x.en?.toLowerCase() !== en.toLowerCase()) out.push(`line ${l.id}: "${ur}" is on screen without its English, "${en}"`);
    }
    return out;
  });
}
export const words = (s) => s.split(/\s+/).filter(Boolean).length;
export const allLines = (script) => script.sections.flatMap((s) => s.lines.map((l) => ({ ...l, section: s.id, layout: s.layout })));

/** Talking time plus the silent countdowns, in minutes. */
export function minutes(script) {
  const talk = allLines(script).reduce((n, l) => n + words(l.say), 0) / script.pace_wpm;
  return talk + script.sections.reduce((n, s) => n + (s.pause_s ?? 0), 0) / 60;
}

/** Seconds a run of pictures may keep the presenter off the screen, and the share of the talk pictures may take. */
export const PICTURE_RUN_S = 20;
export const PICTURE_SHARE = 0.35;
const PICTURE_FILE = /^[a-z0-9][a-z0-9-]*\.(webp|png|jpg)$/;

/** Full-screen pictures: each is declared with its brief, alt text and hash, so approving the script approves the images. */
function pictureProblems(script, lines, draft) {
  const out = []; const used = new Set(); const all = script.pictures ?? {};
  const secs = (l) => (words(l.say) / script.pace_wpm) * 60;
  let run = 0; let total = 0;
  for (const l of lines) {
    const s = (l.show ?? []).find((x) => x.type === 'picture'); const at = `line ${l.id}`;
    if (!s) { run = 0; continue; }
    // With "until", the picture ends on those words and the next drawing brings the presenter back.
    const shown = s.until ? { say: l.say.split(s.until)[0] } : l;
    if (s.until && (l.say.split(s.until).length !== 2 || !words(shown.say))) out.push(`${at}: "until" must be words said once in the line, after its start`);
    if (s.until && (l.show[0] !== s || l.show.length !== 2)) out.push(`${at}: a picture with "until" comes first and one other drawing follows it`);
    used.add(s.picture); run += secs(shown); total += secs(shown);
    if (!all[s.picture]) out.push(`${at}: picture "${s.picture}" is not listed under "pictures"`);
    if (l.show.some((x) => x.type === 'fullscreen')) out.push(`${at}: you and a picture cannot both fill the screen`);
    if (s.move && !['in', 'out', 'left', 'right'].includes(s.move)) out.push(`${at}: move is in, out, left or right`);
    if (s.place && s.place !== 'left') out.push(`${at}: place is left, or leave it out for the centre`);
    if ((s.items ?? []).length > 3) out.push(`${at}: more than 3 items over a picture`);
    if (run > PICTURE_RUN_S) out.push(`${at}: pictures hide you for about ${Math.round(run)} s in a row (${PICTURE_RUN_S} at most); come back on screen first`);
    if (s.until) run = 0;
  }
  const talk = lines.reduce((n, l) => n + secs(l), 0);
  if (total > talk * PICTURE_SHARE) out.push(`pictures take ${Math.round((100 * total) / talk)}% of the talk (${PICTURE_SHARE * 100}% at most)`);
  for (const [name, p] of Object.entries(all)) {
    if (!PICTURE_FILE.test(name)) out.push(`picture "${name}": use a plain file name such as signal.webp`);
    if (!used.has(name)) out.push(`picture "${name}" is not used`);
    if (!p.point) out.push(`picture "${name}": say in "point" what the viewer understands from it that the words alone do not give`);
    if (!p.brief || !p.alt) out.push(`picture "${name}": needs a brief and an alt text`);
    if (!draft && !/^[0-9a-f]{64}$/.test(p.sha256 ?? '')) out.push(`picture "${name}": no sha256 yet; make the image, look at it, then record its hash`);
  }
  return out;
}

/** Problems in a script, as sentences. `page` is the text of its source page. */
export function check(script, page, { draft = false } = {}) {
  const out = [];
  const headings = new Set([...page.matchAll(/^#{2,3} (.+)$/gm)].map((m) => m[1].trim()));
  const lines = allLines(script);
  lines.forEach((l, i) => {
    const at = `line ${l.id}`;
    if (l.id !== String(i + 1)) out.push(`${at}: lines must be numbered 1, 2, 3 in order`);
    if (l.source !== 'illustration' && !headings.has(l.source)) out.push(`${at}: source "${l.source}" is not a heading of the page`);
    if (words(l.say) > 45) out.push(`${at}: ${words(l.say)} words is too long to say in one take (45 at most)`);
    if (GENDERED.test(l.say)) out.push(`${at}: a first-person verb fixes the speaker's gender`);
    if (!l.do) out.push(`${at}: no direction for the presenter`);
    if (!l.show?.length) out.push(`${at}: nothing on screen`);
    for (const s of l.show ?? []) {
      if (!SHOW_TYPES.includes(s.type)) out.push(`${at}: unknown effect "${s.type}"`);
      if (words(s.text ?? '') > 12) out.push(`${at}: more than 12 words on screen`);
      if ((s.items ?? []).length > 5) out.push(`${at}: more than 5 items on screen`);
    }
    if (GUIDE.test([l.say, ...(l.show ?? []).flatMap((s) => [s.text, s.note, s.en, ...(s.items ?? []), ...(s.items_en ?? [])])].join(' '))) out.push(`${at}: mentions the guide; state the idea itself`);
    for (const s of l.show ?? []) if (s.items_en && s.items_en.length !== s.items?.length) out.push(`${at}: items_en must have one entry for each item`);
    if (DASHES.test(JSON.stringify(l))) out.push(`${at}: em dash`);
  });
  out.push(...termProblems(script, lines), ...pictureProblems(script, lines, draft));
  for (const l of lines) if ((l.show ?? []).filter((s) => s.type !== 'fullscreen').length > (l.show.find((s) => s.type === 'picture')?.until ? 2 : 1)) out.push(`line ${l.id}: only one drawing at a time`);
  if (script.sections[0]?.layout !== 'full') out.push('the hook must be full screen');
  if (script.sections.filter((s) => s.pause_s >= 5).length < 2) out.push('needs two pause-and-answer moments of 5 seconds');
  const m = minutes(script);
  // Real delivery has breaths and gestures, so the plain word count may sit a minute under the target.
  if (m < script.target_minutes[0] - 1 || m > script.target_minutes[1]) out.push(`about ${m.toFixed(1)} minutes, outside the ${script.target_minutes.join('-')} minute target`);
  return out;
}

export const digest = (text) => createHash('sha256').update(text).digest('hex');
export function load(key) {
  if (!/^[a-e]\d{2}-\d$/.test(key ?? '')) throw new Error('key looks like c06-1');
  const file = join(LECTURES, key, 'script.json');
  const text = readFileSync(file, 'utf8');
  const script = JSON.parse(text);
  const approvalFile = join(LECTURES, key, 'script.approval.json');
  const approval = existsSync(approvalFile) ? JSON.parse(readFileSync(approvalFile, 'utf8')) : null;
  return { file, script, sha256: digest(text), page: readFileSync(join(ROOT, script.source_page), 'utf8'), approved: approval?.sha256 === digest(text) };
}

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const EFFECT = { fullscreen: 'Key moment: look at the lens', picture: 'Picture fills the screen, you are not seen', question: 'Question card', answer: 'Answer', keyword: 'Key word', steps: 'Steps, one at a time', card: 'Card', board: 'Three-column board', icons: 'Icons, one at a time', strike: 'Crossed out', checklist: 'Ticks', crosslist: 'Crosses', endcard: 'End card' };
const showCell = (l) => l.show.map((s) => `<p><b>${esc(EFFECT[s.type] ?? s.type)}</b>${s.text ? `<bdi lang="ur">${esc(s.text)}</bdi>` : ''}${s.en ? `<i>${esc(s.en)}</i>` : ''}${s.items?.length ? `<bdi lang="ur">${s.items.map(esc).join('، ')}</bdi>` : ''}${s.items_en?.length ? `<i>${s.items_en.map(esc).join(' · ')}</i>` : ''}${s.note ? `<bdi lang="ur">${esc(s.note)}</bdi>` : ''}</p>`).join('');

/** The printable three-column shooting script. `font` is the Nastaliq woff2 as base64. */
export function sheet(script, font) {
  const rows = script.sections.map((s) => `<tbody><tr class="s"><th colspan="4"><bdi lang="ur">${esc(s.title_ur)}</bdi> <span>${s.pause_s ? `${s.pause_s} seconds of silence` : ''}</span></th></tr>${s.lines.map((l) => `<tr><td class="n">${l.id}</td><td class="say" lang="ur" dir="rtl">${esc(l.say)}</td><td>${showCell(l)}</td><td>${esc(l.do)}</td></tr>`).join('')}</tbody>`).join('');
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(script.title_en)}</title><meta name="claude:search" content="A printable shooting script for one lecture video: numbered lines to say in Urdu, what appears on screen, and what the presenter does, with a recording checklist."><style>
@font-face{font-family:N;src:url(data:font/woff2;base64,${font})}
:root{color-scheme:light}*{box-sizing:border-box;min-width:0}body{margin:0;background:#fff;color:#132a24;font:16px/1.5 system-ui,sans-serif}
header{background:#154b3e;color:#fff;padding:28px max(16px,calc(50% - 560px))}h1{font:400 34px/2.3 N;margin:0;direction:rtl}header p{margin:4px 0;max-width:70ch}
main{max-width:1152px;margin:auto;padding:16px}ul{columns:2;padding-left:20px}bdi[lang]{font:16px/2.2 N;display:block;direction:rtl}
table{border-collapse:collapse;width:100%}td{border-top:1px solid #cfdad5;padding:10px;vertical-align:top;width:25%}td p{margin:0 0 6px}td i{display:block;color:#566b65}
.n{width:40px;font-weight:700;color:#b8551d}.say{font:22px/2.4 N;width:46%}.s th{background:#e6efed;padding:8px 12px;text-align:left}.s bdi{display:inline;font-size:19px;font-weight:400}.s span{color:#1f6f5c;margin-left:12px}
@media(max-width:760px){ul{columns:1}table,tbody,tr,td,th{display:block;width:auto}.n,.say{width:auto}td{border:0;padding:4px 0}tr{border-top:1px solid #cfdad5;padding:10px 0}}
@media print{header{color:#132a24;background:none}tr{break-inside:avoid}}</style></head><body>
<header><h1 lang="ur">${esc(script.title_ur)}</h1><p>${esc(script.title_en)}</p><p>${allLines(script).length} lines, about ${minutes(script).toFixed(1)} minutes of speech before natural pauses</p></header>
<main><h2>Before you record</h2><ul><li>Phone sideways, 720p or higher, 30 frames a second, at eye level, about 1.5 m away.</li><li>Sit or stand in the middle of the picture. Viewers see your head and shoulders in a small circle beside the slides.</li><li>Plain white wall, one metre behind you. Light in front of you, never behind.</li><li>Dark or coloured shirt, not white. Fan and AC off. Clip-on microphone if you have one.</li><li>Clap once at the start of each section. One file per section.</li><li>Put the script right beside or just under the camera, and look at the lens.</li><li>Read the whole sentence silently, then say it in one breath. Pause at the end of a sentence, not inside it.</li><li>After a mistake, wait two seconds and say the whole sentence again from its first word, never from the middle.</li><li>Speak a little louder and with more energy than feels natural. Smile at the jokes, and lean in at the key line.</li><li>Sit close to the microphone. Record ten seconds, listen, and move closer if it is quiet.</li><li>Before you stop, check each line against the script. A word left out can change the meaning.</li><li>The English words are said as they are. Change a word if it feels unnatural, but keep the fact.</li></ul>
<h2>The script</h2><table><thead><tr><td class="n">No.</td><td>You say</td><td>The viewer sees</td><td>You do</td></tr></thead>${rows}</table></main></body></html>`;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, key, ...rest] = process.argv.slice(2);
  try {
    const l = load(key);
    if (cmd === 'check') {
      const p = check(l.script, l.page, { draft: rest.includes('--draft') });
      p.forEach((x) => console.error(`  - ${x}`));
      console.log(`${p.length ? 'NOT READY' : rest.includes('--draft') ? 'DRAFT OK' : 'OK'}: ${allLines(l.script).length} lines, ${allLines(l.script).reduce((n, x) => n + words(x.say), 0)} words, about ${minutes(l.script).toFixed(1)} minutes`);
      process.exitCode = p.length ? 1 : 0;
    } else if (cmd === 'sheet' && rest[0] === '--out' && rest[1]) {
      writeFileSync(rest[1], sheet(l.script, readFileSync(join(ROOT, 'static', 'fonts', 'NotoNastaliqUrdu-Regular.woff2')).toString('base64')));
      console.log(rest[1]);
    } else if (cmd === 'status') console.log(JSON.stringify({ key, sha256: l.sha256, approved: l.approved }));
    else throw new Error('usage: script.mjs check <key> [--draft] | status <key> | sheet <key> --out <file.html>');
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
