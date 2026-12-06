---
id: 20261345
title: Crew efmp-408-u03-flashcards - EFMP-408 Unit 3 bilingual flashcard deck
stage: green
date: 2026-12-01
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-408-u03-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-408/unit-03.json
  - specs/studio/flashcards-needed.json
tests:
  - node .crew/check.mjs (validateDeck rules, headwords verbatim in their own topic file, 300-char limit, no long dash, no duplicate front, terminology.csv join)
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit, efmp-408/3 leaves the needed list)
  - npm run build:content-status
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-408-u03-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-408-u03-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-408 Unit 3 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-408/unit-03.json` as { "course": "EFMP-408", "unit": 3, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-408 Unit 3 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-408/`, and `static/img/figures/efmp-408/unit-03/`.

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
- (efmp-408-u03-review_en-r1, review_en, claude_crew) The live site is pre-repair (deployed `7fb77de68…` vs HEAD `467e2a087…`); a later permitted render job should inspect the live pages once the deploy catches up, then a fresh independent G3 can re-verify accessibility.
- (efmp-408-u03-review_en-r1, review_en, claude_crew) The advisory tracker row is written to `advisory-tracker-row.md` for the host to append; G3 stays `▢`, unsigned, and cannot support `review:` or `provisional:`.
- (efmp-408-u03-review_en-r1, review_en, claude_crew) Residual advisories for the owner: no `glossary.json` entries for the unit key terms (outside unit scope), and ERQ 4 criterion 1 prints 18 marks as 35% / 12 marks as 25%.
- (efmp-408-u03-repair_en, repair_en, claude) The glossary finding is still open. Adding the unit's terms (Table of Specifications, blueprint, weightage, stem, distractor, matching, true/false) to `glossary.json` needs a job allowed to edit files outside the unit.
- (efmp-408-u03-repair_en, repair_en, claude) The new MCQ 10 uses Amri as its keyed option; a reviewer may want it checked against a bound source.

## Response snapshot

Authored the Unit 3 deck: 37 cards in English and 37 in Urdu across the unit's four topics (8, 10, 10 and 9), each
term taken from the topic it is filed under. Topic 3.1 carries Table of Specifications, Test blueprint, Content
validity, Weightage, Instructional time spent, Action verb, Cognitive mismatch and Student Learning Outcomes.
Topic 3.2 carries Subjective assessment, Extended-response essay items, Restricted-response essay items,
Short-answer items, Marker unreliability, Halo Effect, Mechanics and Presentation Bias, Order and Contrast Effects,
Marker Fatigue and Drift and Analytic scoring guide. Topic 3.3 carries Scoring objectivity, Stem, Alternatives,
Keyed Answer, Distractors, Modified true/false items, Premises, Responses, Strict homogeneity and Absolute
qualifiers. Topic 3.4 carries Hanging stem, Grammatical parallel, Length bias, Test-wiseness, Inter-item cueing,
Double-negative phrasing, Item Review Checklist, Mutually exclusive option overlaps and Item sanitisation.

Headwords are the topic's own bolded terms wherever the topic bolds one. Topics 3.1 to 3.3 bold their defined
terms, so those cards come straight off the bold spans; Topic 3.4 writes its five rules and five flaws as
headings rather than bold prose, so its headwords are the nouns the headings mint (Hanging stem, Grammatical
parallel, Length bias, Inter-item cueing, Mutually exclusive option overlaps, Item sanitisation). No card imports
an example the topic does not give: the MCQ-anatomy cards keep the topic's own "authentic, commonly observed
student errors" wording rather than the mass/weight or speed/velocity illustrations, and the weightage card states
the three criteria instead of re-running the 16/14/10-period Sindh sum. Where the topic records a caveat, the
definition keeps it: the Scoring objectivity card carries "not about how easy items are" because the topic opens
by denying exactly that, the Content validity card keeps that the sample is of what the curriculum specifies
*and* what was taught in class, and Marker unreliability keeps the count of five documented biases.

The unit has a complete Urdu mirror (all four topics translated, front matter `translation_status: draft`), so the
brief's Urdu limb applied as written. An exact case-insensitive join of the finished headword list against
`specs/content/terminology.csv` returned **zero** pairs, so every Urdu front is the term as the topic's own mirror
writes it, and none had to be rejected for sense. The bank simply has no row for this unit's vocabulary: its 150
rows cover Assessment, Validity, Reliability, Bloom's Taxonomy, Rubric and the like, none of which is a Unit 3
headword. This is the same reading the Unit 1 job reached for 22 of its 25 headwords, and it is a join, not a
grep, so it is not the under-report artifact.

Urdu forms worth naming, because a later terminology ruling could move them. The mirror transliterates the halo
effect as ہالہ اثر with the English in parentheses, and coins ممتحن کی عدم اعتماديت for marker unreliability
(written with the final `yet`-form `يت`, copied byte-for-byte rather than normalised to یہ). For Item Review
Checklist the deck takes the mirror's running phrase سوالات کے جائزے کی فہرست, for Item sanitisation the
summative task's bold مکمل اصلاح rather than the workshop heading's نقائص سے پاک, and for Hanging stem the
quoted لٹکتے متن سوال. Weightage takes the mirror's bare وزن, which is what the topic bolds, even though the
same word carries "significance" elsewhere in the unit; the definition disambiguates it as کل نمبروں کا تناسب.

Verification: all 37 English headwords occur in their own topic file (21 byte-for-byte after markdown and
whitespace normalisation; the other 16 - Test blueprint, Action verb, Cognitive mismatch, Marker unreliability,
Analytic scoring guide, Scoring objectivity, Modified true/false items, Premises, Responses, Strict homogeneity,
Absolute qualifiers, Hanging stem, Grammatical parallel, Length bias, Test-wiseness, Double-negative phrasing -
only after case folding, because the topics write them bolded or heading-initial in lower case). All 37 Urdu
fronts occur as contiguous substrings of their own topic mirror, and every front was tested against its own
topic only, never against the unit's other topics. Longest English definition 259 characters (Item Review
Checklist) and longest Urdu 251 (سوالات کے جائزے کی فہرست), both inside the 300 cap; en and ur counts are equal
per topic; no U+2014, U+2015, U+2E3A or U+2E3B anywhere in the file; no duplicate front within a topic.

No file under `docs/`, `i18n/`, `specs/content/`, `static/img/` or `glossary.json` was edited, so no G2 gate
evidence was refreshed, no tracker row changed and no SVG was measured. The coverage run again rewrote 23 tracked
files under `static/studio/flashcards/` for unrelated courses (efmp-303, efmp-304, gcce-400, geng-301, gict-300,
gpks-402, gqur-300, gqur-301, gsos-301); the diff is card re-ordering only, so they were reverted with
`git checkout -- static/studio/flashcards/` before staging, leaving only the deck and the needed-list line.

## Outcome

- Impact: EFMP-408 Unit 3 gains a bilingual flashcard deck and leaves flashcards-needed.json (104 units covered,
  65 still needing a deck, from 103 and 66 before this commit).
- Tests: repo `validateDeck` PASS (0 errors; topics of 8, 10, 10 and 9 cards); headword-verbatim script PASS
  (37 of 37 English in their own topic, 37 of 37 Urdu in their own mirror); long-dash and duplicate-front scans
  PASS; the coverage run printed no skip for this unit and dropped efmp-408/3 from the needed list;
  `npm run check:content` PASS, 14 of 14 content gates green after `npm run build:content-status`.
- Files: one new deck, one line removed from the needed list, this record and its misc twin.
- Next prompts: crew lead to push and open the PR. Unit efmp-408/2 and /5 stay on the needed list for other
  flashcards jobs, as does efmp-408/4 if it is still uncovered when that branch runs.
- Reflection: the zero-pair join is the interesting result, and it is what the bank's scope predicts rather than a
  gap to report: Unit 3 is item-construction vocabulary and terminology.csv is seeded with assessment-policy
  terms. A flashcards job should therefore expect the mirror limb, not the bank limb, to carry most decks.

## Handoff (for CEO and agents)

- Shipped / changed: `specs/studio/flashcards/efmp-408/unit-03.json` (37 EN + 37 UR cards, 8/10/10/9 across topics
  3.1 to 3.4) and the `efmp-408/3` line removed from `specs/studio/flashcards-needed.json`, committed on
  `crew/efmp-408-u03-flashcards`, not pushed and no PR opened.
- Decisions the team must respect: decks stay outside the review evidence, so this job ran no
  prepare-gate-evidence and touched no tracker row, no topic MDX, no glossary.json and no terminology.csv. All 37
  Urdu fronts are mirror-attested and none is bank-attested (0 join hits). The deck certifies nothing: Unit 3 G3
  stays `▢` and unsigned, and the advisory tracker row from `efmp-408-u03-review_en-r1` is still awaiting the host
  append.
- Pending / next owner: crew lead to push and open the PR. Carried from the brief's notes and untouched by this
  job: the open `glossary.json` gap for this unit's key terms (Table of Specifications, blueprint, weightage,
  stem, distractor, matching, true/false), which needs a job allowed to edit outside the unit; ERQ 4 criterion 1
  printing 18 marks as 35% and 12 marks as 25%; MCQ 10's Amri keyed option still unchecked against a bound
  source; and render/print inspection, unverified until a permitted render job runs after the deploy reaches HEAD.
  If a repair rewords or re-cases a bolded or heading-initial sentence in a Unit 3 topic, mirror it into this deck:
  the 16 case-folded English headwords are the cards most likely to break silently, and the five quoted or
  coined Urdu fronts named above (ہالہ اثر, ممتحن کی عدم اعتماديت, لٹکتے متن سوال, سوالات کے جائزے کی فہرست,
  مکمل اصلاح) are the ones a G5 terminology ruling would move.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none reached the deck. Three were pre-empted by check order. Topic 3.4 mints its terms
  in headings, not bold spans, so a bold-only harvest would have produced an empty card list for that topic; the
  scratch harvest was widened to the whole normalised topic text before choosing. A generic single-word Urdu front
  (وزن) and a generic plural (جوابات for "responses") are the shapes that invite a duplicate-front collision, so
  the checker rejects duplicates within a topic and each front was verified against its own mirror only. The
  coverage run's 22 unrelated `static/studio/flashcards/` rewrites are still a staging trap, reverted rather than
  committed.
- Graders run and results (PASS/FAIL): `validateDeck` PASS (0 errors); headword-verbatim script PASS (37 of 37 EN,
  37 of 37 UR); bank-pair join ran, 0 hits, nothing to accept or reject on sense; long-dash scan PASS;
  duplicate-front scan PASS; `build-studio-index --coverage` PASS (no skip, unit left the needed list);
  `npm run check:content` PASS (14/14 gates).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to tell this apart from a glossary-derived deck): have the coverage run print
  the authored unit's card count, so "no skip" also proves the deck was read rather than only that it parsed.
  Worth trying now that two EFMP-408 decks have been authored while `glossary.json` still lacks the unit terms:
  if a future glossary job adds them, the authored deck must still win, and a card count in the log is what makes
  that visible.
