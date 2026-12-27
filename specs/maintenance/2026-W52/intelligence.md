# Intelligence decisions, 2026-W52

Read: `specs/intelligence/daily/2026-12-19.md`, `2026-12-20.md` and `2026-12-22.md` to
`2026-12-25.md` (2026-12-21 and 2026-12-26 are missing: the distill had no worker), the board
(2746 jobs), `cron.log`, the 36 G3 reports added since 2026-12-19 and
`specs/intelligence/registry.md` (I-0001 to I-0061). A candidate is promoted only with recurrence
and evidence, and only to a home that is not a bound review input. Registry changes are made by D1
alone, with the IDs fixed here.

Each promoted cause was checked against the code or the week's data before it was promoted. All six
W51 tasks and I-0056 merged this week, which is F1 and the first rows D1 updates.

## Promoted

| Candidate (digests) | Task | Registry row D1 adds (status `proposed`) |
|---|---|---|
| The opencode_subq model was retired and the refusal is not cooled or refunded (2026-12-25 C1) | M1 | I-0062 "Cool and refund when a worker's model was retired", kind crew fix, home `scripts/crew/workers.mjs` (`OPENCODE_SUBQ_MODEL`, `PROVIDER_RE`), signature `worker exited n:`, evidence "2026-W52 M1; efmp-304-u04-slides and efmp-304-u05-slides lost one attempt each to ProviderModelNotFoundError" |
| `FINDING_LABEL` still collapses `N<n>`, parenthetical `F<n>` and `LATEST REPORT` labels (2026-12-23 C4, 2026-12-24 C4, 2026-12-25 C3) | M2 | I-0063 "Harvest N-numbered, parenthetical F-numbered and LATEST REPORT labels", kind crew fix, home `scripts/crew/intel.mjs` (`FINDING_LABEL`), signature `nn sources`, evidence "2026-W52 M2; 19 review signals in 24 h on 2026-12-25 folded into label-only clusters; GPKS-402 U2 and U6, GENT-401 U7" |
| Idle gate_red and merged worktrees still hold launches (survey F2, no digest) | M3 | I-0064 "Release the worktrees of gate_red and merged jobs", kind crew fix, home `scripts/crew/crew.mjs` (`dropWaitingWorktrees`), signature empty, evidence "2026-W52 M3; five clean folders in ~/crew-wt hold 12.2 GB on 2026-12-27; cron.log shows launches held at 6.6 GB free against the 8 GB floor; extends 2026-W51 M4" |
| A CI-fix job for a merged PR pushes to the deleted branch until it burns every attempt (2026-12-24 C1, 2026-12-25 C4; survey F3) | M4 | I-0065 "Close a CI-fix job when its PR has merged or closed", kind crew fix, home `scripts/crew/crew.mjs` (`launchQueued`, `finishSuccess`), signature `! [rejected] HEAD -> <branch> (stale info)`, evidence "2026-W52 M4; maint-2026-w51-m2-cifix1 logged 20 rejections after PR #1278 merged and is still running; batch-20261225-1117-cifix1 failed three times after #1347 merged" |
| An expired NotebookLM login inside a worker does not hold the notebook lane (2026-12-24 C2) | M5 | I-0066 "Hold the notebook lane when a worker reports an expired login", kind crew fix, home `scripts/crew/crew.mjs` (`reapOne`), `scripts/media/nlm-health.mjs`, signature `owner, please run <code>; <course> unit n study studio cannot generate anything until then.`, evidence "2026-W52 M5; geng-300-u01-studio_media-r3 took three attempts, the last on 2026-12-26 at 15:03 PKT; efmp-301-u01-studio_media-r1 lost four attempts across the 2026-12-23 and 2026-12-25 cycles; 2026-12-24 C2" |

## Registry status changes (D1)

Slot is the first harvest (`00` or `12`, Asia/Karachi) after the change was live.

| Row | Change | Slot | Basis |
|---|---|---|---|
| I-0056 | `proposed` to `adopted` | 2026-12-25-00 | standards batch `d8e9d7d81` and PR #1324 merged 2026-12-24 23:19; `check-no-answer-keys.mjs:29` scans `static/studio` |
| I-0057 | `proposed` to `adopted` | 2026-12-22-00 | #1260 merged 2026-12-21 23:58 |
| I-0058 | `proposed` to `adopted` | 2026-12-24-00 | #1278 merged 2026-12-23 16:27 |
| I-0059 | `proposed` to `adopted` | 2026-12-24-00 | #1282 merged 2026-12-23 16:29 |
| I-0060 | `proposed` to `adopted` | 2026-12-24-12 | #1285 merged 2026-12-24 11:14 |
| I-0061 | `proposed` to `adopted` | 2026-12-24-00 | #1284 merged 2026-12-23 17:31 |
| I-0062 to I-0066 | new, `proposed` | | as the Promoted table lists them |

## For the owner's next standard change

These edit scripts that review evidence hashes, so each alone would re-open G2 evidence everywhere.
They should land together, when the owner next changes the standard:

- `citedKeysFor` (`scripts/lib/review-evidence.mjs:348`) misses source keys with a suffix after the
  year (`minhas-2025-lab`) or with no year (`un-paris`, `who-chemical-safety`, `nasa-climate-evidence`),
  so those excerpts are never bound (2026-12-17 C2, 2026-12-20 C1).
- A keyless assessment extract for reviewers, if it is built into `review-evidence.mjs prepare`
  (2026-12-20 C2).

## Effects of adopted items

- **I-0052** (fresh review when inputs changed): no stale-repair handoff in the six digests.
  Quiet.
- **I-0053** (MCP field names) and **I-0054** (ledger course code): no repair in the six digests.
  Quiet.
- **I-0055**, with I-0023 and I-0028 (finding labels): partly worked. 2026-12-19 C2 and
  2026-12-25 C3 still show 10 and 19 label-only signals from forms the pattern does not match.
  I-0063 covers the rest.
- **I-0056** (scan `static/studio`): adopted by the standards batch on 2026-12-24. Too early; no
  answer-key escape in the digests since.
- **I-0057** (lazy images): merged 2026-12-21. No render-inspect lazy failure grew in the digests
  after; the first real-browser G3 check is still the live proof (2026-12-22 note).
- **I-0058** (MEDIA-HOLD line): merged 2026-12-23. The 2026-12-24 and 2026-12-25 media losses are
  login and provider failures, not holds, so no hold-related attempt loss appeared. Too early.
- **I-0059** (tracker prose merge): merged 2026-12-23. No batch exclusion naming a tracker in the
  six digests. Too early.
- **I-0060** (latest-report repair, review brief): merged 2026-12-24. The 2026-12-25 `LATEST REPORT
  ... NOT FULLY REPAIRED` finding on GPKS-402 U2 is now the correct meaning (the repair missed
  `fig-U2-2`), not the old planning bug. Reviews still name a commit as author provenance. Too early.
- **I-0061** (idle worktrees): merged 2026-12-23. It ended the closed and queued class, but the
  disk floor was reached again on 2026-12-27 through gate_red and merged-child folders (F2).
  Partly worked; I-0064 extends it.
- **I-0002 and I-0041** (no-commit and PHR-only detector): 7 recent signals on 2026-12-24 and 2 on
  2026-12-25, all accurate; the upstream stale queueing is F3. Detector working.
- **I-0029 and I-0040** (G2 refresh): the `guhq-400` handoffs again name the required
  `prepare-gate-evidence.mjs` rerun. Working.
- **I-0034** (provider cooling and refund): did not catch `opencode_subq`'s
  `ProviderModelNotFoundError` (2026-12-25 C1). F4 and I-0062 extend it.
- **I-0050** (dated provider resets): a dated Codex reset parsed and capped on 2026-12-19.
  Working.
- **I-0045** (spread MCQ answer keys): one uneven key in GPKS-402 U2 (B in 6 of 10), a unit
  authored before the 2026-11-30 adoption. Inconclusive.
- **I-0051** (skip illustrations): no raster false positive in the six digests. Quiet.

## Deferred

- **Agent reference refresh** (seventh week): `.specify/memory/agent-reference.md:231-300` still
  names the removed `@easyops-cn/docusaurus-search-local` and stops at the early features. It needs
  a full rewrite, not one paragraph; make it the first docs task next week.
- **`test:crew` in CI** (ninth week): `.github/workflows/ci.yml` and `scripts/lib/gates.mjs` are
  owner-only, and adding the step needs a FULL_GATES entry to keep `check:docs-sync` true. Bundle it
  with the next standard change or a dedicated owner PR.
- **Untrack the generated flashcards** (2026-12-23 C2, 2026-12-24 C5, 2026-12-25 C5): 61 files,
  `.gitignore`, a merge-restore path and a test all change; more than this week's medium-risk budget.
  First code choice next week.
- **`repair_en` must grep figures** (2026-12-24 C7, 2026-12-25 C6): a one-line brief change and a
  test; next week.
- **A deck validator with the Urdu-term check** (2026-12-23 C4, 2026-12-24 C6, 2026-12-25 C8):
  needs a decision on where authored decks are validated (`--validate` or `--coverage`); next week.
- **Bare URLs in Further reading** (2026-12-19 C4, 2026-12-20 C5): one sentence in
  `author-unit/SKILL.md`; next skill task.
- **Gemini `Helium` and the attestation dialog** (2026-12-23 C3, 2026-12-24 C8): needs a live
  account check on `davinci`; next media task.
- **gflow `new-project` selector drift and the journalled credit** (2026-12-22 C1): owner ops on
  `davinci` first, then a script change.
- **External `career` decisions-sync wedges on unmerged files** (2026-12-23 C1, 2026-12-24 C3,
  2026-12-25 C2): the apply script is on the host; the owner should clear the checkout and add
  `git merge --abort` there.
- **A social card line whose first strong character is Latin** (2026-12-25 C7): one signal; add it
  with the next social change.
- **Duplicate PHR numeric prefixes** (69): hygiene only; no tool yet.
- **Carried from W51, unchanged:** a teaser needs more clips than one hour allows; pack renders
  outside git read as PHR-only work; an out-of-memory kill takes every worker of a tick; QG3 asks
  `list_videos` for processing state it cannot report; the live self-check shows raw asterisks;
  blind solving with the key in the same file.
- **ADR suggestions:** none new for the crew code. Lecture Studio (Feature 041) adds a standing
  owner-presented lecture pipeline, an admin page, a migration and a Kaggle render job with no ADR;
  if the owner treats it as a fourth content track rather than a pilot, it meets the AGENTS.md
  significance test. Suggest it, never create it.

## Rejected

- **Deleting "the advisory tracker row" from the review brief on its own** (2026-12-19 C3): replaced
  by I-0060, which also fixes the repair rule.
- **Taking "ours" when both sides add the same tracker row** (the fix in 2026-12-13 C1): the
  same-key guard never fired in the replay; replaced by I-0059.
- **`heavy: admission timed out` in `efmp-303-u05-slides.1.log`**: the line came from reading
  `heavy.sh`, not a real timeout; the job exited 0.
- **Transient Instagram and Facebook fetch errors** (2026-12-25 Not proposed): a retry race right
  after upload; normal pacing handled it.
- **Unit-specific findings, ADR-0019 escalations, upload pacing and usage limits**: owner rulings,
  unit repairs or normal pacing, not systemic causes.

## Retirement

- None. Every adopted row's home is still in use, or its effect is still being measured. I-0056 is
  now adopted, so it leaves the "next standard change" list rather than being retired.
