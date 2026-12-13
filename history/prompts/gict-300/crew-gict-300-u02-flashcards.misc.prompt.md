---
id: crew-gict-300-u02-flashcards
title: crew flashcards GICT-300 unit 2
stage: misc
date: 2026-12-13
surface: agent
model: claude
feature: gict-300
branch: crew/gict-300-u02-flashcards
user: crew
command: crew flashcards
labels: ["crew", "claude_crew", "flashcards"]
links:
  spec: specs/content/gict-300/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/studio/flashcards/gict-300/unit-02.json
 - specs/studio/flashcards-needed.json
tests:
 - npm run check:content
 - node scripts/build-studio-index.mjs --coverage
---

## Prompt

# Crew job gict-300-u02-flashcards

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gict-300-u02-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for GICT-300 Unit 2 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/gict-300/unit-02.json` as { "course": "GICT-300", "unit": 2, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
GICT-300 Unit 2 only: its docs/licence and i18n files, its rows and folders under
`specs/content/gict-300/`, and `static/img/figures/gict-300/unit-02/`.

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
- (gict-300-u02-fix, fix, codex) Approve the content-status digest refresh; fresh independent G3/G5 reviews remain pending.
- (gict-300-u02-translate-r1, translate, codex) Fresh independent G5 and rendered inspection remain pending.
- (gict-300-u02-translate-r1, translate, codex) Owner must repair the shared RAM glossary's saved/unsaved error and resolve proposed terminology.

## Response snapshot

Authored a 34-card bilingual deck (8/8/8/10) for the four Unit 2 topics and regenerated the coverage report; gict-300/2 left the needed list and no deck was skipped.

## Outcome

- Impact: Feature 032 phase C flashcards for GICT-300 Unit 2 by claude_crew (attempt 1).
- Tests: `npm run check:content` passed all 14 gates; `node scripts/build-studio-index.mjs --coverage` reported no "skipped" deck.
- Files: 2 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: `specs/studio/flashcards/gict-300/unit-02.json` (34 cards across topics 2.1 to 2.4) and the regenerated `specs/studio/flashcards-needed.json` with `gict-300/2` removed.
- Decisions the team must respect: deck terms were taken from each topic's own text and its Urdu mirror; no glossary.json, terminology.csv, topic MDX or specs/content/ file was touched. Urdu terms follow the Urdu topic's own spellings because terminology.csv holds no GICT-300 pairs.
- Pending / next owner: crew lead (auto-merge when CI is green). No PR was opened, per the brief.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: running `build-studio-index.mjs --coverage` also rewrites 25 unrelated tracked glossary-derived decks under `static/studio/flashcards/` (content drift against main) and re-adds `guhq-400/3` to the needed list. Those rewrites were reverted so this branch carries only its own unit.
- Graders run and results (PASS/FAIL): check:content PASS (14/14); build-studio-index --coverage PASS, 0 skipped, gict-300/2 absent from flashcards-needed.json.
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): have the flashcards stage commit the full regenerated set, or make the generator order-stable, so a single job does not see 25 foreign diffs.
