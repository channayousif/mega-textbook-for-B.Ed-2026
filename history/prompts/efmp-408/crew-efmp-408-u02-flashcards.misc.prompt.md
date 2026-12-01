---
id: crew-efmp-408-u02-flashcards
title: crew flashcards EFMP-408 unit 2
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efmp-408
branch: crew/efmp-408-u02-flashcards
user: crew
command: crew flashcards
labels: ["crew", "qwen", "flashcards"]
links:
  spec: specs/content/efmp-408/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/032-textbook-visuals/20261344-efmp-408-u02-flashcards.green.prompt.md
 - history/prompts/efmp-408/crew-efmp-408-u02-flashcards.misc.prompt.md
 - specs/studio/flashcards-needed.json
 - specs/studio/flashcards/efmp-408/unit-02.json
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-408-u02-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-408-u02-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-408 Unit 2 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-408/unit-02.json` as { "course": "EFMP-408", "unit": 2, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-408 Unit 2 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-408/`, and `static/img/figures/efmp-408/unit-02/`.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.

## Notes from earlier jobs on this unit
- (efmp-408-u02-review_en, review_en, agy) Live site build 3910d2616 differs from HEAD on Unit 2 index and illustration asset fig-U2-7.webp, leaving visual accessibility unverified until tested against a matching deployment.
- (efmp-408-u02-review_en, review_en, agy) G3 remains advisory (cycle 1, disposition escalate, reviewer token agent:g3-reviewer); no tracker tick or certification performed.
- (efmp-408-u02-review_en, review_en, agy) Advisory observation: MCQ keys have 6 option (B) answers and 0 option (D) answers; distractor options can be balanced in subsequent content maintenance.
- (efmp-408-u02-illustrate, illustrate, agy) Unit 2 G3 English review and G5 Urdu review remain open; translation_status stays draft in both index.mdx files pending independent G5 acceptance.
- (efmp-408-u02-illustrate, illustrate, agy) All Unit 2 figures (schematic SVGs fig-U2-1 through fig-U2-6 and banner raster fig-U2-7) are placed in both English and Urdu mirrors.


## Response snapshot

Authored the bilingual EFMP-408 Unit 2 flashcard deck (28 EN + 28 UR cards across topics 2.1-2.3, 9/9/10; 24 English fronts verbatim and 4 case-folded in their own topic, 27 Urdu fronts in their own topic mirror and 1 in the unit index), removed the unit from flashcards-needed.json, and recorded it in PHR 20261344 plus its misc twin, with all 14 content gates green.

## Outcome

- Impact: flashcards for EFMP-408 Unit 2 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Authored the bilingual EFMP-408 Unit 2 flashcard deck (28 EN + 28 UR cards across topics 2.1-2.3, 9/9/10), removed the unit from flashcards-needed.json, and recorded it in PHR 20261344 plus its misc twin, with all 14 content gates green.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything. The Learning outcome card keeps the terminology bank form نتیجہ ہائے تعلم even though topic 2.1's mirror prose writes سیکھنے کے نتیجے.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - EFMP-408 u02 deck at specs/studio/flashcards/efmp-408/unit-02.json (28 EN + 28 UR, 9/9/10); units efmp-408/3 and efmp-408/5 still on flashcards-needed.json.
  - 4 English fronts (Command word, Learning outcome, Table of specifications, Rubric) match their topic only case-folded, so a repair re-casing or rewording those lines needs the card changed too.
  - Learning outcome is the one front not in its own topic mirror: the bank form is attested at unit-02/index.mdx:28 and in Unit 3 mirrors; reconcile it with topic 2.1's سیکھنے کے نتیجے at G5. Render/print inspection and the MCQ option-balance advisory are untouched by this job.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
