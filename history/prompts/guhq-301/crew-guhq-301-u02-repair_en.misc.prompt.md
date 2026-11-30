---
id: crew-guhq-301-u02-repair_en
title: crew repair_en GUHQ-301 unit 2
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: guhq-301
branch: crew/guhq-301-u02-repair_en
user: crew
command: crew repair_en
labels: ["crew", "qwen", "repair_en"]
links:
  spec: specs/content/guhq-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - docs/semester-3/guhq-301/unit-02/topic-01.mdx
 - docs/semester-3/guhq-301/unit-02/topic-02.mdx
 - docs/semester-3/guhq-301/unit-02/topic-03.mdx
 - docs/semester-3/guhq-301/unit-02/topic-04.mdx
 - docs/semester-3/guhq-301/unit-02/unit-assessment.mdx
 - history/prompts/guhq-301/crew-guhq-301-u02-repair_en.misc.prompt.md
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-02/topic-01.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-02/topic-02.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-02/topic-03.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-02/topic-04.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-02/unit-assessment.mdx
 - specs/content/guhq-301/coverage/unit-02.md
 - specs/content/guhq-301/reviews/unit-02/G2/20261130T063109915Z-gates.json
 - specs/content/guhq-301/reviews/unit-02/G2/logs-20261130T063109915Z/check-bloom-bands.txt
 - specs/content/guhq-301/reviews/unit-02/G2/logs-20261130T063109915Z/check-concept-graph.txt
 - specs/content/guhq-301/reviews/unit-02/G2/logs-20261130T063109915Z/check-depth-gate.txt
 - specs/content/guhq-301/reviews/unit-02/G2/logs-20261130T063109915Z/check-docs-sync.txt
 - specs/content/guhq-301/reviews/unit-02/G2/logs-20261130T063109915Z/check-figures.txt
 - specs/content/guhq-301/reviews/unit-02/G2/logs-20261130T063109915Z/check-no-answer-keys.txt
 - specs/content/guhq-301/reviews/unit-02/G2/logs-20261130T063109915Z/check-no-em-dash.txt
 - specs/content/guhq-301/reviews/unit-02/G2/logs-20261130T063109915Z/validate-content.txt
 - specs/content/guhq-301/sources/unit-02.md
 - specs/content/guhq-301/tasks.md
tests:
 - npm run check:content
---

## Prompt

# Crew job guhq-301-u02-repair_en

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-301-u02-repair_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Apply the findings of the latest G3 report under specs/content/guhq-301/reviews/unit-02/G3/. Make the smallest edits that resolve each finding, then append a new tracker row for Unit 2 G3 whose Suggestion begins "advisory: revise; repairs applied" and names the report. Leave G3 unticked.

Follow `.claude/skills/revise-topic/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GUHQ-301 Unit 2 only: its docs/licence and i18n files, its rows and folders under
`specs/content/guhq-301/`, and `static/img/figures/guhq-301/unit-02/`.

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
From `specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en.json` (disposition: revise). Resolve each one:
- [blocking] docs/semester-3/guhq-301/unit-02/topic-02.mdx "A Pakistan-grounded example": "*Kitāb* is feminine in Urdu, and also in Arabic (by convention, not by marker)". kitāb is masculine in Arabic; corpus.quran.com wordmorphology.jsp?location=(2:2:2) states "The second word of verse (2:2) is a masculine noun", and 2:2 uses the masculine demonstrative dhālika. Repair: state kitāb is masculine in Arabic (feminine in Urdu), or replace the example.
- [blocking] docs/semester-3/guhq-301/unit-02/topic-04.mdx "A Pakistan-grounded example": "*bismillāh* uses بِ and the particle اسم". ism (اسم) is a noun, not a particle; this contradicts Topic 2.1's three-kind framework (ism=noun, fi'l=verb, harf=particle). Repair: "the noun ism".
- [blocking] docs/semester-3/guhq-301/unit-02/topic-01.mdx "Phrase spotting": "That phrase contains two of the twenty high-frequency words: al-ḥamd and Allāh". al-ḥamd is not among the twenty words in fig-U2-1 (Allah, rabb, kitab, yawm, ard, kana, qala, amana, alima, ja'a, huwa, hum, alladhina, ma, man, wa, min, fi, la, inna) nor the prose table; only Allāh is. Repair the count or the example.
- [advisory] render-review exits 1 on tool limitations, not content defects: eight "variant not served" defects for fig-U2-10..13 (placed .webp illustrations probed as .svg/.dark.svg, which 404 by construction) and one fig-U2-6.svg lazy-load false positive (offsetTop ~4845px). Direct HTTP checks return 200 for every flagged asset; logs-20261130T042153Z/lazy-load-diagnostic.txt loads fig-U2-6 after a scroll pass (254x150). A future pass needs the inspector to scroll and probe the actual .webp src, or an owner ruling.
- [advisory] MCQ key is B4 / C6 with no item keyed A or D (unit-assessment.mdx MCQ answer key). A candidate always picking B scores 4 of 10.
- [advisory] RRQ 2 asks for "the three signs for identifying a noun" but the Topic 2.1 signs table teaches two (al-, tanwīn); the model answer supplies a third from the definition. Align the question wording with the taught material.
- [advisory] ERQ 3 (unit-assessment.mdx) repeats the Topic 2.2 summative task (topic-02.mdx) with the same noun list (malāʾikatihi, jannatāni, muslimūna) plus kutubihi and the same analysis prompt.
- [advisory] The Topic 2.3 worked-example table (topic-03.mdx) lists 96:1, 96:3, 96:4, 96:5 but omits 96:2 khalaqa (past, root kh-l-q); ERQ 4 counts "every verb" in 96:1-5, so a learner relying on the table alone could miss one.
- [advisory] coverage/unit-02.md summary sentence "The first five MCQs and RRQs sample Topics 2.1-2.2, the remaining five sample Topics 2.3-2.4" is inaccurate: RRQ 5 samples Topic 2.3 and RRQ 10 samples Topic 2.2. The per-sub-topic evidence rows are correct.
- [advisory] Further-reading links use bare URLs as anchor text (topic-01..04.mdx); render-inspect reports this as an advisory on each topic page.
- [advisory] content-spec.md:124 Unit 2 summative blueprint line still reads "Apply-or-higher" (D-2026-0080 records the author repair outstanding against style-guide.md:228 Analyze-or-higher). The authored assessment exceeds it (ERQ 2/5 Analyze/Evaluate; each topic summative task Analyze), so content is sound; the approved spec text is unrepaired and the reviewer may not edit it.
- [uncertain] docs/semester-3/guhq-301/unit-02/topic-01.mdx: "Studies of this data show that the top 300 root words and particles account for roughly 70-80% of the entire text." The figure was not found in any bound source (corpus home, documentation.jsp, qurandictionary.jsp, grammar.jsp, LREC 2010 PDF) and is not declared under sources/unit-02.md "Claims without a bound source". Bind a source or declare it as an uncorroborated teaching estimate.
- [uncertain] docs/semester-3/guhq-301/unit-02/topic-04.mdx: "*ilā* appears in *ilā mashāʾ Allāh*". This is not a verifiable standard Urdu phrase (common phrases are mā shāʾ Allāh, fī amān Allāh, bismillāh). Replace with a real Urdu phrase containing the particle, or remove the example.

## Notes from earlier jobs on this unit
- (guhq-301-u02-review_en, review_en, qwen) Author repair needed before a fresh G3: topic-02 kitāb is masculine in Arabic (not feminine); topic-04 ism is a noun (not a particle); topic-01 al-ḥamd is not among the twenty words; bind/declare the 70-80% coverage figure and replace "ilā mashāʾ Allāh".
- (guhq-301-u02-review_en, review_en, qwen) render-review exit 1 is the WebP/lazy-load inspector limitation (all assets HTTP 200, scroll diagnostic loads fig-U2-6) - do not "repair" the WebPs or record a false exit 0; a clean unit still needs an inspector scroll/real-src fix or owner ruling to reach pass.
- (guhq-301-u02-review_en, review_en, qwen) G3 stays open, report is advisory (deployed SHA b7f4be206 matched HEAD); after repair the parent must prepare a fresh manifest and a fresh reviewer rechecks (max two cycles); advisory tracker row is saved as evidence, not appended to tasks.md.
- (guhq-301-u02-illustrate, illustrate, agy) All four topic illustrations (fig-U2-10..13) and the unit banner (fig-U2-9) are placed; Unit 2 G3 and G5 reviews remain open for independent evaluation.
- (guhq-301-u02-illustrate, illustrate, agy) Independent G5 review must verify verse meanings, the religious-content check in content-spec drafting note 7, and the twelve authored Urdu concept labels.


## Response snapshot

Applied all GUHQ-301 Unit 2 G3 findings in English and Urdu (kitāb masculine, ism a noun, corrected twenty-word example, 70-80% figure declared as an estimate, real Urdu particle example, MCQ keys A3/B2/C3/D2, RRQ 2 and ERQ 3 aligned, 96:2/96:5 verbs added, coverage sentence fixed, descriptive links), refreshed G2 gate evidence, and appended the unticked "advisory: revise; repairs applied" G3 tracker row with check:content passing 14/14.

## Outcome

- Impact: repair_en for GUHQ-301 Unit 2 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 23 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Applied all GUHQ-301 Unit 2 G3 findings in English and Urdu (kitāb masculine, ism a noun, corrected twenty-word example, 70-80% figure declared as an estimate, real Urdu particle example, MCQ keys A3/B2/C3/D2, RRQ 2 and ERQ 3 aligned, 96:2/96:5 verbs added, coverage sentence fixed, descriptive links), refreshed G2 gate evidence, and appended the unticked "advisory: revise; repairs applied" G3 tracker row with check:content passing 14/14.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - A fresh G3 needs a new manifest and an independent reviewer (ADR-0019, max two cycles); the frozen `assessment-solutions.md` still records the pre-repair key B,C,C,B,C,C,B,B,C,C and old ERQ 3, so it must be re-solved against the repaired bytes.
  - render-review stays exit 1 until `scripts/render-inspect.mjs` scrolls before reading naturalWidth and probes the real `.webp` src (or the owner rules otherwise) - do not "repair" fig-U2-10..13 or fig-U2-6.
  - `content-spec.md:124` "Apply-or-higher" vs style-guide Analyze-or-higher remains an author/owner edit; this job was barred from touching an approved spec.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
