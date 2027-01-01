#!/usr/bin/env node
/**
 * The publish hour of a lecture (Feature 041, FR-14): everything that goes out with the video, in one run.
 *
 *   node scripts/media/lecture/after-publish.mjs check  <key>            check the texts and print them with the plan
 *   node scripts/media/lecture/after-publish.mjs run    <key> [--dry-run]
 *   node scripts/media/lecture/after-publish.mjs status <key>            what has gone out
 *
 * <key> is c06-1 or lecture-c06-1-ur. `run` needs the owner's recorded yes for exactly these texts (`crew publish
 * lecture-c06-1-ur`). It makes the video public if it is not, adds the playlist, uploads the subtitles, posts the
 * drafted comment, refreshes the listed older descriptions, posts to the Facebook Page and LinkedIn (the same yes
 * covers them, FR-20) and prints the share text, the Studio steps and the Facebook group step. Every change goes through youtube.mjs: paced,
 * in the action ledger, never twice. A pacing hold stops the run with exit 4; run it again later and it goes on
 * from there. Do not import this file from any content gate.
 */
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { actionId, get } from '../actions.mjs';
import * as door from '../youtube.mjs';
import { captionsFile, lectureCaption, loadPackage, parseKey, pollText, uploadKey } from './youtube-package.mjs';

export const fullKey = (k = '') => (parseKey(k) ? k : uploadKey(k));

/** The Studio steps, in order, with the command that does each on the davinci desktop. Pure. */
export function studioSteps(yt, key) {
  const cmd = (s) => `node scripts/media/lecture/studio.mjs ${s} ${key}`;
  const e = yt.end_screen;
  return [
    { step: 'pin', what: 'pin the channel\'s comment', cmd: cmd('pin') },
    { step: 'poll', what: `post the poll: ${yt.community_poll.question} [${yt.community_poll.options.join(' / ')}]`, cmd: cmd('poll') },
    { step: 'end-screen', what: `end screen from ${e.start}: ${e.video}${e.playlist ? `, playlist ${e.playlist}` : ''}${e.subscribe ? ', subscribe' : ''}`, cmd: cmd('end-screen') },
    ...(yt.cards.length ? [{ step: 'cards', what: `cards: ${yt.cards.map((c) => `${c.at} ${c.youtube_id}`).join(', ')}`, cmd: cmd('cards') }] : []),
    ...((yt.thumbnails ?? []).length > 1 ? [{ step: 'compare', what: `Test & Compare with ${yt.thumbnails.length} thumbnails`, cmd: cmd('compare') }] : []),
    ...((yt.group_texts ?? []).length ? [{ step: 'groups', what: 'Facebook groups, one at a time, 5 a day at most; the owner presses Post', cmd: `node scripts/social/fb-groups.mjs next ${key}` }] : []),
    { step: 'realtime', what: 'one to two hours later, read the realtime view', cmd: cmd('realtime') },
  ];
}

/** Everything the owner says yes to, as text. */
export function sheet(p) {
  const { yt } = p;
  return [
    `${p.yt.upload_key}: https://youtu.be/${yt.youtube_id}`, '',
    `Comment to post and pin:\n${yt.pinned_comment}`, '',
    `Poll:\n${pollText(yt)}\n${yt.community_poll.options.map((o) => `  ( ) ${o}`).join('\n')}`, '',
    `Facebook Page and LinkedIn, with the video:\n${lectureCaption(p)}`, '',
    `Facebook groups, a different wording for each group of the day:\n${(yt.group_texts ?? []).map((t, i) => `  ${i + 1}. ${t}`).join('\n')}`, '',
    `WhatsApp:\n${yt.share_text}`, '',
    `Subtitles: ${yt.captions.lang}, ${p.srt === null ? 'file not on this host' : 'the file that was read'}${yt.captions.note ? `. ${yt.captions.note}` : ''}`,
    `Older descriptions to refresh: ${(yt.refresh_descriptions ?? []).join(', ') || 'none'}`, '',
    `Then, one at a time:\n${studioSteps(yt, p.key).map((s, i) => `  ${i + 1}. ${s.what}\n     ${s.cmd}`).join('\n')}`, '',
    `Yes to all of it: crew publish ${yt.upload_key}   (texts ${p.digest.slice(0, 12)})`,
  ].join('\n');
}

/** The steps of the publish hour. `d` is the governed door, the older descriptions and the cross-posts, replaceable in tests. */
export function steps(p, d) {
  const k = p.yt.upload_key; const id = p.yt.youtube_id;
  return [
    ['public', async () => ((await d.videoStatus(id))?.privacyStatus === 'public' ? 'the video is already public' : d.publish(id, { lecture: k }))],
    ['playlist', () => d.lecturePlaylist(k)],
    ['captions', () => d.captions(k, captionsFile(p.key, p.lang), p.lang)],
    ['comment', () => d.comment(k)],
    ...(p.yt.refresh_descriptions ?? []).map((t) => [`description of ${t}`, () => d.refresh(t, k)]),
    ['cross-posts', () => d.crosspost(p)],
  ];
}

/**
 * Run the steps in order. A hold stops the run. If the video could not be made public nothing else is tried;
 * any other failed step is reported and the rest go on.
 */
export async function runSteps(list, say = console.log) {
  let failed = 0;
  for (const [name, go] of list) {
    try { say(`${name}: ${await go()}`); } catch (e) {
      if (e instanceof door.Hold) { say(`${name}: hold: ${e.message}`); return { held: name, failed }; }
      say(`${name}: FAILED: ${e.message}`); failed += 1;
      if (name === 'public') return { failed };
    }
  }
  return { failed };
}

async function realDoor() {
  const { refreshDescription } = await import('../../notebook-studio/yt-describe.mjs');
  const { postLecture } = await import('../../social/crossposts.mjs');
  return { ...door, refresh: refreshDescription, crosspost: (p) => postLecture(p, { approved: () => door.approvedLecture(p.yt.upload_key) }) };
}

async function status(p) {
  const k = p.yt.upload_key;
  const ids = [['youtube.publish', `lecture:${k}`], ['youtube.playlist', k], ['youtube.captions', `${k}:${p.lang}`], ['youtube.comment', k],
    ...['pin', 'poll', 'end-screen', 'cards', 'compare'].map((s) => [`studio.${s}`, k])];
  const { LESSON_PLATFORMS } = await import('../../social/crossposts.mjs');
  const { groupLines } = await import('../../social/fb-groups.mjs');
  for (const s of LESSON_PLATFORMS) ids.push(['crosspost', `lecture:${p.key}-${p.lang}:${s}`, s]);
  return [...ids.map(([kind, key, name]) => { const r = get(actionId(kind, key)); return `${(name ?? kind).padEnd(18)} ${r ? `${r.state} ${r.doneAt ?? r.failedAt ?? r.at}` : '-'}`; }), ...groupLines(p.yt.upload_key)].join('\n');
}

async function main([cmd, key, ...rest]) {
  if (!['check', 'run', 'status'].includes(cmd) || !key) throw new Error('usage: after-publish.mjs check | run [--dry-run] | status <key>');
  const p = loadPackage(fullKey(key));
  if (cmd === 'status') { console.log(await status(p)); return; }
  if (p.problems.length) { p.problems.forEach((x) => console.error(`  - ${x}`)); console.log('NOT READY'); process.exitCode = 1; return; }
  if (cmd === 'check') { console.log(`${sheet(p)}\n\nOK`); return; }
  const d = await realDoor(); const list = steps(p, d);
  if (rest.includes('--dry-run')) {
    let yes = 'the owner\'s yes is recorded'; try { d.approvedLecture(p.yt.upload_key); } catch (e) { yes = e.message; }
    console.log(`[dry-run] ${yes}\n[dry-run] would do: ${list.map(([n]) => n).join(', ')}`); return;
  }
  d.approvedLecture(p.yt.upload_key); // the owner's yes comes first, also for a video that is already public
  const r = await runSteps(list);
  if (r.held) { console.log('Run the same command again later; finished steps are not repeated.'); process.exitCode = 4; return; }
  console.log(`\nFor WhatsApp groups where teachers expect it:\n${p.yt.share_text}\n\nThen, one at a time:`);
  for (const s of studioSteps(p.yt, p.key)) console.log(`  ${s.cmd}   (${s.what})`);
  if (r.failed) process.exitCode = 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2)).catch((e) => { console.error(e.message); process.exitCode = 1; });
