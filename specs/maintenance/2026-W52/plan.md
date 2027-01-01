# Maintenance plan, 2026-W52

One approach per goal in `spec.md`. M1 to M5 touch `scripts/` or `ops/` (protected), so those PRs
go to the owner. D1 edits only the registry and may merge on green CI and a passing review.

**Bound inputs, checked.** Every task file was checked against the closure `REVIEW_ENTRY_SCRIPTS`
walks from `scripts/lib/review-evidence.mjs:22-24` (seven entry scripts and their local imports) and
against the other `manifestRoots`. None of `scripts/crew/crew.mjs`, `scripts/crew/workers.mjs`,
`scripts/crew/intel.mjs`, `scripts/media/nlm-health.mjs`, `specs/intelligence/registry.md`,
`ops/crew/README.md` or a test under `tests/crew/` is bound. The standards batch of 2026-12-24
already updated `scripts/check-no-answer-keys.mjs` and `scripts/lib/review-evidence.mjs` with the
new standard (D-2026-0120), so no task here needs the next standard change. No task edits
`.claude/skills/review-unit/`, `.claude/agents/g3-reviewer.md` or `g5-reviewer.md`.

**Registry ownership.** Only D1 edits `specs/intelligence/registry.md`, with the IDs fixed in
`intelligence.md` (I-0062 to I-0066). No other task writes a registry row.

**Shared files.** M3 and M4 both change `scripts/crew/crew.mjs`, in separate functions
(`dropWaitingWorktrees`; `launchQueued` and `finishSuccess`). M5 changes `scripts/crew/crew.mjs`
(`reapOne`) and `scripts/media/nlm-health.mjs`. M1 and M2 touch files no other task touches. Each
task starts from main once the earlier merge lands; the worktree jobs must not share a branch.

## G1: the registry matches what shipped (D1, risk low)

- Set I-0056 to `adopted`, slot `2026-12-25-00` (standards batch merged 2026-12-24 23:19).
- Set I-0057 to `adopted`, slot `2026-12-22-00` (#1260 merged 2026-12-21 23:58); I-0058, I-0059
  and I-0061 to `adopted`, slot `2026-12-24-00` (#1278, #1282 and #1284 merged 2026-12-23);
  I-0060 to `adopted`, slot `2026-12-24-12` (#1285 merged 2026-12-24 11:14).
- Add I-0062 to I-0066 as `proposed`, in the form `intelligence.md` fixes.
- Must not break: `parseRegistry` and the digest's effect measurement read `id`, `signature` and
  `adopted`; keep those cells well formed, change no other row, and keep the signatures exactly as
  `crew intel status` prints them.

## G2: a live model on the opencode lane (M1, risk low)

- Change `OPENCODE_SUBQ_MODEL` (`scripts/crew/workers.mjs:191`) from the retired
  `opencode/subq-savant-1.4-free` to `opencode/hy4-flash-free`, which is already in
  `OPENCODE_ALLOWED` with its terms checked on 2026-12-22. Drop the retired id from
  `OPENCODE_ALLOWED` so a stale env override cannot reintroduce it.
- Add `ProviderModelNotFoundError` and `Model not found:` to `PROVIDER_RE` (`:307`), so
  `limitHit` (`:325`) returns `provider: true`, the attempt is refunded and the worker cools as for
  any other provider refusal.
- Tests: import `limitHit` with a fixture tail carrying `ProviderModelNotFoundError` and one
  carrying `Model not found:`; a run that exited 0 with its own `CREW-SUMMARY` and quotes either
  phrase must still not count as a limit (the 2026-12-10 rule); `OPENCODE_SUBQ_MODEL` must be in
  `OPENCODE_ALLOWED`, differ from `OPENCODE_MODEL`, and the command shape must be unchanged.
- Must not break: `CREW_OPENCODE_SUBQ_MODEL` and `CREW_OPENCODE_MODEL` overrides, `QUOTA_RE`
  precedence, the stage chains in `worker-chains.test.mjs` and `social-stage.test.mjs`, and the
  opencode stages list.

## G3: the harvest keeps the newest label forms (M2, risk low)

- Extend `FINDING_LABEL` (`scripts/crew/intel.mjs:141`) so it strips `N1`/`N08`, a numbered label
  with a parenthetical and a following category (`F04 (carried, now confirmed against the
  originals) sources:`), and `(?:LATEST|PREVIOUS) REPORT \([0-9a-f]+\),\s+[A-Z ]+` before the
  clause. Keep the existing `findingClause` split and the 8-character floor unchanged.
- Tests: each form above keeps the clause that names the defect; the existing
  `F02 sources:`, `Previous finding 1:`, `Assessment:` and `Carry-forward prior finding 1:` cases
  keep their expected values; the review-signal count for the GPKS-402 U2 and U6 reports matches the
  number of distinct findings.
- Must not break: labels that already work, `reviewSignals`, `foldSignals` and the registry
  signature format.

## G4: dead worktrees go back to the host (M3, risk medium)

- Add `gate_red` and `merged` to the statuses `dropWaitingWorktrees`
  (`scripts/crew/crew.mjs:1400-1419`) considers. Keep every existing guard: inside `WT_DIR`, not a
  running job's folder, not shared with a non-terminal job (a `gate_red` child counts as
  non-terminal, so a parent keeps its folder while a fix is queued), no uncommitted or untracked
  file, and no commit ahead of `origin/main` unless the job is `closed`. A merged child whose
  `cleanup` skipped it is therefore eligible once its branch is on `origin/main`.
- Medium, because it deletes folders. Branches are kept by `git worktree remove`, and
  `prepareWorktree` rebuilds from `origin/<branch>` or `origin/main` at the next launch, so a later
  retry loses no pushed work. The dry run only prints.
- Tests in `tests/crew/worktrees.test.mjs`: a merged child and a clean `gate_red` folder with no
  commit ahead are removed; a `gate_red` folder with a commit ahead is kept; a dirty folder, a
  running job's folder, a folder shared with a queued fix, and a folder outside `WT_DIR` are kept;
  the dry run removes nothing.
- Must not break: `ready`/`batched` force removal, the `closed`/`queued`/`blocked` rules, the
  memory and disk floors, and `cleanup`.

## G5: a fix job stops when its PR is gone (M4, risk medium)

- Add a pure helper in `scripts/crew/crew.mjs` that maps a PR state to
  `continue`, `merged` or `closed` (only `OPEN` continues). Before `launch` accepts a fix job whose
  `j.pr` is set, read `gh pr view <pr> --json state`; when it is `MERGED` or `CLOSED`, mark the
  child `closed` with a log line, mark the parent `merged` or `closed` (and `cleanup` it), and
  launch nothing. Do the same after a failed push: if the PR is no longer open, close both jobs
  instead of retrying. Do not queue another fix.
- Medium, because it changes job lifecycle. Keep the five-fix ceiling, the systemic hold, conflict
  jobs, review jobs and every job with no `pr` exactly as they are. A fix for an open PR still
  runs.
- Tests in a new `tests/crew/cifix.test.mjs`: the helper's three states; a launch-level test with a
  stubbed `sh` that shows a merged PR closes the child and parent and calls no launch; an open PR
  still launches; a closed-without-merge PR does not mark the parent merged.
- Must not break: `queueCiFixes`, `managePrs`, `landed`, the review queue and the batch path.

## G6: an expired login holds the lane (M5, risk medium)

- Export a pure auth-failure test from `scripts/media/nlm-health.mjs` (or a small helper it
  imports) that matches `nlm` authentication and expiry text but rejects a run that exited 0 with
  its own `CREW-SUMMARY`.
- In `reapOne` (`scripts/crew/crew.mjs:1314`), when a `studio_media`, `pack` or `teaser_clips` job
  on a notebook lane ends with that text, write `{ ok: false, detail: 'login expired', at }` for the
  job's profile to `NLM_HEALTH_FILE`, refund the attempt and leave the job queued (the existing
  `mediaHoldRequeue` path), so `laneHealthy` keeps every other job off that lane until the next
  passing health check. Do not write health for a text job that merely mentions `nlm login`.
- Medium, because it writes a host state file. Tests set `NLM_HEALTH_FILE` to a temporary path:
  the auth text marks the profile unhealthy and `laneHealthy` returns false; a passing run does
  not; the refund and hold path is the existing one.
- Must not break: `laneHealthy`'s no-record default, the nlm refresh and tunnel code, I-0058's
  `MEDIA-HOLD` handling, provider cooling and the other attempt refunds.
