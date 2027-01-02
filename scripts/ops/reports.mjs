#!/usr/bin/env node
/**
 * The analytics reports, on schedule (Feature 042, FR-09). tick.sh runs it with --if-due; it starts the scripts that
 * exist already and adds no numbers of its own.
 *
 *   node scripts/ops/reports.mjs             print what is due, run nothing
 *   node scripts/ops/reports.mjs --if-due    run one report that is due
 *
 * Shorts and search: once a week, from Monday 10:00 PKT. Lectures: 5, 10 and 31 days after publishing, for the first
 * 2, 7 and 28 days (YouTube's numbers run two to three days behind). A report that fails is tried again the next day,
 * three times in all. One report a tick, so the heartbeat stays short.
 * State: ~/.crew/mega-book/reports.json (times and reasons only). The figures stay under ~/.cache, never in git.
 * Do not import this file from a content gate.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('../..', import.meta.url)));
const FILE = join(process.env.CREW_STATE_DIR || join(homedir(), '.crew', 'mega-book'), 'reports.json');
const SEO_KEY = process.env.SEO_SA_KEY ?? join(homedir(), '.config/textbook-seo/sa.json');
const HOUR = 36e5; const DAY = 24 * HOUR; const PKT = 5 * HOUR;
export const FROM_HOUR = 10;
export const MAX_TRIES = 3;
/** Days of a lecture's life a report covers, and the day after publishing on which it is complete. */
export const LECTURE_WINDOWS = [[2, 5], [7, 10], [28, 31]];
const pktDay = (t) => new Date(t + PKT).toISOString().slice(0, 10);

/** The Monday (PKT) whose 10:00 was the last one to pass. Pure. */
export function weekOf(now) {
  const t = now + PKT - FROM_HOUR * HOUR; // a day that starts at 10:00 PKT
  return new Date(t - ((new Date(t).getUTCDay() + 6) % 7) * DAY).toISOString().slice(0, 10);
}

/** Every report that should exist by now. `lectures`: [{ key, publishedAt }]. Pure. */
export function expected({ now, lectures = [], hasSearchKey = false }) {
  const week = weekOf(now);
  const out = [{ id: `shorts:${week}`, group: 'shorts', script: 'scripts/notebook-studio/teaser-analytics.mjs', args: [] }];
  if (hasSearchKey) out.push({ id: `search:${week}`, group: 'search', script: 'scripts/seo/fetch-search-data.mjs', args: [] });
  for (const { key, publishedAt } of lectures) for (const [days, after] of LECTURE_WINDOWS) {
    if (now >= Date.parse(`${pktDay(Date.parse(publishedAt) + after * DAY)}T00:00:00Z`) - PKT + FROM_HOUR * HOUR) out.push({ id: `lecture:${key}:${days}`, group: 'lectures', script: 'scripts/media/lecture/analytics.mjs', args: [key, '--days', String(days)] });
  }
  return out;
}

/** The first report to run now: not done, not tried today, tries left. Pure. */
export const nextDue = (items, runs, now) => items.find(({ id }) => { const r = runs[id]; return !r || (!r.ok && r.day !== pktDay(now) && r.tries < MAX_TRIES); }) ?? null;

/** The state after one run. `error` keeps, per group, why a report that should exist does not. Pure. */
export function record(state, item, error, items, now) {
  const old = state.runs?.[item.id];
  const runs = { ...state.runs, [item.id]: { ok: !error, tries: (old?.tries ?? 0) + 1, day: pktDay(now), ...(error ? { error } : {}) } };
  const why = {};
  for (const { id, group } of items) if (runs[id]?.error) why[group] ??= `${id}: ${runs[id].error} (try ${runs[id].tries} of ${MAX_TRIES})`;
  return { runs, last: { ...state.last, ...(error ? {} : { [item.group]: new Date(now).toISOString() }) }, error: why };
}

/** Why a run did not give a report, or null. A lecture without numbers yet exits 0. Pure. */
export function failure({ status, signal, stdout = '', stderr = '' }) {
  if (status === 0) return /^no numbers yet/m.test(stdout) ? 'YouTube has no numbers yet' : null;
  const line = `${stderr}`.trim().split('\n').filter((l) => l.trim() && !/^\s+at |^Node\.js/.test(l)).at(-1) ?? '';
  return line.trim().slice(0, 200) || (signal ? `stopped by ${signal}` : `exit ${status}`);
}

/** Lectures with a publishing date. */
export function readLectures(dir = join(ROOT, 'specs/studio/lectures')) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).map((d) => join(dir, d, 'youtube.json')).filter((f) => existsSync(f)).map((f) => JSON.parse(readFileSync(f, 'utf8')))
    .filter((y) => y.published_at).map((y) => ({ key: y.upload_key, publishedAt: y.published_at }));
}

function main() {
  const now = Date.now();
  const state = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {};
  const items = expected({ now, lectures: readLectures(), hasSearchKey: existsSync(SEO_KEY) });
  const item = nextDue(items, state.runs ?? {}, now);
  if (!process.argv.includes('--if-due')) { console.log(item ? `due: ${item.id}` : 'nothing is due'); return; }
  if (!item) return;
  // Its output holds the figures, so only the reason of a failure is kept, and nothing is printed.
  const error = failure(spawnSync(process.execPath, [join(ROOT, item.script), ...item.args], { cwd: ROOT, encoding: 'utf8', timeout: 4 * 60e3, maxBuffer: 32 * 1024 * 1024 }));
  writeFileSync(`${FILE}.tmp`, `${JSON.stringify(record(state, item, error, items, now), null, 1)}\n`, { mode: 0o600 });
  renameSync(`${FILE}.tmp`, FILE);
  console.log(`report ${item.id}: ${error ?? 'done'}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
