/**
 * Per-channel stops (Feature 040, FR-007, #1094): the case study's kill switch, one per outward
 * channel. `crew stop uploads` writes control.stops.uploads; `crew start uploads` removes it.
 *
 * A stop holds every paced call on its channels (pace() throws PaceHold, so producers, the pacing
 * CLI and the crew's lane check all obey it), keeps lane jobs on those channels from launching,
 * and, for `merge`, the crew's auto-merge. `all` stops every group. Running jobs are not killed;
 * their next outward call is held. Read straight from control.json so a producer started outside
 * the crew obeys the same switch.
 */
import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

export const STOP_GROUPS = {
  uploads: ['youtube.upload', 'youtube.update'],
  publish: ['youtube.publish'],
  flow: ['gflow.video', 'gflow.image', 'gflow2.video', 'gflow2.image'],
  nlm: ['nlm.studio', 'nlm2.studio'],
  social: ['social.facebook', 'social.instagram', 'social.linkedin', 'social.tiktok', 'social.facebook-group'],
  merge: [],
};
export const STOP_NAMES = [...Object.keys(STOP_GROUPS), 'all'];

export const CONTROL_FILE = () => join(process.env.CREW_STATE_DIR || join(homedir(), '.crew', 'mega-book'), 'control.json');

/** control.stops from control.json; an unreadable file means no stops (never blocks on a parse error). */
export function readStops(file = CONTROL_FILE()) {
  try { return existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')).stops ?? {}) : {}; } catch { return {}; }
}

/** The stop group holding a pacing channel, or null. */
export function stoppedBy(channel, stops = {}) {
  for (const [g, chs] of Object.entries(STOP_GROUPS)) if (stops[g] && chs.includes(channel)) return g;
  return stops.all ? 'all' : null;
}

/** Whether a named group (e.g. 'merge', 'social') is stopped, directly or by `all`. */
export const groupStopped = (group, stops = {}) => Boolean(stops[group] || stops.all);

/** Applies `crew stop|start <group>` to control; returns the reply. */
export function applyStop(control, verb, group, { via = 'cli', at = new Date().toISOString() } = {}) {
  control.stops ??= {};
  if (verb === 'stop') {
    control.stops[group] = { at, via };
    const what = group === 'all' ? 'every outward channel' : group === 'merge' ? 'auto-merge' : `${group} (${STOP_GROUPS[group].join(', ')})`;
    return `stopped ${what}. Running jobs finish, but their next ${group === 'merge' ? 'merge' : 'call'} is held. "crew start ${group}" lifts it.`;
  }
  if (!control.stops[group]) return `${group} was not stopped. ${stopLine(control.stops) || 'Nothing is stopped.'}`;
  delete control.stops[group];
  return `started ${group}. ${stopLine(control.stops) || 'Nothing is stopped.'}`;
}

export function stopLine(stops = {}) {
  const on = Object.keys(stops).filter((g) => stops[g]);
  return on.length ? `Stopped: ${on.map((g) => `${g} (since ${String(stops[g].at).slice(0, 16)}Z)`).join(', ')}` : '';
}
