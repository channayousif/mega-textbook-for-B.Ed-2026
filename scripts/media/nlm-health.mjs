#!/usr/bin/env node
// NotebookLM login health (Feature 036 follow-up): both nlm profiles are checked every two hours from
// 14:00 PKT through media hours and refreshed from the davinci workspace Chromes when expired, so a
// Study Studio job never finds out by failing. On 2026-11-28 both logins expired about five hours after
// sign-in; the refresh from the Chromes took 16 s for both.
//
//   node scripts/media/nlm-health.mjs [--if-due] [--no-refresh] [--json]
//
// - Check: `nlm notebook list --profile <p>` (read-only).
// - Refresh: `nlm login --profile <p> --provider openclaw --cdp-url <url>` from the profile's Chrome:
//   default through the media tunnel (127.0.0.1:18802 -> davinci workspace-chrome:9222); second through
//   127.0.0.1:18803 -> davinci workspace-chrome-2:9223. Since 2026-W49 M3 (2026-12-01 C2 digest) the second
//   forward is reused from the persistent media tunnel when it is already bound, and only a one-off tunnel
//   this script opened is closed afterwards; a tunnel it did not open is never killed.
// - A profile whose refresh fails tells the owner once a day (crew notify; never from --no-refresh), and
//   the crew keeps that profile's notebook lane idle (laneHealthy below) until it passes again. A media
//   worker that reports an expired nlm login marks its own profile failed the same way (2026-W52 M5), so
//   the lane holds until the next check passes instead of spending every attempt (2026-12-24 C2).
// State: ~/.cache/mega-book/nlm-health.json. `--if-due` runs when two hours have passed since the last
// run, from 14:00 PKT (an hour before media hours open at 15:00) until media hours close at 09:00.
// Do not import this file from any content gate (FR-018).
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export const HEALTH_FILE = process.env.NLM_HEALTH_FILE || join(homedir(), '.cache', 'mega-book', 'nlm-health.json');
export const PROFILES = [
  { name: 'default', lane: 'notebook', cdp: 'http://127.0.0.1:18802', tunnel: null },
  { name: 'second', lane: 'notebook2', cdp: 'http://127.0.0.1:18803', tunnel: '127.0.0.1:18803:127.0.0.1:9223' },
];
const PKT = 5 * 3600e3;
export const pktDay = (ms) => new Date(ms + PKT).toISOString().slice(0, 10);
const pktHour = (ms) => new Date(ms + PKT).getUTCHours();

/** Text that means nlm cannot sign in (2026-W52 M5; digest 2026-12-24 C2). */
export const AUTH_ERROR_RE = /authentication|expired|expiry|re-authenticate|nlm login|not logged in/i;

/**
 * Whether a worker's run (its log tail and exit code) reports an expired nlm login. Pure. A run
 * that exited 0 and printed its own CREW-SUMMARY finished its work, so auth words in it are its
 * content, not a login failure (the same rule as limitHit, 2026-12-10).
 */
export function authFailure(text, code) {
  const finished = code === 0 && /^CREW-SUMMARY:/m.test(text ?? '');
  return !finished && AUTH_ERROR_RE.test(text ?? '');
}

export const readHealth = (file = HEALTH_FILE) => { try { return JSON.parse(readFileSync(file, 'utf8')); } catch { return { profiles: {} }; } };

/** Whether a run is due: two hours since the last one, from 14:00 PKT until media hours close at 09:00. */
export function due(state, nowMs = Date.now()) {
  const last = Date.parse(state.lastRun ?? 0) || 0;
  const h = pktHour(nowMs);
  return (h >= 14 || h < 9) && nowMs - last >= 2 * 3600e3;
}

/** A notebook lane may take work unless its profile's last check failed (no record counts as healthy). */
export function laneHealthy(lane, state = readHealth()) {
  const p = PROFILES.find((x) => x.lane === lane);
  return !p || state.profiles?.[p.name]?.ok !== false;
}

/**
 * Record a worker's own report that a notebook lane's nlm profile cannot sign in (2026-W52 M5;
 * digest 2026-12-24 C2: geng-300-u01-studio_media-r3 burned three attempts and
 * efmp-301-u01-studio_media-r1 four while the lane stayed open). The profile is marked failed so
 * laneHealthy keeps every other job off that lane until the next scheduled check passes; the rest
 * of the state, including the lastRun clock, is left as it was. Unknown lanes write nothing.
 */
export function recordAuthFailure(lane, { file = HEALTH_FILE, nowMs = Date.now() } = {}) {
  const p = PROFILES.find((x) => x.lane === lane);
  if (!p) return false;
  const state = readHealth(file);
  state.profiles ??= {};
  const prev = state.profiles[p.name] ?? {};
  state.profiles[p.name] = {
    ok: false,
    detail: 'login expired',
    at: new Date(nowMs).toISOString(),
    ...(prev.notifiedDay ? { notifiedDay: prev.notifiedDay } : {}),
  };
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify(state, null, 1)}\n`);
  return true;
}

/** Read-only probe; ok when nlm lists notebooks without an auth error. */
export function probe(profile, run = spawnSync) {
  const r = run('nlm', ['notebook', 'list', '--profile', profile], { encoding: 'utf8', timeout: 120000 });
  const out = `${r.stdout ?? ''}${r.stderr ?? ''}`;
  const authError = AUTH_ERROR_RE.test(out);
  return { ok: r.status === 0 && !authError, detail: authError ? 'login expired' : r.status === 0 ? 'ok' : out.trim().split('\n').slice(-1)[0]?.slice(0, 200) || `exit ${r.status}` };
}

/** Local bind of an ssh -L spec (`[bind_address:]port:host:hostport`), e.g. `127.0.0.1:18803`. */
function localBind(spec) {
  const parts = String(spec).split(':');
  return parts.length >= 4 ? `${parts[0]}:${parts[1]}` : null;
}

/**
 * Whether the persistent media tunnel already holds this profile's local forward (2026-W49 M3, 2026-12-01
 * C2 digest). True when something already listens on the local port, or when ssh itself reports the same
 * bind as "Address already in use". A genuine failure (port closed, ssh unreachable) stays false, so the
 * caller still reports it and never reuses a forward it cannot verify.
 */
function forwardPresent(p, sshResult, run) {
  const bind = localBind(p.tunnel);
  if (!bind) return false;
  const [host, port] = bind.split(':');
  const probe = run('bash', ['-c', `exec 3<>/dev/tcp/${host}/${port}`], { timeout: 5000, stdio: 'ignore' });
  if (probe.status === 0) return true;
  const err = sshResult?.stderr || '';
  return /address already in use/i.test(err) && err.includes(port);
}

function refresh(p, run = spawnSync) {
  let opened = false;
  try {
    if (p.tunnel) {
      const t = run('ssh', ['-o', 'BatchMode=yes', '-o', 'ExitOnForwardFailure=yes', '-f', '-N', '-L', p.tunnel, 'davinci'], { encoding: 'utf8', timeout: 30000 });
      opened = t.status === 0;
      // Reused (not opened here): opened stays false, so the finally block never kills the shared tunnel.
      if (!opened && !forwardPresent(p, t, run)) return `tunnel failed: ${(t.stderr || '').trim().slice(0, 150)}`;
    }
    const r = run('nlm', ['login', '--profile', p.name, '--provider', 'openclaw', '--cdp-url', p.cdp], { encoding: 'utf8', timeout: 240000 });
    return r.status === 0 ? null : `nlm login exit ${r.status}: ${`${r.stdout}${r.stderr}`.trim().split('\n').slice(-1)[0]?.slice(0, 150)}`;
  } finally {
    // pgrep runs as its own process, so the pattern never matches this script (unlike a shell pkill).
    if (opened) for (const pid of (run('pgrep', ['-f', `${p.tunnel} davinci`], { encoding: 'utf8' }).stdout || '').split('\n').filter(Boolean)) run('kill', [pid]);
  }
}

/** Check every profile, refresh the expired ones, record the state; returns it. */
export function checkAll({ doRefresh = true, run = spawnSync, file = HEALTH_FILE, nowMs = Date.now(), notify = (msg) => run(process.execPath, [join(ROOT, 'scripts/crew/crew.mjs'), 'notify', msg], { encoding: 'utf8', timeout: 60000 }) } = {}) {
  const state = readHealth(file);
  state.profiles ??= {};
  for (const p of PROFILES) {
    let res = probe(p.name, run);
    let refreshed = null;
    if (!res.ok && doRefresh) {
      const why = refresh(p, run);
      res = probe(p.name, run);
      refreshed = why ? `failed: ${why}` : 'refreshed';
    }
    const prev = state.profiles[p.name] ?? {};
    const rec = { ok: res.ok, detail: res.detail, at: new Date(nowMs).toISOString(), ...(refreshed ? { refreshed } : {}) };
    if (!res.ok && doRefresh && prev.notifiedDay !== pktDay(nowMs)) {
      notify(`NotebookLM profile "${p.name}" (${p.lane}) cannot sign in (${res.detail}${refreshed ? `; ${refreshed}` : ''}). Its Study Studio lane waits. Sign in again in the davinci Chrome for that account; the crew retries every two hours.`);
      rec.notifiedDay = pktDay(nowMs);
    } else if (!res.ok) rec.notifiedDay = prev.notifiedDay;
    state.profiles[p.name] = rec;
  }
  state.lastRun = new Date(nowMs).toISOString();
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify(state, null, 1)}\n`);
  return state;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2);
  if (a.includes('--if-due') && !due(readHealth())) process.exit(0);
  const state = checkAll({ doRefresh: !a.includes('--no-refresh') });
  if (a.includes('--json')) console.log(JSON.stringify(state));
  else for (const [name, p] of Object.entries(state.profiles)) console.log(`nlm ${name}: ${p.ok ? 'ok' : 'FAILING'} (${p.detail}${p.refreshed ? `; ${p.refreshed}` : ''})`);
}
