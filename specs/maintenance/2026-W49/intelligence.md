# Intelligence decisions, 2026-W49

Read: `specs/intelligence/daily/2026-11-29.md` and `2026-12-01.md`, the only digests written since the
W48 window closed, plus the operational record the digests could not cover (the missing 12-02 to 12-06
digests, F2 and F3), and `specs/intelligence/registry.md` (I-0001 to I-0046). A candidate is promoted only
with recurrence on two or more days and evidence a reviewer can open, and only to a home that is not a
bound review input (`scripts/lib/review-evidence.mjs:208-238`). Registry changes below are made by task D1
alone, with IDs fixed here. This survey edits nothing outside `specs/maintenance/2026-W49/`.

A caution for reading this week: the daily digests stop after 2026-12-01 because the distill job could not
launch (F2), and the harvest itself crashed for about 2.5 days (F3). The counts below therefore come from
the two digests, the board, `cron.log` and `health.json`, not from a full week of digests.

## Promoted

| Candidate (digests) | Task | Registry row D1 adds (status `proposed`) |
|---|---|---|
| The daily distill cannot launch because its worker chain has no `claude_crew` (2026-12-01 C2; board job queued since 2026-12-01T22:00Z) | M1 | I-0047 "Let the daily distill and owner-gated maintenance stages fall back to claude_crew", kind crew fix, home `scripts/crew/workers.mjs` (`STAGES.intel_distill`, `STAGES.maint_adr`, `STAGES.maint_skill`), signature empty (the stall has no cluster signal; the queued job and `pickWorker` are the measure), evidence "2026-W49 M1; 2026-12-01 C2; intel-2026-12-02-distill queued six days, `pickWorker` returned null for intel_distill, maint_adr and maint_skill on 2026-12-07" |
| The harvest and digest crash on a non-string board history entry (cron.log stack traces; `board.intel.slots` gap 2026-12-05-00 to 2026-12-06-12) | M2 | I-0048 "Coerce a non-string board history entry before slicing", kind crew fix, home `scripts/crew/intel.mjs` (`boardSignals`), `scripts/crew/crew.mjs` (`status`, `digest`), `scripts/crew/resume.mjs`, signature `intel: typeerror: h.slice is not a function`, evidence "2026-W49 M2; cron.log at intel.mjs:59, crew.mjs:1880 and crew.mjs:1891; the 12-05-00 to 12-06-12 harvests never ran" |
| nlm-health's second-profile refresh collides with the persistent media tunnel (2026-12-01 C2; 98 cron.log lines naming 18803) | M3 | I-0049 "Reuse the persistent media tunnel in nlm-health", kind crew fix, home `scripts/media/nlm-health.mjs` (`refresh`), signature `nlm second: failing (login expired; failed: tunnel failed: bind [n.n.n.n]:n: address already in use`, evidence "2026-W49 M3; 2026-12-01 C2; the notebook2 lane idle since 2026-11-28; efmp-302-u01 rebuilt its notebook on the default account" |
| Dated provider resets are ignored, so codex keeps being re-dispatched (2026-11-27 C2, 2026-11-29 C6, 2026-12-01 C3) | M4 | I-0050 "Parse dated provider resets in resetMinutes", kind crew fix, home `scripts/crew/workers.mjs` (`resetMinutes`), signature `error: you've hit your usage limit. upgrade to plus to continue using codex (<url> or try again at dec nth, n n:n pm.`, evidence "2026-W49 M4; three digests; codex strikes 24, 36, 39 and 46; the lead pinned it by hand on 2026-12-06" |
| render-inspect probes `.svg` URLs for placed `.webp` illustrations (2026-11-29 C4, 2026-12-01 C4) | M5 | I-0051 "Skip illustration figures in render-inspect Section D", kind tool fix, home `scripts/render-inspect.mjs`, signature `render-review exits n on a tool limitation, not content defects`, evidence "2026-W49 M5; 2026-11-29 C4 and 2026-12-01 C4; GUHQ-301 U4 and U5, EFPG-402 U8" |

## Registry status changes (D1)

Slot is the first harvest (`00` or `12`, Asia/Karachi) after the change was live; the crew's tick pulls
main every 15 minutes.

| Row | Change | Slot | Basis |
|---|---|---|---|
| I-0038 | `proposed` to `adopted` | 2026-11-30-00 | #971 merged 2026-11-29 13:56 PKT |
| I-0039 | `proposed` to `adopted` | 2026-11-30-00 | #970 merged 2026-11-29 13:57 PKT |
| I-0040 | `proposed` to `adopted` | 2026-11-30-00 | #970 merged 2026-11-29 13:57 PKT |
| I-0041 | `proposed` to `adopted` | 2026-11-30-00 | #972 merged 2026-11-29 14:02 PKT |
| I-0042 | `proposed` to `adopted` | 2026-11-30-00 | #972 merged 2026-11-29 14:02 PKT |
| I-0043 | `proposed` to `adopted` | 2026-11-30-12 | #982 merged 2026-11-30 10:24 PKT |
| I-0044 | `proposed` to `adopted` | 2026-11-30-12 | #982 merged 2026-11-30 10:24 PKT |
| I-0045 | `proposed` to `adopted` | 2026-11-30-12 | #985 merged 2026-11-30 10:27 PKT |
| I-0046 | `proposed` to `adopted` | 2026-11-30-12 | #985 merged 2026-11-30 10:27 PKT |
| I-0047 to I-0051 | new, `proposed` | | exactly as the Promoted table lists them |

## Deferred

- **Course overviews introduce only Unit 1** (2026-11-23 C4, 2026-11-24 C6): an `overview_refresh` stage
  re-opens every unit's G2 and any accepted G3. The owner should pick the moment.
- **`parseOverview` accepts only `## Course learning outcomes`** (2026-11-24 C2, 2026-11-27 C7, 2026-12-01
  C6): three days and a small fix in `scripts/notebook-studio/describe.mjs:53`, but ADR-0040 moves new video
  work to content packs, so the teaser flow it serves is being replaced. First in line if a pack script
  trips it.
- **MCP startup warnings flood the harvest** (2026-12-01 C1, 44 signals in 24 h): the owner's
  `~/.qwen/settings.json` points `vercel` at a web page; the `LOG_NOISE` filter is the crew half. One digest
  day; recheck.
- **A script-path check for skills** (2026-11-22 C1, 2026-11-23 C6): a `FULL_GATES` entry needs a CI step
  (owner-only `ci.yml`, `check-docs-sync` asserts both); recheck.
- **Desk inheritance carries `resolved: false` forward** (2026-11-29 C2, repeating 2026-11-24 C4): the
  planner keeps scheduling `repair_en` on already-fixed content. Two days; recheck.
- **Constitution currency and MCQ spread in the review skill, and a key-spread gate** (2026-11-27 C3, C4):
  the review-unit skill and every gate script are bound review inputs; an edit re-opens the corpus. Owner.
- **`glossary.json` runs RLS and e2e on content PRs** (2026-11-25 C3): owner-only `ci.yml:62`.
- **`tick.sh` keeps conflict markers on a failed merge** (2026-11-25 C4): one day; high impact if it recurs.
- **Tracked git-ignored flashcard decks** (2026-11-28 C3): one day; untrack once it recurs.
- **Concurrent authors collide on shared `sources/texts/*.md`** (2026-11-25 C6, 2026-11-26 C3): serialising
  authors in a course or merging prose source files is a planner design choice with real trade-offs. Ask the
  owner before a task.
- **qwen's per-turn tool-call cap** (2026-12-01 C5), **the deck builder's missing headword warning**
  (2026-12-01 C7), **a crew PR diff-from-base rule** (2026-12-01 C8), **a brief-mandated NLM auth stop
  scored as a failure** (2026-11-29 C5), **the mind-map `en_fix` trimmed-key trap** (2026-12-01): one day
  each.
- **Agent reference is stale** (W46 F7, fourth week): no reader has hit it; the docs slot goes to D1.
- **CI does not run `npm run test:crew`** (seventh week): owner-only file.
- **ADR-0031's status line does not record ADR-0040's amendment** (W48 F10): next `maint_adr`.

## Rejected

- **gflow "Error executing tool" for billed clips** (2026-11-22 C6, 2026-11-23 C7): the repository recovery
  shipped in Feature 030; the logging bug is in the external CLI.
- **Media work held the course focus** (2026-11-22 C2): fixed in `scripts/crew/planner.mjs` (`holdsFocus`).
- **QG2 scored site addresses low** (2026-11-22 C4) and **media pacing reset before the gap**
  (2026-11-26 C7): fixed in the same PRs that found them.
- **A producer test leaked a quota record** (2026-11-22 C5): fixed with `MEGA_BOOK_MEDIA_QUOTA_FILE`.
- **Stacked PR merged into a merged base** (2026-11-22 C3): one owner-session incident; no crew path.
- **2023 Census literacy discrepancy** (2026-11-24 C10), **"Accommodation" sense split** (2026-11-26 C9) and
  **Urdu topic typos found by flashcard jobs** (2026-11-26 C10): unit content or frozen-terminology matters
  for the unit's repair, G5 and the owner, not maintenance.
- **Presenter identity across teaser shots** (2026-11-21 C2, 2026-11-22 C7, 2026-11-23 C8): a recipe
  enhancement for the owner, superseded for new work by ADR-0040.
- **Owner approval pending** (2026-12-01: efmp-408-ur, efmp-409-ur, efpc-411-ur): the FR-012 gate working as
  designed; the owner owes `crew approve-script`.
- **GUHQ-301 U2 to U5 unit-specific findings** (2026-12-01): unit repair cycles, not a systemic cause.

## Effects of adopted items

- I-0038 (hold reviews for the deploy): the deploy-lag signature did not grow after the fix; the
  2026-12-01 digest reports guhq-301 u02 and u04 reviews with the deployed SHA matching HEAD. Worked so far.
- I-0039 (briefs ask for the CI-font check): the figure-geometry cifix handoffs predate or straddle the
  change, and I-0033's mode is now mandated; no cifix has recurred in the two digests. Too early to measure.
- I-0040 (G2 refresh after any unit-scoped course file): the 2026-11-29 digest confirms translators now use
  the `reviews/G4` handoff location, and the 2026-12-01 digest has no translation-handoff pipeline failure.
  Worked so far.
- I-0041 (accept a merge fix that merged main): the 2026-11-29 C8 no-op merge is the zero-commit variant the
  helper now accepts; no recurrence in the 2026-12-01 digest. Worked so far.
- I-0042 (write the PHR when the brief is missing): no reap ENOENT cluster in either digest. Worked so far.
- I-0043 (regenerate flashcards-needed.json): the 2026-11-29 C3 count is from 11-28, before M4 merged; no
  flashcards conflict appears in the 2026-12-01 digest. Worked so far.
- I-0044 (end a tracker status block at its first table row): no EFMP-409-style exclusion after M4. Worked
  so far.
- I-0045 (author skill spreads MCQ keys): the 2026-12-01 digest adds efpg-402-u08 (A0/B7/C3/D0), a sixth
  course instance, but that review may predate S1 (merged 2026-11-30 10:27). Inconclusive; recheck.
- I-0046 (author skill cites the Constitution's current text): no effect line yet; the GICP-400 U7
  constitutional findings (2026-11-29) are unit-specific. Too early to measure.
- I-0007, I-0009, I-0011 (content-status generation): 0 signals in both digests. Worked.
- I-0013 (cool until the provider reset): relative resets still work (agy cooled to 2026-12-03); the dated
  form is still missed (I-0050).
- I-0019 (harvester drops passing notices): its `LOG_NOISE` approach does not cover the MCP startup
  warning, so 44 benign signals led the 2026-12-01 harvest (Deferred).
- I-0021 (merge course tracker conflicts by row key): the 2026-11-29 digest counts 9 recent exclusions, every
  opened one naming `specs/studio/flashcards-needed.json`, not a course tracker. Worked for rows.
- I-0030 (read review reports one folder below the gate directory): the desk now reads the nested report;
  resolution is still inherited without re-checking (Deferred).
- I-0034 (refund on provider config or auth failure): no new model or auth exit-1 in the two digests; the
  recent exit-1 is the qwen tool-call cap (Deferred). Worked for its signature.
- Other adopted rows: not named by either digest this week.

## Retirement

- None. Every adopted row's signal is either gone with its home still needed, or still being measured;
  I-0012 and I-0015 were retired in earlier weeks.
