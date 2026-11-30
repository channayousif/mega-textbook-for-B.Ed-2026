---
id: crew-efmp-407-u02-flashcards
title: crew flashcards EFMP-407 unit 2
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efmp-407
branch: crew/efmp-407-u02-flashcards
user: crew
command: crew flashcards
labels: ["crew", "qwen", "flashcards"]
links:
  spec: specs/content/efmp-407/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/032-textbook-visuals/20261333-efmp-407-u02-flashcards.green.prompt.md
 - history/prompts/efmp-407/crew-efmp-407-u02-flashcards.misc.prompt.md
 - specs/studio/flashcards-needed.json
 - specs/studio/flashcards/efmp-407/unit-02.json
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-407-u02-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-407-u02-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-407 Unit 2 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-407/unit-02.json` as { "course": "EFMP-407", "unit": 2, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-407 Unit 2 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-407/`, and `static/img/figures/efmp-407/unit-02/`.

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
- (efmp-407-u02-repair_en-r1, repair_en, claude_crew) Unit 2 browser, 360px, keyboard table-scrolling and A4 print inspection is still open; it needs a permitted render job running `render-inspect.mjs` against `https://textbook.com.pk`.
- (efmp-407-u02-repair_en-r1, repair_en, claude_crew) `course-overview.mdx` has no Urdu mirror, and units 3-8 are also G2-published and live, so the availability line won the course-level refresh a course-scoped job should consider.
- (efmp-407-u02-repair_en-r1, repair_en, claude_crew) The 20261127 G3 report re-reported the five duplicated Unit 1 rows that `cf6a68972` already removed; the next reviewer should read the table itself, not the report text.
- (efmp-407-u02-repair_en, repair_en, claude) Course-overview line 46 ("Unit 1 is available now") still needs Unit 2 added when Unit 2 is published.
- (efmp-407-u02-repair_en, repair_en, claude) Browser, 360px, keyboard table-scrolling and A4 print inspection of Unit 2 is still open and needs a permitted render job, using `render-inspect.mjs` against `https://textbook.com.pk`.

## Response snapshot

Authored EFMP-407 Unit 2's bilingual flashcard deck (10/9/10 cards for topics 2.1-2.3, terms and definitions only
from the unit's own files, all 29 Urdu headwords attested in the unit's complete Urdu mirror), dropped efmp-407/2
from flashcards-needed.json, filed both PHRs, and committed it all on the crew branch with all 14 content gates
passing.

## Outcome

- Impact: flashcards for EFMP-407 Unit 2 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Authored EFMP-407 Unit 2's bilingual flashcard deck (10/9/10 cards for topics 2.1-2.3, terms
  and definitions only from the unit's own files, all 29 Urdu headwords attested in the unit's complete Urdu
  mirror), dropped efmp-407/2 from flashcards-needed.json, filed both PHRs, and committed it all on the crew branch
  with all 14 content gates passing.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify
  anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - terminology.csv has no EFMP-407 rows at all, so none of this deck's 29 Urdu headwords is bank-approved; they
    are the Urdu topic files' own surfaces. The bank's only near hit, Cognitive Development = ادراکی نشوونما, is
    deliberately not used: the deck's card is the learning domain Cognitive, headed ادراکی as this topic writes it.
  - The mirror is complete but still draft (translation_status: draft, G4 unticked). If the G4 acceptance or a G5
    review re-terms a bolded surface, mirror it into the deck, especially پائیدار ترقی کے لیے تعلیم versus the bare
    ESD, and فائدے اور نقصان کا تبادلہ for trade-off.
  - Unit 2 G3 is still unticked and unsigned pending fresh independent review (ADR-0019), and Unit 2 browser,
    360px, keyboard table-scrolling and A4 print inspection still need a permitted render job against
    https://textbook.com.pk. The course-overview availability line is already fixed on main, so do not redo it.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
