#!/usr/bin/env node
/**
 * Crew metrics (Feature 040, FR-008, #1095): the case study's "measure it" step. Pure functions over
 * the board's job histories and the decision log, so nothing new is recorded and every number can
 * be checked by hand against `history`.
 *
 * Per job that landed in the window:
 * - queue wait: created to first launch;
 * - run: last launch before "done" to "done";
 * - attempts, limit hits, CI-red rounds and fix jobs queued (CI red is counted per PR: a batch
 *   PR or a single-job PR);
 * - lead time: created to merged.
 * Owner latency is the time from when a C-### decision was asked to when it was answered.
 *
 *   node scripts/crew/metrics.mjs [--days 7]   per-stage table
 */
import { pathToFileURL } from 'node:url';

const ts = (h) => Date.parse(String(h).slice(0, 24));
const ev = (h) => String(h).slice(25);

/** Facts for one job from its history; null when it has not landed. */
export function jobFacts(j) {
  const hist = (j.history || []).filter((h) => typeof h === 'string' && !Number.isNaN(ts(h)));
  const merged = hist.find((h) => /^(merged|auto-merged|merged in |merged on owner|lead merged)/.test(ev(h)));
  if (!merged) return null;
  const launches = hist.filter((h) => /^launched on /.test(ev(h)));
  const done = hist.find((h) => /^done on /.test(ev(h)));
  const lastLaunch = done ? launches.filter((h) => ts(h) <= ts(done)).at(-1) : null;
  const created = Date.parse(j.createdAt) || null;
  return {
    stage: j.stage,
    mergedAt: ts(merged),
    waitMs: created && launches[0] ? ts(launches[0]) - created : null,
    runMs: done && lastLaunch ? ts(done) - ts(lastLaunch) : null,
    leadMs: created ? ts(merged) - created : null,
    attempts: Math.max(j.attempts || 0, launches.length),
    limits: hist.filter((h) => /hit a limit/.test(ev(h))).length,
    red: hist.filter((h) => /^CI red/.test(ev(h))).length,
    fixes: hist.filter((h) => /fix job queued/.test(ev(h))).length,
  };
}

export function median(xs) {
  const s = xs.filter((x) => x != null).sort((a, b) => a - b);
  if (!s.length) return null;
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

/** Aggregates landed jobs in [nowMs - days, nowMs], overall and by stage. Batch wrapper jobs are skipped. */
export function metrics(board, decisions, { nowMs = Date.now(), days = 7 } = {}) {
  const since = nowMs - days * 864e5;
  const facts = board.jobs.filter((j) => j.stage && !j.members).map(jobFacts).filter((f) => f && f.mergedAt >= since && f.mergedAt <= nowMs);
  const sum = (fs) => ({
    n: fs.length,
    waitMs: median(fs.map((f) => f.waitMs)),
    runMs: median(fs.map((f) => f.runMs)),
    leadMs: median(fs.map((f) => f.leadMs)),
    retried: fs.filter((f) => f.attempts > 1).length,
    limits: fs.reduce((a, f) => a + f.limits, 0),
    redJobs: fs.filter((f) => f.red > 0).length,
    fixes: fs.reduce((a, f) => a + f.fixes, 0),
  });
  const byStage = {};
  for (const f of facts) (byStage[f.stage] ??= []).push(f);
  // CI runs per PR: batch PRs and single-job PRs (a job that rode in a batch has no CI of its own).
  const inWindow = (f) => f && f.mergedAt >= since && f.mergedAt <= nowMs;
  const prFacts = board.jobs.filter((j) => j.prNumber && !(j.history || []).some((h) => / in batch PR /.test(` ${ev(h)} `))).map(jobFacts).filter(inWindow);
  const answered = (decisions?.items || []).filter((d) => d.answeredAt && d.askedAt && Date.parse(d.answeredAt) >= since && Date.parse(d.answeredAt) <= nowMs);
  return {
    days,
    total: sum(facts),
    stages: Object.fromEntries(Object.entries(byStage).sort((a, b) => b[1].length - a[1].length).map(([s, fs]) => [s, sum(fs)])),
    prs: { n: prFacts.length, red: prFacts.filter((f) => f.red > 0).length },
    owner: { answered: answered.length, latencyMs: median(answered.map((d) => Date.parse(d.answeredAt) - Date.parse(d.askedAt))) },
  };
}

export function dur(ms) {
  if (ms == null) return 'n/a';
  const m = ms / 6e4;
  if (m < 90) return `${Math.round(m)}m`;
  const h = m / 60;
  return h < 48 ? `${h.toFixed(1)}h` : `${(h / 24).toFixed(1)}d`;
}

const pct = (a, n) => (n ? `${Math.round((100 * a) / n)}%` : 'n/a');

/** One line for the daily digest. */
export function digestLine(m) {
  const t = m.total;
  if (!t.n) return `📊 Last ${m.days} days: nothing landed`;
  return `📊 Last ${m.days} days: ${t.n} jobs landed; median wait ${dur(t.waitMs)}, run ${dur(t.runMs)}, lead ${dur(t.leadMs)}; retried ${pct(t.retried, t.n)}; ${m.prs.n} PR(s) merged, ${pct(m.prs.red, m.prs.n)} went CI red; ${t.fixes} fix job(s), ${t.limits} limit hit(s); owner answered ${m.owner.answered} decision(s), median ${dur(m.owner.latencyMs)}`;
}

/** The per-stage table for `crew metrics`. */
export function tableText(m) {
  const rows = Object.entries(m.stages).map(([s, x]) => `${s}: ${x.n} landed, wait ${dur(x.waitMs)}, run ${dur(x.runMs)}, lead ${dur(x.leadMs)}, retried ${x.retried}, red ${x.redJobs}, fixes ${x.fixes}, limits ${x.limits}`);
  return [digestLine(m), ...rows].join('\n');
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const { load } = await import('./state.mjs');
  const i = process.argv.indexOf('--days');
  const days = i > 0 ? Number(process.argv[i + 1]) || 7 : 7;
  console.log(tableText(metrics(load('board'), load('decisions'), { days })));
}
