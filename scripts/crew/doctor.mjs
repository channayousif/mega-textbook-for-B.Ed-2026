#!/usr/bin/env node
/**
 * crew doctor (Feature 040, FR-006, #1093): one preflight table before media hours open.
 *
 * Every check is read-only and answers pass, warn or fail with one fix. The probes are injected
 * so the rules are tested without a network, a browser or a real host. tick.sh runs it once a PKT
 * day from 14:45 (`--if-due`, fifteen minutes before media hours) and sends the failures to the
 * owner; `crew doctor` answers the table on demand.
 *
 *   node scripts/crew/doctor.mjs            print the table
 *   node scripts/crew/doctor.mjs --if-due   run once a day from 14:45 PKT; notify failures
 *   node scripts/crew/doctor.mjs --json     one JSON line
 */
import { checkoutFacts, checkoutLine, CHECKOUT_FIX } from './checkout.mjs';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import { WT_DIR, load, save, now } from './state.mjs';
import { longCooling } from './idle.mjs';
import { fromExpiry, loadList, pathOf } from './processes.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

const PKT = 5 * 3600e3;
export const DUE_HOUR_PKT = 14;
export const DUE_MIN_PKT = 45;
export const DISK_FLOOR_MB = Number(process.env.CREW_MIN_FREE_DISK_MB || 8192);
export const MEM_FLOOR_MB = 3072;
export const NLM_STALE_H = 26;
export const WORKER_CLIS = ['claude-crew', 'codex', 'qwen', 'opencode'];

const pktDay = (ms) => new Date(ms + PKT).toISOString().slice(0, 10);

/** Due once per PKT day, from 14:45 PKT until midnight. */
export function due(state, nowMs = Date.now()) {
  const d = new Date(nowMs + PKT);
  const mins = d.getUTCHours() * 60 + d.getUTCMinutes();
  return mins >= DUE_HOUR_PKT * 60 + DUE_MIN_PKT && state?.lastDay !== pktDay(nowMs);
}

const row = (name, status, detail, fix = '') => ({ name, status, detail, fix });

/**
 * Turns probe results into the table. `p` holds plain values only, so this is pure:
 * { diskMb, memMb, gh, clis: {name: bool}, gflow, cdp: {gemini, gemini2}, nlm, youtube, openclaw, health }
 */
export function evaluate(p, nowMs = Date.now()) {
  const out = [];
  out.push(p.diskMb >= DISK_FLOOR_MB
    ? row('disk', 'pass', `${(p.diskMb / 1024).toFixed(1)} GB free`)
    : row('disk', 'fail', `${(p.diskMb / 1024).toFixed(1)} GB free, floor ${Math.round(DISK_FLOOR_MB / 1024)} GB: no job launches`, 'remove pushed session worktrees and finished ~/crew-wt dirs (git worktree remove)'));
  out.push(p.memMb >= MEM_FLOOR_MB
    ? row('memory', 'pass', `${(p.memMb / 1024).toFixed(1)} GB available`)
    : row('memory', 'warn', `${(p.memMb / 1024).toFixed(1)} GB available, floor 3 GB`, 'stop idle dev servers or wait for a heavy job to finish'));
  out.push(p.gh ? row('gh auth', 'pass', 'signed in') : row('gh auth', 'fail', 'gh is not signed in: no PRs or merges', 'gh auth login'));
  const missing = Object.entries(p.clis || {}).filter(([, ok]) => !ok).map(([n]) => n);
  out.push(missing.length ? row('worker CLIs', 'fail', `missing: ${missing.join(', ')}`, 'reinstall the CLI or fix PATH in tick.sh') : row('worker CLIs', 'pass', Object.keys(p.clis || {}).join(', ')));
  out.push(p.gflow ? row('gflow', 'pass', 'MCP 18800 and files 18801 answer') : row('gflow', 'fail', 'tunnel 18800/18801 closed: Flow lanes stay idle', 'start media-tunnel on davinci (or the PC fallback)'));
  for (const [name, ok] of Object.entries(p.cdp || {})) {
    out.push(ok ? row(`${name} CDP`, 'pass', 'browser answers') : row(`${name} CDP`, 'fail', 'Chrome debug port closed: Gemini and NotebookLM lanes stay idle', 'restart the davinci workspace Chrome and media-tunnel'));
  }
  for (const [name, n] of Object.entries(p.nlm?.profiles || {})) {
    const age = (nowMs - (Date.parse(n.at ?? 0) || 0)) / 36e5;
    if (n.ok === false) out.push(row(`nlm ${name}`, 'fail', `last check failed${n.detail ? `: ${String(n.detail).slice(0, 80)}` : ''}`, 'sign in again in the davinci Chrome for that account, then node scripts/media/nlm-health.mjs'));
    else if (age > NLM_STALE_H) out.push(row(`nlm ${name}`, 'warn', `not checked for ${Math.round(age)} h`, 'node scripts/media/nlm-health.mjs'));
    else out.push(row(`nlm ${name}`, 'pass', `ok ${Math.round(age)} h ago`));
  }
  out.push(p.youtube?.ok ? row('youtube', 'pass', 'token refreshes') : row('youtube', 'fail', `token: ${p.youtube?.error || 'unknown'}`, 'run the youtube-uploader authenticate flow (studio-media skill)'));
  out.push(p.openclaw ? row('openclaw', 'pass', 'CLI present') : row('openclaw', 'fail', 'openclaw missing: owner messages go to OUTBOX.md', 'reinstall openclaw'));
  for (const s of p.signins ?? []) {
    const fix = 'sign in again with the owner: node scripts/notebook-studio/social-post.mjs auth-url <provider>';
    out.push(s.bad ? row(s.name, 'fail', s.bad, fix) : s.wait ? row(s.name, 'warn', s.wait, fix) : row(s.name, 'pass', `ends on ${pktDay(s.next)}`));
  }
  const open = p.actions ?? [];
  out.push(open.length ? row('actions', 'warn', `${open.length} outward action(s) with an unknown outcome: ${open.slice(0, 3).map((a) => a.id).join(', ')}`, 'the next run of that job checks the provider first; node scripts/media/youtube.mjs pending lists them') : row('actions', 'pass', 'no outward action left unresolved'));
  if (p.checkout !== undefined) {
    const line = checkoutLine(p.checkout);
    out.push(line ? row('checkout', 'warn', line, CHECKOUT_FIX) : row('checkout', 'pass', p.checkout ? `owner checkout on ${p.checkout.branch}, ${p.checkout.behind ?? '?'} behind main` : 'no owner checkout found'));
  }
  const cool = longCooling(p.health || {}, nowMs);
  out.push(cool.length ? row('workers', 'warn', cool.map((c) => `${c.worker} cooling until ${c.until.slice(0, 16)}Z`).join('; '), 'check the reset time is real (a false trip clears with: node scripts/crew/crew.mjs health <worker> ok)') : row('workers', 'pass', 'no worker cooling over 24 h'));
  return out;
}

const ICON = { pass: '✅', warn: '⚠️', fail: '❌' };

export function table(rows) {
  return rows.map((r) => `${ICON[r.status]} ${r.name}: ${r.detail}${r.status !== 'pass' && r.fix ? ` -> ${r.fix}` : ''}`).join('\n');
}

export function summary(rows) {
  const f = rows.filter((r) => r.status === 'fail').length;
  const w = rows.filter((r) => r.status === 'warn').length;
  return f ? `crew doctor: ${f} failing, ${w} warning` : w ? `crew doctor: all pass, ${w} warning` : 'crew doctor: all pass';
}

// ---------------------------------------------------------------- live probes (read-only)

const ok = (cmd, args, ms = 15000) => spawnSync(cmd, args, { stdio: 'ignore', timeout: ms }).status === 0;

function diskMb(dir = WT_DIR) {
  const r = spawnSync('df', ['-Pm', dir], { encoding: 'utf8' });
  return Number((r.stdout || '').trim().split('\n').at(-1)?.split(/\s+/)[3] || 0);
}

function memMb() {
  const m = readFileSync('/proc/meminfo', 'utf8').match(/MemAvailable:\s+(\d+)/);
  return m ? Number(m[1]) / 1024 : 0;
}

/** End dates of the sign-ins that end by themselves, from the same entries the Processes page reads. */
export function signinDates(processes, read, nowMs = Date.now()) {
  return processes.flatMap((p) => (p.read ?? []).filter((r) => r.type === 'expiry').map((r) => {
    try { return { name: p.name.en, ...fromExpiry(read(r.file), r, nowMs) }; } catch (e) { return { name: p.name.en, bad: `its end date cannot be read: ${String(e.message).slice(0, 120)}` }; }
  }));
}

export async function probeAll() {
  const { gflowReachable } = await import('../media/producers/quota.mjs');
  const { geminiReachable } = await import('../media/producers/gemini-web.mjs');
  const { readHealth } = await import('../media/nlm-health.mjs');
  let youtube;
  try {
    const { accessToken } = await import('../notebook-studio/yt-describe.mjs');
    await accessToken();
    youtube = { ok: true };
  } catch (e) { youtube = { ok: false, error: String(e.message || e).slice(0, 120) }; }
  return {
    diskMb: diskMb(), memMb: memMb(),
    gh: ok('gh', ['auth', 'status']),
    clis: Object.fromEntries(WORKER_CLIS.map((c) => [c, ok('bash', ['-c', `command -v ${c}`])])),
    gflow: gflowReachable(),
    cdp: { gemini: await geminiReachable('gemini'), gemini2: await geminiReachable('gemini2') },
    nlm: readHealth(),
    youtube,
    openclaw: ok('bash', ['-c', 'command -v openclaw']),
    signins: signinDates(loadList().processes, (f) => JSON.parse(readFileSync(pathOf(f), 'utf8'))),
    health: load('health'),
    actions: (await import('../media/actions.mjs')).unresolved(),
    checkout: checkoutFacts(undefined, ROOT),
  };
}

export async function run({ ifDue = false, json = false, nowMs = Date.now() } = {}) {
  const state = load('doctor');
  if (ifDue && !due(state, nowMs)) return null;
  const rows = evaluate(await probeAll(), nowMs);
  const text = `${summary(rows)}\n${table(rows)}`;
  if (ifDue) {
    save('doctor', { lastDay: pktDay(nowMs), at: now(), rows });
    if (rows.some((r) => r.status === 'fail')) {
      const { send } = await import('./notify.mjs');
      send(`🩺 before media hours: ${summary(rows)}\n${table(rows.filter((r) => r.status !== 'pass'))}`);
    }
  }
  console.log(json ? JSON.stringify({ rows }) : text);
  return rows;
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const a = process.argv.slice(2);
  run({ ifDue: a.includes('--if-due'), json: a.includes('--json') }).catch((e) => { console.error(`crew doctor failed: ${e.message}`); process.exit(1); });
}

