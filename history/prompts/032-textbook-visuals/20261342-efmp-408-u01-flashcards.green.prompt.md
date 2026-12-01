---
id: 20261342
title: Crew efmp-408-u01-flashcards - EFMP-408 Unit 1 bilingual flashcard deck
stage: green
date: 2026-12-01
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-408-u01-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-408/unit-01.json
  - specs/studio/flashcards-needed.json
tests:
  - node .crew/verify.mjs (validateDeck rules, headwords verbatim in their own topic file, 300-char limit, no long dash, no duplicate front)
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit, efmp-408/1 leaves the needed list)
  - npm run build:content-status
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-408-u01-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-408-u01-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-408 Unit 1 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-408/unit-01.json` as { "course": "EFMP-408", "unit": 1, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-408 Unit 1 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-408/`, and `static/img/figures/efmp-408/unit-01/`.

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
- (efmp-408-u01-review_en-r1, review_en, claude_crew) render-review stays unavailable until a permitted render job runs after the deploy reaches HEAD (deployed 7d1ba965530b409ac8e425d07bf86ec24930310d vs HEAD 7fb77de68f5d59bbc507e85c07a892a3cbf93eca).
- (efmp-408-u01-review_en-r1, review_en, claude_crew) two owner-level advisories remain: `sources/unit-01.md:20` cites NPSTP notes 1 and 3 but MCQ 4 also uses note 4 and ERQ 5 note 2; `content-spec.md:100` still omits `npstp-2009` from Unit 1 mapped readings (frozen spec).
- (efmp-408-u01-repair_en, repair_en, claude) Render and print inspection is still unverified; a permitted render job should check the live pages once the deploy matches HEAD.
- (efmp-408-u01-repair_en, repair_en, claude) `sources/texts/npstp-2009.md` still lists only its Unit 6 use, on purpose, because Unit 6's G2 evidence includes a hash of that file; the Unit 1 use is recorded in `sources/unit-01.md`.
- (efmp-408-u01-review_en, review_en, claude_crew) render-review is unavailable because the deploy lags HEAD on `index.mdx` and `fig-U1-4.webp`; a later permitted render job should confirm the live pages once the deploy catches up.

## Response snapshot

Authored the Unit 1 deck: 25 cards in English and 25 in Urdu across the unit's three topics (8, 8 and 9), each term
taken from the topic it is filed under. Topic 1.1 carries Educational assessment, Educational evaluation, Test,
Measurement, Appraisal, Value judgment, Instructional cycle and Test-centric environment. Topic 1.2 carries
Formative assessment, Assessment for learning, Summative assessment, Assessment of learning, Descriptive
feedforward, All-pupil response systems, Exit tickets and Constructive peer feedback. Topic 1.3 carries Placement
assessment, Diagnostic assessment, Norm group, Norm-referenced interpretation, Criterion-referenced
interpretation, Relative standing, Cut score, Mastery orientation and Curricular transparency. Headwords are the
topic's own bolded or defined terms; the three nested vocabulary terms of 1.1 (Test, Measurement, Appraisal) get
one card each because the topic defines them as its own "Key terms" section, and the two AfL/AoL cards are the
labels the topic introduces in parentheses rather than separate mechanisms.

Each definition restates only its own topic and keeps that topic's caveats rather than flattening them: the
evaluation card keeps that the judgment rests on assessment evidence and on established standards, the measurement
card keeps "no value judgment until the score is interpreted", the appraisal card keeps that it differs from
measurement only in integrating several evidence kinds, and the 1.2 formative card keeps the topic's central
correction that an assessment "is not defined by the format of a paper or quiz, but by how the resulting evidence
is used". The 1.3 norm cards keep the limitation the topic states (ranks and percentiles rather than competencies
mastered) without importing the MDCAT/CSS examples into a definition, and the mastery-orientation card keeps the
topic's own "not graded on a curve" point. No card adds an example, source or fact the topic does not give.

The unit has a complete Urdu mirror (all three topics translated, front matter `translation_status: draft`), so
the brief's Urdu limb applied as written. An exact case-insensitive join of the finished headword list against
`specs/content/terminology.csv` returned three pairs, and all three agree with the published mirror: Formative
assessment = تشکیلی تشخیص, Summative assessment = مجموعی جائزہ / جامع تشخیص, Diagnostic assessment =
تشخیصی جانچ. The deck takes تشکیلی تشخیص and تشخیصی جانچ as bank-attested, and for Summative assessment it takes
the pair's first accepted form, مجموعی جائزہ, which is also what topic 1.2 writes. Unlike Unit 6 no bank hit had
to be rejected for sense. The other 22 English headwords have no bank row, so their fronts are the term as the
topic's own mirror writes it.

Verification: all 25 English headwords occur in their own topic file (18 byte-for-byte, and the remaining 7
- Instructional cycle, Test-centric environment, Assessment for learning, Assessment of learning, Descriptive
feedforward, Norm group, Cut score - only after markdown stripping and case folding, because the topics write
them bolded or sentence-initial in lower case). All 25 Urdu fronts occur byte-for-byte in their own topic mirror
with no normalization at all. Longest English definition 245 characters (Diagnostic assessment) and longest Urdu
239 (معیارِ کسوٹی تشریح), both inside the 300 cap; en and ur counts are equal per topic; no U+2014, U+2015,
U+2E3A or U+2E3B anywhere; no duplicate front within a topic or across the deck.

No file under `docs/`, `i18n/`, `specs/content/`, `static/img/` or `glossary.json` was edited, so no G2 gate
evidence was refreshed, no tracker row changed and no SVG was measured. The coverage run again rewrote 23 tracked
files under `static/studio/flashcards/` for unrelated courses (efmp-303, efmp-304, gcce-400, geng-301, gict-300,
gpks-402, gqur-300, gqur-301, gsos-301); the diff is card re-ordering only, so they were reverted with
`git checkout -- static/studio/flashcards/` before staging, leaving only the deck and the needed-list line.

## Outcome

- ✅ Impact: EFMP-408 Unit 1 gains a bilingual flashcard deck and leaves flashcards-needed.json (102 units covered,
  67 still needing a deck, from 101 and 68 before this commit).
- 🧪 Tests: repo `validateDeck` PASS (0 errors; topics of 8, 8 and 9 cards); headword-verbatim script PASS
  (25 of 25 English in their own topic, 25 of 25 Urdu in their own mirror); long-dash and duplicate-front scans
  PASS; the coverage run printed no skip for this unit and dropped efmp-408/1 from the needed list;
  `npm run check:content` PASS, 14 of 14 content gates green after `npm run build:content-status`.
- 📁 Files: one new deck, one line removed from the needed list, this record and its misc twin.
- 🔁 Next prompts: crew lead to push and open the PR. Units efmp-408/2, /3 and /5 stay on the needed list for
  other flashcards jobs.
- 🧠 Reflection: this unit is the easy case for the bank rule: every pair the join found was right-sense and
  mirror-attested, so the deviation-recording step had nothing to report. The Urdu side was also the easy case,
  which is the difference between this deck and the EFMP-407 u04 and u08 decks where compounds had to be dropped
  for un-contiguity.

## Handoff (for CEO and agents)

- Shipped / changed: `specs/studio/flashcards/efmp-408/unit-01.json` (25 EN + 25 UR cards, 8/8/9 across topics 1.1
  to 1.3) and the `efmp-408/1` line removed from `specs/studio/flashcards-needed.json`, committed on
  `crew/efmp-408-u01-flashcards`, not pushed and no PR opened.
- Decisions the team must respect: decks stay outside the review evidence, so this job ran no
  prepare-gate-evidence and touched no tracker row, no topic MDX, no glossary.json and no terminology.csv. All 25
  Urdu fronts are mirror-attested and three of them are also bank-attested; the deck certifies nothing, and G3/G5
  for Unit 1 remain open and unsigned.
- Pending / next owner: crew lead to push and open the PR. Carried from the brief's notes and still open after
  this job: the two owner-level advisories (`specs/content/efmp-408/sources/unit-01.md:20` cites NPSTP notes 1 and
  3 while MCQ 4 uses note 4 and ERQ 5 note 2, and `content-spec.md:100` omits `npstp-2009` from Unit 1 mapped
  readings, frozen spec), and render/print inspection, which stays unverified until a permitted render job runs
  after the deploy reaches HEAD. If any repair rewords a quoted or bolded sentence in a Unit 1 topic, mirror it
  into this deck; the seven case-folded English headwords are the ones most likely to move.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none that reached the deck. Two near-misses were caught by the check order rather than
  by the generator: an Urdu compound split across the mirror would have been un-cardable (the EFMP-407 u04 and u08
  shape), so every front was tested against its own mirror before commit and all 25 matched byte-for-byte; and the
  coverage run's 23 unrelated `static/studio/flashcards/` rewrites are still a staging trap, reverted rather than
  committed.
- Graders run and results (PASS/FAIL): `validateDeck` PASS (0 errors); headword-verbatim script PASS (25 of 25 EN,
  25 of 25 UR); bank-pair join ran, 3 hits accepted on sense, 22 headwords correctly unmatched; long-dash scan
  PASS; duplicate-front scan PASS; `build-studio-index --coverage` PASS (no skip, unit left the needed list);
  `npm run check:content` PASS (14/14 gates).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to tell this apart from a glossary-derived deck): have the coverage run print
  the authored unit's card count, so "no skip" also proves the deck was read rather than only that it parsed.
