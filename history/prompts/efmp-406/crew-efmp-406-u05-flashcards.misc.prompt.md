---
id: crew-efmp-406-u05-flashcards
title: crew flashcards EFMP-406 unit 5
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: efmp-406
branch: crew/efmp-406-u05-flashcards
user: crew
command: crew flashcards
labels: ["crew", "qwen", "flashcards"]
links:
  spec: specs/content/efmp-406/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/032-textbook-visuals/20261328-efmp-406-u05-flashcards.green.prompt.md
 - history/prompts/efmp-406/crew-efmp-406-u05-flashcards.misc.prompt.md
 - specs/studio/flashcards-needed.json
 - specs/studio/flashcards/efmp-406/unit-05.json
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-406-u05-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-406-u05-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-406 Unit 5 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-406/unit-05.json` as { "course": "EFMP-406", "unit": 5, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-406 Unit 5 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-406/`, and `static/img/figures/efmp-406/unit-05/`.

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
- (efmp-406-u05-illustrate-r1, illustrate, agy) Upstream image model gemini-3.1-flash-image quota remains exhausted (HTTP 429 RESOURCE_EXHAUSTED) resetting at 2026-11-17T11:00:06Z.
- (efmp-406-u05-illustrate-r1, illustrate, agy) Figures fig-U5-5 through fig-U5-7 remain preserved at prompt-only across unit-05.banner.md and unit-05.md with all 14 content gates passing.
- (efmp-406-u05-illustrate-r1, illustrate, agy) When quota resets, generate fig-U5-5, fig-U5-6 and fig-U5-7, replace EN/UR markers with Figure elements, and rerun G2 evidence.
- (efmp-406-u05-illustrate, illustrate, agy) Upstream image model gemini-3.1-flash-image quota remains exhausted (HTTP 429 RESOURCE_EXHAUSTED) resetting at 2026-11-17T11:00:06Z.
- (efmp-406-u05-illustrate, illustrate, agy) Figures fig-U5-5 through fig-U5-7 remain preserved at prompt-only across unit-05.banner.md and unit-05.md with all 14 content gates passing.

## Response snapshot

Authored EFMP-406 Unit 5's bilingual flashcard deck (19 EN + 19 UR cards across topics 5.1 and 5.2), dropped efmp-406/5 from flashcards-needed.json, recorded its PHRs, and committed it all on the crew branch with all 14 content gates passing.

## Outcome

- Impact: flashcards for EFMP-406 Unit 5 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Authored EFMP-406 Unit 5's bilingual flashcard deck (19 EN + 19 UR cards across topics 5.1 and 5.2), dropped efmp-406/5 from flashcards-needed.json, recorded its PHRs, and committed it all on the crew branch with all 14 content gates passing.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything. Decks stay outside the review evidence, so this job ran no G2 evidence refresh and changed no tracker row. The deck renders "Evaluation" as قدر پیمائی because that is what Topic 5.2 writes in bold; the course concept graph still carries جائزہ for it and is left untouched for the Urdu job to reconcile.
- Notes for the next job on this unit:
  - fig-U5-5 to fig-U5-7 are still prompt-only and their `{/* FIGURE[...] */}` markers remain in both topic-01 and topic-02; the illustrate job owes the `<Figure>` swap in EN and UR plus a G2 evidence refresh.
  - only five of the 19 Urdu headwords are terminology.csv bank pairs (تشخیص, تشکیلی تشخیص, مجموعی جائزہ, جماعتی تشخیص, معیارِ جانچ); the rest are the Urdu topic files' own forms, not bank-approved terminology. If G5 or an owner ruling changes Unit 5 wording, mirror it into this deck, especially the seven stage names in topic 5.1 card 8.
  - `build-studio-index.mjs --coverage` dirtied 23 tracked files under `static/studio/flashcards/` this run too; revert that path before committing.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
