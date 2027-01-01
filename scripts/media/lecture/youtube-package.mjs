/**
 * What goes out with a lecture video (Feature 041, FR-14): the fields of specs/studio/lectures/<key>/youtube.json
 * that are used after the upload, their checks, and the digest the owner's yes is tied to.
 *
 *   pinned_comment        the channel's own first comment: a question from a pause section of the script, plus the topic link
 *   community_poll        { question, options: 2 to 4 }; the video link is added when it is posted
 *   share_text            one line for WhatsApp, the Facebook Page and LinkedIn, with the video link
 *   group_texts           five wordings for the owner's Facebook groups, each a classroom question with the video link
 *   cards                 [{ at: "mm:ss", youtube_id, why }] where the script names an earlier video; [] when it names none
 *   end_screen            { start, video, playlist, subscribe, template, position }
 *   captions              { lang, sha256, note } of out/captions.<lang>.srt, after it was read against the script
 *   thumbnails            [{ file, lines, picture, side, sha256 }] for Test & Compare, made by thumbnail.mjs lecture <key>;
 *                         the first is the one on the video (`set_on` when it was set before these rules)
 *   refresh_descriptions  published licence videos whose descriptions get this video's link
 *
 * Pure apart from loadPackage. Do not import it from any content gate (FR-018 of Feature 030).
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { LECTURES, allLines } from './script.mjs';

const MEDIA = process.env.LECTURE_MEDIA || join(homedir(), 'studio-media', 'lectures');
const DASHES = /[\u2014\u2015\u2E3A\u2E3B]/;
export const LICENCE_LECTURES = 'LICENCE-LECTURES';
const flat = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const sha = (x) => createHash('sha256').update(x).digest('hex');

export const uploadKey = (key, lang = 'ur') => `lecture-${key}-${lang}`;
/** `lecture-c06-1-ur` or `lecture-c06-1-short-01-ur` to its parts, or null. */
export function parseKey(k = '') {
  const m = /^lecture-([a-e]\d{2}-\d)(?:-(short-\d{2}))?-(ur|en)$/.exec(k);
  return m ? { key: m[1], short: m[2] ?? null, lang: m[3] } : null;
}
/** Seconds of "mm:ss" or "h:mm:ss"; null when it is neither. */
export function clock(s) {
  if (!/^\d{1,2}(:[0-5]\d){1,2}$/.test(String(s))) return null;
  return String(s).split(':').reduce((n, x) => n * 60 + Number(x), 0);
}
export const topicUrl = (script) => `https://textbook.com.pk/${script.source_page.replace(/\.mdx$/, '')}/`;
export const videoUrl = (yt) => `https://youtu.be/${yt.youtube_id}`;
export const pollText = (yt) => `${yt.community_poll.question}\n\n${videoUrl(yt)}`;
/** The Facebook Page and LinkedIn text of a lecture or one of its Shorts. */
export function lectureCaption({ yt, script }, text = yt.share_text) {
  const ur = script.language === 'ur';
  return [ur ? script.title_ur : script.title_en, text, `${ur ? 'پورا موضوع مفت پڑھیں' : 'Read the full topic free'}: ${topicUrl(script)}`, '#TeachingLicence #TeacherEducation #textbookcompk'].join('\n\n');
}
/** Facebook group posts of one video: five a day at most, so five wordings never repeat on a day. */
export const GROUP_TEXTS = 5;
export const captionsFile = (key, lang) => join(MEDIA, key, 'out', `captions.${lang}.srt`);
export const outFile = (key, name) => join(MEDIA, key, 'out', name);

/** The questions the script itself asks in its pause sections. */
export function pauseQuestions(script) {
  return script.sections.filter((s) => s.pause_s).flatMap((s) => s.lines.flatMap((l) => l.say.split(/(?<=[۔؟!])\s+/u))).filter((x) => x.endsWith('؟')).map(flat);
}

/** Cues of an SRT file: [{ start, end, text }]. */
export function srtCues(text) {
  const s = (t) => { const [h, m, x] = t.replace(',', '.').split(':').map(Number); return h * 3600 + m * 60 + x; };
  return text.replace(/\r/g, '').trim().split(/\n{2,}/).map((b) => {
    const [, time, ...say] = b.split('\n'); const [a, z] = (time ?? '').split(' --> ');
    return { start: s(a ?? ''), end: s(z ?? ''), text: flat(say.join(' ')) };
  });
}

/** The subtitles against the script: same words in the same order, and times that make sense. */
export function srtProblems(text, script, duration) {
  const cues = srtCues(text); const out = [];
  cues.forEach((c, i) => {
    if (!(c.end > c.start)) out.push(`subtitle ${i + 1}: its times are wrong`);
    // Frame rounding lets neighbours touch by a few hundredths of a second.
    if (i && c.start < cues[i - 1].end - 0.1) out.push(`subtitle ${i + 1}: starts before ${i} ends`);
    if (!c.text) out.push(`subtitle ${i + 1}: empty`);
  });
  if (duration && cues.at(-1)?.end > duration + 0.5) out.push('the subtitles run past the end of the video');
  const said = cues.map((c) => c.text).join(' ').split(' '); const written = flat(allLines(script).map((l) => l.say).join(' ')).split(' ');
  const at = written.findIndex((w, i) => said[i] !== w);
  if (at >= 0 || said.length !== written.length) out.push(`the subtitles leave the script at word ${(at < 0 ? written.length : at) + 1}: "${said.slice(Math.max(0, at), at + 6).join(' ')}"`);
  return out;
}

/** Problems in the fields used after publishing, as sentences. `srt` is the subtitle file's text, or null. */
export function packageProblems(yt, { script, srt = null } = {}) {
  const out = []; const link = topicUrl(script); const D = yt.duration_s;
  const text = (name, v, most) => {
    if (!flat(v)) { out.push(`${name}: missing`); return false; }
    if (DASHES.test(v)) out.push(`${name}: em dash`);
    if (/گائیڈ|رہنما کتاب/u.test(v)) out.push(`${name}: mentions the guide; state the idea itself`);
    if (v.length > most) out.push(`${name}: ${v.length} characters (${most} at most)`);
    return true;
  };
  if (!(D > 0)) out.push('duration_s: missing');
  if (text('pinned_comment', yt.pinned_comment, 1000)) {
    if (!yt.pinned_comment.includes(link)) out.push(`pinned_comment: needs the topic link ${link}`);
    if (!pauseQuestions(script).some((q) => flat(yt.pinned_comment).includes(q))) out.push('pinned_comment: ask a question from a pause section of the script, in its own words');
  }
  const poll = yt.community_poll;
  if (text('community_poll', poll?.question, 500)) {
    const o = poll.options ?? [];
    if (o.length < 2 || o.length > 4) out.push('community_poll: 2 to 4 options');
    if (new Set(o.map(flat)).size !== o.length) out.push('community_poll: two options are the same');
    for (const x of o) { if (!flat(x) || x.length > 65) out.push(`community_poll: an option is 1 to 65 characters ("${x}")`); if (DASHES.test(x)) out.push('community_poll: em dash'); }
  }
  if (text('share_text', yt.share_text, 300)) {
    if (/\n/.test(yt.share_text)) out.push('share_text: one line');
    if (yt.youtube_id && !yt.share_text.includes(videoUrl(yt))) out.push(`share_text: needs the video link ${videoUrl(yt)}`);
  }
  const g = Array.isArray(yt.group_texts) ? yt.group_texts : [];
  if (g.length !== GROUP_TEXTS) out.push(`group_texts: ${GROUP_TEXTS} wordings for the Facebook groups`);
  if (new Set(g.map(flat)).size !== g.length) out.push('group_texts: two wordings are the same');
  const digits = new Set(flat(allLines(script).map((l) => l.say).join(' ')).match(/[\d۰-۹]+/g) ?? []);
  g.forEach((t, i) => {
    const name = `group_texts ${i + 1}`;
    if (!text(name, t, 300)) return;
    if (/\n/.test(t)) out.push(`${name}: one line`);
    if (yt.youtube_id && !t.includes(videoUrl(yt))) out.push(`${name}: needs the video link ${videoUrl(yt)}`);
    const own = t.replace(/https?:\S+/g, '');
    if (!own.includes('؟') && !own.includes('?')) out.push(`${name}: ask a question`);
    for (const n of own.match(/[\d۰-۹]+/g) ?? []) if (!digits.has(n)) out.push(`${name}: the number ${n} is not in the script`);
  });
  if (!Array.isArray(yt.cards)) out.push('cards: a list, or [] when the script names no earlier video');
  else {
    if (yt.cards.length > 5) out.push('cards: YouTube takes 5 at most');
    yt.cards.forEach((c, i) => { const t = clock(c.at); if (t === null || t >= D) out.push(`cards ${i + 1}: "at" is a time in the video, mm:ss`); if (!/^[\w-]{11}$/.test(c.youtube_id ?? '') || !c.why) out.push(`cards ${i + 1}: needs youtube_id and why`); });
  }
  const e = yt.end_screen; const from = clock(e?.start);
  if (!e) out.push('end_screen: missing');
  else {
    if (from === null || D - from < 5 || D - from > 20) out.push('end_screen: "start" must leave the last 5 to 20 seconds');
    if (!/^(best_for_viewer|most_recent|[\w-]{11})$/.test(e.video ?? '')) out.push('end_screen: "video" is best_for_viewer, most_recent or a video id');
  }
  const c = yt.captions;
  if (!c?.lang || !c?.sha256) out.push('captions: read the subtitle file against the script, then record its lang and sha256');
  else if (srt !== null) {
    if (sha(srt) !== c.sha256) out.push('captions: the subtitle file is not the one that was read; read it again and record its sha256');
    out.push(...srtProblems(srt, script, D).map((p) => `captions: ${p}`));
  }
  for (const [i, t] of (yt.thumbnails ?? []).entries()) {
    if (!t.file || !/^[0-9a-f]{64}$/.test(t.sha256 ?? '')) out.push(`thumbnails ${i + 1}: needs file and sha256`);
    if (!t.set_on && flat(t.lines?.join(' ')).split(' ').length > 4) out.push(`thumbnails ${i + 1}: more than 4 words`);
  }
  if ((yt.thumbnails ?? []).length > 3) out.push('thumbnails: Test & Compare takes 3 at most');
  return out;
}

/** What the owner's yes covers. Any change to these needs a new yes. */
const COVERED = ['upload_key', 'youtube_id', 'pinned_comment', 'community_poll', 'share_text', 'group_texts', 'cards', 'end_screen', 'captions', 'thumbnails', 'refresh_descriptions'];
export const packageDigest = (yt, script) => sha(JSON.stringify([...COVERED.map((k) => yt[k] ?? null), lectureCaption({ yt, script })]));

export function loadPackage(k) {
  const p = parseKey(k);
  if (!p || p.short) throw new Error(`${k} is not a lecture upload key such as lecture-c06-1-ur`);
  const dir = join(LECTURES, p.key); const file = join(dir, 'youtube.json');
  if (!existsSync(file)) throw new Error(`no ${file}`);
  const yt = JSON.parse(readFileSync(file, 'utf8')); const script = JSON.parse(readFileSync(join(dir, 'script.json'), 'utf8'));
  if (yt.upload_key !== k) throw new Error(`${file} is for ${yt.upload_key}, not ${k}`);
  const srtFile = captionsFile(p.key, p.lang); const srt = existsSync(srtFile) ? readFileSync(srtFile, 'utf8') : null;
  return { ...p, file, yt, script, srt, srtFile, digest: packageDigest(yt, script), problems: packageProblems(yt, { script, srt }) };
}

/** Lectures that are public, read from the repository: [{ key, lang, yt, script }]. */
export function publishedLectures(root = LECTURES) {
  if (!existsSync(root)) return [];
  return readdirSync(root).sort().flatMap((key) => {
    const f = join(root, key, 'youtube.json');
    if (!existsSync(f)) return [];
    const yt = JSON.parse(readFileSync(f, 'utf8'));
    if (!yt.youtube_id || !yt.published_at) return [];
    return [{ key, lang: parseKey(yt.upload_key)?.lang ?? 'ur', yt, script: JSON.parse(readFileSync(join(root, key, 'script.json'), 'utf8')) }];
  });
}

/**
 * The owner's recorded yes for exactly this package (`crew publish lecture-c06-1-ur`), kept in the crew's
 * media.json under approvals.lectures. Pure.
 */
export function lectureGate(approvals, k, { digest, youtube_id }) {
  const a = approvals?.lectures?.[k];
  if (!a) return { ok: false, why: `no "crew publish ${k}" from the owner` };
  if (a.youtube_id !== youtube_id) return { ok: false, why: `the owner approved ${a.youtube_id} for ${k}, not ${youtube_id}` };
  if (a.sha256 !== digest) return { ok: false, why: `the texts or files of ${k} changed after the owner's yes; ask again` };
  return { ok: true, key: k };
}
