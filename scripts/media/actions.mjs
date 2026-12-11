// Outward action ledger (Feature 040, FR-009, #1096): the case study's "durable action IDs".
//
// Every outward action (a YouTube upload, a switch to public, a social post) gets an ID derived
// from what it acts on, e.g. `youtube.upload:efmp-301-4:t3-en-video`. Before the call the intent
// is written; after it, the outcome. A crash between the two leaves the intent behind, and the next
// attempt sees `unknown`: it must look at the provider first (did the video appear?) and record
// what it found, never just call again. A finished action is never repeated: `begin` answers `done`
// with the earlier outcome.
//
// States: intent (called, outcome not yet known) -> done (outcome recorded) | failed (the call
// definitely did not take effect; a retry is safe).
// Do not import this file from any content gate.
import { homedir } from 'node:os';
import { join } from 'node:path';
import { load, save, withLock } from './ledger.mjs';

export const ACTIONS_FILE = () => process.env.MEGA_BOOK_ACTIONS_FILE || join(homedir(), '.cache', 'mega-book', 'actions.json');
const EMPTY = { actions: {} };

export const actionId = (kind, key) => {
  if (!/^[\w.-]+$/.test(kind) || !key || /\s/.test(key)) throw new Error(`bad action id parts: ${kind} / ${key}`);
  return `${kind}:${key}`;
};

export function get(id, file = ACTIONS_FILE()) {
  return load(file, EMPTY).actions[id] ?? null;
}

function change(file, fn) {
  return withLock(file, () => {
    const l = load(file, EMPTY);
    l.actions ??= {};
    const out = fn(l.actions);
    save(file, l);
    return out;
  });
}

/**
 * Claims an action before the outward call. Returns
 * - { state: 'new', id }: intent written; make the call, then `finish` or `abandon`;
 * - { state: 'done', id, record }: already happened; reuse record.outcome, do not call again;
 * - { state: 'unknown', id, record }: an earlier attempt never reported back; check the provider,
 *   then `resolve` before any new call.
 */
export function begin(kind, key, payload = {}, { file = ACTIONS_FILE(), nowMs = Date.now() } = {}) {
  const id = actionId(kind, key);
  return change(file, (a) => {
    const rec = a[id];
    if (rec?.state === 'done') return { state: 'done', id, record: rec };
    if (rec?.state === 'intent') return { state: 'unknown', id, record: rec };
    a[id] = { id, kind, key, state: 'intent', at: new Date(nowMs).toISOString(), attempts: (rec?.attempts ?? 0) + 1, payload };
    return { state: 'new', id };
  });
}

/** Records the outcome of a call that took effect (e.g. { youtube_id }). */
export function finish(id, outcome = {}, { file = ACTIONS_FILE(), nowMs = Date.now() } = {}) {
  return change(file, (a) => {
    if (!a[id]) throw new Error(`no action ${id}`);
    a[id] = { ...a[id], state: 'done', outcome, doneAt: new Date(nowMs).toISOString() };
    return a[id];
  });
}

/** The call definitely did not take effect (refused before anything changed); a retry is safe. */
export function abandon(id, reason, { file = ACTIONS_FILE(), nowMs = Date.now() } = {}) {
  return change(file, (a) => {
    if (!a[id]) throw new Error(`no action ${id}`);
    a[id] = { ...a[id], state: 'failed', reason: String(reason).slice(0, 300), failedAt: new Date(nowMs).toISOString() };
    return a[id];
  });
}

/** Settles an `unknown` action from what the provider shows: found -> done, not found -> failed. */
export function resolve(id, found, { file = ACTIONS_FILE(), nowMs = Date.now() } = {}) {
  return found ? finish(id, { ...found, reconciled: true }, { file, nowMs }) : abandon(id, 'not found at the provider after an unreported attempt', { file, nowMs });
}

/** Actions still in `intent` (unknown outcome), oldest first: for `crew doctor` and status lines. */
export function unresolved(file = ACTIONS_FILE()) {
  return Object.values(load(file, EMPTY).actions ?? {}).filter((r) => r.state === 'intent').sort((x, y) => x.at.localeCompare(y.at));
}
