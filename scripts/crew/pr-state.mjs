/**
 * CI-fix retirement (2026-W52 M4).
 *
 * A fix job carries its parent's PR. When that PR merges or is closed while the fix is queued or
 * running, the branch is deleted, so every push is rejected with `stale info` and the job burns
 * every attempt: `maint-2026-w51-m2-cifix1` logged 20 rejections after PR #1278 merged, and
 * `batch-20261225-1117-cifix1` failed three times on merged PR #1347 (digest 2026-12-24 C1 and
 * digest 2026-12-25 C4). The helpers here decide when to retire such a job; crew.mjs does the
 * logging and worktree cleanup. A conflict job, a review job and a fix job with no PR never come
 * here, so their behaviour is unchanged.
 */

/**
 * What a fix job should do given its PR's state: keep going on OPEN, retire on MERGED or CLOSED.
 * An unknown state keeps the old behaviour.
 */
export function prStateAction(state) {
  const s = String(state || '').toUpperCase();
  if (s === 'MERGED') return 'merged';
  if (s === 'CLOSED') return 'closed';
  return 'continue';
}

/**
 * Close a fix job whose PR is merged or closed: the child becomes `closed` and its parent becomes
 * `merged` (the PR landed) or `closed` (the PR was closed without a merge). Returns the action and
 * the parent, or null when the PR is still OPEN and the job should continue. Pure: it mutates only
 * the board jobs, never the filesystem or git.
 */
export function closeFixOnClosedPr(board, fix, state) {
  const action = prStateAction(state);
  if (action === 'continue') return null;
  const parent = board.jobs.find((p) => p.id === fix.parent) || null;
  fix.status = 'closed';
  if (parent) parent.status = action;
  return { action, parent };
}
