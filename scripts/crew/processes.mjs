#!/usr/bin/env node
/**
 * The state of every scheduled process, for /app/admin/processes (Feature 042).
 *
 * ops/processes.json lists them: who starts each one, how often, where its last run is recorded and what makes it
 * late. Private ones (this repository is public) are listed the same way in ~/.crew/mega-book/processes-private.json.
 * This file only reads. decisions-sync.mjs pushes the rows; nothing here starts, stops or repairs a process.
 *
 *   node scripts/crew/processes.mjs [--json]   print the rows as the page shows them
 *
 * States, the first that fits: off, setup, failed, late, waiting, untracked (nothing records its result), ok.
 * Never import this file from a content gate.
 */
import { spawnSync } from 'node:child_process';
import { closeSync, existsSync, fstatSync, openSync, readdirSync, readFileSync, readSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { RULING_RE } from './owner-queue.mjs';

const ROOT = resolve(fileURLToPath(new URL('../..', import.meta.url)));
const STATE_DIR = process.env.CREW_STATE_DIR || join(homedir(), '.crew', 'mega-book');
export const LIST_FILE = join(ROOT, 'ops', 'processes.json');
export const PRIVATE_FILE = join(STATE_DIR, 'processes-private.json');
export const STATES = ['failed', 'late', 'setup', 'waiting', 'untracked', 'off', 'ok'];
export const READ_TYPES = ['now', 'json', 'missed', 'fault', 'flags', 'jobs', 'actions', 'log', 'newest', 'doctor', 'expiry', 'blocked'];

const HOUR = 36e5; const DAY = 24 * HOUR; const PKT = 5 * HOUR;
const readJson = (f) => JSON.parse(readFileSync(f, 'utf8'));
const at = (o, path) => path.split('.').reduce((x, k) => x?.[k], o);
const ms = (v) => { const t = typeof v === 'number' ? v : Date.parse(v ?? ''); return Number.isFinite(t) ? t : null; };
const clip = (s, n = 300) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
const day = (t) => new Date(t + PKT).toISOString().slice(0, 10);

export const pathOf = (f) => (f.startsWith('~/') ? join(homedir(), f.slice(2)) : f.startsWith('crew:') ? join(STATE_DIR, f.slice(5)) : f.startsWith('repo:') ? join(ROOT, f.slice(5)) : f);

/** The end of a file; a log here can be over 10 MB. */
function tail(file, bytes = 262144) {
  const fd = openSync(file, 'r');
  try { const { size } = fstatSync(fd); const n = Math.min(size, bytes); const b = Buffer.alloc(n); readSync(fd, b, 0, n, size - n); return b.toString('utf8'); } finally { closeSync(fd); }
}

/** Last good and last bad line of a log whose lines start with a date. `undated`: the last line counts, at the file's own time. Pure. */
export function fromLog(text, { ok, bad, undated }, mtime = null) {
  const lines = text.split('\n').filter((l) => l.trim());
  const [okRe, badRe] = [ok, bad].map((x) => (x ? new RegExp(x) : null));
  if (undated) { const l = lines.at(-1) ?? ''; const no = badRe?.test(l); return { last: no || !okRe?.test(l) ? null : mtime, bad: no ? clip(l) : null }; }
  let last = null; let fail = null;
  for (const l of lines) {
    const t = ms(l.split(/\s/, 1)[0]); if (t === null) continue;
    if (badRe?.test(l)) fail = { t, l }; else if (okRe?.test(l)) last = t;
  }
  return { last, bad: fail && fail.t >= (last ?? 0) ? clip(fail.l) : null };
}

/** Last merged job of these stages, and the ones that gave up. Pure. */
export function fromJobs(jobs, stages) {
  const mine = jobs.filter((j) => stages.includes(j.stage));
  const red = mine.filter((j) => j.status === 'gate_red').map((j) => j.id);
  const done = mine.filter((j) => j.status === 'merged').map((j) => ms((j.history?.at(-1) ?? '').slice(0, 24))).filter(Boolean);
  return { last: done.length ? Math.max(...done) : null, bad: red.length ? `Gave up after three tries: ${red.join(', ')}` : null };
}

/** When a sign-in ends. Pure. */
export function fromExpiry(o, { saved, seconds, warn_days: warn }, now) {
  const from = ms(at(o, saved)); const s = Number(at(o, seconds));
  if (from === null || !(s > 0)) throw new Error('its end date is not recorded');
  const end = from + s * 1000; const left = Math.floor((end - now) / DAY);
  return { last: from, next: end, bad: left < 0 ? `Ended on ${day(end)}. Sign in again.` : null, wait: left >= 0 && left <= warn ? `Ends on ${day(end)}, in ${left} day(s). Sign in again before then.` : null };
}

function readOne(r, { now, board, actions }) {
  if (r.type === 'now') return { last: now };
  if (r.type === 'jobs') { const f = fromJobs(board().jobs ?? [], r.stages); return r.only === 'bad' ? { bad: f.bad } : f; }
  if (r.type === 'actions') {
    const mine = Object.values(actions()).filter((a) => r.kinds.includes(a.kind)); const done = mine.map((a) => ms(a.doneAt)).filter(Boolean);
    const open = mine.filter((a) => a.state !== 'done' && a.state !== 'failed').length;
    return { last: done.length ? Math.max(...done) : null, bad: open ? `${open} sent without a known result` : null };
  }
  if (r.type === 'doctor') { const d = readJson(join(STATE_DIR, 'doctor.json')); const row = d.rows?.find((x) => x.name === r.row); return { last: ms(d.at), bad: !row ? `the daily check has no row for ${r.row}` : row.status === 'fail' ? clip(`${row.detail}. ${row.fix}`) : null }; }
  if (r.type === 'newest') {
    const dir = pathOf(r.dir); const t = existsSync(dir) ? readdirSync(dir).map((f) => statSync(join(dir, f)).mtimeMs) : [];
    return { last: t.length ? Math.max(...t) : null };
  }
  const file = pathOf(r.file);
  if (!existsSync(file)) return { last: null };
  if (r.type === 'log') return fromLog(tail(file), r, statSync(file).mtimeMs);
  const o = readJson(file);
  if (r.type === 'json') return { last: ms(at(o, r.path)) };
  if (r.type === 'missed') { const no = at(o, r.path) ?? []; return { bad: no.length ? `The last one did not reach: ${no.join(', ')}` : null }; }
  if (r.type === 'fault') return { bad: clip(at(o, r.path)) || null };
  if (r.type === 'flags') { const no = Object.entries(at(o, r.path) ?? {}).filter(([, v]) => v?.ok === false).map(([k]) => k); return { bad: no.length ? `Not signed in: ${no.join(', ')}` : null }; }
  if (r.type === 'blocked') { const b = (o.items ?? []).filter((i) => i.blocked && i.state !== 'public' && !RULING_RE.test(i.blocked)).map((i) => i.key); return { bad: b.length ? `Blocked: ${b.join(', ')}` : null }; }
  if (r.type === 'expiry') return fromExpiry(o, r, now);
  throw new Error(`unknown record type ${r.type}`);
}

/** What the records say about one process. A record that cannot be read is a fault, never silence. */
export function factOf(p, ctx) {
  const out = { last: null, next: null, bad: null, wait: null, missing: null };
  for (const q of p.requires ?? []) if (!existsSync(pathOf(q.file))) out.missing ??= q.note;
  for (const r of p.read ?? []) {
    try {
      const f = readOne(r, ctx);
      if (f.last && f.last > (out.last ?? 0)) out.last = f.last;
      out.bad ??= f.bad ?? null; out.wait ??= f.wait ?? null; out.next ??= f.next ?? null;
    } catch (e) { out.bad ??= `Its record cannot be read: ${clip(e.message, 160)}`; }
  }
  if (p.waits_file) { try { if (at(readJson(pathOf(p.waits_file.file)), p.waits_file.path)) out.wait ??= 'One is prepared and waits for you.'; } catch { /* no list yet */ } }
  return out;
}

/** The next slot of a daily or weekly process in Pakistan time, or one interval after the last run. Pure. */
export function nextRun(p, last, now) {
  if (p.every_min) return last ? Math.max(now, last + p.every_min * 6e4) : null;
  const hhmm = p.daily ?? p.weekly?.[1]; if (!hhmm) return null;
  const [h, m] = hhmm.split(':').map(Number); const d0 = Math.floor((now + PKT) / DAY) * DAY - PKT;
  for (let i = 0; i <= 7; i += 1) {
    const t = d0 + i * DAY + h * HOUR + m * 6e4;
    if (t > now && (!p.weekly || new Date(t + PKT).getUTCDay() === p.weekly[0])) return t;
  }
  return null;
}

/** How many things wait for the owner. An entry of `waits` is a queue kind or an item key's prefix. Pure. */
export const waitingFor = (p, queue) => queue.filter((i) => (p.waits ?? []).some((w) => i.kind === w || i.item_key.startsWith(`${w}:`))).reduce((n, i) => n + (Number(i.details?.count) || 1), 0);

/** One row for the page. Pure. */
export function evaluate(p, fact, { now, control = {}, queue = [] }) {
  const n = waitingFor(p, queue); const stops = control.stops ?? {};
  const off = p.switch && control[p.switch] !== 'on' ? `Switched off (crew ${p.switch} on)` : p.stop && (stops[p.stop] || stops.all) ? 'Stopped by you (crew start)' : null;
  const late = p.late_after_h && (fact.last === null || now - fact.last > p.late_after_h * HOUR);
  const [state, detail] = off ? ['off', off] : fact.missing ? ['setup', fact.missing] : fact.bad ? ['failed', fact.bad]
    : late ? ['late', fact.last === null ? 'No run is recorded.' : `Expected at least every ${p.late_after_h >= 48 ? `${Math.round(p.late_after_h / 24)} days` : `${p.late_after_h} hour(s)`}.`]
      : fact.wait || n ? ['waiting', fact.wait ?? `${n} waiting for you.`] : !p.read && !p.waits ? ['untracked', p.note ?? null] : ['ok', null];
  return {
    id: p.id, name_en: p.name.en, name_ur: p.name.ur, grp: p.group, starts: p.starts, schedule_en: p.schedule.en, schedule_ur: p.schedule.ur, state, detail,
    waiting: n, last_run: fact.last ? new Date(fact.last).toISOString() : null, next_run: ((t) => (t ? new Date(t).toISOString() : null))(off ? null : fact.next ?? nextRun(p, fact.last, now)), page: p.page ?? null,
  };
}

/** Crontab lines that no process claims: work that would otherwise stay invisible. Pure. */
export function unlistedCron(crontab, list) {
  const claimed = list.flatMap((p) => p.cron ?? []);
  return crontab.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#') && !/^\w+=/.test(l) && !claimed.some((c) => l.includes(c)))
    .map((l) => { const s = l.match(/[\w./$~-]+\.(?:sh|mjs|js|py)\b/g)?.at(-1); return s ? basename(s) : clip(l.split(/\s+/)[5], 40); });
}

export function loadList({ file = LIST_FILE, extra = PRIVATE_FILE } = {}) {
  const { groups, processes } = readJson(file);
  return { groups, processes: existsSync(extra) ? [...processes, ...readJson(extra)] : processes };
}

/** Every row. `queue` is what waits on the owner (owner-queue.mjs). */
export function processRows({ queue = [], now = Date.now(), list = null, crontab = null } = {}) {
  const once = (fn) => { let v; return () => (v ??= fn()); };
  const ctx = { now, board: once(() => readJson(join(STATE_DIR, 'board.json'))), actions: once(() => { const a = readJson(join(homedir(), '.cache', 'mega-book', 'actions.json')); return a.actions ?? a; }) };
  const control = existsSync(join(STATE_DIR, 'control.json')) ? readJson(join(STATE_DIR, 'control.json')) : {};
  const processes = list ?? loadList().processes;
  const rows = processes.map((p) => evaluate(p, factOf(p, ctx), { now, control, queue }));
  const lines = crontab ?? (spawnSync('crontab', ['-l'], { encoding: 'utf8' }).stdout || '');
  const seen = new Set();
  for (const name of unlistedCron(lines, processes)) {
    if (seen.has(name)) continue; seen.add(name);
    rows.push({ id: `unlisted-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`.slice(0, 60), name_en: name, name_ur: name, grp: 'other', starts: 'auto', schedule_en: 'In the crontab', schedule_ur: 'کرون ٹیب میں', state: 'failed', detail: 'This scheduled job is not in the list of processes, so nobody checks it.', waiting: 0, last_run: null, next_run: null, page: null });
  }
  return rows.map((r, position) => ({ ...r, position }));
}

// Not awaited at the top level: decisions-sync.mjs imports this file, so a top-level wait would never end.
async function main() {
  const { repoReaders, readSources, readExternal } = await import('./decisions-sync.mjs');
  const { buildOwnerQueue } = await import('./owner-queue.mjs');
  const rows = processRows({ queue: buildOwnerQueue({ ...repoReaders(), external: readExternal(readSources()).items }) });
  if (process.argv.includes('--json')) { console.log(JSON.stringify(rows, null, 1)); return; }
  for (const r of [...rows].sort((a, b) => STATES.indexOf(a.state) - STATES.indexOf(b.state))) console.log(`${r.state.padEnd(8)} ${r.name_en.padEnd(52)} last ${(r.last_run ?? '-').slice(0, 16).padEnd(17)} next ${(r.next_run ?? '-').slice(0, 16).padEnd(17)} ${r.detail ?? ''}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e.message); process.exitCode = 1; });
