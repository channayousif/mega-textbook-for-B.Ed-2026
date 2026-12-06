---
id: 20261344
title: Crew efmp-408-u02-flashcards - EFMP-408 Unit 2 bilingual flashcard deck
stage: green
date: 2026-12-01
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-408-u02-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-408/unit-02.json
  - specs/studio/flashcards-needed.json
tests:
  - node .crew/scratch/flashcards.mjs (validateDeck rules, EN headwords verbatim in their own topic, UR fronts contiguous, 300-char limit, no long dash, no duplicate front, bank join, provenance tally)
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit, efmp-408/2 leaves the needed list)
  - npm run build:content-status
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-408-u02-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-408-u02-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-408 Unit 2 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-408/unit-02.json` as { "course": "EFMP-408", "unit": 2, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-408 Unit 2 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-408/`, and `static/img/figures/efmp-408/unit-02/`.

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
- (efmp-408-u02-review_en, review_en, agy) Live site build 3910d2616 differs from HEAD on Unit 2 index and illustration asset fig-U2-7.webp, leaving visual accessibility unverified until tested against a matching deployment.
- (efmp-408-u02-review_en, review_en, agy) G3 remains advisory (cycle 1, disposition escalate, reviewer token agent:g3-reviewer); no tracker tick or certification performed.
- (efmp-408-u02-review_en, review_en, agy) Advisory observation: MCQ keys have 6 option (B) answers and 0 option (D) answers; distractor options can be balanced in subsequent content maintenance.
- (efmp-408-u02-illustrate, illustrate, agy) Unit 2 G3 English review and G5 Urdu review remain open; translation_status stays draft in both index.mdx files pending independent G5 acceptance.
- (efmp-408-u02-illustrate, illustrate, agy) All Unit 2 figures (schematic SVGs fig-U2-1 through fig-U2-6 and banner raster fig-U2-7) are placed in both English and Urdu mirrors.

## Response snapshot

Authored the Unit 2 deck: 28 cards in English and 28 in Urdu across the unit's three topics (9, 9 and 10), each term
taken from the topic it is filed under, and every English headword is a term that topic itself bolds or defines.
Topic 2.1 carries Instructional objective, Bloom's Taxonomy, Command word, Learning outcome, Vague objective,
Cognitive domain, Affective domain, Psychomotor domain and Alignment. Topic 2.2 carries Validity, Reliability,
Content validity, Construct validity, Criterion validity, Test-retest reliability, Inter-rater reliability,
Table of specifications and Rubric. Topic 2.3 carries Practicality, Usability, Fairness, Bias, Language bias,
Cultural and experiential bias, Gender bias, Socio-economic bias, Disability bias and Teaching-to-the-test bias.
The three domains and the six bias sources are the unit's own enumerated lists, so each entry gets its own card
rather than one summary card; Bloom's six levels (Remember to Create) were deliberately not turned into cards
because the topic presents them as one ordered sequence, and a deck that split them would teach the labels without
the ordering.

Each definition restates only its own topic and keeps that topic's caveats rather than flattening them. The
validity card keeps that validity belongs to the inference and to a particular use, not to the paper; the
reliability card keeps all three comparison routes (another occasion, another form, another marker); the
criterion-validity card keeps both limbs the topic defines inside it, concurrent and predictive; the
test-retest card keeps the topic's own three causes of low stability; the inter-rater card keeps why essays and
open-ended items are vulnerable. On topic 2.3 the practicality card keeps the topic's "valid in principle but
impossible to run" limit, usability keeps the three named audiences, and the fairness card keeps the five
favoured grounds the topic lists. The Bias card is the topic's own definition verbatim in sense, and
Teaching-to-the-test bias keeps its point that the penalty falls on pupils whose teacher or year differed.
No card adds an example, source or fact the topic does not give.

The unit has a complete Urdu mirror (all three topics translated, front matter `translation_status: draft`), so the
brief's Urdu limb applied as written. An exact case-insensitive join of the finished headword list against
`specs/content/terminology.csv` returned five pairs of 28 headwords, and all five are right-sense and all five are
used as the card front: Bloom's Taxonomy = بلوم کی درجہ بندی, Learning outcome = نتیجہ ہائے تعلم, Validity =
صداقت, Reliability = اعتماديت and Rubric = معیارِ جانچ. Unlike EFMP-407 u06, no bank hit had to be rejected for
sense, and unlike EFMP-408 u01, no pair listed alternates to choose between. The other 23 English headwords have no
bank row, so their fronts are the term as the topic's own mirror writes it.

One deviation is recorded here rather than silently taken. The bank pair for Learning outcome, نتیجہ ہائے تعلم, is
not what topic 2.1's mirror prose writes; that file uses سیکھنے کے نتیجے and سیکھنے کے نتائج. The bank form is the
brief's first limb, it is the frozen terminology row, and it is published Urdu inside this very unit
(`i18n/ur/.../efmp-408/unit-02/index.mdx:28`, "طالب علم کا نتیجہ ہائے تعلم") and in Unit 3's mirrors
(`unit-03/topic-01.mdx:95`, `unit-03/topic-04.mdx:112`, `unit-03/unit-assessment.mdx:29`), so the card keeps the bank
form and the G5 job on this unit should reconcile topic 2.1's prose to it, or move the card if it rules the other
way.

Verification: 24 of 28 English headwords occur byte-for-byte in their own topic file after markdown stripping, and
the remaining four, Command word, Learning outcome, Table of specifications and Rubric, occur only case-folded,
because the topics write them sentence-internally in lower case. Those four are the cards a later re-casing or
rewording repair would silently break. All 28 Urdu fronts are contiguous in the mirror: 27 byte-for-byte in their
own topic mirror with no normalization, and the one exception above attested in the unit's own index mirror.
Longest English definition 239 characters (Instructional objective) and longest Urdu 226 (تدریسی مقصد), both inside
the 300 cap; en and ur counts are equal per topic; no U+2014, U+2015, U+2E3A or U+2E3B anywhere; no duplicate front
within a topic or across the deck.

No file under `docs/`, `i18n/`, `specs/content/`, `static/img/` or `glossary.json` was edited, so no G2 gate
evidence was refreshed, no tracker row changed and no SVG was measured. The coverage run again rewrote 23 tracked
files under `static/studio/flashcards/` for unrelated courses (efmp-303, efmp-304, gcce-400, geng-301, gict-300,
gpks-402, gqur-300, gqur-301, gsos-301); the diff is card re-ordering only, so they were reverted with
`git checkout -- static/studio/flashcards/` before staging, leaving only the deck and the needed-list line.

## Outcome

- ✅ Impact: EFMP-408 Unit 2 gains a bilingual flashcard deck and leaves flashcards-needed.json (104 units covered,
  65 still needing an authored deck, from 103 and 66 at the branch point).
- 🧪 Tests: repo `validateDeck` PASS (0 errors; topics of 9, 9 and 10 cards); headword-verbatim script PASS
  (28 of 28 English in their own topic, 28 of 28 Urdu contiguous in a published mirror); long-dash and
  duplicate-front scans PASS; the coverage run printed no skip for this unit and dropped efmp-408/2 from the needed
  list; `npm run check:content` PASS, 14 of 14 content gates green after `npm run build:content-status`.
- 📁 Files: one new deck, one line removed from the needed list, this record and its misc twin.
- 🔁 Next prompts: crew lead to push and open the PR. Units efmp-408/3 and efmp-408/5 stay on the needed list for
  other flashcards jobs.
- 🧠 Reflection: this unit behaves differently from EFMP-408 u01 on the bank rule: five pairs of 28 rather than
  three of 25, and one of the five (Learning outcome) is a bank surface the topic's own prose does not use, which is
  the case the brief's precedence order was written for. Recording it as a deviation instead of quietly switching to
  the mirror form is what keeps the G5 job able to find the card.

## Handoff (for CEO and agents)

- Shipped / changed: `specs/studio/flashcards/efmp-408/unit-02.json` (28 EN + 28 UR cards, 9/9/10 across topics 2.1
  to 2.3) and the `efmp-408/2` line removed from `specs/studio/flashcards-needed.json`, committed on
  `crew/efmp-408-u02-flashcards` as ef08639a0, not pushed and no PR opened.
- Decisions the team must respect: decks stay outside the review evidence, so this job ran no prepare-gate-evidence
  and touched no tracker row, no topic MDX, no glossary.json and no terminology.csv. The deck certifies nothing:
  G3 English review and G5 Urdu review for Unit 2 remain open, G3 stays advisory at cycle 1 (disposition escalate,
  reviewer token agent:g3-reviewer), and `translation_status` stays draft in both index.mdx files. The Learning
  outcome card deliberately carries the bank form نتیجہ ہائے تعلم over topic 2.1's own سیکھنے کے نتیجے.
- Pending / next owner: crew lead to push and open the PR. Carried from the brief's notes and still open after this
  job: render/print inspection, because the live build 3910d2616 differs from HEAD on the Unit 2 index and
  fig-U2-7.webp, so visual accessibility is unverified until a permitted render job runs against a matching
  deployment; and the advisory MCQ key balance (6 option (B) answers, 0 option (D)) in
  `docs/semester-4/efmp-408/unit-02/unit-assessment.mdx`. If any repair rewords a bolded or quoted sentence in a
  Unit 2 topic, mirror it into this deck; the four case-folded English headwords are the ones most likely to move.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none reached the deck. Two were caught before commit. First, the bank form for Learning
  outcome fails a strict "contiguous in its own topic mirror" test, which a naive checker would report as a deck
  defect and a worker could "fix" by overriding the brief's precedence order; the checker was widened to classify
  provenance (own topic, unit index, other course unit, bank only) so the card stays and the divergence is
  recorded. Second, the coverage run's 23 unrelated `static/studio/flashcards/` rewrites are still a staging trap,
  reverted rather than committed.
- Graders run and results (PASS/FAIL): `validateDeck` PASS (0 errors); headword-verbatim script PASS (28 of 28 EN,
  24 raw and 4 case-folded; 28 of 28 UR, 27 in their own topic and 1 in the unit index); bank-pair join ran, 5 hits
  all accepted on sense and used as fronts, 23 headwords correctly unmatched; 300-char cap PASS (max 239 EN,
  226 UR); long-dash scan PASS; duplicate-front scan PASS; `build-studio-index --coverage` PASS (no skip, unit left
  the needed list); `npm run check:content` PASS (14/14 gates).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to tell this apart from a glossary-derived deck): have the coverage run print
  the authored unit's card count, so "no skip" also proves the deck was read rather than only that it parsed.
