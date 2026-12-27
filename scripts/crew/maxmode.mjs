/**
 * Crew max mode (owner request, 2026-12-27). A timed switch the owner turns on with
 * `crew max on [duration] [waive <family,...>]`. While it is on the crew:
 *   - runs one more text job in parallel,
 *   - lets any healthy full worker take a text stage after its chain is exhausted,
 *   - waives the named model families in the reviewer-independence rule (advisory review only; the
 *     human G3/G5 sign-off of ADR-0019 is unchanged),
 *   - uses the per-stage claude_crew models without the global model override.
 * Every extra is tied to host resources: the parallel bonus needs memory and disk headroom above the
 * normal launch floors, and the floors themselves still stop launches. Nothing here can stall the crew:
 * below the headroom the crew behaves exactly as it does with max mode off. Default 1 hour, at most 12.
 */

export const DEFAULT_MS = 60 * 60e3;
export const MIN_MS = 5 * 60e3;
export const MAX_MS = 12 * 60 * 60e3;
export const EXTRA_PARALLEL = 1;
/** Headroom above the normal launch floors that the extra parallel slot needs. */
export const EXTRA_MEM_MB = 2048;
export const EXTRA_DISK_MB = 8192;
export const FAMILIES = ['anthropic', 'google', 'openai', 'longcat', 'qwen', 'opencode'];

/** "30m", "2h", "90 minutes", "for 2 hours" -> ms clamped to [MIN_MS, MAX_MS]; null when unparseable. */
export function parseDuration(text) {
  const m = String(text || '').trim().toLowerCase().replace(/^for\s+/, '').match(/^(\d+(?:\.\d+)?)\s*(m|min|mins|minutes?|h|hr|hrs|hours?)$/);
  if (!m) return null;
  const ms = Number(m[1]) * (m[2].startsWith('h') ? 3600e3 : 60e3);
  return Math.min(MAX_MS, Math.max(MIN_MS, Math.round(ms)));
}

/** Parse the words after `crew max`: on [duration] [waive a,b] | off | status. */
export function parseMaxArgs(arg) {
  const words = String(arg || '').trim().split(/\s+/).filter(Boolean);
  const action = (words.shift() || 'status').toLowerCase();
  if (action === 'off' || action === 'status') return { action };
  if (action !== 'on') return { error: 'usage: crew max on [30m|2h|...] [waive <family,...>] | crew max off | crew max status' };
  let ms = DEFAULT_MS;
  const waive = [];
  const rest = words.join(' ').toLowerCase().replace(/\bfor\s+/g, '');
  const w = rest.match(/\bwaive\s+([\w, ]+)$/);
  const head = (w ? rest.slice(0, w.index) : rest).trim();
  if (head) {
    const parsed = parseDuration(head);
    if (parsed === null) return { error: `cannot read the duration "${head}"; use 30m, 2h, 90 minutes (5 minutes to 12 hours, default 1 hour)` };
    ms = parsed;
  }
  if (w) {
    for (const f of w[1].split(/[\s,]+/).filter(Boolean)) {
      if (!FAMILIES.includes(f)) return { error: `unknown family "${f}"; use ${FAMILIES.join(', ')}` };
      if (!waive.includes(f)) waive.push(f);
    }
  }
  return { action: 'on', ms, waive };
}

/** Is max mode on at `nowMs`? */
export function isOn(control, nowMs = Date.now()) {
  const m = control?.maxMode;
  return !!m && Date.parse(m.until) > nowMs;
}

export function startMax(control, { ms = DEFAULT_MS, waive = [], via = 'cli' } = {}, nowMs = Date.now()) {
  control.maxMode = { since: new Date(nowMs).toISOString(), until: new Date(nowMs + ms).toISOString(), waive, via };
  return control.maxMode;
}

export function stopMax(control) {
  const was = control.maxMode || null;
  delete control.maxMode;
  return was;
}

/** Clear an expired max mode; returns it so the caller can tell the owner, or null. */
export function expireMax(control, nowMs = Date.now()) {
  const m = control?.maxMode;
  if (!m || Date.parse(m.until) > nowMs) return null;
  delete control.maxMode;
  return m;
}

/** Text slots: the base plus one only while max mode is on and memory and disk both have the extra headroom. */
export function parallelLimit(base, control, { memMb, diskMb, minMemMb, minDiskMb }, nowMs = Date.now()) {
  if (!isOn(control, nowMs)) return base;
  const roomy = memMb >= minMemMb + EXTRA_MEM_MB && diskMb >= minDiskMb + EXTRA_DISK_MB;
  return roomy ? base + EXTRA_PARALLEL : base;
}

/** Families the owner waived for reviewer independence, only while max mode is on. */
export function waivedFamilies(control, nowMs = Date.now()) {
  return isOn(control, nowMs) ? [...(control.maxMode.waive || [])] : [];
}

/**
 * Workers that may take a text stage once its own chain has none free. The weak opencode lanes stay
 * restricted to their light stages (workers.mjs), so they are never added here.
 */
export function poolExtras(workerNames, control, nowMs = Date.now()) {
  return isOn(control, nowMs) ? workerNames.filter((n) => !/^opencode/.test(n)) : [];
}

export function describe(control, nowMs = Date.now()) {
  const m = control?.maxMode;
  if (!m || Date.parse(m.until) <= nowMs) return 'max mode: off';
  const left = Math.round((Date.parse(m.until) - nowMs) / 60e3);
  const w = (m.waive || []).length ? `; reviewer waiver: ${m.waive.join(', ')}` : '';
  return `max mode: ON for ${left >= 60 ? `${Math.floor(left / 60)}h ${left % 60}m` : `${left}m`} (until ${m.until.slice(11, 16)}Z)${w}; +${EXTRA_PARALLEL} parallel slot only with memory and disk headroom, wider worker pool, full-tier claude_crew models`;
}
