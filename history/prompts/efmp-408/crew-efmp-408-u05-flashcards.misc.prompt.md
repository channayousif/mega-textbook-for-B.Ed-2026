---
id: crew-efmp-408-u05-flashcards
title: crew flashcards EFMP-408 unit 5
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efmp-408
branch: crew/efmp-408-u05-flashcards
user: crew
command: crew flashcards
labels: ["crew", "qwen", "flashcards"]
links:
  spec: specs/content/efmp-408/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/032-textbook-visuals/20261347-efmp-408-u05-flashcards.green.prompt.md
 - history/prompts/efmp-408/crew-efmp-408-u05-flashcards.misc.prompt.md
 - specs/studio/flashcards-needed.json
 - specs/studio/flashcards/efmp-408/unit-05.json
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-408-u05-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-408-u05-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-408 Unit 5 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-408/unit-05.json` as { "course": "EFMP-408", "unit": 5, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-408 Unit 5 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-408/`, and `static/img/figures/efmp-408/unit-05/`.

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
- (efmp-408-u05-review_en, review_en, agy) Production deployment differs from reviewed HEAD on unit-05/index.mdx and fig-U5-7.webp; visual accessibility remains unverified until deployed.
- (efmp-408-u05-review_en, review_en, agy) MCQ option key clustering noted (7 of 10 items keyed B); consider distractor shuffling during future authoring maintenance.
- (efmp-408-u05-illustrate, illustrate, agy) G2 gate evidence for Unit 5 refreshed to 20261125T163804968Z-gates.json with full logs committed.
- (efmp-408-u05-illustrate, illustrate, agy) Banner figure fig-U5-7 is placed in English and Urdu index.mdx; Unit 5 G3 review and G5 review remain open for independent evaluation.
- (efmp-408-u05-illustrate, illustrate, agy) Gap G-2026-235 (illustrative 4-point GPA scale in Topic 5.1) remains open for owner resolution.

## Response snapshot

Authored EFMP-408 Unit 5's bilingual flashcard deck (28 EN + 28 UR cards across topics 5.1 to 5.3; 27 Urdu fronts
verbatim in their own topic mirror and 1 bank form from this unit's Urdu key_terms), removed the unit from
flashcards-needed.json, and filed its two PHRs, with all 14 content gates green.

## Outcome

- Impact: flashcards for EFMP-408 Unit 5 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Authored EFMP-408 Unit 5's bilingual flashcard deck (28 EN + 28 UR cards across topics 5.1 to
  5.3, 10/8/10 per topic), removed `efmp-408/5` from flashcards-needed.json, and filed its two PHRs; no other file
  changed and all 14 content gates are green.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
  Decks stay outside the review evidence, so there is no G2 evidence refresh and no tracker row change here.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - 13 case-folded English fronts (Item-based criteria, Examinee-based criteria, Criterion referencing, Grade point average, Comparator, Deviation, Outlier, Negative discrimination, Distractor, Plausibility, Reliability, Mastery test, Item bank) are the cards a re-casing or rewording repair silently breaks; mirror
    any such repair into unit-05.json. Negative discrimination exists only inside fig-U5-6's alt text, so a figure
    alt rewrite can drop it.
  - Reliability keeps the bank and unit-index spelling اعتماديت while topic-03.mdx prose writes اعتمادیّت; four other
    Urdu fronts are mirror-coined compounds (آئٹم پر مبنی, امیدوار پر مبنی, معیارِ کسوٹی تشریح,
    غیر معمولی انتہائی عدد) that a G5 ruling could move.
  - CGPA and range were left uncarded on purpose: the Urdu mirror has no CGPA surface (it prints the Latin acronym)
    and topic 5.2 never defines range. Add those cards only if a G4 or terminology pass supplies the Urdu surface or
    the definition.
  - still open on this unit, untouched here: the deployed pages differ from the reviewed HEAD on `unit-05/index.mdx`
    and `fig-U5-7.webp` so visual accessibility is unverified; 7 of 10 MCQs keyed B still needs distractor shuffling;
    gap G-2026-235 (illustrative four-point GPA scale in Topic 5.1) still awaits the owner.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
