---
id: crew-efmp-406-u04-flashcards
title: crew flashcards EFMP-406 unit 4
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: efmp-406
branch: crew/efmp-406-u04-flashcards
user: crew
command: crew flashcards
labels: ["crew", "qwen", "flashcards"]
links:
  spec: specs/content/efmp-406/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/032-textbook-visuals/20261327-efmp-406-u04-flashcards.green.prompt.md
 - history/prompts/efmp-406/crew-efmp-406-u04-flashcards.misc.prompt.md
 - specs/studio/flashcards-needed.json
 - specs/studio/flashcards/efmp-406/unit-04.json
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-406-u04-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-406-u04-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-406 Unit 4 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-406/unit-04.json` as { "course": "EFMP-406", "unit": 4, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-406 Unit 4 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-406/`, and `static/img/figures/efmp-406/unit-04/`.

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
- (efmp-406-u04-author-r1, author, claude) Five key terms (Digital reading, Social media, Meta-analysis, Qualitative study, Licence) are still only in `specs/content/efmp-406/glossary/unit-04.json`. A job allowed to edit root `glossary.json` should add them and wrap their first uses in topic-01/02 in `<Glossary>` tags.
- (efmp-406-u04-author-r1, author, claude) `measure-figure-text.mjs` has still not been run on the four unit-04 SVGs (it needs Chromium); run it before the figures are accepted for publication.
- (efmp-406-u04-author-conflict2, fix, opencode) Catalog registration, G4 Urdu translation, G3/G5 independent reviews for EFMP-406 Unit 4 remain pending; SVG browser measurement (measure-figure-text.mjs) unrun - next visual job on unit-04 should run it before marking figures placed.
- (efmp-406-u04-author-conflict1, fix, opencode) Catalog registration, Urdu translation (G4) and independent reviews (G3/G5) for EFMP-406 Unit 4 remain pending per the author job's notes.
- (efmp-406-u04-author-conflict1, fix, opencode) Shared glossary additions from the author job were staged earlier; if a later job consumes glossary.json, verify the EFMP-406 keys are present and registrations are not duplicated.

## Response snapshot

Authored EFMP-406 Unit 4's bilingual flashcard deck (19 EN + 19 UR cards across topics 4.1 and 4.2), dropped efmp-406/4 from flashcards-needed.json, recorded its PHRs, and committed it all on the crew branch with all 14 content gates passing. Unit 4 has no Urdu mirror yet (G4 pending) and terminology.csv has no EFMP-406 pair, so the Urdu cards reuse the five reviewed `glossary/unit-04.json` `definition_ur` values where they exist and otherwise propose surfaces attested in the unit's concept graph or the course's Urdu corpus; all non-glossary headwords are labelled proposals.

## Outcome

- Impact: flashcards for EFMP-406 Unit 4 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Authored EFMP-406 Unit 4's bilingual flashcard deck (19 EN + 19 UR cards across topics 4.1 and 4.2), dropped efmp-406/4 from flashcards-needed.json, recorded its PHRs, and committed it all on the crew branch with all 14 content gates passing.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything. Decks stay outside the review evidence: no tracker row and no gate-evidence refresh was needed or done.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - the G4 urdu-mirror job must reconcile this deck's `ur` arrays with its own translated topic files (mode: this deck uses نمط, matching the published Urdu topics; the Unit 2 deck used طرز). Non-glossary Urdu headwords are proposals, not bank-approved terminology.
  - the five staged unit-04 glossary terms are still absent from root glossary.json; verify keys and registrations before any job consumes that file (author-r1 note).
  - `measure-figure-text.mjs` is still unrun on the four unit-04 SVGs; a visual job owes it before figures are accepted. This job added or edited no SVG.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
