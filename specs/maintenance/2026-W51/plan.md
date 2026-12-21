# Maintenance plan, 2026-W51

One approach per goal in `spec.md`. M1 to M5 touch `scripts/` (protected), so those PRs go to the
owner. D1 may merge on green CI and a passing review.

**Bound inputs, checked.** W50 M4 was closed because it edited a script that review evidence hashes
(digest 2026-12-14 C4). This week every task file was checked against the closure `reviewScripts`
walks from `REVIEW_ENTRY_SCRIPTS` (`scripts/lib/review-evidence.mjs:26`, 16 files) and the other
paths in `manifestRoots`. None is bound. `scripts/lib/g3-desk.mjs` (M5) sits in `scripts/lib/` but is
outside the closure. No task may edit `.claude/skills/review-unit/` or `.claude/agents/g3-reviewer.md`
or `g5-reviewer.md`, which are bound.

**Registry ownership.** Only D1 edits `specs/intelligence/registry.md`, with the IDs fixed in
`intelligence.md` (I-0057 to I-0061). Code comments cite the task ID and digest dates.

**Shared files.** M4 and M5 both change `scripts/crew/crew.mjs`, in separate functions
(`dropWaitingWorktrees`; `unitFacts` and `STAGE_TASK`). M3 and M4 both change `ops/crew/README.md`,
in separate paragraphs (loop steps 5 and 7). M2 changes `scripts/crew/media.mjs` and
`tests/crew/media-stages.test.mjs`, which open PR #1259 also changes: start from main once it merges.

## G1: the registry matches what shipped (D1, risk low)

- Set I-0052 to I-0055 to `adopted`, slot `2026-12-13-12`: the PRs merged by 10:30 PKT on 2026-12-13
  and the 12:00 harvest is the first after them.
- Keep I-0056 `proposed` and append the owner's hold to its evidence cell. Add I-0057 to I-0061 as
  `proposed`. Change no other row.

## G2: lazy images are loaded before they are judged (M1, risk low)

- `scripts/render-inspect.mjs`, section A: before the `pg.evaluate` that reads `naturalWidth`, scroll
  each image that has a layout width into view, wait for it to load or for a short per-image timeout,
  then scroll back to the top. Put this in an exported helper that takes the page, as `probeFigures`
  is exported, so a test can drive it with a stub page and no browser.
- Must not break: a visible image that never loads is still a defect; hidden light or dark variants
  are still skipped; the not-served, alt text, heading and overflow checks; the output line format
  that reports quote.
- The worker does not run a browser. The next G3 review of a listed unit is the live check.

## G3: holds print the line the crew reads (M2, risk low)

- `HOLD_STOP`, which `PACE_UPLOAD` already ends with, asks for
  `MEDIA-HOLD: quota until <next allowed ISO time> - <channel> <reason>` on its own line, as well as
  the CREW-HANDOFF line. The "A hold is normal" sentence of `packTask` asks for the same and names
  the Gemini task channel.
- Work already committed still lands: `mediaHoldRequeue` returns false when work files changed. Do
  not change it, `mediaHold` or `HOLD_REQUEUE_STAGES`.
- In `media_publish` and `studio_publish`, replace the closing "set public with `update_video`"
  instruction with the `youtube.mjs publish` command `PACE_PUBLISH` gives. Keep the confirmation and
  the ledger `advance ... public` step.
- Must not break: FR-012 and FR-013 wording, `NEVER_PUBLIC`, "never wait out a hold", and the
  `update_video` calls that set a playlist or thumbnail.

## G4: one-sided tracker prose merges (M3, risk medium)

- `mergeTrackerRows`: when a plain base line is replaced on one side only, at the same place between
  matched lines, take that side's text. When both sides changed the line differently, return null as
  now. Keyed rows, status blocks and pure insertions keep their present rules, including the I-0035
  same-key guard.
- Update loop step 5 of `ops/crew/README.md`: the batch also regenerates `flashcards-needed.json`,
  and takes a one-sided prose change in a tracker.
- Medium, because a wrong merge would silently drop tracker text. The test is therefore the real
  shape: one side rewrites the paragraph and adds rows, the other adds rows only, and both survive.

## G5: idle folders are released (M4, risk medium)

- Extend `dropWaitingWorktrees` with a pure predicate. A `closed` job's folder goes when it is clean.
  A `queued` or `blocked` job's folder goes when it is clean **and** has no commit ahead of
  `origin/main`. `prepareWorktree` rebuilds it at the next launch, from newer code.
- Medium, because it deletes folders. Never remove one that has uncommitted or untracked files, that
  a running job uses, or that another open job shares (fix and review jobs run in the parent's
  folder). Only folders of jobs on this board, under `WT_DIR`, are candidates, so the owner's own
  worktrees and the career crew's are never touched. `git worktree remove` keeps the branch, so a
  closed job's commit survives. The dry run prints and removes nothing.

## G6: "repaired" follows the latest report (M5, risk medium)

- One shared pure helper replaces both copies of the rule. A "repairs applied" row counts as a repair
  unless it names one or more report files and none of them is the latest report. A row that names no
  report keeps today's meaning.
- Only then remove "the advisory tracker row" from `review_en` and `review_ur`, so the brief matches
  the skill. The `repair_en` brief already requires the row to name its report.
- Add one line to both review briefs with the last commit that touched the unit's reviewed folder
  (English for G3, Urdu for G5), to be recorded as `author_run_id: commit:<sha>`, the form most
  reports already use. If git gives none, omit the line. This is provenance only: no handoff note or
  producer opinion may enter a review brief.
- Medium, because it changes planning input. Expected effect on main today: the six units in F5 stop
  counting as repaired. Their latest report is an `escalate` with both cycles spent, so they still
  wait on the owner, and no new job is planned. Do this check before opening the PR.
- Must not break: ADR-0019's two cycles, `reReviewDue`, `awaitingG3`, the I-0010 and I-0018 holds.
