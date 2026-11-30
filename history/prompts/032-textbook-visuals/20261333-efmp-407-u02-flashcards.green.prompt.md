---
id: 20261333
title: Crew efmp-407-u02-flashcards - EFMP-407 Unit 2 bilingual flashcard deck
stage: green
date: 2026-12-01
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-407-u02-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-407/unit-02.json
  - specs/studio/flashcards-needed.json
tests:
  - node .crew/author-unit02-deck.mjs (headwords verbatim in their own topic file, 300-char limit, no long dash)
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit)
  - npm run build:content-status
  - npm run check:content (14 gates PASS)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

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

Authored the Unit 2 deck: 29 cards in English and 29 in Urdu across the unit's three topics (10, 9 and 10).
Topic 2.1 carries Education for Sustainable Development (ESD), UNESCO, Cognitive, Socio-emotional, Behavioural,
Competency, Systems thinking, Anticipatory thinking, Normative thinking and Self-awareness. Topic 2.2 carries
Environmental education (EE), ESD, Trade-off, Topic, Method, Learning evidence, Four comparison moves, Qualified
judgement and Dimensions. Topic 2.3 carries Assumption, Transformative learning, Teaching cycle, Systems thinking,
System boundary, Stock, Flow, Feedback loop, Delay and Reflection. Each definition restates only its own topic's
wording and keeps that topic's caveats: the competency card keeps "grows through use across situations, not
through a teacher's tick beside a word", the trade-off card keeps "does not mean every option is equally good",
the system boundary card keeps what the model leaves out, the stock card keeps that an unchanged stock does not
mean no water was lost, and the qualified-judgement card keeps the preference for a hedged classification over a
categorical one.

Unlike Unit 1, this unit's Urdu mirror is complete: index, three topics, assessment and teacher notes all exist
under `i18n/ur/.../semester-3/efmp-407/unit-02/`, so all 29 Urdu headwords are surfaces the mirror itself
writes and none is a translator proposal. 16 of the 29 English headwords and all 29 Urdu headwords match their
topic file byte-for-byte; the remaining 13 English cards (Trade-off, Method, Learning evidence, Four comparison
moves, Qualified judgement, Dimensions, Assumption, Teaching cycle, System boundary, Stock, Flow, Feedback loop,
Delay) are title-cased card fronts that match the topic case-insensitively, because the topic bolds them in lower
case, for example "A **trade-off** occurs when gaining one benefit brings a cost or loss elsewhere". The scratch
script stripped bold and italic markers, lifted JSX attribute text before deleting tags and collapsed whitespace
before matching, which rescued no headword here but is what made the same check safe on Unit 1.

`specs/content/terminology.csv` holds no row for EFMP-407 and supplies no pair for any of the 29 English
headwords; its only near hit is Cognitive Development = ادراکی نشوونما, which does not fit here because the
English headword is the learning domain Cognitive, not cognitive development. The deck therefore uses the
mirror's own ادراکی for that card. Where the mirror writes both a transliteration and an Urdu phrase for one
idea, the deck prefers the phrase: the Topic 2.2 ESD card is headed پائیدار ترقی کے لیے تعلیم (the topic's own
section heading) rather than the bare acronym it also uses, and the dimensions card is headed جہتیں, glossed with
the mirror's own پہلو. Trade-off takes the mirror's compound فائدے اور نقصان کا تبادلہ rather than a coinage.

No file under `docs/`, `i18n/`, `specs/content/`, `static/img/` or `glossary.json` was edited, so no G2 gate
evidence was refreshed, no tracker row changed, and no SVG was measured. Only the 23 tracked files under
`static/studio/flashcards/` that the coverage run re-ordered were reverted with `git checkout`.

## Outcome

- Impact: EFMP-407 Unit 2 gains a bilingual flashcard deck and leaves flashcards-needed.json (97 units covered,
  72 still needing a deck, from 96 and 73 before this commit).
- Tests: verbatim-headword script PASS (58 of 58 found in their own topic file; longest definition 235 of the 300
  allowed; en/ur counts equal per topic; no U+2014, U+2015, U+2E3A or U+2E3B and no en dash anywhere); the
  coverage run printed no skip for this unit; all 14 content gates PASS, matching the origin/main baseline (the
  branch had no commits ahead of origin/main when the job started).
- Files: one new deck, one line removed from the needed list, this record.
- Next prompts: crew lead to push and open the PR. Unit 2 G3, G4 acceptance and G5 stay open for other jobs.
- Reflection: reading the Urdu mirror before choosing headwords is cheap here and it paid off twice, once for
  the phrase-versus-acronym choice on ESD and once for the compound the mirror itself uses for trade-off, neither
  of which the English side or the terminology bank would have produced.

## Handoff (for CEO and agents)

- Shipped / changed: specs/studio/flashcards/efmp-407/unit-02.json and the needed-list line, committed on
  crew/efmp-407-u02-flashcards, not pushed and no PR opened.
- Decisions the team must respect: decks stay outside the review evidence, so this job ran no
  prepare-gate-evidence and touched no tracker row, no topic MDX, no glossary.json and no terminology.csv. All 29
  Urdu headwords are mirror-attested, not proposals, but the mirror is still draft: front matter keeps
  translation_status: draft and the G4 row is unticked, so a later Urdu job that re-terms a bolded surface must be
  mirrored into this deck. terminology.csv has no EFMP-407 rows; do not read the deck's Urdu choices as
  bank-approved, and do not "correct" ادراکی to the bank's نشوونما compound.
- Pending / next owner: crew lead to push and open the PR. Carried from the brief's notes and still open after
  this job: Unit 2 G3 is unticked and unsigned pending fresh independent review under ADR-0019; G4 acceptance and
  G5 stay open; Unit 2 browser, 360px, keyboard table-scrolling and A4 print inspection still need a permitted
  render job running scripts/render-inspect.mjs against https://textbook.com.pk, never a local server. Already
  resolved on main, so no job should redo it: course-overview line 46 now reads "Units 1 and 2 are available now".
  If any repair rewords a quoted sentence in a Unit 2 topic, mirror it into this deck.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none blocked this run. Two traps were pre-empted rather than discovered. The coverage
  run again rewrote 23 tracked files under `static/studio/flashcards/` for unrelated courses, reverted with
  `git checkout -- static/studio/flashcards/`. A raw byte test reports 13 correct English headwords as misses
  because the topics bold them in lower case, so the check needs a case-insensitive fallback after markdown and
  whitespace normalization; without it the temptation is to drop terms the topic genuinely defines.
- Graders run and results (PASS/FAIL): headword-verbatim script PASS; validateDeck PASS (0 errors, three topics);
  long-dash scan PASS; build-studio-index --coverage PASS (no skip, unit left the needed list);
  npm run check:content PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to tell this apart from a glossary-derived deck): have
  `scripts/build-studio-index.mjs` report which units are glossary-derived and which are authored, so the
  coverage counts distinguish the two provenances instead of treating 97 covered units as one class.
