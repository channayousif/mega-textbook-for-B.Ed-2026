/**
 * Silent stalls (Feature 040, FR-004 and FR-005). On 2026-12-10 the crew ran nothing for 8.5 hours
 * with 19 jobs queued: a false quota trip parked the only worker free for reviews, and nothing told
 * anyone. stall.mjs covers holds at the memory and disk floors; this module covers the rest:
 *
 * - idle: jobs are queued, none runs, and neither a resource hold, a pause nor a recorded lane wait
 *   (media hours, a busy ledger) explains it. Alert after IDLE_ALERT_AFTER_MIN, repeat every
 *   IDLE_REALERT_MIN, and say when work flows again.
 * - long cooling: a worker parked for more than LONG_COOLING_H hours, named in the digest with its
 *   last error, so a false trip is seen the same day.
 * - stuck: a job queued for more than STUCK_AFTER_H hours, or one that no worker can ever take
 *   (every worker in its chain is down or on its avoid list). Shown as an exception, not a wait.
 *
 * Pure functions only, so tests/crew/ can exercise them without running the dispatcher.
 */

export const IDLE_ALERT_AFTER_MIN = Number(process.env.CREW_IDLE_ALERT_AFTER_MIN || 120);
export const IDLE_REALERT_MIN = 6 * 60;
export const LONG_COOLING_H = 24;
export const STUCK_AFTER_H = 72;

/**
 * Queued jobs that nothing explains. `waits` is the launch phase's map of job id to reason (lane
 * stages that wait for media hours, a lane or a ledger); those are expected, so they do not count.
 */
export function unexplainedQueued(board, waits = {}) {
  return board.jobs.filter((j) => j.status === 'queued' && !waits[j.id]);
}

/**
 * Update `control.idle` for this tick. Returns { alert, resumed, idle } where `alert` is the line to
 * send (or null) and `resumed` is the idle record that just ended (or null).
 */
export function noteIdle(control, { board, waits = {}, nowMs = Date.now(), afterMin = IDLE_ALERT_AFTER_MIN, reAlertMin = IDLE_REALERT_MIN }) {
  const running = board.jobs.filter((j) => j.status === 'running').length;
  const stuck = unexplainedQueued(board, waits);
  const explained = control.paused || control.launchStall;
  if (running || !stuck.length || explained) {
    const was = control.idle || null;
    delete control.idle;
    return { alert: null, resumed: was?.alertedAt && running ? was : null, idle: null };
  }
  const idle = control.idle ??= { since: new Date(nowMs).toISOString() };
  idle.queued = stuck.length;
  const forMin = (nowMs - Date.parse(idle.since)) / 6e4;
  const due = forMin >= afterMin && (!idle.alertedAt || nowMs - Date.parse(idle.alertedAt) >= reAlertMin * 6e4);
  if (!due) return { alert: null, resumed: null, idle };
  idle.alertedAt = new Date(nowMs).toISOString();
  const sample = stuck.slice(0, 3).map((j) => j.id).join(', ');
  return { alert: `⚠️ nothing has run for ${hours(forMin)} with ${stuck.length} job(s) queued (${sample}${stuck.length > 3 ? ', ...' : ''}); check worker health (crew status)`, resumed: null, idle };
}

/** Workers parked longer than `h` hours from now, with their last error. */
export function longCooling(health, nowMs = Date.now(), h = LONG_COOLING_H) {
  return Object.entries(health)
    .filter(([, v]) => v?.state === 'cooling' && v.until && Date.parse(v.until) - nowMs > h * 36e5)
    .map(([w, v]) => ({ worker: w, until: v.until, why: String(v.last_error || '').replace(/\s+/g, ' ').trim().slice(0, 120) }));
}

/**
 * Queued jobs that look stuck. `chainOf(stage)` returns the stage's worker chain. A job is stuck
 * when it has waited more than `h` hours, or when every worker in its chain is down or avoided.
 */
export function stuckJobs(board, health, chainOf, nowMs = Date.now(), h = STUCK_AFTER_H) {
  const out = [];
  for (const j of board.jobs) {
    if (j.status !== 'queued') continue;
    const chain = chainOf(j.stage) || [];
    const left = chain.filter((w) => !(j.avoid || []).includes(w) && health[w]?.state !== 'down');
    const ageH = (nowMs - Date.parse(j.createdAt || nowMs)) / 36e5;
    if (chain.length && !left.length) out.push({ id: j.id, why: 'no worker left in its chain (down or avoided)' });
    else if (ageH > h) out.push({ id: j.id, why: `queued ${Math.round(ageH / 24)} day(s)` });
  }
  return out;
}

/** Digest lines for long cooling and stuck jobs; empty strings when there is nothing to say. */
export function exceptionLines(health, board, chainOf, nowMs = Date.now()) {
  const cool = longCooling(health, nowMs);
  const stuck = stuckJobs(board, health, chainOf, nowMs);
  return {
    cooling: cool.length ? `Workers parked over ${LONG_COOLING_H} h: ${cool.map((c) => `${c.worker} until ${c.until.slice(0, 16)}Z (${c.why || 'no error recorded'})`).join('; ')}` : '',
    stuck: stuck.length ? `Stuck jobs (${stuck.length}): ${stuck.slice(0, 8).map((s) => `${s.id} (${s.why})`).join(', ')}${stuck.length > 8 ? ', ...' : ''}` : '',
  };
}

function hours(min) { return min < 90 ? `${Math.round(min)} min` : `${Math.round(min / 60)} h`; }

/**
 * A worker set `down` (by the owner or the lead, e.g. a pause or a retired plan) stays down: only
 * `crew.mjs health <worker> ok` lifts it. A job that was already running on it may still finish, and
 * its success must not clear the pause (2026-12-11: the owner's pause of claude was erased twice that
 * way, and the crew launched new jobs on it).
 */
export const isPaused = (h) => h?.state === 'down';

/** Health after a job on this worker succeeded: back to ok with no strikes, unless it is paused. */
export const healthAfterSuccess = (h) => (isPaused(h) ? h : { state: 'ok', strikes: 0 });

