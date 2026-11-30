---
id: 20261319
title: Crew efmp-406-u01-flashcards - EFMP-406 Unit 1 bilingual flashcard deck
stage: green
date: 2026-11-30
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-406-u01-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-406/unit-01.json
  - specs/studio/flashcards-needed.json
tests:
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit)
  - npm run build:content-status
  - npm run check:content (14 gates PASS)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-406-u01-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-406-u01-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-406 Unit 1 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-406/unit-01.json` as { "course": "EFMP-406", "unit": 1, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-406 Unit 1 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-406/`, and `static/img/figures/efmp-406/unit-01/`.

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
- (efmp-406-u01-illustrate-r1, illustrate, agy) Upstream image model gemini-3.1-flash-image quota remains exhausted (HTTP 429 RESOURCE_EXHAUSTED) resetting at 2026-11-17T11:00:06Z.
- (efmp-406-u01-illustrate-r1, illustrate, agy) Figures fig-U1-5 through fig-U1-7 remain preserved at prompt-only across unit-01.banner.md and unit-01.md with all 14 content gates passing.
- (efmp-406-u01-illustrate, illustrate, agy) Upstream image model gemini-3.1-flash-image quota remains exhausted (HTTP 429 RESOURCE_EXHAUSTED) resetting at 2026-11-17T11:00:06Z.
- (efmp-406-u01-illustrate, illustrate, agy) Figures fig-U1-5 through fig-U1-7 remain preserved at prompt-only across unit-01.banner.md and unit-01.md with all 14 content gates passing.
- (efmp-406-u01-plan_illustrations, plan_illustrations, claude) Images are not generated or placed yet; the illustrate job must produce fig-U1-5/6/7, inspect them, replace the topic markers with `<Figure>` in both EN and UR, and refresh G2 evidence again.

## Response snapshot

Authored the Unit 1 deck: 20 cards in English and 20 in Urdu across the unit's two topics (10 and 10).
Topic 1.1 carries Literacy, Decoding, Encoding, Comprehension, Composing, Numeracy, Functional literacy,
Literacy practice, Autonomous model and Ideological model. Topic 1.2 carries Oral tradition, Manuscript,
Mass schooling, Article 25A, Multiliteracies, New illiteracies, Learning to read, Reading to learn,
Lifelong learning and Real literacies. A scratch script checked every headword against its own topic in
both languages and every definition against the 300-character limit before the file was written; the
Urdu cards follow the wording in the Urdu topic files. `terminology.csv` holds no EFMP-406 pair, so no
bank term was used or added. Topic MDX, glossary.json, terminology.csv and specs/content were not edited.

## Outcome

- ✅ Impact: EFMP-406 Unit 1 gains a bilingual flashcard deck and leaves flashcards-needed.json.
- 🧪 Tests: verbatim-term script PASS (40 of 40 headwords found in their own topic file); coverage run
  printed no skip; all 14 content gates pass.
- 📁 Files: one new deck, one line removed from the needed list, this record.
- 🔁 Next prompts: crew lead to push and open the PR. An illustrate job still owns fig-U1-5/6/7.
- 🧠 Reflection: `--coverage` also rewrites tracked files under static/studio/flashcards/ for unrelated
  courses; restore them before committing so the diff stays in scope.

## Handoff (for CEO and agents)

- Shipped / changed: specs/studio/flashcards/efmp-406/unit-01.json and the needed-list line, committed on
  the crew branch, not pushed.
- Decisions the team must respect: decks stay outside the review evidence, so no G2 evidence refresh was
  run and no tracker row changed. The Urdu headwords are the translator's proposed forms recorded in
  `specs/content/efmp-406/translations/unit-01/handoff.md`; two of them (کثیر خواندگیاں,
  حقیقی خواندگیاں) appear only in an oblique case in the Urdu topic prose, so the citation form was used.
- Pending / next owner: crew lead to push and open the PR. EFMP-406 Units 2 to 6 still need decks. If G5
  changes any Unit 1 wording, mirror it into this deck.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none in the authored cards. A mixed `require` plus top-level-await check
  one-liner failed with ERR_AMBIGUOUS_MODULE_SYNTAX and was rerun as ESM; that was the probe, not the deck.
- Graders run and results (PASS/FAIL): headword-verbatim script PASS; validateDeck PASS (0 errors, both
  topics); long-dash scan PASS; npm run check:content PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): have the deck builder warn when an authored headword is absent
  from its own topic file, so the check is not left to each crew run.
