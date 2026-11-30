---
id: 20261328
title: Crew efmp-406-u05-flashcards - EFMP-406 Unit 5 bilingual flashcard deck
stage: green
date: 2026-11-30
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-406-u05-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-406/unit-05.json
  - specs/studio/flashcards-needed.json
tests:
  - node .crew/author-unit05-deck.mjs (headwords verbatim in their own topic file, 300-char limit, no long dash)
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit)
  - npm run build:content-status
  - npm run check:content (14 gates PASS)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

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

Authored the Unit 5 deck: 19 cards in English and 19 in Urdu across the unit's two topics (9 and 10).
Topic 5.1 carries Teacher-centred lesson, Learner-centred lesson, Learner-centred literacy instruction,
Inquiry-based learning, Project-based learning, Information literacy, Dewey's four conditions, Stages of a
literacy inquiry project and Critical literacy. Topic 5.2 carries ICT, ICT integration, ICT literacy,
Assessment, Evaluation, Formative assessment, Summative assessment, Classroom assessment, Reading record and
Rubric. Every term except Critical literacy and Stages of a literacy inquiry project is set in bold in its
English topic file; the two exceptions are the concept-graph labels CON:EFMP-406-5-6 and the term Unit 2
returns to, and both are defined in the topic's own prose. Each definition restates only that topic's wording,
including its caveats, for example that Hafifah and Sulistyo concern Indonesian higher education and do not
establish what works in Pakistani schools.

`specs/content/terminology.csv` carries bank pairs for Assessment (تشخیص), Formative Assessment
(تشکیلی تشخیص), Summative Assessment (مجموعی جائزہ of the two accepted forms), Classroom Assessment
(جماعتی تشخیص) and Rubric (معیارِ جانچ); all five agree with the Urdu topic's own bold forms. The remaining
Urdu headwords are the surfaces the Urdu topic files write. Unit 5 does have its Urdu mirror, and
`specs/content/efmp-406/concepts/unit-05.md` flags that its authored label for evaluation is جائزہ while the
topic writes قدر پیمائی; the deck follows the topic, which is this job's source of truth, and left the
concept graph untouched. A scratch script in `.crew/` checked each headword against its own topic file in
both languages, the 300-character limit, equal en/ur counts and the long-dash ban before the file was
written. Topic MDX, glossary.json, terminology.csv and everything under specs/content were not edited, and
no SVG was added or changed, so no figure measurement was needed.

## Outcome

- Impact: EFMP-406 Unit 5 gains a bilingual flashcard deck and leaves flashcards-needed.json (93 units
  covered, 76 still needing a deck).
- Tests: verbatim-headword script PASS (38 of 38 headwords found in their own topic file); longest definition
  292 characters; validateDeck returns 0 errors for both topics; coverage run printed no skip for this unit;
  all 14 content gates pass, the same as the origin/main baseline.
- Files: one new deck, one line removed from the needed list, this record.
- Next prompts: crew lead to push and open the PR. An illustrate job still owes fig-U5-5 to fig-U5-7.
- Reflection: the u03 note about normalizing markdown and whitespace before the verbatim test was followed
  from the start, so no false miss appeared; the Urdu bold spans here sit whole inside `**`, unlike unit-03.

## Handoff (for CEO and agents)

- Shipped / changed: specs/studio/flashcards/efmp-406/unit-05.json and the needed-list line, committed on
  crew/efmp-406-u05-flashcards, not pushed and no PR opened.
- Decisions the team must respect: decks stay outside the review evidence, so no G2 evidence refresh was run
  and no tracker row changed. Only five of the 19 Urdu headwords come from the terminology bank; the rest are
  the Urdu topic files' own forms and are not bank-approved terminology. The deck uses قدر پیمائی for
  "Evaluation" as Topic 5.2 writes it, not the concept graph's جائزہ.
- Pending / next owner: crew lead to push and open the PR. The illustrate job on this unit still has
  fig-U5-5 to fig-U5-7 at prompt-only, with `{/* FIGURE[...] */}` markers still present in both topic files;
  after it places them it must refresh G2 evidence. If G4, G5 or a repair changes Unit 5 wording, mirror the
  change into this deck, especially the seven stage names in topic 5.1 card 8.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none blocked this run. Two standing traps were pre-empted rather than discovered:
  `build-studio-index.mjs --coverage` again rewrote 23 tracked files under `static/studio/flashcards/` for
  unrelated courses, and the terminology bank is sparse for this course, so a worker who trusts it alone
  would leave most Urdu headwords unpaired.
- Graders run and results (PASS/FAIL): headword-verbatim script PASS; validateDeck PASS (0 errors, both
  topics); long-dash scan PASS; build-studio-index --coverage PASS (no skip); npm run check:content PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): have the deck builder normalize markdown and whitespace before it
  checks an authored headword against its topic, and have the coverage run leave the unrelated
  `static/studio/flashcards/` files untouched so each crew diff stays in scope.
