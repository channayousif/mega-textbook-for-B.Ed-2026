# Maintenance plan, 2026-W48

One approach per goal in `spec.md`. M1 to M4 touch `scripts/` and S1 touches `.claude/skills/`, protected
paths, so those PRs go to the owner. D1 (`specs/intelligence/registry.md`) is the only task that may
merge on green CI and a passing review.

**Registry ownership.** As in W44 to W47, only D1 edits `specs/intelligence/registry.md`, with the IDs fixed
in `intelligence.md` (I-0037 to I-0046). Code tasks cite their task ID (`2026-W48 Mn`) and the digest dates
in comments. S1 cites the registry IDs fixed for it (I-0045, I-0046), as the skill-authoring rule asks, but
does not edit the registry.

**Shared files.** M1, M2, M3 and M4 each change one distinct part of `scripts/crew/crew.mjs`: M1 `unitFacts`
(`:139`), M2 the `refresh_figures` entry of `STAGE_TASK` (`:562`), M3 `writePhr` (`:884-915`) and
`finishSuccess` (`:1023-1036`), M4 `resolveSharedConflicts` (`:1295-1321`). The hunks do not overlap. Each
task owns its own test file this week: M1 `tests/crew/planner.test.mjs`, M2 `tests/crew/brief.test.mjs`, M3
`tests/crew/checks.test.mjs`, M4 `tests/crew/batch.test.mjs`.

**Bound inputs.** No task edits a file the review evidence binds (`scripts/lib/review-evidence.mjs:208-238`
and the scripts `reviewScripts` walks from `REVIEW_ENTRY_SCRIPTS`): not the review-unit skill, not a gate
script, not `scripts/lib/`. That is why F9 goes to the author skill only and why F4 is fixed in the brief.

## G1: the registry matches what shipped (D1, risk low)

- `specs/intelligence/registry.md`: set I-0032 to I-0036 to `adopted`, slot `2026-11-22-12` (PRs #689 to #694
  merged 02:10 to 05:11 UTC on 2026-11-22, that is 07:10 to 10:11 PKT; the tick pulls main every 15
  minutes, so the first harvest after is 12:00 PKT).
- Add I-0037 (PR #682, retry accepts prior commits) as `adopted`, slot `2026-11-22-12` (merged 01:26 UTC,
  06:26 PKT), and I-0038 to I-0046 as `proposed`, exactly as `intelligence.md` lists them. Change no other row.
- Must not break `npm run check:docs-sync`. No em dash.

## G2: reviews wait for the deploy (M1, risk medium)

- In `unitFacts` (`scripts/crew/crew.mjs:139`), add a fact `deployPending`: read the deployed SHA from
  `~/deploy/deployed-sha` (written by `scripts/deploy-prod.sh:33`; allow an override such as
  `CREW_DEPLOYED_SHA_FILE` so tests and other hosts can point elsewhere), then run
  `git diff --quiet <sha> HEAD -- <unit English dir> [<Urdu mirror dir>] static/img/figures/<course>/unit-NN/`
  in the control checkout, the same comparison `renderStep` (`:550`) gives the reviewer. Exit 1 means
  pending. A missing file, an unknown SHA or any other git error means not pending (fail open, so a broken
  deploy record never stops the crew). Compute it only for units whose G3 or G5 is not done, so the tick
  does not run a diff per finished unit.
- In `stagesFor` (`scripts/crew/planner.mjs:52-76`), when `f.deployPending` is true, do not push `review_en`
  or `review_ur`. `repair_en`, `translate`, figure and illustration stages are unaffected. Document the new
  fact in the `@param` line and cite 2026-W48 M1 and the five digests.
- Tests in `tests/crew/planner.test.mjs`: a unit with no G3 report and `deployPending` queues no
  `review_en`; a unit due for G5 with `deployPending` queues no `review_ur`; `deployPending` does not hold
  `repair_en` or `translate`; every existing `stagesFor` test passes unchanged.
- Medium because reviews now start later. Why it is safe: a review started before the deploy escalates
  anyway (18 reports in five days), the reviewer instructions in `renderStep` and ADR-0019 are unchanged,
  and the hold ends on the next tick after the deploy writes the new SHA. If the deploy stalls, reviews
  wait with it, which is the honest state.
- Must not break: `renderStep`, `reReviewDue`, `passStale`, the illustration hold, `awaitingG3`, `plan`'s
  queue order.

## G3: briefs ask for the CI-font check and a wider G2 refresh (M2, risk low)

- In `briefRules` (`scripts/crew/brief.mjs:4`), the SVG sentence becomes: run
  `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the measurement
  CI's `figure-geometry` job makes) on every added or edited SVG until both exit 0. Make the same change to
  the `measure-figure-text` command in `STAGE_TASK.refresh_figures` (`scripts/crew/crew.mjs:562`).
- `g2Refresh` (`scripts/crew/brief.mjs:5`) covers "any English unit file, or any file under
  `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and
  `translations/unit-NN/`)". Keep the rest of the sentence (commit, run, commit the JSON and `logs-*`, repoint
  the G2 row) unchanged.
- Tests in `tests/crew/brief.test.mjs`: the brief contains `--ci-fonts` and `translations/unit-NN/` for a
  corpus stage (for example `translate`) and still contains the existing rules. Cite 2026-W48 M2 and the
  2026-11-28 C6, 2026-11-23 C2 and 2026-11-28 C1 digests.
- Must not break: the self-maintenance brief branch, the review-stage briefs, `brief()`'s other rules.

## G4: a merge fix that merged main succeeds; a missing brief cannot pin reap (M3, risk medium)

- Add a pure helper to `scripts/crew/checks.mjs`, for example
  `mergeFixDone({ stage, mainInHead, mainInStart })`, true only when `stage === 'fix'`, origin/main is an
  ancestor of HEAD and was not an ancestor of the job's `startHead`. In `finishSuccess`
  (`scripts/crew/crew.mjs:1036`), skip the PHR-only rejection when it is true; the content gate, the
  registry guard and the self-maintenance content guard that follow still run.
- In `writePhr` (`:914`), read `.crew/brief.md` only if it exists; otherwise quote a one-line placeholder
  that names the job and says the brief file was missing at reap. Put the read in a small exported helper
  (in `checks.mjs` or a new pure module) so a test can call it on a missing path.
- Tests in `tests/crew/checks.test.mjs`: `mergeFixDone` is true for a fix whose head gained main, false for
  a non-fix stage, false when main was already in `startHead`, false when main is not in HEAD; the brief
  helper returns the file text when present and the placeholder when absent. Cite 2026-W48 M3 and the
  2026-11-25 C5, 2026-11-26 C4, 2026-11-27 C5 and 2026-11-23 C1 to 2026-11-25 C1 digests.
- Medium because more jobs reach success. Why it is safe: only `fix` jobs qualify, only when they really
  merged main, and every later check still runs; the batch re-merges the parent anyway.
- Must not break: `workMade`, the "exited without committing" path, `imageQuotaRequeue`, the PHR-only
  rejection for every other stage, `reap`'s per-job catch.

## G5: the batch resolves the flashcards coverage file and keeps rows in a status-only tracker (M4, risk medium)

- `resolveSharedConflicts` (`scripts/crew/crew.mjs:1295-1321`) accepts `specs/studio/flashcards-needed.json`
  as a resolvable conflict: after the trackers and glossary are resolved, run
  `node scripts/build-studio-index.mjs --coverage` in the worktree, `git add` the regenerated file, and
  restore any other tracked file the generator rewrote (the 61 tracked decks under
  `static/studio/flashcards/`, `.gitignore:152`) so the merge commit carries only the resolution. If the
  generator fails, return false as today. Keep the list of generated files and the "is every conflicted
  file resolvable" decision in a pure export in `scripts/crew/batch.mjs` so it can be tested.
- In `trackerLines` (`scripts/crew/batch.mjs:90-94`), end a `## Status:` block before the first table row as
  well as before the next `## ` heading, so a tracker whose only level-two heading is its status block
  (`specs/content/efmp-409/tasks.md`) keeps its table rows keyed.
- Tests in `tests/crew/batch.test.mjs`: the resolvable-files decision accepts the coverage file alone and
  with a tracker, and rejects an unknown file; a tracker with only a `## Status:` heading above its table,
  where both sides change the status and each adds a different unit's row, merges with both rows and ours'
  status; every existing `mergeTrackerRows` test passes. Cite 2026-W48 M4 and the 2026-11-28 C4 and
  2026-11-26 C1 digests.
- Medium because two merge paths change. Why it is safe: the coverage file is generated, so regenerating
  it from the merged tree is its correct value; the status-block change only affects a status block that
  contains table rows (one tracker on main); the batch still runs the content gate on the merged result.
- Must not break: `mergeGlossary`, the content-status branch, the W47 M4 duplicate-key conflict, the
  five-fix ceiling, `exclusionReason` text.

## G6: the author skill prevents two recurring G3 findings (S1, risk low)

- In `.claude/skills/author-unit/SKILL.md`, next to the `### MCQ answer key` requirement (`:167`): spread
  the 10 keys across A to D, each letter keying 2 or 3 items, none more than 4 and none unused, and check
  the key list before committing. Cite I-0045 and the four digests.
- In the same skill's sources guidance: cite Constitution of Pakistan Articles from the current
  consolidated text and note where the Twenty-seventh Amendment Act, 2025 moved or omitted one (the
  GCCE-400 Unit 3 review found Article 184 cited after its omission). Cite I-0046 and the three digests.
- Do not edit `.claude/skills/review-unit/`: its `SKILL.md` and rubric are bound G3 inputs
  (`scripts/lib/review-evidence.mjs:236`), and an edit would stale every G3 manifest.
- Must not break: the skill's frontmatter, its section order and the answers-section rules it already
  states. No em dash.

## Deferred to the owner or next week (no task)

- Course overview refresh, the `glossary.json` CI classifier, a key-spread gate and the bloom-band
  defaults, constitution currency in the review skill, the ADR-0031 back-link (next `maint_adr`), Codex's
  dated reset, `tick.sh` merge abort, untracking the flashcard decks, `parseOverview`: see `spec.md`,
  "Not acted on".
