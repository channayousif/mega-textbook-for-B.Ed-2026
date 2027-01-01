#!/usr/bin/env node
/**
 * Owner Decisions sync (Feature 035): the crew side of /app/admin/decisions.
 *
 * Each run (tick.sh, after the tick, in the same key-only subshell as signoff-sync):
 *  1. builds what waits on the owner from the crew board and the ledgers (owner-queue.mjs);
 *  2. applies every queued `owner_decisions` row: refused when the item is gone or changed since
 *     the owner decided (digest), otherwise run through the owner's own command path,
 *     `crew.mjs cmd "<command>" --via web --json`, and marked applied or refused with its reply;
 *  3. pushes the fresh list to `owner_queue` (replace_owner_queue);
 *  4. pushes the state of every scheduled process for /app/admin/processes (Feature 042, processes.mjs).
 *
 * Needs SUPABASE_SERVICE_ROLE_KEY and SUPABASE_URL (or DOCUSAURUS_SUPABASE_URL); without them it
 * does nothing. Never import this file from a content gate (FR-018).
 *
 * Usage: node scripts/crew/decisions-sync.mjs [--in-tick] [--dry-run]
 *   --in-tick  tick.sh already holds tick.lock, so commands run with --locked. Without it each
 *              command waits for the lock like an openclaw command does.
 *   --dry-run  prints the queue and the command each queued decision would run; writes nothing.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { buildOwnerQueue, commandFor, externalItems, CORE_PREFIXES, SOURCE_PREFIX_RE } from './owner-queue.mjs';
import { studioKey } from './media.mjs';
import { processRows } from './processes.mjs';
import { saveWaiting } from './waiting.mjs';
import { applyWeek, heldUntil, planWeek } from './weekly.mjs';
import { loadPackage, lectureGate } from '../media/lecture/youtube-package.mjs';

const ROOT = resolve(fileURLToPath(new URL('../..', import.meta.url)));
const STATE_DIR = process.env.CREW_STATE_DIR || join(homedir(), '.crew', 'mega-book');
const SOCIAL_LEDGER = process.env.SOCIAL_LEDGER ?? join(homedir(), 'studio-media', 'social', 'updates.json');

const readJson = (f, fallback) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return fallback; } };

/** Readers over this checkout and the crew state, for buildOwnerQueue. */
export function repoReaders(root = ROOT, stateDir = STATE_DIR) {
  const teasers = readJson(join(root, 'specs/studio/teasers/media-teasers.json'), { items: [] }).items ?? [];
  const scriptFile = (id) => join(root, 'specs/studio/teasers', `${id}.json`);
  const studioDir = join(root, 'specs/studio');
  const studioLedgers = [];
  for (const c of existsSync(studioDir) ? readdirSync(studioDir, { withFileTypes: true }) : []) {
    if (!c.isDirectory() || c.name === 'teasers') continue;
    for (const f of readdirSync(join(studioDir, c.name))) {
      const m = f.match(/^media-unit-(\d+)\.json$/);
      if (!m) continue;
      const L = readJson(join(studioDir, c.name, f), null);
      if (L) studioLedgers.push({ course: (L.course ?? c.name).toUpperCase(), unit: Number(L.unit ?? m[1]), items: L.items ?? [] });
    }
  }
  const posts = readJson(SOCIAL_LEDGER, { posts: [] }).posts ?? [];
  const crossposts = Object.values(readJson(process.env.CROSSPOSTS_FILE ?? join(homedir(), 'studio-media', 'social', 'crossposts.json'), { items: {} }).items ?? {});
  const board = readJson(join(stateDir, 'board.json'), {});
  const media = readJson(join(stateDir, 'media.json'), {});
  /** Remake notes not yet done: waiting for a job, or carried by one whose work has not merged. */
  const studioAsked = (unitKey) => {
    const jobs = (board.jobs ?? []).filter((j) => j.rejects && !['merged', 'closed'].includes(j.status) && studioKey(j.course, j.unit) === unitKey);
    const all = Object.assign({}, ...jobs.map((j) => j.rejects), media.approvals?.studioRejects?.[unitKey]);
    return Object.fromEntries(Object.entries(all).map(([k, r]) => [k, r.answer ? `your answer: ${r.answer}${r.note ? ` (${r.note})` : ''}` : r.note]));
  };
  return {
    board,
    studioAsked,
    decisions: readJson(join(stateDir, 'decisions.json'), { items: [] }),
    teasers,
    teaserItem: (key) => teasers.find((i) => i.key === key),
    script: (id) => readJson(scriptFile(id), undefined),
    shaOf: (id) => (existsSync(scriptFile(id)) ? createHash('sha256').update(readFileSync(scriptFile(id))).digest('hex') : undefined),
    studioLedger: (course, unit) => studioLedgers.find((L) => L.course === course.toUpperCase() && L.unit === Number(unit)),
    studioLedgers,
    socialPost: (id) => posts.find((p) => p.id === id),
    crossposts,
    lectures: waitingLectures(root, media.approvals),
  };
}

/**
 * Uploaded lectures that are not public and have no yes for their present texts (Feature 041, FR-14). One that is
 * not ready, or that the owner sent back and nobody changed since, is left out.
 */
export function waitingLectures(root, approvals, load = loadPackage) {
  const dir = join(root, 'specs/studio/lectures');
  return (existsSync(dir) ? readdirSync(dir) : []).flatMap((k) => {
    const yt = readJson(join(dir, k, 'youtube.json'), null);
    if (!yt?.youtube_id || yt.published_at || !yt.upload_key) return [];
    try {
      const pkg = load(yt.upload_key);
      if (pkg.problems.length || approvals?.lectureRejects?.[yt.upload_key]?.sha256 === pkg.digest) return [];
      return lectureGate(approvals, yt.upload_key, { digest: pkg.digest, youtube_id: yt.youtube_id }).ok ? [] : [{ ...pkg, key: yt.upload_key }];
    } catch { return []; } // no script or files here: the lecture session names the fault, not this list
  });
}

/** An external source's child process sees no keys, tokens or secrets from the sync's environment. */
export function scrubbedEnv(env = process.env) {
  return Object.fromEntries(Object.entries(env).filter(([k]) => !/SUPABASE|KEY|TOKEN|SECRET|PASSWORD|CREDENTIAL/i.test(k)));
}

/** decisions-sources.json: [{ prefix, queue: [argv], apply: [argv] }], kept on the host, never in Git. */
export function readSources(stateDir = STATE_DIR) {
  const raw = readJson(join(stateDir, 'decisions-sources.json'), []);
  const okArgv = (a) => Array.isArray(a) && a.length > 0 && a.every((x) => typeof x === 'string' && x);
  return (Array.isArray(raw) ? raw : []).filter((s) => SOURCE_PREFIX_RE.test(s?.prefix ?? '') && !CORE_PREFIXES.includes(s.prefix) && okArgv(s.queue) && okArgv(s.apply));
}

/**
 * The items of every external source. A source that fails keeps its last good list (marked out of
 * date) instead of its items vanishing from the page; the last good list lives beside the crew state.
 * @param {object[]} sources
 * @param {{ stateDir?: string, run?: (argv: string[]) => string }} [o]
 */
export function readExternal(sources, { stateDir = STATE_DIR, run = runSource } = {}) {
  const items = [];
  const problems = [];
  for (const s of sources) {
    const cache = join(stateDir, `decisions-external-${s.prefix}.json`);
    try {
      const raw = JSON.parse(run(s.queue));
      const got = externalItems(s.prefix, raw);
      writeFileSync(cache, JSON.stringify(raw));
      items.push(...got);
    } catch (e) {
      problems.push(`${s.prefix}: ${e.message}`);
      const last = readJson(cache, null);
      if (last) { try { items.push(...externalItems(s.prefix, last, { stale: true })); } catch { /* an unreadable cache shows nothing */ } }
    }
  }
  return { items, problems };
}

function runSource(argv, extra = [], timeout = 30_000) {
  const r = spawnSync(argv[0], [...argv.slice(1), ...extra], { encoding: 'utf8', timeout, env: scrubbedEnv(), maxBuffer: 4 * 1024 * 1024 });
  if (r.status !== 0) throw new Error((r.stderr || r.stdout || `exit ${r.status}`).trim().slice(-300));
  return r.stdout;
}

/** Apply a decision through its source's own command: `<apply...> <action> <item_key> <note>`, one `{ok, reply}` line back. */
export function applyExternal(source, decision, run = runSource) {
  try {
    const out = run(source.apply, [decision.action, decision.item_key, String(decision.note ?? '')], 120_000);
    const line = out.trim().split('\n').reverse().find((l) => l.startsWith('{'));
    return JSON.parse(line);
  } catch (e) { return { ok: false, reply: String(e.message).slice(0, 600) }; }
}

/**
 * What to do with one queued decision against the current queue: refuse it, run a command, or keep it until the
 * time the weekly plan gave it. An item that changes before then is refused at once, so the owner sees it again.
 * @returns {{ refuse: string } | { command: string } | { hold: string }}
 */
export function planDecision(decision, queue, now = Date.now()) {
  const item = queue.find((i) => i.item_key === decision.item_key);
  const held = heldUntil(decision, now);
  if (held.refuse) return { refuse: held.refuse };
  const seen = decision.payload?.seen;
  if (seen && seen !== decision.digest) return { refuse: 'it changed while the plan was open; look at it again and decide on the current version' };
  if (held.hold && (!item || item.digest === decision.digest)) return { hold: decision.payload.not_before };
  if (!item) return { refuse: 'no longer waiting on you: it was decided elsewhere or has moved on' };
  if (item.digest !== decision.digest) return { refuse: 'it changed after you decided; look at it again and decide on the current version' };
  try { return { command: commandFor(decision, item) }; } catch (e) { return { refuse: e.message }; }
}

/**
 * True for a decision that CI's access tests made (tests/rls/owner-decisions.test.mjs). They run against this
 * same database, and marking one of their rows first made that test fail (2026-12-24). No real course code
 * starts with "zz".
 */
export const isTestDecision = (d) => /^[a-z-]+:zz(rls|e2e)-/.test(d.item_key);

/** The queue without items whose current version (same digest) already has an applied decision. */
export function dropDecided(queue, applied) {
  const seen = new Set(applied.map((d) => `${d.item_key}\n${d.digest}`));
  return queue.filter((i) => !seen.has(`${i.item_key}\n${i.digest}`));
}

/** Run one owner command through crew.mjs and read its { ok, reply } line. */
function runCommand(command, inTick) {
  const args = [join(ROOT, 'scripts/crew/crew.mjs'), 'cmd', command, '--via', 'web', '--json'];
  if (inTick) args.push('--locked');
  // The crew command never needs the service key: keep it out of the child's environment.
  const { SUPABASE_SERVICE_ROLE_KEY: _k, ...env } = process.env;
  const r = spawnSync(process.execPath, args, { cwd: ROOT, encoding: 'utf8', timeout: 180_000, env });
  const line = (r.stdout || '').trim().split('\n').reverse().find((l) => l.startsWith('{'));
  try { return JSON.parse(line); } catch { return { ok: false, reply: (r.stdout || r.stderr || 'the crew did not answer').trim().slice(-600) }; }
}

/**
 * Run a planned command: an external item goes to its source's own apply command, anything else to the
 * crew's command path (a remake of several items is one command per item).
 * @returns {{ status: 'applied'|'refused', result: string, changed: boolean }}
 */
export function runPlan(command, decision, sources, inTick, { crew = runCommand, external = applyExternal } = {}) {
  let replies;
  if (command.startsWith('external ')) {
    const source = sources.find((s) => decision.item_key.startsWith(`${s.prefix}:`));
    if (!source) return { status: 'refused', result: 'its source is not configured on this host', changed: false };
    replies = [external(source, decision)];
  } else replies = command.split('\n').map((c) => crew(c, inTick));
  return { status: replies.every((r) => r.ok) ? 'applied' : 'refused', result: replies.map((r) => r.reply).join('; '), changed: replies.some((r) => r.ok) };
}

/** What waits on the owner now, from this checkout, the crew state and the other sources. */
export function currentQueue(sources = readSources()) {
  const ext = readExternal(sources);
  for (const p of ext.problems) process.stderr.write(`decisions-sync: source ${p}\n`);
  return buildOwnerQueue({ ...repoReaders(), external: ext.items });
}

const WEEK_FILE = () => join(STATE_DIR, 'weekly.json');

async function main() {
  const DRY = process.argv.includes('--dry-run');
  const IN_TICK = process.argv.includes('--in-tick');
  const url = process.env.SUPABASE_URL || process.env.DOCUSAURUS_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!DRY && (!url || !key)) { process.stdout.write('decisions-sync: no service key on this host, skipped\n'); return; }

  const sources = readSources();
  const build = () => currentQueue(sources);
  let queue = build();
  let db = null;
  let queued = [];
  if (url && key) {
    const { createClient } = await import('@supabase/supabase-js');
    db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await db.from('owner_decisions').select('*').eq('status', 'queued').order('decided_at');
    if (error) throw new Error(error.message);
    queued = data.filter((d) => !isTestDecision(d));
  }

  let changed = false;
  const planned = {};
  for (const d of queued) {
    const plan = planDecision(d, queue);
    if (plan.hold) { planned[d.item_key] = plan.hold; if (DRY) process.stdout.write(`[dry-run] ${d.item_key} ${d.action}: planned for ${plan.hold}\n`); continue; }
    let status = 'refused';
    let result = plan.refuse;
    if (plan.command) {
      if (DRY) { process.stdout.write(`[dry-run] ${d.item_key} ${d.action}: would run "${plan.command}"\n`); continue; }
      const r = runPlan(plan.command, d, sources, IN_TICK);
      status = r.status; result = r.result;
      changed ||= r.changed;
    } else if (DRY) { process.stdout.write(`[dry-run] ${d.item_key} ${d.action}: would refuse: ${plan.refuse}\n`); continue; }
    const { error } = await db.rpc('mark_owner_decision', { p_id: d.id, p_status: status, p_result: result, p_command: plan.command ?? null });
    if (error) process.stderr.write(`decisions-sync: could not mark ${d.id}: ${error.message}\n`);
    else process.stdout.write(`decisions-sync: ${d.item_key} ${d.action} ${status}: ${result}\n`);
  }

  // An applied decision changes the crew state (media.json, decisions.json), but the board-derived
  // lists (scripts, spot-check, watch) only refresh at the next plan. Until then, leave out an item
  // whose current version was decided on the page in the last two hours.
  if (changed) queue = build();
  if (db) {
    const since = new Date(Date.now() - 2 * 36e5).toISOString();
    const { data: done } = await db.from('owner_decisions').select('item_key,digest').eq('status', 'applied').gte('synced_at', since);
    queue = dropDecided(queue, done ?? []);
  }
  // The weekly plan (weekly.mjs). A fault in it never holds up the list itself.
  let week = null;
  try {
    let answer = false;
    const of = planWeek(Date.now());
    if (of && db) {
      const { data, error } = await db.from('owner_decisions').select('id').eq('payload->>week', of).neq('status', 'withdrawn').limit(1);
      if (error) throw new Error(error.message);
      answer = data.length > 0;
    }
    const state = readJson(WEEK_FILE(), null);
    const r = applyWeek({ queue, state, now: Date.now(), decided: Object.keys(planned), answered: () => answer });
    queue = r.queue; week = r.open;
    if (!DRY && r.state !== state) writeFileSync(WEEK_FILE(), `${JSON.stringify(r.state, null, 1)}\n`);
  } catch (e) { process.stderr.write(`decisions-sync: weekly plan not made: ${e.message}\n`); }
  if (DRY) {
    for (const i of queue) process.stdout.write(`- ${i.item_key} [${i.actions.join('/') || 'info'}] ${i.title}\n`);
    process.stdout.write(`[dry-run] ${queue.length} item(s); nothing written\n`);
    return;
  }
  // The same list for `crew status` and the daily message (waiting.mjs), saved even when the database is down.
  saveWaiting(queue, { planned, week });
  const { error } = await db.rpc('replace_owner_queue', { p_items: queue, p_snapshot_at: new Date().toISOString() });
  if (error) throw new Error(`replace_owner_queue: ${error.message}`);
  // The Processes page is a report: a fault in it never holds up a decision.
  try {
    const { error: e } = await db.rpc('replace_process_status', { p_rows: processRows({ queue: queue.filter((i) => !planned[i.item_key]) }), p_snapshot_at: new Date().toISOString() });
    if (e) throw new Error(e.message);
  } catch (e) { process.stderr.write(`decisions-sync: processes not updated: ${e.message}\n`); }
  process.stdout.write(`decisions-sync: ${queue.length} item(s) waiting on the owner\n`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => { process.stderr.write(`decisions-sync: ${e.message}\n`); process.exit(1); });
}
