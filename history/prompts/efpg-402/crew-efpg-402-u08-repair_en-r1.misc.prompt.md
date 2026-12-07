---
id: crew-efpg-402-u08-repair_en-r1
title: crew repair_en EFPG-402 unit 8
stage: misc
date: 2026-12-07
surface: agent
model: claude_crew
feature: efpg-402
branch: crew/efpg-402-u08-repair_en-r1
user: crew
command: crew repair_en
labels: ["crew", "claude_crew", "repair_en"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efpg-402/crew-efpg-402-u08-repair_en-r1.misc.prompt.md
 - specs/content/efpg-402/tasks.md
tests:
 - npm run check:content
---

## Prompt

# Crew job efpg-402-u08-repair_en-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u08-repair_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Apply the findings of the latest G3 report under specs/content/efpg-402/reviews/unit-08/G3/. Make the smallest edits that resolve each finding, then append a new tracker row for Unit 8 G3 whose Suggestion begins "advisory: revise; repairs applied" and names the report. Leave G3 unticked.

Follow `.claude/skills/revise-topic/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFPG-402 Unit 8 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpg-402/`, and `static/img/figures/efpg-402/unit-08/`.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.

## Open findings from the latest G3 report
From `specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1.json` (disposition: revise). Resolve each one:
- [uncertain] render-review tooling limitation (carried from cycle 1, not a content defect): scripts/render-inspect.mjs exited 1 with 11 defects. 10 are "fig-U8-12..16: variant light/.dark not served" because section D builds geometry URLs as <id>.svg/<id>.dark.svg while those figures are .webp (HTTP 404 by construction). 1 is "topic-05: visible image did not load fig-U8-10.svg" (desktop natural=0x0), a lazy-load capture artifact: a targeted scroll-and-wait check (logs/fig-u8-10-load-check.txt) loads it (natural 266x150, complete=true), it serves HTTP 200 and its SVG geometry is clean. All 7 pages are clean at desktop 1280x900, narrow 360x780 and A4 print; all 20 schematic SVG variants are geometry-clean. Same WebP tool limitation recorded for Units 2 and 5. This is why the disposition is revise rather than pass: the contract requires render-review at exit 0 for a pass, and the tool cannot exit 0 on this unit's figure mix until section D uses the figure's actual extension or skips raster illustrations.

## Notes from earlier jobs on this unit
- (efpg-402-u08-review_en-r1, review_en, claude_crew) The only blocker to a `pass` is `scripts/render-inspect.mjs` section D hardcoding `.svg` for the five WebP illustrations; that is a repo tooling fix outside this unit's content scope, so do not repair content for those 10 defects.
- (efpg-402-u08-review_en-r1, review_en, claude_crew) `content-spec.md:535` asks for fig-U8-10 "from a bound source"; the unit now discloses the four-era periodization as its own synthesis and records the deviation in `sources/unit-08.md`. A future job that can bind a periodization source may close it.
- (efpg-402-u08-review_en-r1, review_en, claude_crew) The Urdu mirror is G5 scope and stays `translation_status: draft`; the English repairs were mirrored into it, but no G5 review has run.
- (efpg-402-u08-repair_en, repair_en, qwen) render-review still exits 1 on the WebP-as-SVG geometry URLs (fig-U8-12..16) plus a fig-U8-10 lazy-load artifact; assets serve HTTP 200 and pages are clean. This is a render-inspect.mjs tool limitation, not a content defect; do not "repair" the WebPs.
- (efpg-402-u08-repair_en, repair_en, qwen) The frozen review assessment-solutions.md still records the old MCQ key B,C,B,B,C,B,B,C,B,B; the repaired key is A,C,D,B,D,A,D,C,B,B (A2/B3/C2/D3). A fresh independent G3 (and G5 Urdu) review on the repaired bytes is still open.

## Response snapshot

Verified the cycle-2 G3 report's findings against the current bytes, found every content finding already resolved and no new content defect, recorded the tool limitation and the main fix that closes its ten WebP defects, appended the required unticked Unit 8 G3 tracker row, and passed check:content 14/14.

## Outcome

- Impact: repair_en for EFPG-402 Unit 8 by claude_crew (attempt 1).
- Tests: npm run check:content passed 14/14 in the job worktree.
- Files: 2 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Verified the cycle-2 G3 report `specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1.json` against the current bytes (all seven criteria pass; every cycle-1 content finding resolved; no new content defect), then appended the required Unit 8 G3 row beginning "advisory: revise; repairs applied" and naming the report, with G3 left unticked. No content edit was needed, so none was made.
- Decisions the team must respect: the report's only unresolved finding is a render-inspect.mjs tool limitation, not a content defect. Its ten WebP-as-SVG defects (fig-U8-12..16) are already fixed on main by 24514f93b (`probeFigures` drops `Kind: illustration`), so a fresh render-review on current bytes should no longer report them. The remaining fig-U8-10 below-fold lazy-load capture artifact is a separate tool suggestion (scroll before measuring) outside this unit's content scope. G3/G5 stay advisory; nothing is certified.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path). A fresh G3 review is expected next; the r1 review called itself the second and last cycle under ADR-0019, so the owner may need to authorize any further cycle in `specs/decisions/log.md`.
- Notes for the next job on this unit:
  - The r1 review ran its render check before the M5 tool fix merged, so its ten WebP defects are stale; `probeFigures` in `scripts/render-inspect.mjs` now skips `Kind: illustration` and a re-run probes only fig-U8-1..10.
  - `content-spec.md:535` asks for fig-U8-10 "from a bound source"; the unit discloses the four-era periodization as its own synthesis and records the deviation in `sources/unit-08.md`. A future job that can bind a periodization source may close it.
  - The Urdu mirror is G5 scope and stays `translation_status: draft`; the English repairs were mirrored into it, but no G5 review has run.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
