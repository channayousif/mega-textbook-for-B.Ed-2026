---
id: crew-efpg-402-u06-repair_en
title: crew repair_en EFPG-402 unit 6
stage: misc
date: 2026-12-07
surface: agent
model: claude
feature: efpg-402
branch: crew/efpg-402-u06-repair_en
user: crew
command: crew repair_en
labels: ["crew", "claude", "repair_en"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - docs/semester-4/efpg-402/unit-06/topic-01.mdx
 - docs/semester-4/efpg-402/unit-06/topic-02.mdx
 - docs/semester-4/efpg-402/unit-06/topic-03.mdx
 - docs/semester-4/efpg-402/unit-06/topic-04.mdx
 - docs/semester-4/efpg-402/unit-06/topic-05.mdx
 - docs/semester-4/efpg-402/unit-06/topic-06.mdx
 - docs/semester-4/efpg-402/unit-06/unit-assessment.mdx
 - history/prompts/efpg-402/crew-efpg-402-u06-repair_en.misc.prompt.md
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-06/topic-01.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-06/topic-02.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-06/topic-03.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-06/topic-04.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-06/topic-05.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-06/topic-06.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-06/unit-assessment.mdx
 - specs/content/efpg-402/coverage/unit-06.md
 - specs/content/efpg-402/reviews/unit-06/G2/20261206T231206164Z-gates.json
 - specs/content/efpg-402/reviews/unit-06/G2/logs-20261206T231206164Z/check-bloom-bands.txt
 - specs/content/efpg-402/reviews/unit-06/G2/logs-20261206T231206164Z/check-concept-graph.txt
 - specs/content/efpg-402/reviews/unit-06/G2/logs-20261206T231206164Z/check-depth-gate.txt
 - specs/content/efpg-402/reviews/unit-06/G2/logs-20261206T231206164Z/check-docs-sync.txt
 - specs/content/efpg-402/reviews/unit-06/G2/logs-20261206T231206164Z/check-figures.txt
 - specs/content/efpg-402/reviews/unit-06/G2/logs-20261206T231206164Z/check-no-answer-keys.txt
 - specs/content/efpg-402/reviews/unit-06/G2/logs-20261206T231206164Z/check-no-em-dash.txt
 - specs/content/efpg-402/reviews/unit-06/G2/logs-20261206T231206164Z/validate-content.txt
 - specs/content/efpg-402/sources/texts/cpsc-niosh-2006.md
 - specs/content/efpg-402/sources/texts/minhas-2025-lab.md
 - specs/content/efpg-402/sources/unit-06.md
 - specs/content/efpg-402/tasks.md
 - static/img/figures/efpg-402/unit-06/fig-U6-5.dark.svg
 - static/img/figures/efpg-402/unit-06/fig-U6-5.svg
 - static/img/figures/efpg-402/unit-06/fig-U6-5.ur.dark.svg
 - static/img/figures/efpg-402/unit-06/fig-U6-5.ur.svg
tests:
 - npm run check:content
 - node scripts/measure-figure-text.mjs (normal and --ci-fonts, fig-U6-5 variants)
---

## Prompt

# Crew job efpg-402-u06-repair_en

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u06-repair_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Apply the findings of the latest G3 report under specs/content/efpg-402/reviews/unit-06/G3/. Make the smallest edits that resolve each finding, then append a new tracker row for Unit 6 G3 whose Suggestion begins "advisory: revise; repairs applied" and names the report. Leave G3 unticked.

Follow `.claude/skills/revise-topic/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFPG-402 Unit 6 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpg-402/`, and `static/img/figures/efpg-402/unit-06/`.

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
From `specs/content/efpg-402/reviews/unit-06/G3/20261202T210304Z-g3-desk-6a62c8a4.json` (disposition: revise). Resolve each one:
- [blocking] sources: the unit grounds its laboratory-management content in ncp-science-2022, which does not contain it. specs/content/efpg-402/sources/unit-06.md:3,7 and specs/content/efpg-402/coverage/unit-06.md:7-25 map ncp-science-2022 to U6-01 through U6-09, and sources/unit-06.md:14 states that each sub-topic "is also grounded in a source with a bound excerpt (ncp-science-2022)". The bound excerpt specs/content/efpg-402/sources/texts/ncp-science-2022.md has eleven science-content and SLO passages and no laboratory-management content, and the full 74-page PDF searched on 2026-11-28 has zero occurre...
- [advisory] docs/semester-4/efpg-402/unit-06/unit-assessment.mdx: MCQ correct keys are distributed A 0, B 6, C 3, D 1. Option A is never the key and B carries 6 of 10 keys. All items and distractors are unambiguous and every item maps to a taught leaf, so this is a key-balance advisory rather than a correctness defect; consider re-shuffling option order so the key spreads across A-D.
- [advisory] docs/semester-4/efpg-402/unit-06/topic-03.mdx:50 names "pure alkali metals (sodium, potassium)" for water-reactive storage in dry mineral oil, but static/img/figures/efpg-402/unit-06/fig-U6-5.svg:61 lists "Sodium, calcium" in the Water-Reactives row. Calcium is an alkaline-earth metal, not an alkali metal, and the mineral-oil instruction fits sodium and potassium better than calcium. Align the figure row with the prose or name only sodium and potassium.
- [advisory] docs/semester-4/efpg-402/unit-06/topic-04.mdx:58 calls the stock registers "an administrative statutory obligation" in Pakistani government and private schools. No bound source establishes a statutory duty, and the sources declaration leaves kochhar-science unread. Soften to an administrative or institutional requirement, or ground the word "statutory" in a cited source.
- [uncertain] Render and print inspection (360px viewport, content-table scrolling, desktop layout, A4 print, figure clipping, rendered reading order) could not be performed. The crew brief prohibits npm run build, a dev server and local browser runs, and directs that the production build be inspected only when git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <unit English dir> static/img/figures/efpg-402/unit-06/ exits 0. It exits 1: deployed SHA fb0d38996a8231c160e8d1104c7c5a6935022911 differs from reviewed HEAD d103b2448df417cf34c30c95c362e103d962b2fc on all seven unit MDX files (the fig-U6-13 ...

## Notes from earlier jobs on this unit
- (efpg-402-u06-slides, slides, qwen) All six topics are still `translation_status: draft` with an open G3/G5 in tasks.md; if that review changes any Summary/Explanation wording, edit unit-06.json, re-export BOTH .pptx, then re-run build-studio-index last or the download url drops out.
- (efpg-402-u06-slides, slides, qwen) The unit's blocking `sources`/`coverage` finding (ncp-science-2022 grounding of U6-01..U6-09) is untouched here, being out of a slides job's scope.
- (efpg-402-u06-slides, slides, qwen) Any studio-index rebuild rewrites ~23 files under `static/studio/flashcards/`; revert that path before staging so the churn never reaches a PR.
- (efpg-402-u06-review_en, review_en, claude_crew) Blocking `sources` finding - `sources/unit-06.md:3,7,14` and `coverage/unit-06.md:7-25` ground U6-01..U6-09 in `ncp-science-2022`, but its bound excerpt and full 74-page PDF contain no laboratory layout, storage, GHS labelling, inventory, disposal, eyewash or PPE content, and the approved content-spec maps that source to Units 1,2,3,4,5,7,8 only (not 6).
- (efpg-402-u06-review_en, review_en, claude_crew) `cpsc-niosh-2006` is a public-domain PDF confirmed HTTP 200, so a bound excerpt can likely be committed to corroborate the storage/labelling/first-aid claims; `minhas-2025-lab` and `kochhar-science` stay unretrievable under D-2026-0001.

## Response snapshot

Applied every finding of the 20261202T210304Z Unit 6 G3 report in EN and UR: removed the false ncp-science-2022 grounding from sources/coverage, the four prose attributions and the six Further reading lists; committed bound excerpts for cpsc-niosh-2006 and minhas-2025-lab; declared kochhar-science unread under D-2026-0001 with retrieval attempts and owner authorisation; rebalanced the MCQ keys to A2/B3/C3/D2; corrected the fig-U6-5 Water-Reactives row to sodium and potassium; and softened the stock-register statutory claims to administrative or official. Refreshed the G2 evidence, repointed the tracker row and appended the advisory G3 row.

## Outcome

- Impact: repair_en for EFPG-402 Unit 6 by claude (attempt 1).
- Tests: npm run check:content passed (14/14 gates); measure-figure-text exits 0 on the four fig-U6-5 variants with normal and --ci-fonts.
- Files: 33 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Unit 6 G3 repairs in EN and UR (sources grounding, MCQ key balance, fig-U6-5 chemical names, statutory wording), bound excerpts for cpsc-niosh-2006 and minhas-2025-lab, refreshed G2 evidence and the advisory G3 tracker row.
- Decisions the team must respect: G3 stays open and unticked; no certification, no human initials, no signature. The report is advisory.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path). A fresh independent G3 review is needed.
- Notes for the next job on this unit:
  - render-review remains unavailable: deployed SHA fb0d38996a8231c160e8d1104c7c5a6935022911 differs from this branch's HEAD, so the production build is not this review input. Re-run render-inspect only after a deploy carries these bytes.
  - The bound excerpt for cpsc-niosh-2006 covers storage, labelling, tracking, disposal, safety rules, symbols, first-aid equipment and teacher duties. It treats laboratory layout (U6-02) only in passing (exits, aisle ways, ventilation, utility cut-offs), so U6-02 still leans on kochhar-science, which is unread.
  - minhas-2025-lab was retrievable after all (diamond OA, CARC 4(4) 11-14); the earlier note that it was unretrievable is superseded.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS; measure-figure-text PASS (normal and --ci-fonts)
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
