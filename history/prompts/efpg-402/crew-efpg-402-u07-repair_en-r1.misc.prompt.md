---
id: crew-efpg-402-u07-repair_en-r1
title: crew repair_en EFPG-402 unit 7
stage: misc
date: 2026-12-07
surface: agent
model: claude_crew
feature: efpg-402
branch: crew/efpg-402-u07-repair_en-r1
user: crew
command: crew repair_en
labels: ["crew", "claude_crew", "repair_en"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/efpg-402/tasks.md
 - history/prompts/efpg-402/crew-efpg-402-u07-repair_en-r1.misc.prompt.md
tests:
 - npm run check:content
---

## Prompt

# Crew job efpg-402-u07-repair_en-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u07-repair_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Apply the findings of the latest G3 report under specs/content/efpg-402/reviews/unit-07/G3/. Make the smallest edits that resolve each finding, then append a new tracker row for Unit 7 G3 whose Suggestion begins "advisory: revise; repairs applied" and names the report. Leave G3 unticked.

Follow `.claude/skills/revise-topic/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFPG-402 Unit 7 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpg-402/`, and `static/img/figures/efpg-402/unit-07/`.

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
From `specs/content/efpg-402/reviews/unit-07/G3/20261202T210304Z-g3-desk-3fe5a223.json` (disposition: revise). Resolve each one:
- [blocking] sources: topics 7.1-7.5 attribute assessment definitions, the formative/summative distinction, assessment techniques and tools, achievement-test construction and diagnostic testing to the National Curriculum of Pakistan 2022-23 Science progression grid. The bound excerpt (specs/content/efpg-402/sources/texts/ncp-science-2022.md, 11 excerpts) contains no assessment content, and the full 74-page PDF checked on 2026-11-27 contains none either (only a foreword mention of aligning assessments to SLOs). The co-cited Aggarwal monograph and Sindh DCAR curriculum are declared unretrievable, and the ...
- [advisory] docs/semester-4/efpg-402/unit-07/topic-01.mdx:43 duplicates a word: "gathering, gathering, and synthesizing". The Urdu mirror already reads correctly (topic-01.mdx ur: "حاصل کرنے، جمع کرنے اور ان کی ترکیب کرنے").
- [advisory] docs/semester-4/efpg-402/unit-07/unit-assessment.mdx MCQ correct keys are distributed A: 1, B: 8, C: 1, D: 0. Option D is never the key and B carries 8 of 10 keys; all items and distractors are unambiguous, but balancing the key distribution across A-D is recommended.
- [advisory] static/img/figures/efpg-402/unit-07/fig-U7-10.svg shows four misconception rows (Plant Respiration, Falling Bodies, Electric Current, Heat vs Temperature) and its manifest prompt says four rows, but the SVG caption ("Five common secondary science misconceptions...") and the alt text at docs/semester-4/efpg-402/unit-07/topic-05.mdx:49 and specs/content/efpg-402/figures/unit-07.md:16 say five.
- [advisory] Figure/manifest prompt mismatches: fig-U7-3 prompt specifies five rows including "Teacher action following results" but the SVG has four (no such row; the alt text still lists "impact on instruction"); fig-U7-8 prompt specifies four content sub-topics and four cognitive levels (Remember, Understand, Apply, Analyze) but the SVG has three content rows and three cognitive columns with Apply/Analyze combined.
- [advisory] specs/content/efpg-402/sources/unit-07.md:9 cites the BSCS 5E report as "ERIC ED536125", while the bound excerpt specs/content/efpg-402/sources/texts/bscs-2006-5e.md:6 and specs/content/efpg-402/sources/unit-05.md:8 cite ERIC ED502570. One record number is wrong.
- [uncertain] Render and print inspection (360px viewport, content-table scrolling, desktop layout, A4 print, figure clipping, rendered reading order) could not be performed. The crew brief prohibits npm run build, a dev server and Playwright, and the production site is not the reviewed input: deployed SHA 9d45720686522bf6f9cb5678852f14e29eb5b08f differs from HEAD 8a962478456e763a24f6cccfbc7961d0651300ae on docs/semester-4/efpg-402/unit-07/index.mdx and static/img/figures/efpg-402/unit-07/fig-U7-11.webp. render-review is recorded as unavailable (exit 1). Visual accessibility remains unverified; structura...

## Notes from earlier jobs on this unit
- (efpg-402-u07-repair_en, repair_en, claude_crew) render-review stays unavailable (deployed SHA differs from the reviewed HEAD on `index.mdx` and `fig-U7-11.webp`), so visual accessibility remains unverified; this is a deploy-identity/tooling limitation, not a content defect.
- (efpg-402-u07-repair_en, repair_en, claude_crew) the G3 report's `assessment-solutions.md` still records the old MCQ key A1/B8/C1/D0; the repaired key is A2/B3/C2/D3 (D,A,B,C,D,A,B,C,D,B), so a fresh reviewer must re-solve rather than reuse that derivation.
- (efpg-402-u07-repair_en, repair_en, claude_crew) `sources/unit-07.md` and `coverage/unit-07.md` now credit `ncp-science-2022` only with the SLO/curriculum context for U7-01 and U7-04; the depth gate's scope-agreement check depends on that exact ID set, so keep the two files in sync.
- (efpg-402-u07-slides, slides, qwen) Unit 7 topics are all still `translation_status: draft` with G3 en / G5 ur open in tasks.md, and the blocking `sources` finding (NCP assessment attribution) is untouched, being out of a slides job's scope.
- (efpg-402-u07-slides, slides, qwen) If any review changes a Summary or Explanation, edit `unit-07.json`, re-export BOTH `.pptx`, then re-run `build-studio-index.mjs` last, or the download url drops out of the index.

## Response snapshot

Verified all six content findings of the 20261202T210304Z G3 desk report are already resolved on main by 2e9b6638a, appended an unticked "advisory: revise; repairs applied" Unit 7 G3 tracker row naming the report, and left G3 open with check:content green.

## Outcome

- Impact: repair_en for EFPG-402 Unit 7 by claude_crew (r1 verification pass).
- Tests: npm run check:content passed (14/14 content gates).
- Files: 2 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Verified the six content findings of report 20261202T210304Z-g3-desk-3fe5a223.json are already resolved on main by 2e9b6638a (NCP assessment attribution removed with the unretrievable Aggarwal/DCAR reliance disclosed; topic-01 duplicate word fixed; MCQ key A2/B3/C2/D3 in EN and UR; fig-U7-3 four rows, fig-U7-8 three sub-topics and three cognitive levels, fig-U7-10 four rows across EN/UR light and dark; BSCS ERIC ED502570), and appended an unticked Unit 7 G3 tracker row naming the report.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this commit certifies nothing.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - render-review stays unavailable (deployed SHA 9d4572068 differs from the reviewed HEAD on `index.mdx` and `fig-U7-11.webp`), so visual accessibility remains unverified; this is a deploy-identity/tooling limitation, not a content defect.
  - The G3 report's `assessment-solutions.md` still records the old MCQ key A1/B8/C1/D0; the repaired key is A2/B3/C2/D3 (D,A,B,C,D,A,B,C,D,B), so a fresh reviewer must re-solve rather than reuse that derivation.
  - `sources/unit-07.md` and `coverage/unit-07.md` credit `ncp-science-2022` only with the SLO/curriculum context for U7-01 and U7-04; the depth gate's scope-agreement check depends on that exact ID set, so keep the two files in sync.
  - G2 evidence `20261206T235624505Z-gates.json` is current (`acceptGateEvidence` passes); no refresh was needed for this tasks.md-only change.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
