#!/usr/bin/env node
/**
 * The owner's one daily message (Feature 042, FR-07): what went out, what goes out today, what failed and what
 * waits, on WhatsApp and Discord. tick.sh runs it with --if-due, which sends once a Pakistan day from 09:00.
 * When one channel fails, only that channel is tried again at the next ticks, three times in all.
 *
 *   node scripts/crew/daily.mjs --if-due    send when due
 *   node scripts/crew/daily.mjs             print it, send nothing
 *   node scripts/crew/crew.mjs digest       send it now
 *
 * It carries counts and titles only: no Facebook group names, no analytics figures.
 */
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { RAMP, RULING } from './gate-ramp.mjs';
import { DECISIONS_URL, SITE_ADMIN } from './links.mjs';
import { loadList, processRows } from './processes.mjs';
import { asking, oldest, readWaiting, waitingCounts, waitingLine } from './waiting.mjs';

const STATE_DIR = process.env.CREW_STATE_DIR || join(homedir(), '.crew', 'mega-book');
const FILE = () => join(STATE_DIR, 'daily.json');
const PKT = 5 * 36e5; const DAY = 864e5;
export const DUE_HOUR = 9;
export const CHANNELS = ['whatsapp', 'discord'];
export const MAX_TRIES = 3;
const pktDay = (t) => new Date(t + PKT).toISOString().slice(0, 10);
const readJson = (f, fallback) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return fallback; } };

/** The channels that still need today's message. Pure. */
export function dueChannels(state, now) {
  if (new Date(now + PKT).getUTCHours() < DUE_HOUR) return [];
  if (state?.day !== pktDay(now)) return CHANNELS;
  return (state.tries ?? 0) >= MAX_TRIES ? [] : CHANNELS.filter((c) => !state.sent?.includes(c));
}

const SENT = {
  'youtube.publish': ['video made public', 'videos made public'], 'youtube.upload': ['private upload', 'private uploads'],
  'social.post': ['social post', 'social posts'], crosspost: ['cross-post', 'cross-posts'], 'fb-group': ['Facebook group post', 'Facebook group posts'],
};
const many = (n, [one, more]) => `${n} ${n === 1 ? one : more}`;

/** Social processes whose posts are in the action ledger already; any other one is named by its last run. */
const IN_LEDGER = ['social-daily', 'crosspost', 'fb-groups'];

/** What left this host in the 24 hours before `now`. Some records hold only a date, so yesterday counts whole. Pure. */
export function wentOut(actions, rows, now) {
  const mine = Object.values(actions).filter((a) => a.state === 'done' && SENT[a.kind] && Date.parse(a.doneAt) > now - DAY && Date.parse(a.doneAt) <= now);
  const since = (t) => t > now - DAY || pktDay(t) === pktDay(now - DAY);
  const others = rows.filter((r) => r.grp === 'social' && !IN_LEDGER.includes(r.id) && r.last_run && since(Date.parse(r.last_run))).map((r) => r.name_en);
  return [...Object.keys(SENT).map((k) => [k, mine.filter((a) => a.kind === k).length]).filter(([, n]) => n).map(([k, n]) => many(n, SENT[k])), ...others];
}

/** What will go out today without another word from the owner, and the group post that needs the owner's press. Pure. */
export function goesOut({ rows, crossposts, board, groupPending, now, waiting = null }) {
  const out = (waiting?.items ?? []).filter((i) => i.planned && pktDay(Date.parse(i.planned)) === pktDay(now)).map((i) => `${i.title}, from your weekly plan`);
  const posts = crossposts.filter((x) => x.state === 'approved').length;
  if (posts) out.push(`${many(posts, ['approved video', 'approved videos'])} to the other platforms, at least 5 hours apart`);
  const publishing = (board.jobs ?? []).filter((j) => ['media_publish', 'studio_publish'].includes(j.stage) && ['queued', 'running'].includes(j.status)).length;
  if (publishing) out.push(many(publishing, ['approved publishing job', 'approved publishing jobs']));
  for (const s of board.media?.owner?.scheduled ?? []) { const t = Date.parse(s.split(' ')[1]); if (pktDay(t) === pktDay(now)) out.push(`Short ${s.split(' ')[0]}, scheduled in YouTube`); }
  for (const r of rows) if (r.grp === 'social' && r.starts === 'auto' && r.next_run && pktDay(Date.parse(r.next_run)) === pktDay(now)) out.push(r.name_en);
  if (groupPending) out.push('one Facebook group post is filled in and waits for you to press Post');
  return out;
}

const short = (s, n = 140) => { const t = String(s ?? '').replace(/\s+/g, ' ').trim(); return t.length > n ? `${t.slice(0, n - 1)}…` : t; };
const LABEL = { failed: 'Failed', late: 'Late', setup: 'Needs setup' };

const REPORTS = { shorts: 'Shorts', lectures: 'lecture', search: 'search' };
/** Names of the analytics reports made in the 24 hours before `now`; never their figures. Pure. */
export const newReports = (last, now) => Object.keys(REPORTS).filter((k) => Date.parse(last?.[k] ?? '') > now - DAY).map((k) => REPORTS[k]);

/** The plan that waits for the weekly yes: the news on Saturday, a reminder on Sunday. Pure. */
export function weekLine(week, now) {
  const of = new Date(Date.parse(week.of)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const what = `${many(week.count, ['item', 'items'])} for the week of ${of}`;
  const sunday = new Date(now + PKT).getUTCDay() === 0;
  return `*${sunday ? 'Reminder, your weekly yes' : 'Your weekly yes'}:* ${what}. Strike out what should not go and approve the rest once${sunday ? '. Without your yes, none of it goes out' : ''}: ${DECISIONS_URL}#weekly-plan`;
}

/** The whole message. Pure. */
export function dailyText({ now, rows, waiting, actions, crossposts = [], board = {}, groupPending = false, gateLog = [], stall = null, reports = {} }) {
  const date = new Date(now + PKT).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
  const out = wentOut(actions, rows, now); const today = goesOut({ rows, crossposts, board, groupPending, now, waiting });
  const week = waiting?.week?.count ? waiting.week : null;
  const bad = ['failed', 'late', 'setup'].flatMap((s) => rows.filter((r) => r.state === s));
  // Dates that wait on the owner without being an item to decide, such as a sign-in that is about to end.
  const dates = rows.filter((r) => r.state === 'waiting' && !r.waiting && !/^One is prepared/.test(r.detail ?? '')).map((r) => `${r.name_en}: ${r.detail}`);
  const items = asking(waiting); const names = oldest(waiting); const rest = items.filter((i) => i.kind !== 'g3').length - names.length;
  const auto = gateLog.filter((e) => e.by === 'auto' && Date.parse(e.at) > now - DAY);
  const list = (lines) => lines.map((l) => `• ${l}`);
  return [`📘 ${date}`, '',
    ...(week ? [weekLine(week, now), ''] : []),
    `*Went out in the last 24 hours:* ${out.join(', ') || 'nothing'}`,
    ...((r) => (r.length ? [`*New ${r.length === 1 ? 'report' : 'reports'}:* ${r.join(', ')}. Ask a session to read ${r.length === 1 ? 'it' : 'them'} with you.`] : []))(newReports(reports, now)),
    ...(today.length ? ['', '*Today:*', ...list(today)] : ['', '*Today:* nothing is approved to go out']),
    '', bad.length || stall ? `*Needs attention (${bad.length + (stall ? 1 : 0)}):*` : '*Needs attention:* nothing',
    ...(stall ? [`• New crew jobs are held: ${short(stall.detail ?? stall.reason)}`] : []),
    ...list(bad.slice(0, 8).map((r) => `${LABEL[r.state]}: ${r.name_en}. ${short(r.detail)}`)), ...(bad.length > 8 ? [`• and ${bad.length - 8} more`] : []),
    ...(bad.length ? [`${SITE_ADMIN}/processes`] : []),
    '', ...(items.length || !waiting ? [`*Waiting for you:* ${waiting ? waitingCounts(waiting) : waitingLine(waiting)}`] : ['*Waiting for you:* nothing']),
    ...(names.length ? ['Oldest first:', ...list(names), ...(rest > 0 ? [`• and ${rest} more`] : [])] : []), ...list(dates),
    ...(items.length ? [DECISIONS_URL] : []),
    ...(auto.length ? ['', `Accepted by the crew under ${RULING}: ${auto.map((e) => `${e.key} ${RAMP[e.gate].label}`).join(', ')}. Send any back with "crew gate-miss <gate> <key> <note>".`] : []),
  ].join('\n');
}

function gather(now) {
  const waiting = readWaiting();
  const queue = (waiting?.items ?? []).map((i) => ({ ...i, details: { count: i.count } }));
  const ledger = readJson(join(homedir(), '.cache', 'mega-book', 'actions.json'), {});
  return {
    now, waiting, rows: processRows({ queue, now, list: loadList().processes }), actions: ledger.actions ?? ledger,
    crossposts: Object.values(readJson(process.env.CROSSPOSTS_FILE ?? join(homedir(), 'studio-media', 'social', 'crossposts.json'), {}).items ?? {}),
    board: readJson(join(STATE_DIR, 'board.json'), {}), groupPending: Boolean(readJson(join(homedir(), '.config', 'mega-book', 'facebook-groups.json'), {}).pending),
    gateLog: readJson(join(STATE_DIR, 'media.json'), {}).approvals?.gateLog ?? [], stall: readJson(join(STATE_DIR, 'control.json'), {}).launchStall ?? null, reports: readJson(join(STATE_DIR, 'reports.json'), {}).last,
  };
}

/** Send to the channels that need it and record each one. `at` is only set once a channel got it, so silence turns the page's row late. */
export function deliver({ text, state, channels, now, send, save }) {
  const today = pktDay(now); const fresh = state?.day !== today;
  const got = channels.filter((c) => send(c, text));
  const next = { ...state, day: today, tries: (fresh ? 0 : state.tries ?? 0) + 1, sent: [...(fresh ? [] : state.sent ?? []), ...got], ...(got.length ? { at: new Date(now).toISOString() } : {}) };
  next.missed = CHANNELS.filter((c) => !next.sent.includes(c));
  save(next);
  return next;
}

export async function run({ ifDue = false, dry = false, now = Date.now() } = {}) {
  const state = existsSync(FILE()) ? readJson(FILE(), {}) : {};
  const channels = ifDue ? dueChannels(state, now) : CHANNELS;
  if (!channels.length) return null;
  const text = dailyText(gather(now));
  if (dry) { console.log(text); return null; }
  const { sendTo } = await import('./notify.mjs');
  const save = (s) => { writeFileSync(`${FILE()}.tmp`, `${JSON.stringify(s, null, 1)}\n`); renameSync(`${FILE()}.tmp`, FILE()); };
  const s = deliver({ text, state, channels, now, send: sendTo, save });
  console.log(`daily message: sent to ${s.sent.join(' and ') || 'no channel'}${s.missed.length ? `; ${s.missed.join(' and ')} failed (try ${s.tries} of ${MAX_TRIES})` : ''}`);
  return s;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ifDue = process.argv.includes('--if-due');
  run({ ifDue, dry: !ifDue }).catch((e) => { console.error(`daily message failed: ${e.message}`); process.exitCode = 1; });
}
