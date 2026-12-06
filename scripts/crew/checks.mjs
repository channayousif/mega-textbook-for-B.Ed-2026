import { readFileSync } from 'node:fs';

/**
 * Pure helpers for judging a worker's result and a PR's CI (`gh pr view --json statusCheckRollup`),
 * kept apart from crew.mjs (which runs on import) so tests/crew/ can exercise them.
 */

/**
 * Did this attempt merge origin/main in, changing no work file of its own? A merge fix
 * (`stage === 'fix'`) on a branch that already carries main's values commits a merge whose diff
 * against its start is empty, so finishSuccess would read a correct fix as "only a PHR" and burn
 * an attempt. Accept it only when origin/main is now an ancestor of HEAD and was not one of
 * startHead, that is the merge itself brought main in. 2026-W48 M3; digests 2026-11-25 C5,
 * 2026-11-26 C4, 2026-11-27 C5 and 2026-11-23 C1.
 */
export function mergedMainWithoutWork({ stage, mainInHead, mainInStart }) {
  return stage === 'fix' && mainInHead && !mainInStart;
}

/**
 * The job's brief, or a one-line placeholder naming the job when the worktree lost `.crew/brief.md`.
 * A worker that deleted `.crew/` used to make writePhr throw ENOENT every tick, pinning a finished
 * job in reap (gcce-400-u07-author, 2026-11-23 C1). 2026-W48 M3.
 */
export function readBrief(path, j) {
  try {
    return readFileSync(path, 'utf8');
  } catch {
    return `(brief not available: .crew/brief.md was missing from the worktree of crew job ${j.id})`;
  }
}

/**
 * Did the job's branch gain work? `ahead` counts commits on HEAD that origin/main lacks, `made`
 * those since this attempt started (startHead). Normally both must be non-zero. A job on its own
 * fresh branch (no CI-fix parent, no salvage base) may instead carry commits from an earlier
 * attempt that died after committing (auth error, timeout): those are this job's work, and a
 * retry finding nothing left to do is a success, not a failure (efpg-401-u01-plan_illustrations
 * went red three times this way, 2026-11-19). Returns the `git diff` range holding the produced
 * files, or null when nothing was made.
 */
export function workMade({ ahead, made, startHead, parent, base }) {
  if (!ahead) return null;
  if (made && startHead) return `${startHead}..HEAD`;
  if (made || (!parent && !base)) return 'origin/main...HEAD';
  return null;
}

/** Drop checks that started before the crew's last push to the PR (pushedAt); they judge an old head. */
export function freshChecks(checks, pushedAt) {
  if (!pushedAt) return checks;
  const since = Date.parse(pushedAt) - 60e3; // runner clocks are not ours; allow a minute of skew
  return checks.filter((c) => (Date.parse(c.startedAt || c.createdAt || 0) || 0) >= since);
}
