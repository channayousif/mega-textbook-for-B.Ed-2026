---
id: crew-efmp-408-u01-flashcards
title: crew flashcards EFMP-408 unit 1
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efmp-408
branch: crew/efmp-408-u01-flashcards
user: crew
command: crew flashcards
labels: ["crew", "qwen", "flashcards"]
links:
  spec: specs/content/efmp-408/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/032-textbook-visuals/20261342-efmp-408-u01-flashcards.green.prompt.md
 - history/prompts/efmp-408/crew-efmp-408-u01-flashcards.misc.prompt.md
 - specs/studio/flashcards-needed.json
 - specs/studio/flashcards/efmp-408/unit-01.json
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-408-u01-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-408-u01-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-408 Unit 1 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-408/unit-01.json` as { "course": "EFMP-408", "unit": 1, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-408 Unit 1 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-408/`, and `static/img/figures/efmp-408/unit-01/`.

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
- (efmp-408-u01-review_en-r1, review_en, claude_crew) render-review stays unavailable until a permitted render job runs after the deploy reaches HEAD (deployed 7d1ba965530b409ac8e425d07bf86ec24930310d vs HEAD 7fb77de68f5d59bbc507e85c07a892a3cbf93eca).
- (efmp-408-u01-review_en-r1, review_en, claude_crew) two owner-level advisories remain: `sources/unit-01.md:20` cites NPSTP notes 1 and 3 but MCQ 4 also uses note 4 and ERQ 5 note 2; `content-spec.md:100` still omits `npstp-2009` from Unit 1 mapped readings (frozen spec).
- (efmp-408-u01-repair_en, repair_en, claude) Render and print inspection is still unverified; a permitted render job should check the live pages once the deploy matches HEAD.
- (efmp-408-u01-repair_en, repair_en, claude) `sources/texts/npstp-2009.md` still lists only its Unit 6 use, on purpose, because Unit 6's G2 evidence includes a hash of that file; the Unit 1 use is recorded in `sources/unit-01.md`.
- (efmp-408-u01-review_en, review_en, claude_crew) render-review is unavailable because the deploy lags HEAD on `index.mdx` and `fig-U1-4.webp`; a later permitted render job should confirm the live pages once the deploy catches up.

## Response snapshot

Authored and committed EFMP-408 Unit 1's bilingual flashcard deck (25 EN + 25 UR cards, 8/8/9 across topics 1.1 to
1.3, every front verbatim in its own topic or mirror file, all three terminology.csv pairs accepted because each
one agrees with the published mirror), moving the unit out of flashcards-needed.json with 14/14 content gates
green.

## Outcome

- Impact: flashcards for EFMP-408 Unit 1 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Authored and committed EFMP-408 Unit 1's bilingual flashcard deck (25 EN + 25 UR cards, 8/8/9
  across topics 1.1 to 1.3), moving the unit out of flashcards-needed.json with 14/14 content gates green.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify
  anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - All 25 Urdu fronts are mirror-attested, and 3 are bank pairs (Formative assessment, Summative assessment,
    Diagnostic assessment); this deck certifies nothing and Unit 1's G3/G5 stay open and unsigned.
  - Summative assessment keeps the bank's first accepted form, مجموعی جائزہ, which is also the form topic 1.2
    writes. If a G5 ruling standardises the bank's second form (جامع تشخیص), card 3 of topic 2 changes with it.
  - Seven English headwords (Instructional cycle, Test-centric environment, Assessment for learning, Assessment of
    learning, Descriptive feedforward, Norm group, Cut score) occur in their topic only in lower case or inside
    bold, so a repair that re-cases or rewords those lines drops them from the verbatim test and the cards.
  - Still open on this unit from earlier jobs, untouched here: the two owner-level advisories on
    `specs/content/efmp-408/sources/unit-01.md` (NPSTP notes 1 and 3 cited while MCQ 4 uses note 4 and ERQ 5
    note 2) and `content-spec.md:100` (npstp-2009 missing from Unit 1 mapped readings, frozen spec), plus
    render/print inspection until a permitted render job runs against a deploy at HEAD.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
