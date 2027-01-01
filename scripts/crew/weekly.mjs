#!/usr/bin/env node
/**
 * One weekly yes (Feature 042, FR-08, D-2026-0124). From Saturday 09:00 to the end of Sunday (Pakistan time) the
 * Decisions page shows the plan for the coming Monday to Sunday: what already waits on the owner and may be
 * approved in one go. The owner strikes out items and approves the rest once.
 *
 * The plan is frozen when it is made: key and digest per item. An item that changed or came later is not in it.
 * After the yes, what was struck out stays on the page as a decision of its own.
 * The page records one ordinary decision per item (`owner_decisions`), with `payload.seen` (the digest the owner
 * saw) and, for what goes public, `payload.not_before` (its planned time). decisions-sync.mjs keeps such a row
 * queued until then and then runs the same command and checks as a single decision. No answer: nothing goes out.
 *
 * Never in the plan: G3 sign-off, merges, rulings, crew questions, content pack gates (decided beside their files)
 * and Facebook group posts (the owner presses Post).
 *
 *   node scripts/crew/weekly.mjs      print the plan for what waits now, with its commands; writes nothing
 */
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { commandFor } from './owner-queue.mjs';

const PKT = 5 * 36e5; const DAY = 864e5;
export const PLAN_HOUR = 9;
/** One new video a day first; a second round later in the day only when more than seven wait. */
const SLOTS = { video: [17, 20], crosspost: [18, 21] };
/** A planned time further ahead than this was not made by the plan. */
export const MAX_AHEAD = 9 * DAY;

const pkt = (t) => new Date(t + PKT);
const isoDay = (t) => pkt(t).toISOString().slice(0, 10);

/** The Monday of the week being planned, or null outside the weekend window. Pure. */
export function planWeek(now) {
  const d = pkt(now); const dow = d.getUTCDay();
  if (dow === 6) return d.getUTCHours() >= PLAN_HOUR ? isoDay(now + 2 * DAY) : null;
  return dow === 0 ? isoDay(now + DAY) : null;
}

/** How an item takes part in the plan: its action and when it happens. Null when it stays a decision of its own. Pure. */
export function planRole(item) {
  const has = (a) => (item.actions.includes(a) ? a : null);
  const role = (action, slot, when) => (action ? { action, slot, when } : null);
  switch (item.kind) {
    case 'teaser_script': return role(has('approve'), null, 'Work on the clips starts after your yes. The finished Short still comes to you before it goes public.');
    case 'short': return /^lecture:/.test(item.item_key)
      ? role(has('publish'), null, 'Goes public, with these texts, in the next lecture session after your yes.') : role(has('publish'), 'video');
    case 'studio_unit': return role(has('approve'), 'video');
    case 'crosspost': return item.item_key === 'tiktok-drafts' ? null : role(has('post'), 'crosspost');
    case 'social_post': return role(has('post'), null, 'Goes out at the next free time after your yes.');
    // Another crew's posts carry their own date. Its other items are merges and stay single decisions.
    case 'external': return /^[a-z0-9]+:post-/.test(item.item_key) ? role(has('approve'), null, 'On the date given in the item.') : null;
    default: return null;
  }
}

/** Planned time of the nth item of a lane, or null when the week is full. Pure. */
export function slotAt(week, lane, n) {
  const hour = SLOTS[lane][Math.floor(n / 7)];
  return hour === undefined ? null : new Date(Date.parse(`${week}T00:00:00Z`) - PKT + (n % 7) * DAY + hour * 36e5).toISOString();
}
export const slotText = (iso) => `${pkt(Date.parse(iso)).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })}, from ${pkt(Date.parse(iso)).toISOString().slice(11, 16)}`;

/** The plan for a week: oldest first, one line per item. Pure. */
export function makePlan(queue, week) {
  const n = { video: 0, crosspost: 0 }; const items = [];
  const since = (i) => String(i.waiting_since ?? '9');
  for (const i of [...queue].sort((a, b) => since(a).localeCompare(since(b)))) {
    const r = planRole(i); if (!r) continue;
    const not_before = r.slot ? slotAt(week, r.slot, n[r.slot]++) : null;
    if (r.slot && !not_before) continue;
    items.push({ key: i.item_key, digest: i.digest, action: r.action, not_before, when: not_before ? slotText(not_before) : r.when });
  }
  return items;
}

/**
 * The queue with `details.week` on every item the owner can still approve in the plan, and the state to keep.
 * @param {object} p
 * @param {object[]} p.queue
 * @param {object|null} p.state      weekly.json: { week, at, items }
 * @param {string[]} [p.decided]     item keys with a decision already on its way
 * @param {(week: string) => boolean} p.answered  whether the owner approved that week's plan
 */
export function applyWeek({ queue, state, now, decided = [], answered }) {
  const week = planWeek(now);
  if (!week || answered(week)) return { queue, state, open: null };
  const free = queue.filter((i) => !decided.includes(i.item_key));
  // An empty plan is made again until something waits; one with items stays as the owner first saw it.
  const next = state?.week === week && state.items.length ? state
    : { week, at: state?.week === week ? state.at : new Date(now).toISOString(), items: makePlan(free, week) };
  const plan = new Map(next.items.map((p) => [p.key, p]));
  let count = 0;
  const marked = queue.map((i) => {
    const p = plan.get(i.item_key);
    if (!p || p.digest !== i.digest || !free.includes(i) || !i.actions.includes(p.action)) return i;
    count += 1;
    return { ...i, details: { ...i.details, week: { of: week, action: p.action, when: p.when, not_before: p.not_before } } };
  });
  return { queue: marked, state: next, open: { of: week, count } };
}

/** Whether a queued decision still waits for its planned time. A time that is no time, or too far off, is refused. Pure. */
export function heldUntil(decision, now) {
  const at = decision.payload?.not_before;
  if (at === undefined || at === null) return { hold: false };
  const t = typeof at === 'string' ? Date.parse(at) : NaN;
  if (Number.isNaN(t) || t > now + MAX_AHEAD) return { hold: false, refuse: 'its planned time is not valid; decide on it again' };
  return { hold: t > now };
}

async function main() {
  const { currentQueue } = await import('./decisions-sync.mjs');
  const now = Date.now();
  let t = now; while (!planWeek(t)) t += 36e5;
  const week = planWeek(t); const queue = currentQueue(); const plan = makePlan(queue, week);
  console.log(`Plan for the week of ${week}, from what waits now (writes nothing):`);
  for (const p of plan) {
    const item = queue.find((i) => i.item_key === p.key);
    console.log(`- ${item.title}\n    ${p.when}\n    runs: ${commandFor({ action: p.action }, item)}`);
  }
  if (!plan.length) console.log('- nothing that one yes may cover is waiting');
  const rest = queue.filter((i) => !plan.some((p) => p.key === i.item_key));
  if (rest.length) console.log(`Decided on their own: ${rest.map((i) => i.item_key).join(', ')}`);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e.message); process.exitCode = 1; });
