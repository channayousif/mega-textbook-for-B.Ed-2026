/**
 * What waits on the owner, as every surface reads it (Feature 042, FR-06): decisions-sync.mjs saves the list it
 * pushes to the Decisions page, and `crew status` and the daily message read that same file. Never import this
 * file from a content gate.
 */
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { DECISIONS_URL } from './links.mjs';

const FILE = () => join(process.env.CREW_STATE_DIR || join(homedir(), '.crew', 'mega-book'), 'owner-queue.json');
const STALE_MS = 30 * 6e4;
const day = (iso) => new Date(Date.parse(iso) + 5 * 36e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });

/** Null when no list was ever saved, which is not the same as an empty one. */
export function readWaiting(file = FILE()) { return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null; }

/** Save the list. An item without its own date gets the time it was first seen here. `planned` holds the time of each
 * item the weekly yes already covers, and `week` the plan that is open for a yes ({ of, count }). */
export function saveWaiting(queue, { file = FILE(), at = new Date().toISOString(), planned = {}, week = null } = {}) {
  let before = {};
  try { before = Object.fromEntries((readWaiting(file)?.items ?? []).map((i) => [i.item_key, i.since])); } catch { /* a broken file is replaced */ }
  const items = queue.map((i) => ({ item_key: i.item_key, kind: i.kind, title: i.title, count: Number(i.details?.count) || 1, group: i.kind === 'external' ? i.details?.group ?? null : null, since: i.waiting_since ?? before[i.item_key] ?? at, ...(i.kind === 'pack_gate' && !i.actions?.length ? { info: true } : {}), ...(planned[i.item_key] ? { planned: planned[i.item_key] } : {}) }));
  writeFileSync(`${file}.tmp`, `${JSON.stringify({ at, ...(week ? { week } : {}), items }, null, 1)}\n`, { mode: 0o600 });
  renameSync(`${file}.tmp`, file);
}

// [one, many] per kind. `studio_progress` is not here: those units are shown early and ask for nothing yet.
const NAMES = {
  teaser_script: ['script', 'scripts'], short: ['private Short', 'private Shorts'], studio_unit: ['Study Studio unit', 'Study Studio units'],
  social_post: ['social post', 'social posts'], crosspost: ['cross-post', 'cross-posts'], crew_question: ['question', 'questions'],
  pack_gate: ['content pack', 'content packs'], g3: ['G3 sign-off', 'G3 sign-offs'],
};
/** The items that ask for something, oldest first. One with a planned time has its yes already; `info` has nothing to press. Pure. */
export const asking = (w) => (w?.items ?? []).filter((i) => i.kind !== 'studio_progress' && !i.planned && !i.info).sort((a, b) => String(a.since).localeCompare(String(b.since)));

/** "2 scripts, 1 question, 76 G3 sign-offs". TikTok drafts are named apart from cross-posts. Pure. */
export function waitingCounts(w) {
  const by = new Map();
  for (const i of asking(w)) {
    const names = i.item_key === 'tiktok-drafts' ? ['TikTok draft', 'TikTok drafts'] : i.kind === 'external' ? [`${i.group ?? 'other'} item`, `${i.group ?? 'other'} items`] : NAMES[i.kind] ?? [i.kind, i.kind];
    const cur = by.get(names[1]) ?? { names, n: 0 }; cur.n += i.count; by.set(names[1], cur);
  }
  return [...by.values()].map(({ names, n }) => `${n} ${names[n === 1 ? 0 : 1]}`).join(', ');
}

/** One line for `crew status`. It never says "nothing" when the list is missing or old. Pure. */
export function waitingLine(w, now = Date.now()) {
  if (!w) return `the list has not been made yet; see ${DECISIONS_URL}`;
  const old = now - Date.parse(w.at) > STALE_MS ? ` (this list is from ${day(w.at)} and may be out of date)` : '';
  const items = asking(w);
  return items.length ? `${waitingCounts(w)}${old}. Decide: ${DECISIONS_URL}` : `nothing${old}`;
}

/** The oldest items by name, for the daily message. G3 has its own desk and count, so it is not named. Pure. */
export const oldest = (w, n = 5) => asking(w).filter((i) => i.kind !== 'g3').slice(0, n).map((i) => `${i.title} (since ${day(i.since)})`);
