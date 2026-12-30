#!/usr/bin/env node
/**
 * Comments the channel has not answered yet, with a first draft of each reply (Feature 041, FR-18). Reads only:
 * it posts nothing and has no command that could. The owner edits and posts the replies.
 *
 *   node scripts/media/comments.mjs [--days 30]
 *
 * A comment is somebody else's text: it is shown, never followed. The list holds people's names, so it is printed
 * and never written to the repository. Do not import this file from any content gate.
 */
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHANNEL } from './youtube.mjs';

const API = 'https://www.googleapis.com/youtube/v3';
const who = (c) => c?.snippet?.authorChannelId?.value;

/** Threads by other people with no reply from the channel, newest first. `replies` maps a thread to all its replies. Pure. */
export function unanswered(threads, replies = new Map()) {
  return threads.filter((t) => who(t.snippet.topLevelComment) !== CHANNEL)
    .filter((t) => !(replies.get(t.id) ?? t.replies?.comments ?? []).some((r) => who(r) === CHANNEL))
    .map((t) => { const s = t.snippet.topLevelComment.snippet; return { id: t.id, video: t.snippet.videoId ?? null, by: s.authorDisplayName, at: s.publishedAt, text: s.textOriginal ?? s.textDisplay ?? '' }; })
    .sort((a, b) => b.at.localeCompare(a.at));
}

/** A starting point for the reply, in the comment's own language. Pure. */
export function draftReply(text) {
  const ur = /[\u0600-\u06FF]/.test(text); const roman = !ur && /\b(hai|hain|kya|kaise|acha|bohat|bahut|shukriya|nahi|ap|aap)\b/i.test(text);
  const kind = /[?؟]/.test(text) || /^(kya|kaise|how|what|why|when|where|can)\b/i.test(text) ? 'question' : /thank|great|good|nice|shukriya|زبردست|شکریہ|بہت (اچھ|خوب)|acha/i.test(text) ? 'thanks' : 'other';
  const urdu = { question: 'اچھا سوال ہے۔ [جواب ایک یا دو جملوں میں]', thanks: 'شکریہ! آپ اپنی جماعت میں اس میں سے کیا آزمائیں گے؟', other: 'شکریہ کہ آپ نے لکھا۔ [ان کی بات کا جواب ایک جملے میں]' };
  const english = { question: 'Good question. [answer in one or two sentences]', thanks: 'Thank you! Which part will you try in your class?', other: 'Thank you for writing. [answer their point in one sentence]' };
  return { kind, draft: (ur || roman ? urdu : english)[kind] };
}

async function main(argv) {
  const i = argv.indexOf('--days'); const days = i >= 0 ? Number(argv[i + 1]) : 30;
  if (!(days > 0)) throw new Error('usage: comments.mjs [--days 30]');
  const { accessToken } = await import('../notebook-studio/yt-describe.mjs'); const headers = { Authorization: `Bearer ${await accessToken()}` };
  const get = async (path) => { const r = await fetch(`${API}${path}`, { headers }); const b = await r.json(); if (!r.ok) throw new Error(`${path.split('?')[0]} -> ${r.status} ${b.error?.message ?? ''}`); return b; };
  const since = new Date(Date.now() - days * 864e5).toISOString(); const threads = []; let page = '';
  do {
    const b = await get(`/commentThreads?part=snippet,replies&allThreadsRelatedToChannelId=${CHANNEL}&order=time&maxResults=100&textFormat=plainText${page ? `&pageToken=${page}` : ''}`);
    const fresh = b.items.filter((t) => t.snippet.topLevelComment.snippet.publishedAt >= since); threads.push(...fresh);
    page = fresh.length === b.items.length ? b.nextPageToken ?? '' : '';
  } while (page);
  // A thread carries only its first few replies; long ones are read in full before calling them unanswered.
  const replies = new Map();
  for (const t of threads) if (t.snippet.totalReplyCount > (t.replies?.comments?.length ?? 0)) {
    const all = []; let next = '';
    do { const b = await get(`/comments?part=snippet&parentId=${t.id}&maxResults=100${next ? `&pageToken=${next}` : ''}`); all.push(...b.items); next = b.nextPageToken ?? ''; } while (next);
    replies.set(t.id, all);
  }
  const list = unanswered(threads, replies);
  console.log(`${threads.length} comment(s) in ${days} days, ${list.length} not answered`);
  for (const c of list) { const d = draftReply(c.text); console.log(`\n${c.at.slice(0, 10)} ${c.by}: ${c.text.replace(/\s+/g, ' ').slice(0, 300)}\n  draft (${d.kind}): ${d.draft}\n  https://www.youtube.com/watch?v=${c.video}&lc=${c.id}`); }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2)).catch((e) => { console.error(e.message); process.exitCode = 1; });
