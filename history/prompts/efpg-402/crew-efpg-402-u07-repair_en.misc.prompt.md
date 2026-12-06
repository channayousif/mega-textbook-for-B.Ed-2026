---
id: crew-efpg-402-u07-repair_en
title: crew repair_en EFPG-402 unit 7
stage: misc
date: 2026-12-07
surface: agent
model: LongCat-2.5
feature: efpg-402
branch: crew/efpg-402-u07-repair_en
user: crew
command: crew repair_en
labels: ["crew", "claude_crew", "repair_en"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - docs/semester-4/efpg-402/unit-07/topic-01.mdx
 - docs/semester-4/efpg-402/unit-07/topic-02.mdx
 - docs/semester-4/efpg-402/unit-07/topic-03.mdx
 - docs/semester-4/efpg-402/unit-07/topic-04.mdx
 - docs/semester-4/efpg-402/unit-07/topic-05.mdx
 - docs/semester-4/efpg-402/unit-07/unit-assessment.mdx
 - history/prompts/efpg-402/crew-efpg-402-u07-repair_en.misc.prompt.md
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-07/topic-01.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-07/topic-02.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-07/topic-03.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-07/topic-04.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-07/topic-05.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-07/unit-assessment.mdx
 - specs/content/efpg-402/coverage/unit-07.md
 - specs/content/efpg-402/figures/unit-07.md
 - specs/content/efpg-402/reviews/unit-07/G2/20261206T235624505Z-gates.json
 - specs/content/efpg-402/reviews/unit-07/G2/logs-20261206T235624505Z/check-bloom-bands.txt
 - specs/content/efpg-402/reviews/unit-07/G2/logs-20261206T235624505Z/check-concept-graph.txt
 - specs/content/efpg-402/reviews/unit-07/G2/logs-20261206T235624505Z/check-depth-gate.txt
 - specs/content/efpg-402/reviews/unit-07/G2/logs-20261206T235624505Z/check-docs-sync.txt
 - specs/content/efpg-402/reviews/unit-07/G2/logs-20261206T235624505Z/check-figures.txt
 - specs/content/efpg-402/reviews/unit-07/G2/logs-20261206T235624505Z/check-no-answer-keys.txt
 - specs/content/efpg-402/reviews/unit-07/G2/logs-20261206T235624505Z/check-no-em-dash.txt
 - specs/content/efpg-402/reviews/unit-07/G2/logs-20261206T235624505Z/validate-content.txt
 - specs/content/efpg-402/sources/unit-07.md
 - specs/content/efpg-402/tasks.md
 - static/img/figures/efpg-402/unit-07/fig-U7-10.dark.svg
 - static/img/figures/efpg-402/unit-07/fig-U7-10.svg
 - static/img/figures/efpg-402/unit-07/fig-U7-10.ur.dark.svg
 - static/img/figures/efpg-402/unit-07/fig-U7-10.ur.svg
 - static/img/figures/efpg-402/unit-07/fig-U7-3.dark.svg
 - static/img/figures/efpg-402/unit-07/fig-U7-3.svg
 - static/img/figures/efpg-402/unit-07/fig-U7-3.ur.dark.svg
 - static/img/figures/efpg-402/unit-07/fig-U7-3.ur.svg
tests:
 - npm run check:content
 - scripts/heavy.sh node scripts/measure-figure-text.mjs <edited SVGs>
 - scripts/heavy.sh node scripts/measure-figure-text.mjs --ci-fonts <edited SVGs>
---

## Prompt

# Crew job efpg-402-u07-repair_en

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u07-repair_en`.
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
- (efpg-402-u07-slides, slides, qwen) Unit 7 topics are all still `translation_status: draft` with G3 en / G5 ur open in tasks.md, and the blocking `sources` finding (NCP assessment attribution) is untouched, being out of a slides job's scope.
- (efpg-402-u07-slides, slides, qwen) If any review changes a Summary or Explanation, edit `unit-07.json`, re-export BOTH `.pptx`, then re-run `build-studio-index.mjs` last, or the download url drops out of the index.
- (efpg-402-u07-slides, slides, qwen) `topic-01.mdx:43` still has the duplicated "gathering, gathering," the earlier review flagged; the deck works around it, a repair job should fix the source.
- (efpg-402-u07-review_en, review_en, claude_crew) `sources` fails, so the unit cannot be certified until the NCP assessment attribution is repaired (bind a supporting assessment source, or correct the attribution and disclose the unretrievable reliance), then a fresh bundle and reviewer.
- (efpg-402-u07-review_en, review_en, claude_crew) `render-review` is unavailable because deployed `9d45720686522bf6f9cb5678852f14e29eb5b08f` differs from HEAD `8a962478456e763a24f6cccfbc7961d0651300ae` on `index.mdx` and `fig-U7-11.webp`; visual accessibility stays unverified.

## Response snapshot

Applied every finding of the latest G3 report for EFPG-402 Unit 7 in English and Urdu: removed the unsupported National Curriculum attribution for the assessment content and disclosed the unretrievable Aggarwal and Sindh DCAR reliance, fixed the duplicated word in topic-01, rebalanced the MCQ keys to A2/B3/C2/D3, aligned fig-U7-3 and fig-U7-8 prompts and fig-U7-3 alt text to the rendered SVGs, corrected fig-U7-10 from five rows to four across all variants, and corrected the BSCS ERIC record to ED502570. Refreshed the G2 gate evidence, appended the G3 repair row with G3 left unticked, and check:content passes 14/14.

## Outcome

- Impact: repair_en for EFPG-402 Unit 7 by claude_crew (attempt 1).
- Tests: npm run check:content passed 14/14; measure-figure-text exited 0 on all eight edited SVGs with the default and --ci-fonts faces.
- Files: 32 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Resolved all seven G3 findings for EFPG-402 Unit 7 (blocking sources attribution, duplicate word, MCQ key balance, fig-U7-10 count, fig-U7-3 and fig-U7-8 prompt alignment, BSCS ERIC number) in English and Urdu, refreshed G2 evidence at 2e9b6638a, and appended the G3 repair row. G3 stays open and unticked.
- Decisions the team must respect: the assessment theory now rests on Aggarwal (declared unretrievable, D-2026-0001) and the bound BSCS 5E excerpt; ncp-science-2022 is credited only with the SLO and curriculum context for U7-01 and U7-04. G3/G5 remain advisory; this job certifies nothing.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the branch touches a protected path). A fresh independent G3 review of the repaired bytes is still required.
- Notes for the next job on this unit:
  - render-review remains unavailable because the deployed SHA differs from the reviewed HEAD on docs/semester-4/efpg-402/unit-07/index.mdx and static/img/figures/efpg-402/unit-07/fig-U7-11.webp; visual accessibility is still unverified. This is a tooling and deploy-identity limitation, not a content defect.
  - The G3 report's assessment-solutions.md still records the old MCQ key A1/B8/C1/D0; the repaired key is D,A,B,C,D,A,B,C,D,B (A2/B3/C2/D3). A fresh reviewer should re-solve rather than reuse the old derivation.
  - sources/unit-07.md now claims ncp-science-2022 only for U7-01 and U7-04; coverage/unit-07.md and the unverifiable-sources bullets were aligned to exactly those IDs to satisfy the depth gate's scope agreement.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS; measure-figure-text PASS (default and --ci-fonts)
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
