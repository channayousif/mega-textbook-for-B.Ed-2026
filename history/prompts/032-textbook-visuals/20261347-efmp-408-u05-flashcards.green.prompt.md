---
id: 20261347
title: Crew efmp-408-u05-flashcards - EFMP-408 Unit 5 bilingual flashcard deck
stage: green
date: 2026-12-01
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-408-u05-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-408/unit-05.json
  - specs/studio/flashcards-needed.json
tests:
  - node .crew/check.mjs (repo validateDeck rules, headwords verbatim in their own topic file, Urdu front
    contiguity and whole-word attestation, 300-char limit, long-dash and duplicate-front scans, terminology.csv join)
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit, efmp-408/5 leaves the needed list)
  - npm run build:content-status
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-408-u05-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-408-u05-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-408 Unit 5 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-408/unit-05.json` as { "course": "EFMP-408", "unit": 5, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-408 Unit 5 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-408/`, and `static/img/figures/efmp-408/unit-05/`.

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
- (efmp-408-u05-review_en, review_en, agy) Production deployment differs from reviewed HEAD on unit-05/index.mdx and fig-U5-7.webp; visual accessibility remains unverified until deployed.
- (efmp-408-u05-review_en, review_en, agy) MCQ option key clustering noted (7 of 10 items keyed B); consider distractor shuffling during future authoring maintenance.
- (efmp-408-u05-illustrate, illustrate, agy) G2 gate evidence for Unit 5 refreshed to 20261125T163804968Z-gates.json with full logs committed.
- (efmp-408-u05-illustrate, illustrate, agy) Banner figure fig-U5-7 is placed in English and Urdu index.mdx; Unit 5 G3 review and G5 review remain open for independent evaluation.
- (efmp-408-u05-illustrate, illustrate, agy) Gap G-2026-235 (illustrative 4-point GPA scale in Topic 5.1) remains open for owner resolution.

## Response snapshot

Authored the Unit 5 deck: 28 cards in English and 28 in Urdu across the unit's three topics (10, 8 and 10), each
term taken from the topic it is filed under. Topic 5.1 carries Marking, Grading, Item-based criteria, Examinee-based criteria, Criterion referencing, Percentage, Grade point average, Credit hour, Report card, Comparator. Topic 5.2 carries
Mean, Median, Mode, Standard deviation, Deviation, Outlier, Spread, Ordered data. Topic 5.3 carries Item difficulty index, Item discrimination index, Upper group, Lower group, Negative discrimination, Distractor, Plausibility, Reliability, Mastery test, Item bank.

The unit has a complete Urdu mirror (three topics plus index, front matter `translation_status: draft`), so the
brief's Urdu limb applied as written. An exact case-insensitive join of the finished headword list against
`specs/content/terminology.csv` returned **1 pair in 28**, Reliability = اعتماديت, and it was kept. That is a join,
not a grep: the other 27 headwords are grading, descriptive-statistics and item-analysis vocabulary that the bank's
150 rows do not cover, so their Urdu fronts come from the topic's own mirror.

Two terms were deliberately not carded, because carding them would have added facts the topic does not give.
**CGPA** stays out: the English topic defines it ("The cumulative version, the CGPA, applies the same calculation
across every semester"), but the Urdu mirror never coins a surface for it and prints it in Latin
("اس کی مجموعی شکل، **CGPA**،"), so the card would carry the same string on both sides. **Range** stays out of
topic 5.2: the activity asks for it and the misconception box says to report it, but the topic never defines it, and
"the difference between the highest and lowest value" is not in that file. Every definition states only what its own
topic says: the Outlier card keeps OpenStax's reason that the median is unaffected by the precise numerical values of
the outliers, the Item difficulty index card keeps "a description, not a verdict", and the Deviation card carries the
six-step squaring and square-root procedure rather than a formula the topic does not print.

Urdu forms worth naming, because a later terminology ruling could move them. For Item-based criteria and
Examinee-based criteria the front stops at the bolded adjective (آئٹم پر مبنی, امیدوار پر مبنی): the mirror writes
"**آئٹم پر مبنی** (item-based) معیارات", so the noun معیارات is split away from the adjective by the English gloss
and the full phrase is not a contiguous substring. For Outlier the mirror carries the plural انتہائی قیمتیں in the
Explanation and the singular غیر معمولی انتہائی عدد in Check your understanding, and the deck takes the singular
because it is the citation form the mirror actually prints. انحراف is also a substring of معیاری انحراف, so it was
proven whole-word against its own topic (step 2 writes "ہر نتیجہ ایک انحراف (deviation) کہلاتا ہے") instead of by
`includes`. Reliability is the one bank form kept over the mirror's own spelling: اعتماديت is byte-identical to this
unit's Urdu `key_terms` at `i18n/ur/.../unit-05/index.mdx:44`, while topic-03.mdx:56 writes اعتمادیّت with a shadda,
so the divergence is handed to G5 rather than silently normalised.

Verification: all 28 English headwords occur in their own topic file (15 byte-for-byte after markdown stripping,
JSX attribute lifting and whitespace collapsing; the other 13 - Item-based criteria, Examinee-based criteria, Criterion referencing, Grade point average, Comparator, Deviation, Outlier, Negative discrimination, Distractor, Plausibility, Reliability, Mastery test, Item bank - only after case folding, because the
topics write them bolded or sentence-initial in lower case). All 28 Urdu fronts are attested in their own unit
folder: 27 contiguous and whole-word in their own topic mirror, 1 in the unit index as the bank form. Each front was
tested against its own topic only, never against the unit's other topics. Longest English definition 230 characters
(Item difficulty index) and longest Urdu 258 (آئٹم امتیاز شاخص), both inside the 300 cap; en and ur counts are equal
per topic; no U+2014, U+2015, U+2E3A or U+2E3B anywhere in the file; no front duplicated within a topic and no Urdu
front reused for two English terms.

No file under `docs/`, `i18n/`, `specs/content/`, `static/img/` or `glossary.json` was edited, so no G2 gate evidence
was refreshed, no tracker row changed and no SVG was measured. The coverage run again rewrote 23 tracked files under
`static/studio/flashcards/` for unrelated courses (efmp-303, efmp-304, gcce-400, geng-301, gict-300, gpks-402,
gqur-300, gqur-301, gsos-301); the diff is card re-ordering only, so they were reverted with
`git checkout -- static/studio/flashcards/` before staging, leaving only the deck and the needed-list line.

## Outcome

- Impact: EFMP-408 Unit 5 gains a bilingual flashcard deck and leaves flashcards-needed.json (106 units covered,
  63 still needing a deck, from 105 and 64 before this commit). No EFMP-408 unit is on the needed list now.
- Tests: repo `validateDeck` PASS (0 errors; topics of 10, 8 and 10 cards); headword-attestation script PASS
  (28 of 28 English in their own topic, 28 of 28 Urdu attested in the unit folder); long-dash, trailing-newline and
  duplicate-front scans PASS; the coverage run printed no skip for this unit and dropped efmp-408/5 from the needed
  list, changing that one line only; `npm run build:content-status` then `npm run check:content` PASS, 14 of 14
  content gates green. The branch was level with origin/main before these commits, so the "no finding that main does
  not also report" bar is met with an empty finding set on both sides.
- Files: one new deck, one line removed from the needed list, this record and its misc twin.
- Next prompts: crew lead to push and open the PR. Unit 5's G3 and G5 reviews are still open for independent
  evaluation, as is the G4 Urdu parity question on the two surfaces named above.
- Reflection: the one-pair join confirms the pattern the Unit 3 job recorded: this bank is seeded with
  assessment-policy vocabulary, so a quantitative unit's decks will be carried by the mirror limb, not the bank limb.

## Handoff (for CEO and agents)

- Shipped / changed: `specs/studio/flashcards/efmp-408/unit-05.json` (28 EN + 28 UR cards, 10/8/10 across topics 5.1
  to 5.3) and the `efmp-408/5` line removed from `specs/studio/flashcards-needed.json`, committed on
  `crew/efmp-408-u05-flashcards`, not pushed and no PR opened.
- Decisions the team must respect: decks stay outside the review evidence, so this job ran no prepare-gate-evidence,
  touched no tracker row, no topic MDX, no glossary.json and no terminology.csv. It marks nothing: Unit 5 G3 and G5
  stay `▢` and unsigned. The Reliability front is the bank form اعتماديت (also this unit's Urdu key_terms), not the
  topic prose spelling اعتمادیّت; do not "fix" the card to the prose without a G5 ruling on which surface is standard.
- Pending / next owner: crew lead to push and open the PR. Carried from the brief's notes and untouched by this job:
  the production deploy still differs from the reviewed HEAD on `unit-05/index.mdx` and `fig-U5-7.webp`, so visual
  accessibility remains unverified until a permitted render job runs after the deploy catches up; the MCQ option key
  clustering (7 of 10 items keyed B) still wants distractor shuffling in an authoring-maintenance pass; and gap
  G-2026-235 (the illustrative four-point GPA scale in Topic 5.1) is still open for the owner. If a repair rewords or
  re-cases a bolded or sentence-initial term in a Unit 5 topic, mirror it into this deck: the 13 case-folded English
  headwords named above are the cards it would break silently, and the five mirror-coined Urdu fronts (آئٹم پر مبنی,
  امیدوار پر مبنی, معیارِ کسوٹی تشریح, غیر معمولی انتہائی عدد, ترتیب شدہ ڈیٹا) are the ones a terminology ruling moves.
  A G4 or terminology pass that coins an Urdu surface for CGPA or defines range inside topic 5.2 should add those two
  cards then, not before.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: three were pre-empted by check order, none reached the deck. (1) A bold-only harvest would
  have missed Topic 5.3's plausibility and 5.1's comparator framing, so the harvest read the whole normalised topic,
  headings and `<Figure alt>` text included; Negative discrimination is attested only in fig-U5-6's alt attribute, and
  a plain tag-strip delete would have made it look invented. (2) An adjective-plus-noun Urdu front (آئٹم پر مبنی
  معیارات) fails contiguity because the mirror inserts the English gloss between them; the front was shortened rather
  than the check loosened. (3) انحراف passes `includes` on معیاری انحراف, so every Urdu front was proven whole-word
  with a `(?<!\p{Script=Arabic})...(?!\p{Script=Arabic})` scan, which is what kept that card honest.
  The one FAIL the first checker run reported was the Reliability bank-vs-prose split; the correct answer was to
  classify front provenance (own topic / unit index / other unit / bank only) rather than to bend either the bank or
  the card.
- Graders run and results (PASS/FAIL): `validateDeck` PASS (0 errors); headword-attestation script PASS (28/28 EN,
  27 topic-attested + 1 unit-index-attested UR); bank join ran, 1 hit, accepted on sense; long-dash scan PASS;
  duplicate-front scan PASS; `build-studio-index --coverage` PASS (no skip, unit left the needed list, 23 unrelated
  static decks reverted); `npm run check:content` PASS (14/14 gates).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to tell this apart from a glossary-derived deck): have the coverage run print the
  authored unit's card count next to the covered tally. Third EFMP-408 deck authored and the log still only says the
  unit parsed, so "no skip" does not prove 28 cards were read; the count would also make the 23-file static churn
  easier to spot as re-ordering rather than authored content.
