---
id: 20261327
title: Crew efmp-406-u04-flashcards - EFMP-406 Unit 4 bilingual flashcard deck
stage: green
date: 2026-11-30
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-406-u04-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-406/unit-04.json
  - specs/studio/flashcards-needed.json
tests:
  - node .crew/author-unit04-deck.mjs (headwords verbatim in their own topic file, 300-char limit, no long dash)
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit, efmp-406/4 leaves the list)
  - npm run build:content-status
  - npm run check:content (14 gates PASS)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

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

Authored the Unit 4 deck: 19 cards in English and 19 in Urdu across the unit's two topics (9 and 10).
Topic 4.1 carries Technology, Digital tool, Digital reading, Digital writing, Meta-analysis, Inference,
Mode, Link and Navigation. Topic 4.2 carries Online communication, Social media, Qualitative study,
Copyright, Plagiarism, Licence, Accuracy, Permission, Credit and Privacy. Every term is defined or set in
bold in its own topic file, and each English definition restates only that topic's wording; the longest is
185 characters. All five terms the author job staged in `specs/content/efmp-406/glossary/unit-04.json`
(Digital reading, Meta-analysis, Social media, Qualitative study, Licence) are in the deck with the
glossary's reviewed wording.

Unit 4 has no Urdu mirror yet: `i18n/ur/.../efmp-406/` and `specs/content/efmp-406/translations/` stop
without unit-04 because G4 translation is pending, and `specs/content/terminology.csv` carries no EFMP-406
pair. The brief's fallback "the term as the Urdu topic writes it" is therefore undefined here. The Urdu
side uses the nearest reviewed sources: the five glossary `definition_ur` values are reused almost
verbatim, the headwords prefer surfaces the course's own Urdu material already writes (the unit-04 concept
graph's authored labels ٹیکنالوجی، ڈیجیٹل مطالعہ and آن لائن ابلاغ; استنباط for Inference and the
کاپی رائٹ، سرقہ، سہرا، رازداری، رسائی-style surfaces attested across the i18n tree), and remaining
headwords (ڈیجیٹل آلہ، ڈیجیٹل تحریر، نمط، لنک، میٹا تجزیہ، کیفی مطالعہ، اجازت نامہ، درستگی، اجازت،
راستہ تلاش کرنا) are translator proposals, not bank-approved terminology. Note the Unit 2 deck rendered
Mode as طرز while the Unit 6 Urdu topic file uses نمط; this deck follows the published Urdu topics and
uses نمط.

A scratch script in `.crew/` checked each headword against its own topic file with markdown stripped,
whitespace collapsed, Glossary components unwrapped and case-insensitive matching, plus the 300-character
limit, equal en/ur counts and the long-dash ban before the file was written. Topic MDX, glossary.json,
terminology.csv and specs/content were not edited; no SVG was added or changed, so no figure measurement
was needed. `node scripts/build-studio-index.mjs --coverage` printed no skip for this unit, dropped
efmp-406/4 from the needed list, and the unrelated `static/studio/flashcards/` churn it caused (22 tracked
files) was reverted before committing.

## Outcome

- Impact: EFMP-406 Unit 4 gains a bilingual flashcard deck and leaves flashcards-needed.json.
- Tests: author script PASS (all 19 headwords found verbatim in their own topic file; longest definition
  185 characters); coverage run printed no skip and dropped efmp-406/4; `npm run build:content-status`
  then `npm run check:content`: all 14 content gates PASS.
- Files: one new deck, one line removed from the needed list, this record.
- Next prompts: crew lead to push and open the PR.
- Reflection: the brief assumes every unit has an Urdu mirror. It does not hold for draft units awaiting
  G4; the deck had to derive its Urdu side from the reviewed course glossary, the unit's concept graph and
  corpus-attested Urdu instead, which works but leaves reconciliation to the translate job.

## Handoff (for CEO and agents)

- Shipped / changed: specs/studio/flashcards/efmp-406/unit-04.json and the needed-list line, committed on
  the crew branch, not pushed.
- Decisions the team must respect: decks stay outside the review evidence, so no G2 evidence refresh was
  run and no tracker row changed. The Urdu headwords and any wording not from `glossary/unit-04.json` are
  translator proposals, not bank-approved terminology; do not cite them as reviewed.
- Pending / next owner: the G4 urdu-mirror job for Unit 4 must reconcile this deck's `ur` arrays with what
  its translated topic files actually write (especially mode: this deck uses نمط, the Unit 2 deck used
  طرز). The five staged glossary terms are still absent from root `glossary.json`; a job permitted to edit
  it should add them without duplicating existing registrations. Catalog registration and G3/G5 remain
  open; the four unit-04 SVGs still have no `measure-figure-text.mjs` evidence (a visual job owes it;
  nothing here added or edited an SVG).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: a crew brief's fallback chain ("terminology.csv pair, else the Urdu topic's
  form") is silent about units whose Urdu mirror does not exist yet. Deriving Urdu cards needs a third,
  documented fallback: reviewed course glossary `definition_ur`, then the unit's concept-graph labels,
  then corpus-attested surfaces, each labelled as a proposal.
- Graders run and results (PASS/FAIL): headword-verbatim script PASS; coverage run PASS (no skip, unit
  leaves the needed list); npm run check:content PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): add a ur-source note per deck (glossary / concept-graph /
  proposal) or have the translate job diff the deck's ur terms against its own output automatically.
