# Intelligence decisions, 2026-W51

Read: `specs/intelligence/daily/2026-12-13.md`, `2026-12-14.md` and `2026-12-17.md` to
`2026-12-20.md` (12-15 and 12-16 are missing: the distill waited for a worker), the board,
`health.json`, `cron.log`, the 39 G3 reports added since 2026-12-12 and
`specs/intelligence/registry.md` (I-0001 to I-0056). A candidate is promoted only with recurrence and
evidence, and only to a home that is not a bound review input. Registry changes are made by D1 alone,
with the IDs fixed here.

Each promoted cause was replayed against the code or the week's data first. Two digest diagnoses were
wrong and are promoted in corrected form: the tracker conflict (I-0059) and the review brief (I-0060).

## Promoted

| Candidate (digests) | Task | Registry row D1 adds (status `proposed`) |
|---|---|---|
| render-inspect judges lazy images before they load (2026-12-17 C1, 2026-12-18 C2, 2026-12-19 C1) | M1 | I-0057 "Load lazy images before render-inspect judges them", kind tool fix, home `scripts/render-inspect.mjs` (section A), signature `render-inspect.mjs against <url> (deployed sha <sha>) exited n because lazy-loaded fig-un-n.svg (topic-n) and fig-un-n.svg (topic-n) reported natural=nxn at des`, evidence "2026-W51 M1; three digests; 13 of 39 G3 reports record the false defect, 5 of them as an open finding of an escalate" |
| Upload and Gemini holds never ask for a MEDIA-HOLD line; publish briefs still name `update_video` (2026-12-13 C2, C5 and C7, 2026-12-14 C1) | M2 | I-0058 "Ask for the MEDIA-HOLD line on every media hold", kind crew brief, home `scripts/crew/media.mjs` (`HOLD_STOP`, `packTask`, `mediaTask`), signature `second failure on claude_crew; handing to another worker`, evidence "2026-W51 M2; 2026-12-13 C2, C5 and C7 and 2026-12-14 C1; efmp-302-u01-studio_media-r9 lost two attempts and geng-300-u01-pack_make-t03-r3 one; shares the I-0041 signature" |
| A course tracker conflicts when unit jobs rewrite a shared prose line (2026-12-13 C1, 2026-12-14 C8, corrected) | M3 | I-0059 "Merge a tracker when one side rewrote a prose line", kind crew fix, home `scripts/crew/batch.mjs` (`mergeTrackerRows`), signature `left out of the batch: <path> conflicts with main (<path>).; merge fix queued`, evidence "2026-W51 M3; 8 replayed merges all fail on a prose line and none on a row key, 6 of them one-sided; six GUHQ-400 exclusions on 2026-12-12" |
| The review brief asks for a forbidden tracker row and gives no author provenance (2026-12-19 C3 and C5, 2026-12-20 C3 and C4, corrected) | M5 | I-0060 "Count a G3 repair only for the latest report, and drop the tracker row from review briefs", kind planner fix, home `scripts/crew/review-facts.mjs`, `scripts/lib/g3-desk.mjs`, `STAGE_TASK` in `scripts/crew/crew.mjs`, signature `failure modes observed: the brief requested an advisory tracker row, but the review-unit skill and reviewer role prohibit tracker edits. the first final-content`, evidence "2026-W51 M5; 19 of 39 G3 reviews edited the tracker and 18 of 39 reports raise author provenance; six units count an escalate as repaired" |
| Idle job folders held launches for 24 hours (survey finding, no digest) | M4 | I-0061 "Release the worktrees of closed and idle jobs", kind crew fix, home `scripts/crew/crew.mjs` (`dropWaitingWorktrees`), signature empty, evidence "2026-W51 M4; 98 held ticks in cron.log since 2026-12-13; 7.5 GB in four clean folders on 2026-12-21; measure by the held-launch lines in cron.log" |

## Registry status changes (D1)

Slot is the first harvest (`00` or `12`, Asia/Karachi) after the change was live.

| Row | Change | Slot | Basis |
|---|---|---|---|
| I-0052 | `proposed` to `adopted` | 2026-12-13-12 | #1193 merged 2026-12-13 10:22 +0500 |
| I-0053 | `proposed` to `adopted` | 2026-12-13-12 | #1194 merged 2026-12-13 10:24 +0500 |
| I-0054 | `proposed` to `adopted` | 2026-12-13-12 | #1194 merged 2026-12-13 10:24 +0500 |
| I-0055 | `proposed` to `adopted` | 2026-12-13-12 | #1196 merged 2026-12-13 10:26 +0500 |
| I-0056 | stays `proposed`; append to evidence: "held by the owner 2026-12-13: edits a bound gate script, batch with the next standard change" | | board note on maint-2026-w50-m4 |
| I-0057 to I-0061 | new, `proposed` | | as the Promoted table lists them |

## For the owner's next standard change

These edit scripts that review evidence hashes, so each alone would re-open G2 evidence everywhere.
They should land together, when the owner next changes the standard:

- I-0056, scan `static/studio` for answer keys. The fix is written, on local branch
  `crew/maint-2026-w50-m4`.
- `citedKeysFor` (`scripts/lib/review-evidence.mjs:344`) misses source keys with a suffix after the
  year (`minhas-2025-lab`) or with no year (`un-paris`), so those excerpts are never bound
  (2026-12-17 C2, 2026-12-20 C1).
- A keyless assessment extract for reviewers, if it is built into `review-evidence.mjs prepare`
  (2026-12-20 C2).

## Deferred

- **Finding labels again collapse clusters** (2026-12-18 C1, 2026-12-19 C2): `N1`, `F-01`, `A1`,
  `Prior F11 carried` and `Carried from <file>`. This would be the fourth extension of one regex
  (I-0023, I-0028, I-0055). First choice next week; prefer a rule that keeps the text after a short
  leading label over another list of label names.
- **Bare URLs in Further reading** (2026-12-19 C4, 2026-12-20 C5): 13 of 39 reports mention it, always
  as an advisory. One line in the `author-unit` skill; second choice next week.
- **A bound-input check in the survey procedure** (2026-12-14 C4): done by hand this week (plan.md).
  Add it to the weekly-maintenance skill with the next skill task.
- **A teaser needs more clips than one hour allows** (2026-12-13 C3): sharper now, since teaser@5 asks
  for 8 to 10 shots against 5 clips an hour. Holds refund the attempt, so the cost is relaunches.
- **Public copy says "30-second" for 40 to 60 s Shorts**, "1 new diagrams" and a doubled "Unit N"
  (2026-12-17 C3, `scripts/social/updates.mjs`): one handoff, but it is published text, in English
  and Urdu. Worth a board-direct fix before the first teaser@5 roundup.
- **The social ledger has no batch resolver** (2026-12-13 C6): no new exclusion since 2026-12-11.
- **Pack renders outside git read as PHR-only work** (2026-12-14 C2): one job; needs a pack-file design.
- **An out-of-memory kill takes every worker of a tick** (2026-12-14 C3): two jobs on 2026-12-13, no
  `exited -1` on the board since. Recheck.
- **QG3 asks `list_videos` for processing state it cannot report** (2026-12-13 C4): needs a
  `youtube.mjs status` command and a skill edit together.
- **Committed flashcard decks are stale, and `--coverage` cannot show an authored deck** (2026-12-14 C5
  and C7, 2026-12-13 C8): one task when the flashcards stage next runs in volume.
- **Pack chapters are left untimed when the narration paraphrases** (2026-12-14 C6): two packs.
- **An empty Discord failure line** (2026-12-14 C9): two signals; diagnosis aid only.
- **The live self-check shows raw asterisks** (2026-12-18 C3): the live rows need the owner-run
  re-import, so the importer fix and that run go together.
- **Blind solving with the key in the same file** (2026-12-20 C2): one escalation; the other reviewers
  solved before reading the key.
- **Carried from W50, unchanged:** the 4 amended ruling citations; agent-reference staleness (sixth
  week); CI does not run `npm run test:crew` (ninth week, owner-only file); `glossary.json` makes
  content PRs run RLS and e2e; duplicate PHR prefixes; course overviews introduce only Unit 1.
- **ADR suggestions:** none new. The Pagefind amendment of ADR-0002 (D-2026-0116) already waits for
  the owner on #1003.

## Rejected

- **Take "ours" when both sides add the same tracker row** (the fix in 2026-12-13 C1): the guard never
  fired in the replayed merges, and removing it would drop rows (I-0035). Replaced by I-0059.
- **Delete "the advisory tracker row" from the review brief on its own** (2026-12-19 C3): it would
  make a second-cycle `revise` look repaired. Replaced by I-0060.
- **Instagram `ProcessingFailedError`**: succeeded on the third try; the retry cap works.
- **Unit-specific findings, ADR-0019 escalations, upload pacing and usage limits**: owner rulings,
  unit repairs or normal pacing, not systemic causes.

## Effects of adopted items

- **I-0053** (MCP field names): the code now emits `status`, `video_language` and a joined `tags`
  string. The 2026-12-14 digest still saw a tag repair on a job from before the merge. Watch.
- **I-0054** (ledger course code): no repeat in the digests since the merge. Quiet.
- **I-0052** (fresh review when inputs changed): no stale-repair handoff in the digests since. Quiet.
- **I-0055**, with I-0023 and I-0028 (finding labels): holds for the period and parenthetical forms it
  targeted; 22 signals in 16 clusters over two days show new label forms. Partly worked.
- **I-0021 and I-0035** (tracker rows): the row rules hold; the residual is prose (I-0059).
- **I-0041** (merge fix without file changes): its signature had 4 new signals, none a merge fix. Its
  own case worked; the rest are F4 and the deferred pack renders.
- **I-0051** (skip illustrations): no raster false positive. Worked.
- **I-0034** (refund on provider failure): two authentication timeouts were refunded and finished.
  Worked.
- **I-0050** (dated resets): the codex reset of 17 January was parsed and capped at 7 days. Worked.
- **I-0038** (hold reviews for the deploy): no review blocked by deploy lag. Worked.
- **I-0029 and I-0040** (G2 refresh): the only fresh pipeline-gate failure was W50 M4, a different
  cause. Worked.
- **I-0043** (regenerate flashcards-needed.json): no exclusion. Worked.
- **I-0045** (spread MCQ keys): one uneven key in GQUR-300 U4 (2, 5, 3, 0). Inconclusive.
- **I-0047** (distill fallback): the 2026-12-13 distill ran on it, though 12-15 and 12-16
  were still missed while it was out of quota too. Worked for its own case.

## Retirement

- None. Every adopted row's home is still in use, or its effect is still being measured.
