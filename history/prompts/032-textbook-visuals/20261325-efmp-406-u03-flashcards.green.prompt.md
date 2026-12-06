---
id: 20261325
title: Crew efmp-406-u03-flashcards - EFMP-406 Unit 3 bilingual flashcard deck
stage: green
date: 2026-11-30
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-406-u03-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-406/unit-03.json
  - specs/studio/flashcards-needed.json
tests:
  - node .crew/author-unit03-deck.mjs (headwords verbatim in their own topic file, 300-char limit, no long dash)
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit)
  - npm run build:content-status
  - npm run check:content (14 gates PASS)
---

## Prompt

Read .crew/brief.md in the current directory and carry out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-406-u03-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-406-u03-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-406 Unit 3 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-406/unit-03.json` as { "course": "EFMP-406", "unit": 3, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-406 Unit 3 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-406/`, and `static/img/figures/efmp-406/unit-03/`.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there was nothing.

## Notes from earlier jobs on this unit
- (efmp-406-u03-illustrate-r1, illustrate, agy) Upstream image model gemini-3.1-flash-image quota remains exhausted (HTTP 429 RESOURCE_EXHAUSTED) resetting at 2026-11-17T11:00:06Z.
- (efmp-406-u03-illustrate-r1, illustrate, agy) Figures fig-U3-5 through fig-U3-7 remain preserved at prompt-only across unit-03.banner.md and unit-03.md with all 14 content gates passing.
- (efmp-406-u03-illustrate, illustrate, agy) Upstream image model gemini-3.1-flash-image quota remains exhausted (HTTP 429 RESOURCE_EXHAUSTED) resetting at 2026-11-17T11:00:06Z.
- (efmp-406-u03-illustrate, illustrate, agy) Figures fig-U3-5 through fig-U3-7 remain preserved at prompt-only across unit-03.banner.md and unit-03.md with all 14 content gates passing.
- (efmp-406-u03-plan_illustrations, plan_illustrations, claude) The illustrate job needs to generate, inspect and place `fig-U3-5`, `fig-U3-6` and `fig-U3-7`, swap the EN and UR markers for `<Figure>`, then refresh the G2 evidence again.

## Response snapshot

Authored the Unit 3 deck: 19 cards in English and 19 in Urdu across the unit's two topics (9 and 10).
Topic 3.1 carries Autonomous model, Ideological model, New Literacy Studies, Literacy event, Literacy
practice, Dominant literacies, Vernacular literacies, Learner identity and Skills view. Topic 3.2 carries
Civic literacy, Access and comprehension, Critical evaluation, Civic voice and expression, Democratic
collective action, Subtractive multilingualism, Additive multilingualism, Mother-Tongue-Based Multilingual
Education (MTB-MLE), Translanguaging and Linguistic repertoire. Every term is one the topic itself defines
or sets in bold, and each definition restates only that topic's wording; the textbook's own caveats are
kept, for example that MTB-MLE is a position to test and that ideological here does not mean propaganda.
A scratch script in `.crew/` checked each headword against its own topic file in both languages, the
300-character limit, equal en/ur counts and the long-dash ban before the file was written.
`terminology.csv` holds no EFMP-406 pair, so the Urdu headwords are the forms the Urdu topic files write,
which agree with the accepted surfaces in `specs/content/efmp-406/glossary/unit-03.json` and the proposed
pairs in the unit's translation handoff. Topic MDX, glossary.json, terminology.csv and specs/content were
not edited; no SVG was added or changed, so no figure measurement was needed.

## Outcome

- Impact: EFMP-406 Unit 3 gains a bilingual flashcard deck and leaves flashcards-needed.json.
- Tests: verbatim-headword script PASS (38 of 38 headwords found in their own topic file); longest
  definition 282 characters; coverage run printed no skip and dropped efmp-406/3; all 14 content gates pass.
- Files: one new deck, one line removed from the needed list, this record.
- Next prompts: crew lead to push and open the PR. An illustrate job still owes fig-U3-5 to fig-U3-7.
- Reflection: the first script run reported a missing headword for Linguistic repertoire because the topic
  wraps it across a line break inside bold markers; matching had to normalize markdown and whitespace
  rather than test the raw file bytes.

## Handoff (for CEO and agents)

- Shipped / changed: specs/studio/flashcards/efmp-406/unit-03.json and the needed-list line, committed on
  the crew branch, not pushed.
- Decisions the team must respect: decks stay outside the review evidence, so no G2 evidence refresh was
  run and no tracker row changed. The Urdu headwords are citation forms taken from the Urdu topic files
  (mostly the plural bold headings, for example غالب خواندگیاں and مقامی خواندگیاں), because
  terminology.csv carries no EFMP-406 pair; do not treat them as bank-approved terminology.
- Pending / next owner: crew lead to push and open the PR. The illustrate job on this unit still has
  fig-U3-5 to fig-U3-7 at prompt-only, with the `{/* FIGURE[...] */}` markers still present in both the
  English and Urdu topic files; after it places them it must refresh G2 evidence. If G5 or a later repair
  changes Unit 3 wording, mirror the change into this deck.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: a verbatim substring test against raw MDX bytes gives a false miss whenever the
  topic wraps a term across a hard line break or splits it with bold markers. That is a checker defect, not
  a deck defect, and it would silently discourage a worker from choosing a genuinely bolded term.
- Graders run and results (PASS/FAIL): headword-verbatim script PASS; validateDeck PASS (0 errors, both
  topics); long-dash scan PASS; npm run check:content PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): have the deck builder normalize markdown and whitespace before
  it checks an authored headword against its topic, and report a warning instead of leaving the check to
  each crew run.
