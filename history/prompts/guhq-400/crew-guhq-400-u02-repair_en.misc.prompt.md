---
id: crew-guhq-400-u02-repair_en
title: crew repair_en GUHQ-400 unit 2
stage: misc
date: 2026-12-28
surface: agent
model: LongCat-2.5-preview
feature: guhq-400
branch: crew/guhq-400-u02-repair_en
user: crew
command: crew repair_en
labels: ["crew", "claude_crew", "repair_en"]
links:
  spec: specs/content/guhq-400/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - docs/semester-4/guhq-400/unit-02/index.mdx
 - docs/semester-4/guhq-400/unit-02/topic-01.mdx
 - docs/semester-4/guhq-400/unit-02/topic-02.mdx
 - docs/semester-4/guhq-400/unit-02/topic-03.mdx
 - docs/semester-4/guhq-400/unit-02/unit-assessment.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/guhq-400/unit-02/index.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/guhq-400/unit-02/topic-01.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/guhq-400/unit-02/topic-02.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/guhq-400/unit-02/topic-03.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/guhq-400/unit-02/unit-assessment.mdx
 - specs/content/guhq-400/coverage/unit-02.md
 - specs/content/guhq-400/figures/unit-02.md
 - specs/content/guhq-400/reviews/unit-02/G2/20261228T033347957Z-gates.json
 - specs/content/guhq-400/reviews/unit-02/G2/logs-20261228T033347957Z/check-bloom-bands.txt
 - specs/content/guhq-400/reviews/unit-02/G2/logs-20261228T033347957Z/check-concept-graph.txt
 - specs/content/guhq-400/reviews/unit-02/G2/logs-20261228T033347957Z/check-depth-gate.txt
 - specs/content/guhq-400/reviews/unit-02/G2/logs-20261228T033347957Z/check-docs-sync.txt
 - specs/content/guhq-400/reviews/unit-02/G2/logs-20261228T033347957Z/check-figures.txt
 - specs/content/guhq-400/reviews/unit-02/G2/logs-20261228T033347957Z/check-no-answer-keys.txt
 - specs/content/guhq-400/reviews/unit-02/G2/logs-20261228T033347957Z/check-no-em-dash.txt
 - specs/content/guhq-400/reviews/unit-02/G2/logs-20261228T033347957Z/validate-content.txt
 - specs/content/guhq-400/sources/unit-02.md
 - specs/content/guhq-400/tasks.md
 - static/img/figures/guhq-400/unit-02/fig-U2-1.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-1.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-1.ur.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-1.ur.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-2.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-2.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-2.ur.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-2.ur.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-3.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-3.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-3.ur.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-3.ur.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-4.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-4.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-4.ur.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-4.ur.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-5.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-5.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-5.ur.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-5.ur.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-6.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-6.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-6.ur.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-6.ur.svg
tests:
 - npm run check:content
 - npm test
 - scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>
 - scripts/heavy.sh node scripts/measure-figure-text.mjs --ci-fonts <svgs>
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief (`/home/a2ahs/crew-wt/guhq-400-u02-repair_en/.crew/brief.md`) said:

# Crew job guhq-400-u02-repair_en

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-400-u02-repair_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Apply the findings of the latest G3 report under specs/content/guhq-400/reviews/unit-02/G3/. Make the smallest edits that resolve each finding, then append a new tracker row for Unit 2 G3 whose Suggestion begins "advisory: revise; repairs applied" and names the report. Leave G3 unticked.

Follow `.claude/skills/revise-topic/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GUHQ-400 Unit 2 only: its docs/licence and i18n files, its rows and folders under
`specs/content/guhq-400/`, and `static/img/figures/guhq-400/unit-02/`.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.

## Response snapshot

Applied all 21 blocking findings (B1-B21) and all 11 advisory findings (A1-A11) from
`specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en.json`.

Content repairs:
- topic-01: 2:13 re-parsed (qīla passive 3ms with the fatḥa on the lām, āminū imperative 2mp with a kasra against the past āmanū, āmana 3ms); subject position corrected to follow the verb; agreement rule added (verb before its subject stays singular); idhā time note rewritten; 2:60 and 81:14 replace the false 2:13 instances; 2:212 quoted exactly; 3:18 added as the Al-Imran verse; the ḍamma pupil corrected; tāʾ marbūṭa distinction added; "We" note added for 2:151.
- topic-02: plural ending corrected (wāw marker, silent alif, no nūn in the past); feminine plural -na taught with 12:51; dual across tenses corrected (-āni, lam jussive); time note added; exercises no longer print translations or use the Unit 3 passive; mixed/general masculine plural note added; "two gardeners" removed; 2:82 removed from further reading.
- topic-03: full fourteen-form paradigm with vowelled Arabic; 4:94 misquotation corrected; katabti ambiguity corrected to the unvowelled spelling; āminū added to the 3:193 verb list; qutil'tum normalised to qutiltum; summary endings completed.
- unit-assessment: MCQ 3 quotation extended; RRQ 3 aligned to the second person; RRQ 9 rewritten for the vowelled text; RRQ 10 replaced with the required two-verse Apply/Analyze item and rubric; ERQ 1 and 2 reworded and re-tagged Evaluate; ERQ 5 rubric clarified; unit summary completed.
- index: answer-withholding wording aligned.
- Urdu mirrors of all five files updated in parallel.

Figures: fig-U2-1 to fig-U2-6 redrawn or corrected (instances, flowchart with three number outcomes and correct gender labels, fourteen-form paradigm with vowelled Arabic, three-verb diagram with gender labels), with dark variants and Urdu mirrors regenerated; measure-figure-text passes in both normal and --ci-fonts modes.

Specs: sources/unit-02.md verse list and Corpus claim corrected; coverage/unit-02.md MCQ mapping corrected; figures/unit-02.md rows updated; tasks.md G2 row repointed and a new G3 row appended with "advisory: revise; repairs applied".

## Outcome

- ✅ Impact: GUHQ-400 Unit 2 now resolves every finding in the latest G3 report; G3 remains unticked and no review is certified.
- 🧪 Tests: `npm run check:content` all 14 gates PASS; `npm test` 94 files / 911 tests PASS; measure-figure-text PASS on all 12 changed SVGs in both normal and --ci-fonts modes.
- 📁 Files: 5 English unit files, 5 Urdu mirrors, 6 light SVGs + 6 dark + 6 Urdu + 6 Urdu dark, figures manifest, sources, coverage, tasks tracker, and the new G2 evidence JSON with its logs.
- 🔁 Next prompts: fresh independent G3 review of Unit 2; then the Urdu G4/G5 job.
- 🧠 Reflection: the G3 report's line references were accurate; the main risk was the figure redraws, where the manifest alt text must equal the SVG `<desc>` exactly (the figure gate enforces it) and the Urdu `<desc>` must not carry RLM marks.

## Handoff (for CEO and agents)

- Shipped / changed: GUHQ-400 Unit 2 English and Urdu content, six schematics with dark and Urdu mirrors, figure manifest, sources, coverage, tracker, and refreshed G2 evidence.
- Checked (local / CI / live, or "not checked"): local `npm run check:content` PASS, local `npm test` PASS, measure-figure-text PASS (normal and --ci-fonts). CI not run (no push, no PR). Live site not checked.
- Decisions the team must respect: G3 stays unticked; the new G3 tracker row is advisory only. The 4:94 quotation now reads إِذَا ضَرَبْتُمْ فِى سَبِيلِ ٱللَّهِ with no wāw. The divine "We" note is now in topic-01 and topic-03.
- Pending / next owner: fresh independent G3 review; Urdu G4/G5. The A10 bidirectional reference placement after Arabic quotations is a shared platform issue across Units 1-4 and was not fixed here.
- Paperclip issues affected: none (no issue numbers in the brief).

## Evaluation notes (flywheel)

- Failure modes observed: figure `<desc>` must match the carrier alt exactly, including no RLM marks in the Urdu desc; the Bloom tag regex accepts only `*(Level / Level)*`, not a comma list.
- Graders run and results (PASS/FAIL): check:content PASS; npm test PASS; measure-figure-text PASS.
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): none.
