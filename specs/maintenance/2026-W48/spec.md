# Maintenance spec, 2026-W48

Survey window: 2026-11-21 to 2026-11-29 (origin/main at `32c9baabb`). Inputs: `git log --since=2026-11-21`
on origin/main (1,937 commits, 1,324 non-merge, 57 non-merge in `scripts/`), the 2026-W47 survey
(`specs/maintenance/2026-W47/`), `specs/intelligence/daily/2026-11-22.md` through `2026-11-28.md`
(`2026-11-21.md` was read by W47 and is re-read here only where a candidate recurred),
`specs/intelligence/registry.md` (I-0001 to I-0036), the crew board (`~/.crew/mega-book/board.json` and
`BOARD.md`, generated 2026-11-28 21:01 UTC) and the standing checks in
`.claude/skills/weekly-maintenance/references/survey-checklist.md`.

## Findings

### F1. All six W47 tasks and PR #682 merged on 2026-11-22; the registry still lists I-0032 to I-0036 as proposed
- **Evidence:** PRs #689 (M1, 02:10 UTC), #690 (M2, 02:13), #692 (M3, 05:05), #693 (M4, 05:07), #694 (M5,
  05:11) and #696 (D1, 05:13) merged on 2026-11-22, that is 07:10 to 10:13 PKT. The code is live:
  `scripts/prepare-gate-evidence.mjs:150` (I-0032), `scripts/measure-figure-text.mjs:28,52` (I-0033),
  `scripts/crew/workers.mjs:170` (I-0034, `PROVIDER_RE`), `scripts/crew/batch.mjs:124` (I-0035) and
  `scripts/crew/crew.mjs:552` (I-0036). `specs/intelligence/registry.md` rows I-0032 to I-0036 still read
  `proposed` with an empty **Adopted** slot. PR #682 (`workMade` in `scripts/crew/checks.mjs:15`, a retry
  accepts the commits an earlier attempt left) merged 2026-11-22 01:26 UTC (06:26 PKT) and has no row;
  W47 F11 asked for one once it merged.
- **Why it matters:** the harvest measures only `adopted` rows, so six live fixes are unmeasured.

### F2. G3 reviews start before the deploy includes the unit, so every freshly touched unit escalates
- **Evidence:** `stagesFor` (`scripts/crew/planner.mjs:66-68`) queues `review_en` as soon as the unit is on
  main. `renderStep` (`scripts/crew/crew.mjs:550`) then tells the reviewer to record `render-review` as
  unavailable when `~/deploy/deployed-sha` differs from HEAD on the unit's directories, and an unresolved
  `uncertain` finding makes the disposition `escalate`. The CI-gated deploy runs hours behind main
  (EFMP-409 U2 was reviewed on `5533bee` at 04:09 while production was on `074ab1145` from 02:00). Dailies
  2026-11-24 C5, 2026-11-25 C2, 2026-11-26 C2, 2026-11-27 C1 and 2026-11-28 C2: 18 review reports in five
  days (GCCE-400, EFMP-301, -303, -304, -408, -409, EFPG-402, EFPC-411, GENT-401). W47 deferred the
  2026-11-16 C1 form of this ("one day; a governance call"); it is now the week's largest cluster.
- **Why it matters:** each escalate costs a review run and a re-review, and blocks translate. Waiting for
  the deploy keeps the render evidence ADR-0019 asks for; the earlier proposals (treat the gap as advisory
  in `render-inspect.mjs` or the review skill) would weaken it and change a bound review input.

### F3. Workers run the SVG check without `--ci-fonts`, so I-0033 has had no effect
- **Evidence:** the brief's common rule (`scripts/crew/brief.mjs:4`) and `STAGE_TASK.refresh_figures`
  (`scripts/crew/crew.mjs:562`) say `node scripts/measure-figure-text.mjs <svgs>` with no flag. Batch PRs #931
  and #936 passed locally and failed CI's `figure-geometry` job on EFPG-402 Units 2 and 4; two `cifix`
  jobs (`batch-20261127-1300-cifix1`, `batch-20261127-1517-cifix1`) reproduced the failure with
  `--ci-fonts`. Daily 2026-11-28 C6 and its I-0033 effect line; the class recurs from 2026-11-13 C5 and
  2026-11-19 C3.
- **Why it matters:** the flag W47 M2 built is the measurement CI makes, but no brief asks for it.

### F4. Translate jobs stale their unit's G2 evidence and lose attempt 1
- **Evidence:** `inScope` (`scripts/lib/review-evidence.mjs:301-305`) binds every course path that names the
  unit, so the `specs/content/<course>/translations/unit-NN/handoff.md` and Urdu concept labels a translate
  job writes make the G2 en-draft manifest stale. The I-0029 rule (`g2Refresh`, `scripts/crew/brief.mjs:5`)
  covers only English unit files and the figures, sources, coverage and concepts tables. Dailies 2026-11-23
  C2 (all three GCCE-400 translates failed attempt 1; 11 failures in 24 h) and 2026-11-28 C1 (EFPG-402 Units
  6, 7 and 8; 8 failures). Excluding `translations/` in `bound` would change a review-evidence library and
  stale every manifest, so the brief is the safe lever.
- **Why it matters:** one wasted attempt per translate job, every course.

### F5. A merge fix whose merge brings no work file is rejected as PHR-only
- **Evidence:** `finishSuccess` (`scripts/crew/crew.mjs:1036`) fails any job whose diff since launch has no
  work file. A merge fix on a branch that already carries main's values commits a merge with no file
  change of its own, so a correct fix reads as "the worker committed only a PHR". Dailies 2026-11-25 C5,
  2026-11-26 C4 and 2026-11-27 C5: 6 failures (`gent-401-u05-author-conflict3`,
  `efmp-407-u01-repair_en-r1-conflict1`, `social-2026-11-26-roundup-conflict1`, whose attempt 2 had to merge
  a newer main only to make a diff).
- **Why it matters:** a finished fix burns its attempts and delays the parent job's batch.

### F6. A worktree without `.crew/brief.md` pinned a finished job in reap for three days
- **Evidence:** `writePhr` (`scripts/crew/crew.mjs:914`) reads `join(j.worktree, '.crew', 'brief.md')` with no
  fallback. `gcce-400-u07-author` finished clean (3 commits, 14/14 gates) but its worktree lost `.crew/`;
  every tick threw ENOENT, and `reap` (`:1080-1089`) logs and leaves the job `running`. Dailies 2026-11-23
  C1 (22 cron errors), 2026-11-24 C1 (101) and 2026-11-25 C1 (31); cleared by hand before 2026-11-26.
- **Why it matters:** one missing file held a launch slot and a gate-green unit out of every batch for
  more than 60 hours. The code gap is still there.

### F7. `specs/studio/flashcards-needed.json` is now the top batch-conflict file
- **Evidence:** board history since 2026-11-21: 54 conflict exclusions; by day the flashcards file went
  1, 2, 3, 4, 7 (2026-11-23 to 2026-11-28; 17 total), while course `tasks.md` exclusions fell from 21 on
  2026-11-24 to 1 a day. The file is generated (`scripts/build-studio-index.mjs:193-197`, `--coverage`), but
  `resolveSharedConflicts` (`scripts/crew/crew.mjs:1295-1321`) only resolves trackers, `glossary.json` and
  `static/content-status.json`, so a generated file conflict becomes a merge-fix job. Daily 2026-11-28 C4.
- **Why it matters:** every parallel flashcards job collides on it, and the count is rising with the
  flashcards stage.

### F8. A tracker whose only level-two heading is its status block loses the other side's new rows
- **Evidence:** `trackerLines` (`scripts/crew/batch.mjs:90-94`) reads a `## Status:` block through the next
  `## ` heading. `specs/content/efmp-409/tasks.md` has no heading after line 3, so its whole table becomes
  one status block, and a both-sides change takes ours (`batch.mjs` `r.status` branch), silently dropping
  theirs' new G2 rows. The batch then fails `check:pipeline-gate`: 8 "merged onto main's latest state"
  exclusions on 2026-11-24 and -25 (EFMP-409 Units 3, 4 and 5). Daily 2026-11-26 C1. Only efmp-409 has this
  shape on main today (checked all 11 trackers with a status block).
- **Why it matters:** a merge that drops a tracker row is silent data loss; the gate only catches it
  when the dropped row is a G2 pointer.

### F9. MCQ answer keys cluster on one letter, and constitutional citations go stale, in every review cycle
- **Evidence:** MCQ keys: dailies 2026-11-25 C8, 2026-11-26 C5, 2026-11-27 C4 and 2026-11-28 C5 (EFMP-301 U7
  8 of 10 B, EFMP-304 U6 9 of 10 B, GCCE-400 U6 D never keyed, EFPG-402 U1 D never keyed, EFPC-411 U2 6 of 10
  B). `.claude/skills/author-unit/SKILL.md:167` asks for "letter + one-line justification" and says nothing
  about spread. Constitution currency: dailies 2026-11-23 C5, 2026-11-24 C9 and 2026-11-25 C9 (GCCE-400 U3
  cited Article 184, omitted by the Twenty-seventh Amendment Act, 2025); author-unit has no rule on the
  current text.
- **Why it matters:** both are found by G3 every cycle and fixed by a repair job; one authoring rule each
  prevents them. A content gate for the key spread would stale every G2 manifest (gate scripts are bound),
  and the review skill is a bound G3 input (`scripts/lib/review-evidence.mjs:236`), so only the author
  skill is a safe home this week.

### F10. ADR-0031's status line does not record ADR-0040's amendment
- **Evidence:** `history/adr/0040-content-pack-v2-supersedes-the-teaser-model.md:8-10` amends ADR-0031 (its
  Remotion project and Kaggle job serve pack compositions in any locale). `history/adr/0031-video-studio-sub-project.md:5`
  and its register row (`history/adr/README.md:75`) do not say so. Every other link checked resolves; the
  register has 40 rows for 40 files.
- **Why it matters:** a reader of ADR-0031 misses a live amendment. Deferred to the next `maint_adr` run
  (slot limit); it is a one-line hygiene fix.

### F11. Standing checks
- **Crew tests:** `node --test tests/crew/*.test.mjs`: 227 pass, 0 fail (W47: 150).
- **Growth:** `scripts/crew/crew.mjs` is 2,067 lines (W47: 1,731); `scripts/crew/*.mjs` total 5,135. Functions
  over 80 lines in it: `managePrs` (91), `tick` (90), `launchQueued` (83), `handleCommand` (83), `plan` (81).
  New modules this week have tests: `owner-queue.mjs` (`tests/crew/owner-decisions.test.mjs`),
  `media/pacing.mjs` (`tests/crew/media-pacing.test.mjs`), `social/updates.mjs`
  (`tests/unit/social-updates.test.mjs`), `issue-sync.mjs` (`tests/unit/issue-sync.test.mjs`).
- **Red jobs:** 1 on the board: `efmp-408-u04-author`, "could not join a batch after 5 merge fixes"
  (`glossary.json` and `specs/content/efmp-408/tasks.md`, 2026-11-25). A lead action.
- **PHR hygiene:** 598 PHRs added since 2026-11-21; none lacks a Handoff section. 60 duplicate `2026NNNN`
  prefixes in `history/prompts/general/`; `get_next_id` in `.specify/scripts/bash/create-phr.sh` still
  scans only 4-digit names (daily 2026-11-27 C6, one day). Recorded.
- **Agent reference:** `.specify/memory/agent-reference.md` "Active Technologies" still ends at 017 and
  "Recent Changes" lists only 001 (fourth week). Features 029 to 038 and ADR-0036 to ADR-0040 are absent.
- **CI:** `.github/workflows/ci.yml:218-221` runs `npm test` and `npm run test:review`, not
  `npm run test:crew` (`package.json:42`). Sixth week; owner-only file.
- **Backlog and gaps:** not re-audited this week.

### Not acted on this week (owner territory or one day)
- **Course overviews still introduce only Unit 1** (2026-11-23 C4, 2026-11-24 C6; GCCE-400, EFPG-401,
  GICP-400, GUHQ-301): an `overview_refresh` stage re-opens every unit's G2 and accepted G3 for the course,
  so the owner should decide when.
- **`glossary.json` makes content PRs run RLS and e2e** (2026-11-25 C3): the `content` classifier at
  `.github/workflows/ci.yml:62` omits it; CI is owner-only.
- **MCQ key spread as a gate, check-bloom-bands skipping 7 courses** (2026-11-27 C3): gate scripts are
  bound review inputs; an edit re-opens corpus G2. Owner decision.
- **Constitution currency in the review skill**: bound G3 input (F9).
- **Codex's dated reset is not parsed** (2026-11-27 C2, I-0013 effect 2026-11-28): `resetMinutes`
  (`scripts/crew/workers.mjs:215`) reads only relative resets, so codex (24 strikes, reset 2026-12-18)
  wakes every 6 h for a wasted turn. One digest day plus an effect line; recheck next week.
- **`tick.sh` leaves conflict markers when the control checkout cannot merge main** (2026-11-25 C4,
  `scripts/crew/tick.sh:16`): one day, but it halts the crew when it happens. Recheck.
- **61 git-ignored flashcard decks are still tracked** (2026-11-28 C3, `.gitignore:152`): one day; low
  risk to untrack once it recurs.
- **`parseOverview` accepts one heading** (2026-11-24 C2, 2026-11-27 C7; `scripts/notebook-studio/describe.mjs:53`):
  two days, but the content pack plan (ADR-0040) is replacing the teaser flow it serves; slot limit.
- **Stale desk reports re-queue repaired findings** (2026-11-24 C4), **Urdu SVG transforms and bidi marks**
  (2026-11-25 C7, 2026-11-28 C7), **YouTube tags, playlist IDs and NotebookLM auth** (2026-11-28 C8 to C10),
  **media auth probe** (2026-11-26 C8), **build heap** (2026-11-26 C6): one day each.
- **ADR suggestions:** the review-cycle re-authorisation protocol and the G3/G5 signing runner (carried
  from W46), plus holding reviews for the deploy if the owner wants it recorded beyond the planner (F2).

## Goals for this week

- **G1.** The registry records W47's adoptions, PR #682 and this week's proposals (F1).
- **G2.** The planner holds G3 and G5 reviews until the deploy includes the unit (F2).
- **G3.** Briefs ask for the CI-font SVG check and a G2 refresh after any unit-scoped course file (F3, F4).
- **G4.** A merge fix that merged main succeeds, and a missing brief file cannot pin a job in reap (F5, F6).
- **G5.** The batch resolves `flashcards-needed.json` conflicts and keeps both sides' rows in a status-only tracker (F7, F8).
- **G6.** The author skill spreads MCQ keys and cites the Constitution's current text (F9).
