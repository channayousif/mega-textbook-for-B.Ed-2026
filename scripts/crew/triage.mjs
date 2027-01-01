/**
 * The daily look at red and blocked work (Feature 042, FR-10, D-2026-0125). Once a day from 10:00 PKT one worker
 * gets one item: a job that gave up (`gate_red`) or a Short whose `blocked` note is not an owner ruling, the oldest
 * first. It ends with exactly one result:
 *
 *   CREW-TRIAGE: fix                                 commits with a test; the PR takes the maintenance path
 *                                                    (another family reviews, CI, the owner's word for scripts/)
 *   CREW-TRIAGE: retry <why>                         the cause is gone; the crew requeues the job, once
 *   CREW-TRIAGE: ask <question> | <option> | <option>  only the owner can settle it
 *
 * It never approves, publishes or unblocks by itself, and its own failures are not looked at. Mostly pure functions;
 * crew.mjs does the git work and keeps the board.
 */
import { ACTIVE } from './state.mjs';
import { fence } from './brief.mjs';
import { RULING_RE } from './owner-queue.mjs';

const DAY = 864e5; const PKT = 5 * 36e5;
export const DUE_HOUR = 10;
export const LOOK_AGAIN_DAYS = 7;
/** Still moving. ACTIVE also counts `gate_red`, and a fix or a look that gave up must not hold its item for good. */
const moving = (j) => j.status !== 'gate_red' && ACTIVE.includes(j.status);
const pktDay = (t) => new Date(t + PKT).toISOString().slice(0, 10);

/** The Pakistan day whose look is due, or null. Pure. */
export function triageDue(lastDay, nowMs) {
  const day = pktDay(nowMs);
  return new Date(nowMs + PKT).getUTCHours() >= DUE_HOUR && lastDay !== day ? day : null;
}

const since = (history) => { const h = history?.at(-1); return Date.parse(typeof h === 'string' ? h.slice(0, 24) : h?.at ?? '') || 0; };

/** The one item to look at, or null: { key, kind: 'job'|'short', at, job|item }. Pure. */
export function pickItem({ board, teasers = [], decisions = [], nowMs }) {
  const looks = board.triage?.looks ?? {};
  const free = (key) => {
    const mine = decisions.filter((d) => d.job === key);
    if (mine.some((d) => d.status === 'open')) return false;
    if (board.jobs.some((j) => (j.parent === key || j.target === key) && moving(j))) return false;
    const last = Date.parse(looks[key] ?? '') || 0;
    return nowMs - last >= LOOK_AGAIN_DAYS * DAY || mine.some((d) => Date.parse(d.answeredAt ?? '') > last); // an answer brings it back at once
  };
  const jobs = board.jobs.filter((j) => j.status === 'gate_red' && j.stage !== 'triage' && !j.parent).map((job) => ({ key: job.id, kind: 'job', at: since(job.history), job }));
  const shorts = teasers.filter((i) => i.blocked && i.state !== 'public' && !RULING_RE.test(i.blocked)).map((item) => ({ key: item.key, kind: 'short', at: since(item.history), item }));
  return [...jobs, ...shorts].filter((x) => free(x.key)).sort((a, b) => a.at - b.at)[0] ?? null;
}

/** What the worker is told. Everything that was read from a log, a note or an answer is fenced as evidence. Pure. */
export function triageTask(x, { log = '', decisions = [] } = {}) {
  const what = x.kind === 'job' ? `the crew job \`${x.key}\` (stage ${x.job.stage}, ${x.job.course} Unit ${x.job.unit}), which gave up after three tries` : `the Short \`${x.key}\`, which is blocked in \`specs/studio/teasers/media-teasers.json\``;
  const notes = x.kind === 'job' ? [`last failure: ${x.job.feedback ?? '(none recorded)'}`, ...(x.job.history ?? []).slice(-8)] : [`blocked: ${x.item.blocked}`];
  const answers = decisions.filter((d) => d.job === x.key && d.status === 'answered').map((d) => `${d.id} "${d.question}" -> ${d.answer}${d.note ? ` (${d.note})` : ''}`);
  return `Find out why this stopped: ${what}. Look for the cause in the code and the records, not only at the message. Then do exactly one of these and end with its line:

- \`CREW-TRIAGE: fix\` - the cause is in our scripts or this item's own ledger: make the smallest fix, with a test, and commit it.
- \`CREW-TRIAGE: retry <why>\` - only for a crew job, and only when you can show that the cause is gone (an expired sign-in that works again, a fix that has merged). Change nothing.
- \`CREW-TRIAGE: ask <question> | <option> | <option>\` - only the owner can settle it. One clear question in plain English with two to four short options in lower case, joined by hyphens. Change nothing.

Never approve, publish, upload or generate anything, never spend credits, and never remove a block that waits for the owner.

${fence('what stopped', notes.join('\n'))}
${answers.length ? `\n${fence('answers the owner has given about it', answers.join('\n'))}\n` : ''}${log ? `\n${fence('end of its last log', log.slice(-5000))}\n` : ''}`;
}

/** The worker's result: { result, why?, question?, options? }, or null when there is no valid one. Pure. */
export function parseTriage(text) {
  const line = [...String(text ?? '').matchAll(/^[\s`*]*CREW-TRIAGE:\s*(.+?)[\s`*]*$/gm)].at(-1)?.[1];
  if (!line) return null;
  if (/^fix\b/i.test(line)) return { result: 'fix' };
  const retry = /^retry\s+(.{5,})$/i.exec(line); if (retry) return { result: 'retry', why: retry[1].slice(0, 300) };
  const ask = /^ask\s+(.+)$/i.exec(line); if (!ask) return null;
  const [question, ...options] = ask[1].split('|').map((s) => s.trim());
  const short = options.map((o) => o.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')).filter(Boolean);
  return question.length >= 15 && short.length >= 2 && short.length <= 4 && new Set(short).size === short.length ? { result: 'ask', question: question.slice(0, 600), options: short } : null;
}

/** Why a result cannot be accepted for this item, or null. Pure. */
export function refuseResult(t, target) {
  if (!t) return 'the look ended without a valid `CREW-TRIAGE: fix`, `CREW-TRIAGE: retry <why>` or `CREW-TRIAGE: ask <question> | <option> | <option>` line';
  if (t.result === 'retry' && !target) return 'retry is only for a crew job; fix the cause or ask the owner';
  if (t.result === 'retry' && target.triageRetried) return 'this job was already retried once after a look; fix the cause or ask the owner';
  return null;
}

/**
 * Why this change to the Shorts ledger is not allowed, or null. The ledger holds the owner's approvals and extra
 * takes, so a look may only lift this item's `blocked` note and add to its history. Pure.
 */
export function ledgerRefusal(beforeText, afterText, key) {
  if (beforeText === afterText) return null;
  const rows = (t) => { const d = JSON.parse(t); return [JSON.stringify({ ...d, items: null }), new Map(d.items.map((i) => [i.key, i]))]; };
  let a; let b; try { a = rows(beforeText); b = rows(afterText); } catch { return 'the Shorts ledger is not valid JSON'; }
  const bare = ({ blocked, history, ...rest }) => JSON.stringify(rest);
  const same = a[0] === b[0] && a[1].size === b[1].size && [...a[1]].every(([k, i]) => {
    const n = b[1].get(k); if (!n) return false;
    if (k !== key) return JSON.stringify(i) === JSON.stringify(n);
    const old = i.history ?? [];
    return bare(i) === bare(n) && JSON.stringify((n.history ?? []).slice(0, old.length)) === JSON.stringify(old);
  });
  return same ? null : `in the Shorts ledger a daily look may change only the \`blocked\` note of ${key} and add to its history; approvals, takes, states and other items stay as they are`;
}

/** Queue today's look. Returns the job or null. */
export function queueTriage(board, { teasers, decisions, nowMs = Date.now(), readLog = () => '' }) {
  board.triage ||= {};
  const day = triageDue(board.triage.lastDay, nowMs); if (!day) return null;
  if (board.jobs.some((j) => j.stage === 'triage' && ['queued', 'running'].includes(j.status))) return null;
  board.triage.lastDay = day;
  const x = pickItem({ board, teasers, decisions, nowMs }); if (!x) return null;
  const at = new Date(nowMs).toISOString();
  board.triage.looks = { ...board.triage.looks, [x.key]: at };
  const ledger = x.kind === 'short' ? ', and `specs/studio/teasers/media-teasers.json` (this item only)' : '';
  const job = { id: `triage-${day}`, course: 'TRIAGE', unit: Math.floor((nowMs + PKT) / DAY), stage: 'triage', status: 'queued', attempts: 0, tried: [], target: x.key, targetKind: x.kind, createdAt: at,
    scope: `\`scripts/\`, \`tests/\` and \`.claude/skills/\`${ledger}. Never the gate list, approval or publishing code, content, review evidence or \`supabase/\`: a change there is a question for the owner.`,
    task: triageTask(x, { log: x.kind === 'job' ? readLog(x.job) : '', decisions }) };
  board.jobs.push(job);
  return job;
}

/** Carry out a retry or a question, once. `ask(question, options, { job })` returns the question's id. */
export function applyTriage(board, j, { ask, at = new Date().toISOString() }) {
  const t = j.triage; if (!t || t.applied || t.result === 'fix') return null;
  t.applied = at;
  if (t.result === 'ask') return `🔎 ${j.target}: the daily look needs you (${ask(t.question, t.options, { job: j.target })})`;
  const target = board.jobs.find((x) => x.id === j.target);
  if (target?.status !== 'gate_red') return `🔎 ${j.target}: no longer red, nothing to retry`;
  Object.assign(target, { status: 'queued', attempts: 0, launchErrors: 0, triageRetried: at }); delete target.avoid;
  target.history = [...(target.history || []), `${at} requeued once after the daily look: ${t.why}`].slice(-30);
  return `🔎 ${j.target}: requeued after the daily look (${t.why})`;
}
