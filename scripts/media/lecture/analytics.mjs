#!/usr/bin/env node
/**
 * How a lecture is doing (Feature 041, FR-17), with the sign-in the Shorts report uses. Reads only.
 *
 *   node scripts/media/lecture/analytics.mjs <key> [--days 2|7|28]
 *
 * Without --days it reports every window (2, 7 and 28 days from the day it went public) that has data. YouTube's
 * numbers run about two to three days behind, so the 2 day report is complete on about day 5; for the first hours use
 * `studio.mjs realtime`. Impressions and click-through rate are read there too. The repository is public: the JSON goes
 * to ~/.cache/mega-book/lecture-analytics/ and nowhere else. Quote one line in the PHR. Compare a lecture with our own
 * earlier ones, and call it a direction under about 100 views.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';
import { assertOutsideRepo, report, retentionAt, rowsOf, trafficSources, windowFor } from '../../notebook-studio/teaser-analytics.mjs';
import { accessToken } from '../../notebook-studio/yt-describe.mjs';
import { fullKey } from './after-publish.mjs';
import { clock, loadPackage } from './youtube-package.mjs';

export const WINDOWS = [2, 7, 28];
export const OUT_DIR = join(homedir(), '.cache', 'mega-book', 'lecture-analytics');

/** Chapters of a description: [{ at, title }] in seconds. Pure. */
export const chapters = (description) => [...description.matchAll(/^(\d{1,2}(?::\d{2}){1,2}) (.+)$/gm)].map((m) => ({ at: clock(m[1]), title: m[2] }));

/** Share of viewers still watching where each chapter starts, so a drop can be read against the script. Pure. */
export function byChapter(description, duration, curve) {
  return chapters(description).map((c) => ({ ...c, watching: retentionAt(curve, c.at / duration) }));
}

export async function lectureRow(token, yt, days, { today = new Date(), fetchImpl = fetch } = {}) {
  const w = windowFor(yt.published_at, days, today);
  if (!w.usable) return null;
  const common = { startDate: w.start, endDate: w.end, filters: `video==${yt.youtube_id}` };
  const totals = rowsOf(await report(token, { ...common, metrics: 'views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,subscribersGained' }, fetchImpl))[0] ?? {};
  const curve = rowsOf(await report(token, { ...common, metrics: 'audienceWatchRatio', dimensions: 'elapsedVideoTimeRatio' }, fetchImpl));
  const traffic = await trafficSources(token, common, fetchImpl);
  const terms = traffic.YT_SEARCH ? rowsOf(await report(token, { ...common, filters: `${common.filters};insightTrafficSourceType==YT_SEARCH`, metrics: 'views', dimensions: 'insightTrafficSourceDetail', sort: '-views', maxResults: '25' }, fetchImpl)).map((r) => [r.insightTrafficSourceDetail, r.views]) : [];
  return { days, window: w, ...totals, traffic, search_terms: terms, chapters: byChapter(yt.description, yt.duration_s, curve), curve: curve.map((p) => [p.elapsedVideoTimeRatio, p.audienceWatchRatio]) };
}

/** One window as text. Pure. */
export function render(r) {
  const pct = (x) => (x == null ? '-' : `${Math.round(x * 100)}%`); const s = r.averageViewDuration ?? 0;
  return [`first ${r.days} days (${r.window.start} to ${r.window.end}${r.window.complete ? '' : ', still filling in'}): ${r.views ?? 0} views, average ${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')} (${Math.round(r.averageViewPercentage ?? 0)}%), ${r.subscribersGained ?? 0} new subscribers`,
    `  from: ${Object.entries(r.traffic).map(([k, n]) => `${k} ${n}`).join(', ') || 'no data yet'}`,
    ...(r.search_terms.length ? [`  searched: ${r.search_terms.map(([t, n]) => `${t} ${n}`).join(', ')}`] : []),
    ...(r.curve.length ? r.chapters.map((c) => `  ${pct(c.watching).padStart(5)} still watching at ${c.title}`) : ['  no retention curve yet'])].join('\n');
}

async function main(argv) {
  const i = argv.indexOf('--days'); const only = i >= 0 ? Number(argv.splice(i, 2)[1]) : null;
  if (!argv[0] || (only && !WINDOWS.includes(only))) throw new Error('usage: analytics.mjs <key> [--days 2|7|28]');
  const p = loadPackage(fullKey(argv[0]));
  if (!p.yt.published_at) throw new Error(`${p.yt.upload_key} has no published_at in youtube.json`);
  const token = await accessToken(); const rows = [];
  for (const d of only ? [only] : WINDOWS) { const r = await lectureRow(token, p.yt, d); if (r) rows.push(r); }
  if (!rows.length) { console.log(`no numbers yet: YouTube's reports run two to three days behind (public since ${p.yt.published_at.slice(0, 10)})`); return; }
  rows.forEach((r) => console.log(render(r)));
  const out = join(OUT_DIR, `${p.key}-${new Date().toISOString().slice(0, 10)}.json`); assertOutsideRepo(out); mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(out, `${JSON.stringify({ key: p.yt.upload_key, at: new Date().toISOString(), rows }, null, 1)}\n`, { mode: 0o600 });
  console.log(`written to ${out} (outside git)`);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2)).catch((e) => { console.error(e.message); process.exitCode = 1; });
