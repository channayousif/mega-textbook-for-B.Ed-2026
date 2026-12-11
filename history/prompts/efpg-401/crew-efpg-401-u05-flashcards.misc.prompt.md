---
id: crew-efpg-401-u05-flashcards
title: crew flashcards EFPG-401 unit 5
stage: misc
date: 2026-12-11
surface: agent
model: claude
feature: efpg-401
branch: crew/efpg-401-u05-flashcards
user: crew
command: crew flashcards
labels: ["crew", "claude", "flashcards"]
links:
  spec: specs/content/efpg-401/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/studio/flashcards-needed.json
 - specs/studio/flashcards/efpg-401/unit-05.json
tests:
 - npm run check:content
---

## Prompt

# Crew job efpg-401-u05-flashcards

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-401-u05-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFPG-401 Unit 5 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efpg-401/unit-05.json` as { "course": "EFPG-401", "unit": 5, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFPG-401 Unit 5 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpg-401/`, and `static/img/figures/efpg-401/unit-05/`.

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
- (efpg-401-u05-review_en-r1, review_en, agy) All Unit 5 English content defects from cycle 1 are resolved and verified on live deployment. A human reviewer or qualified signing authority may inspect the evidence package to certify G3, and G4 Urdu mirror remains intact.
- (efpg-401-u05-repair_en, repair_en, claude) fig-U5-1, fig-U5-2 and fig-U5-14 were edited without renaming, so visitors may see the old versions for up to 30 days; verify the live images after deployment.
- (efpg-401-u05-repair_en, repair_en, claude) The MCQ options were reordered (new key B D C A C A D C B D); the backend quiz bank for Unit 5, if seeded from this page, has the old order.
- (efpg-401-u05-repair_en, repair_en, claude) Celce-Murcia and Sheikh are now cited only under Further reading, with no specific in-text claims; keep it that way until a bound excerpt exists.
- (efpg-401-u05-review_en, review_en, claude) The repair job must fix `topic-02.mdx:71-73` (the missing-step activity lists all seven steps) and either rewrite or flag as unchecked the Celce-Murcia and Sheikh claims listed in the report; Topic 5.7's grammar claim is credited to Celce-Murcia while the coverage file maps it to Sheikh.


## Response snapshot

Added the bilingual EFPG-401 Unit 5 flashcard deck (7 topics, 54 EN/UR cards) and removed the unit from the flashcards-needed list; the 14 content gates pass.

## Outcome

- Impact: flashcards for EFPG-401 Unit 5 by claude (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 2 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added the bilingual EFPG-401 Unit 5 flashcard deck (7 topics, 54 EN/UR cards) and removed the unit from the flashcards-needed list; the 14 content gates pass.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Topic 6's "Topic sentence", "Supporting sentences" and "Closing sentence" cards are deliberately thin, because the text only names these paragraph parts and doesn't define them.
  - The Urdu terms "رہنمائی شدہ تحریر" (guided writing), "ساختاری سبق" and "درستگی" are the Urdu topics' own wording and have no `terminology.csv` pair.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
