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

Applied every open GUHQ-301 Unit 2 G3 finding in English and Urdu. Blocking: topic-02 now teaches
*kitāb* as masculine in Arabic (feminine in Urdu), citing the masculine demonstrative *dhālika* in
2:2; topic-04 calls *ism* the noun it is; the topic-01 phrase-spotting example now names *mā* and
*Allāh*, two words that really are in fig-U2-1. Uncertain: the "top 300 ... 70-80%" coverage figure
is now stated as a teaching estimate and declared under "Claims without a bound source" in
sources/unit-02.md, and the unverifiable "*ilā mashāʾ Allāh*" is replaced by the 2:156 condolence
phrase that Urdu speakers actually say. Advisory: MCQ keys rebalanced from B4/C6 (no A or D) to
A3/B2/C3/D2 in both locales, RRQ 2 now asks for the two signs Topic 2.1 teaches, ERQ 3 rewritten
around *unthā/rusulihi/rabbuhum* so it no longer repeats the Topic 2.2 summative noun list, the
Topic 2.3 table now covers 96:2 *khalaqa* and the 96:5 *yaʿlam* that ERQ 4 counts, the
coverage/unit-02.md sampling sentence corrected, and bare-URL Further reading anchors replaced with
descriptive links in all four topics (EN+UR). Refreshed G2 gate evidence (eight draft gates exit 0)
and appended the G3 "advisory: revise; repairs applied" row, leaving G3 unticked.

## Outcome

- ✅ Impact: repair_en for GUHQ-301 Unit 2 by qwen (attempt 1). Three blocking and two uncertain G3
  findings resolved against primary sources, six advisories resolved, two advisories left to owners.
- 🧪 Tests: `npm run check:content` passed 14/14 in this worktree. The G3 report's own MCQ key was
  re-derived after rebalancing; option letters verified identical between EN and UR by script.
- 📁 Files: 23 file(s), listed above. No SVG was added or edited, so measure-figure-text was not needed.
- 🔁 Next prompts: a fresh independent G3 run on the repaired bytes, then G5 Urdu review.
- 🧠 Reflection: the reviewer's own repair hints were correct, but two needed independent checking:
  *kitāb* gender was confirmed from the Uthmani text of 2:2 via api.quran.com, and the replacement
  Urdu phrases were chosen from ones that are genuinely in use.

## Handoff (for CEO and agents)

- Shipped / changed: Unit 2 topic-01..04 and unit-assessment repaired in EN+UR; coverage sampling
  sentence and sources declaration corrected; G2 evidence at
  `specs/content/guhq-301/reviews/unit-02/G2/20261130T063109915Z-gates.json`; G3 repair row appended.
- Decisions the team must respect: G3 stays open and unticked, this row is advisory, no initials and
  no certification; the 70-80% coverage figure is a declared teaching estimate, so no future job may
  restate it as a Corpus measurement; *kitāb* is masculine in Arabic and *ism* is a noun.
- Pending / next owner:
  - `content-spec.md:124` still reads "Apply-or-higher" (D-2026-0080). An approved content-spec is out
    of bounds for this job, so the author/owner must make that repair.
  - render-review still exits 1 on the inspector's own limits (placed .webp illustrations probed as
    `<id>.svg`/`<id>.dark.svg`, and a fig-U2-6 lazy-load false positive). Assets serve HTTP 200. Needs
    an inspector fix or an owner ruling before this unit can reach a render pass.
  - The G3 report's frozen `assessment-solutions.md` still records the pre-repair key B,C,C,B,C,C,B,B,C,C
    and the old ERQ 3 wording; a fresh reviewer must re-solve the repaired bytes.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: `prepare-gate-evidence.mjs` refuses a dirty tree, so content must be
  committed before evidence; the Urdu MCQ option blocks mix 3-space and 4-space indentation (item 10
  uses four), which broke an exact-match mirror script until it was switched to line anchors.
- Graders run and results (PASS/FAIL): check:content PASS (14/14); draft gates inside the G2 evidence
  all PASS (exit 0).
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): have the repair job also re-derive the reviewer's
  assessment-solutions file so a stale key does not sit next to a repaired bank.
