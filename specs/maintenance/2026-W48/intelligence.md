# Intelligence decisions, 2026-W48

Read: `specs/intelligence/daily/2026-11-22.md` through `2026-11-28.md` (every digest since the W47 window
closed; `2026-11-21.md` was read by W47 and is re-read only where a candidate recurred) and
`specs/intelligence/registry.md` (I-0001 to I-0036). A candidate is promoted only with recurrence on two
or more days and evidence a reviewer can open, and only to a home that is not a bound review input
(`scripts/lib/review-evidence.mjs:208-238`). Registry changes below are made by task D1 alone, with IDs
fixed here. This survey edits nothing outside `specs/maintenance/2026-W48/`.

A caution for reading this week's digests: they count recurrence "since" different starts (the review
render cluster reads 3, 7, 9, 12 and 18 on successive days), so the totals below come from the digests'
own citations and the board history, not from adding the daily numbers.

## Promoted

| Candidate (digests) | Task | Registry row D1 adds (status `proposed`) |
|---|---|---|
| G3 reviews start before the deploy includes the unit (2026-11-24 C5, 2026-11-25 C2, 2026-11-26 C2, 2026-11-27 C1, 2026-11-28 C2) | M1 | I-0038 "Hold G3 and G5 reviews until the deploy includes the unit", kind planner fix, home `scripts/crew/planner.mjs` (`stagesFor`), `unitFacts` in `scripts/crew/crew.mjs`, signature `render and print inspection (npx viewport, table scrolling, desktop layout, an print, figure clipping) could not be performed`, evidence "2026-W48 M1; 2026-11-24 C5 to 2026-11-28 C2, five days; 18 escalating review reports across nine courses" |
| Workers run the SVG check without `--ci-fonts` (2026-11-28 C6; the local-passes-CI-fails class of 2026-11-13 C5 and 2026-11-19 C3; I-0033 effect 2026-11-28) | M2 | I-0039 "Briefs ask for the CI-font SVG check", kind brief / skill, home `scripts/crew/brief.mjs` (`briefRules`), `STAGE_TASK.refresh_figures` in `scripts/crew/crew.mjs`, signature `ci's figure-geometry job must re-run on pr #n to confirm; the local <code> run is the same measurement and exits n.`, evidence "2026-W48 M2; 2026-11-28 C6; batch PRs #931 and #936 failed figure-geometry after passing locally; makes I-0033 effective" |
| Translate jobs stale G2 through `translations/unit-NN/` (2026-11-23 C2, 2026-11-28 C1) | M2 | I-0040 "Briefs require a G2 refresh after any unit-scoped course file, including translation handoffs", kind brief / skill, home `scripts/crew/brief.mjs` (`g2Refresh`), signature `✗ pipeline gate failed with n finding(s):`, evidence "2026-W48 M2; 2026-11-23 C2 (3 of 3 GCCE-400 translates) and 2026-11-28 C1 (EFPG-402 Units 6 to 8); 19 failures; widens I-0029" |
| A merge fix that merged main is rejected as PHR-only (2026-11-25 C5, 2026-11-26 C4, 2026-11-27 C5) | M3 | I-0041 "Accept a merge fix that merged main without a file change", kind crew fix, home `scripts/crew/checks.mjs`, `finishSuccess` in `scripts/crew/crew.mjs`, signature `the worker committed only a phr (<path>/); a job must produce its stage's work, and the crew writes the phr itself`, evidence "2026-W48 M3; 2026-11-25 C5, 2026-11-26 C4 and 2026-11-27 C5; 6 failures including social-2026-11-26-roundup-conflict1" |
| A missing `.crew/brief.md` pins a finished job in reap (2026-11-23 C1, 2026-11-24 C1, 2026-11-25 C1) | M3 | I-0042 "Write the PHR when the worktree brief is missing", kind crew fix, home `writePhr` in `scripts/crew/crew.mjs`, signature `gcce-n-un-author: error: enoent: no such file or directory, open '<path>'`, evidence "2026-W48 M3; 2026-11-23 C1, 2026-11-24 C1 and 2026-11-25 C1; 154 cron errors; gcce-400-u07-author held a slot for more than 60 hours" |
| Parallel flashcards jobs collide on `specs/studio/flashcards-needed.json` (2026-11-28 C4; board exclusions on five days, 2026-11-23 to 2026-11-28) | M4 | I-0043 "Regenerate flashcards-needed.json on a batch conflict", kind crew fix, home `resolveSharedConflicts` in `scripts/crew/crew.mjs`, `scripts/crew/batch.mjs`, signature `left out of the batch: <path> conflicts with main (<path>).; merge fix queued` (shared with I-0021; the board's count of exclusions naming the file is the measure), evidence "2026-W48 M4; 2026-11-28 C4; 17 exclusions 2026-11-23 to 2026-11-28, rising 1, 2, 3, 4, 7" |
| A status-only tracker absorbs its table into the status block (2026-11-26 C1; board exclusions on 2026-11-24 and 2026-11-25) | M4 | I-0044 "End a tracker status block at its first table row", kind crew fix, home `scripts/crew/batch.mjs` (`trackerLines`), signature `left out of the batch: merged onto main's latest state, <path> fails npm run check:content (it could not join the hourly batch):; merge fix queued`, evidence "2026-W48 M4; 2026-11-26 C1; 8 EFMP-409 exclusions; a both-sides status change dropped theirs' G2 rows" |
| MCQ answer keys cluster on one letter (2026-11-25 C8, 2026-11-26 C5, 2026-11-27 C4, 2026-11-28 C5) | S1 | I-0045 "Author skill spreads MCQ answer keys", kind skill, home `.claude/skills/author-unit/SKILL.md`, signature `mcq option key clustering`, evidence "2026-W48 S1; four digests; EFMP-301 U7, EFMP-304 U6, GCCE-400 U6, EFPG-402 U1, EFPC-411 U2" |
| Constitution citations predate the Twenty-seventh Amendment (2026-11-23 C5, 2026-11-24 C9, 2026-11-25 C9) | S1 | I-0046 "Author skill cites the Constitution's current text", kind skill, home `.claude/skills/author-unit/SKILL.md`, signature `article n was omitted from the constitution by the twenty-seventh amendment act, n (article n, effective n november n)`, evidence "2026-W48 S1; three digests; GCCE-400 Unit 3 reviews 7558a5eb and 52caad24" |

## Registry status changes (D1)

Slot is the first harvest (`00` or `12`, Asia/Karachi) after the change was live; the crew's tick pulls
main every 15 minutes.

| Row | Change | Slot | Basis |
|---|---|---|---|
| I-0032 | `proposed` to `adopted` | 2026-11-22-12 | #689 merged 2026-11-22 02:10 UTC (07:10 PKT) |
| I-0033 | `proposed` to `adopted` | 2026-11-22-12 | #690 merged 2026-11-22 02:13 UTC (07:13 PKT) |
| I-0034 | `proposed` to `adopted` | 2026-11-22-12 | #692 merged 2026-11-22 05:05 UTC (10:05 PKT) |
| I-0035 | `proposed` to `adopted` | 2026-11-22-12 | #693 merged 2026-11-22 05:07 UTC (10:07 PKT) |
| I-0036 | `proposed` to `adopted` | 2026-11-22-12 | #694 merged 2026-11-22 05:11 UTC (10:11 PKT) |
| I-0037 | new, `adopted` | 2026-11-22-12 | PR #682 merged 2026-11-22 01:26 UTC (06:26 PKT): "A retry accepts commits an earlier attempt left on the job branch", kind crew fix, home `scripts/crew/checks.mjs` (`workMade`), `finishSuccess` in `scripts/crew/crew.mjs`, signature empty (it shares I-0002's detector line, whose rate is not a measure of this fix), evidence "PR #682; 2026-W47 F11; efpg-401-u01-plan_illustrations went gate_red after attempt 1 committed and died on an auth error" |
| I-0038 to I-0046 | new, `proposed` | | exactly as the Promoted table lists them |

## Deferred

- **Course overviews introduce only Unit 1** (2026-11-23 C4, 2026-11-24 C6): two days, but an
  `overview_refresh` stage re-opens every unit's G2 and any accepted G3 for the course. The owner should
  pick the moment (before G3 sign-off).
- **`parseOverview` accepts only `## Course learning outcomes`** (2026-11-24 C2, 2026-11-27 C7): two days and a
  small fix in `scripts/notebook-studio/describe.mjs:53`, but ADR-0040 (2026-11-28) moves new video work to
  content packs, and the slot limit is reached. First in line next week if a teaser or pack script trips it.
- **A script-path check for skills** (2026-11-22 C1, 2026-11-23 C6): two days, one incident (studio-teaser).
  A `FULL_GATES` entry needs a CI step (owner-only `ci.yml`, `check-docs-sync` asserts both); recheck.
- **Codex's dated reset** (2026-11-27 C2, I-0013 effect on 2026-11-28): extends I-0013 in
  `scripts/crew/workers.mjs:215`. One digest day; recheck next week before choosing a date and time-zone
  parse.
- **Constitution currency and MCQ spread in the review skill, and a key-spread gate** (2026-11-27 C3, C4):
  the review-unit skill and every gate script are bound review inputs; an edit re-opens the corpus. Owner.
- **`glossary.json` runs RLS and e2e on content PRs** (2026-11-25 C3): owner-only `ci.yml:62`.
- **`tick.sh` keeps conflict markers on a failed merge** (2026-11-25 C4): one day; high impact if it recurs.
- **Tracked git-ignored flashcard decks** (2026-11-28 C3): one day; untrack once it recurs (M4 restores
  them after regeneration in the meantime).
- **Concurrent authors collide on shared `sources/texts/*.md`** (2026-11-25 C6, 2026-11-26 C3): 21 of 54
  exclusions name one, but serialising authors in a course or merging prose source files is a planner design
  choice with real trade-offs (throughput against merge fixes). Ask the owner before a task.
- **Stale desk reports re-queue repaired findings** (2026-11-24 C4), **Urdu SVG mirroring and occlusion**
  (2026-11-25 C7), **RLM marks in Urdu SVG labels** (2026-11-28 C7), **librsvg and `direction="rtl"`**
  (2026-11-24 C7), **glossary splice** (2026-11-24 C8; `mergeGlossary` already handles the batch case),
  **social caption length** (2026-11-25 C10), **build heap** (2026-11-26 C6), **media auth probe**
  (2026-11-26 C8), **YouTube tags, playlist IDs and NotebookLM token expiry** (2026-11-28 C8 to C10), **PHR ID
  scheme** (2026-11-27 C6), **stale feature task ticks** (2026-11-24 C3): one day each.
- **Presenter identity across teaser shots** (2026-11-21 C2, 2026-11-22 C7, 2026-11-23 C8): three days, but a
  recipe enhancement for the owner, now superseded for new work by ADR-0040.
- **Agent reference is stale** (W46 F7, fourth week): no reader has hit it; the docs slot goes to D1.
- **CI does not run `npm run test:crew`** (sixth week): owner-only file.

## Rejected

- **gflow "Error executing tool" for billed clips** (2026-11-22 C6, 2026-11-23 C7): the repository recovery
  shipped in Feature 030 (`scripts/media/producers/gflow-video.mjs`); the logging bug is in the external CLI.
- **Media work held the course focus** (2026-11-22 C2): fixed in `scripts/crew/planner.mjs` (`holdsFocus`);
  rejected in W47 too.
- **QG2 scored site addresses low** (2026-11-22 C4) and **media pacing reset before the gap** (2026-11-26 C7):
  fixed in the same PRs that found them.
- **A producer test leaked a quota record** (2026-11-22 C5): fixed with `MEGA_BOOK_MEDIA_QUOTA_FILE`; one day.
- **Stacked PR merged into a merged base** (2026-11-22 C3): one owner-session incident; no crew path.
- **2023 Census literacy discrepancy** (2026-11-24 C10), **"Accommodation" sense split** (2026-11-26 C9) and
  **Urdu topic typos found by flashcard jobs** (2026-11-26 C10): unit content or frozen-terminology matters
  for the unit's repair, G5 and the owner, not maintenance.

## Effects of adopted items

- I-0001 (reap each job alone): 154 cron errors 2026-11-23 to 2026-11-25, all one job pinned by a missing
  brief; the other jobs kept reaping, so the I-0001 property held. 0 on 2026-11-26. The per-job gap is M3.
- I-0005 (content-status before the batch gate): 8 signals on 2026-11-24 and -25, traced to `trackerLines`
  (2026-11-26 C1), not to stale content-status; 0 growth on 2026-11-27. Worked; the cause is M4.
- I-0007, I-0009, I-0011 (content-status in fresh worktrees): 0 signals every day. Worked.
- I-0013 (cool until the provider reset): relative resets cooled correctly (agy and agy_claude to
  2026-12-03, a 161 h reset); Codex's dated form is missed (Deferred).
- I-0020 (SVG check in the brief): 0 figure-geometry failures until 2026-11-27, when PRs #931 and #936
  failed on the CI font gap. Mostly worked; M2 adds the flag.
- I-0021 and I-0026 (tracker row merge): course `tasks.md` exclusions fell from 21 on 2026-11-24 to 1 a day
  from 2026-11-26; the rest name shared source texts and the flashcards coverage file. Worked for rows.
- I-0025 (opencode off distill): 0 signals. Worked.
- I-0028 (skip digest handoffs): 0 echo clusters. Worked.
- I-0029 (G2 refresh after English edits): illustrate workers now refresh on their own (2026-11-27); the
  remaining 19 failures come from translation files the rule does not name (M2).
- I-0032 (lowercase course code): the three `invalid unit or stage` clusters in `~/.crew/mega-book/intel/clusters.json`
  last grew on 2026-11-18; 0 signals since adoption. Worked.
- I-0033 (CI font mode): no effect yet, because no brief asks for it (2026-11-28 C6); M2.
- I-0034 (provider config and auth refund): the model-not-supported cluster last grew on 2026-11-18; 0 since
  adoption, and quota 429s took the quota path. Worked so far.
- I-0035 (duplicate unit-stage key is a conflict): the two-G2-rows clusters last grew on 2026-11-15; 0 since
  adoption. Worked so far.
- I-0036 (plan_illustrations leaves Urdu alone): the Urdu-marker handoff clusters last grew on 2026-11-18; 0
  since adoption. Worked so far.
- Other adopted rows: not named by any digest this week.

## Retirement

- None. Every adopted row's signal is either gone with its home still needed, or still being measured.
