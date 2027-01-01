#!/usr/bin/env node
// Per-Short analytics for the teaser@5 pilot (D-2026-0113, D-2026-0115): does the hook-first recipe keep
// viewers past the first seconds and turn views into subscribers better than teaser@4 and older?
//
//   node scripts/notebook-studio/teaser-analytics.mjs [--window 7] [--min-views 20] [--dry-run]
//
// For every public teaser in the ledger it asks the YouTube Analytics API (the youtube-uploader sign-in,
// the same token teaser-stats.mjs uses) for the first --window days after publication: views, engaged
// views, average percentage viewed, subscribers gained, and the retention curve. Videos are grouped by
// the recipe version of their script, and the table compares the groups.
//
// The repository is public, so nothing from this report goes into git: the JSON is written to
// ~/.cache/mega-book/teaser-analytics/<date>.json and the script refuses any output path inside the
// repository. Only a short summary may be quoted in a PHR. With six pilot Shorts against about two dozen
// older ones the groups are small; read the table as a direction, not a result.
import { mkdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve, dirname, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { accessToken } from './yt-describe.mjs';
import { loadLedger, loadScript } from './teaser.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const API = 'https://youtubeanalytics.googleapis.com/v2/reports';
export const OUT_DIR = join(homedir(), '.cache', 'mega-book', 'teaser-analytics');
/** The Analytics API lags by about two days; a window ending later than this is still filling in. */
export const LAG_DAYS = 3;

const day = (d) => new Date(d).toISOString().slice(0, 10);
const addDays = (d, n) => new Date(Date.parse(day(d)) + n * 86400000);

/** The report window for one video: from its publication day for `days` days, clipped to the data that exists. */
export function windowFor(publishedAt, days, today = new Date()) {
  const start = day(publishedAt);
  const last = addDays(publishedAt, days - 1);
  const newest = addDays(today, -LAG_DAYS);
  const end = last > newest ? newest : last;
  return { start, end: day(end), complete: last <= newest, usable: end >= new Date(Date.parse(start)) };
}

/** An Analytics response to an array of row objects keyed by column name. */
export function rowsOf(body) {
  const cols = (body?.columnHeaders ?? []).map((c) => c.name);
  return (body?.rows ?? []).map((r) => Object.fromEntries(cols.map((c, i) => [c, r[i]])));
}

/** Retention (audienceWatchRatio) at an elapsed ratio: the curve point nearest to it, as a fraction. */
export function retentionAt(curve, ratio) {
  if (!curve?.length) return null;
  let best = curve[0];
  for (const p of curve) if (Math.abs(p.elapsedVideoTimeRatio - ratio) < Math.abs(best.elapsedVideoTimeRatio - ratio)) best = p;
  return best.audienceWatchRatio ?? null;
}

/** The recipe a public teaser was made with ("teaser@5"); anything without one is the oldest recipe. */
export function recipeLabel(script) {
  const r = script?.recipe;
  return r ? `${r.name}@${r.version}` : 'teaser@1';
}

/**
 * Compare recipe groups. `videos` is [{ key, recipe, views, engagedViews, averageViewPercentage,
 * subscribersGained, r10, r25 }]. Rates are weighted by views; retention points are the plain mean of
 * the videos that have at least `minViews`, since a retention curve from a handful of viewers is noise.
 */
export function cohortTable(videos, { minViews = 20 } = {}) {
  const groups = new Map();
  for (const v of videos) (groups.get(v.recipe) ?? groups.set(v.recipe, []).get(v.recipe)).push(v);
  const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
  const rows = [];
  for (const [recipe, vs] of groups) {
    const views = vs.reduce((a, v) => a + (v.views ?? 0), 0);
    const engaged = vs.reduce((a, v) => a + (v.engagedViews ?? 0), 0);
    const subs = vs.reduce((a, v) => a + (v.subscribersGained ?? 0), 0);
    const avgPct = views ? vs.reduce((a, v) => a + (v.averageViewPercentage ?? 0) * (v.views ?? 0), 0) / views : null;
    const enough = vs.filter((v) => (v.views ?? 0) >= minViews);
    rows.push({
      recipe,
      videos: vs.length,
      views,
      engagedPerView: views ? engaged / views : null,
      averageViewPercentage: avgPct,
      subscribersPer1000Views: views ? (subs / views) * 1000 : null,
      retentionAt10: mean(enough.map((v) => v.r10).filter((x) => x != null)),
      retentionAt25: mean(enough.map((v) => v.r25).filter((x) => x != null)),
      videosWithRetention: enough.length,
    });
  }
  return rows.sort((a, b) => a.recipe.localeCompare(b.recipe, 'en', { numeric: true }));
}

const pct = (x) => (x == null ? '-' : `${(x * 100).toFixed(0)}%`);
const num = (x, d = 1) => (x == null ? '-' : x.toFixed(d));

/** The comparison as text. */
export function renderTable(rows) {
  const head = ['recipe', 'videos', 'views', 'engaged/view', 'avg % viewed', 'subs/1000 views', 'retained at 10%', 'retained at 25%'];
  const body = rows.map((r) => [r.recipe, r.videos, r.views, pct(r.engagedPerView), num(r.averageViewPercentage, 0) + (r.averageViewPercentage == null ? '' : '%'), num(r.subscribersPer1000Views), pct(r.retentionAt10), pct(r.retentionAt25)]);
  const w = head.map((h, i) => Math.max(h.length, ...body.map((b) => String(b[i]).length)));
  const line = (cells) => cells.map((c, i) => String(c).padEnd(w[i])).join('  ');
  return [line(head), line(w.map((n) => '-'.repeat(n))), ...body.map(line)].join('\n');
}

/** Output must stay out of the repository (it is public). */
export function assertOutsideRepo(path, root = ROOT) {
  const rel = relative(root, resolve(path));
  if (!rel.startsWith('..') && !isAbsolute(rel)) throw new Error(`refusing to write analytics inside the repository: ${path}`);
}

export async function report(token, params, fetchImpl = fetch) {
  const url = `${API}?${new URLSearchParams({ ids: 'channel==MINE', ...params })}`;
  const r = await fetchImpl(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!r.ok) throw new Error(`analytics ${params.metrics?.split(',')[0] ?? ''} -> ${r.status} ${(await r.text()).slice(0, 160)}`);
  return r.json();
}

/** Views by where they came from, most first: { YT_SEARCH: 12, SHORTS: 30 }. */
export async function trafficSources(token, common, fetchImpl = fetch) {
  const rows = rowsOf(await report(token, { ...common, metrics: 'views', dimensions: 'insightTrafficSourceType' }, fetchImpl));
  return Object.fromEntries(rows.sort((a, b) => b.views - a.views).map((r) => [r.insightTrafficSourceType, r.views]));
}

/** One video: its numbers over the window, and its retention curve. */
export async function videoRow(token, item, script, { windowDays, today = new Date(), fetchImpl = fetch } = {}) {
  const w = windowFor(item.published_at, windowDays, today);
  if (!w.usable) return null;
  const common = { startDate: w.start, endDate: w.end, filters: `video==${item.youtube_id}` };
  const [totals, curve, traffic] = await Promise.all([
    report(token, { ...common, metrics: 'views,engagedViews,averageViewPercentage,subscribersGained' }, fetchImpl),
    report(token, { ...common, metrics: 'audienceWatchRatio,relativeRetentionPerformance', dimensions: 'elapsedVideoTimeRatio' }, fetchImpl),
    trafficSources(token, common, fetchImpl),
  ]);
  const t = rowsOf(totals)[0] ?? {};
  const points = rowsOf(curve);
  return {
    key: item.key,
    youtube_id: item.youtube_id,
    recipe: recipeLabel(script),
    window: w,
    views: t.views ?? 0,
    engagedViews: t.engagedViews ?? 0,
    averageViewPercentage: t.averageViewPercentage ?? null,
    subscribersGained: t.subscribersGained ?? 0,
    r10: retentionAt(points, 0.1),
    r25: retentionAt(points, 0.25),
    traffic,
  };
}

async function main() {
  const argv = process.argv.slice(2);
  const arg = (flag, d) => { const i = argv.indexOf(flag); return i >= 0 ? argv[i + 1] : d; };
  const windowDays = Number(arg('--window', 7));
  const minViews = Number(arg('--min-views', 20));
  const dry = argv.includes('--dry-run');
  const items = loadLedger().items.filter((i) => i.state === 'public' && i.youtube_id && i.published_at);
  if (!items.length) { console.log('no public teasers with a publication date'); return; }
  const token = await accessToken();
  const rows = [];
  for (const item of items) {
    let script = null;
    try { script = loadScript(item.id); } catch { /* the script may be gone; the recipe then reads as the oldest */ }
    try {
      const row = await videoRow(token, item, script, { windowDays });
      if (row) rows.push(row);
    } catch (e) { console.error(`${item.key}: ${e.message}`); }
  }
  const table = cohortTable(rows, { minViews });
  console.log(renderTable(table));
  const from = {};
  for (const r of rows) for (const [k, n] of Object.entries(r.traffic ?? {})) from[k] = (from[k] ?? 0) + n;
  const all = Object.values(from).reduce((a, b) => a + b, 0);
  if (all) console.log(`\nwhere views came from: ${Object.entries(from).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${pct(n / all)}`).join(', ')}`);
  const pending = rows.filter((r) => !r.window.complete).length;
  console.log(`\n${rows.length} Shorts, first ${windowDays} days each${pending ? `; ${pending} still inside the window or the data lag, so their numbers are partial` : ''}. Small groups: a direction, not a result.\nShares above 100% are normal: Shorts loop, so viewers replay and the watch ratio can pass 1.`);
  if (dry) return;
  const out = join(OUT_DIR, `${day(new Date())}.json`);
  assertOutsideRepo(out);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(out, `${JSON.stringify({ generated: new Date().toISOString(), windowDays, minViews, table, videos: rows }, null, 1)}\n`, { mode: 0o600 });
  console.log(`written to ${out} (outside git)`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
