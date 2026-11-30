---
id: 20261335
title: Crew efmp-407-u04-flashcards - EFMP-407 Unit 4 bilingual flashcard deck
stage: green
date: 2026-12-01
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-407-u04-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-407/unit-04.json
  - specs/studio/flashcards-needed.json
tests:
  - node .crew/check-deck.mjs (headwords verbatim in their own topic file, 300-char limit, no long dash)
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit)
  - npm run build:content-status
  - npm run check:content (14 gates PASS)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-407-u04-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-407-u04-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-407 Unit 4 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-407/unit-04.json` as { "course": "EFMP-407", "unit": 4, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-407 Unit 4 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-407/`, and `static/img/figures/efmp-407/unit-04/`.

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
- (efmp-407-u04-illustrate, illustrate, agy) Placed banner fig-U4-7.webp in both English and Urdu unit index files, updating unit-04.banner.md to placed.
- (efmp-407-u04-illustrate, illustrate, agy) Refreshed G2 gate evidence and updated tasks.md pointer following English file updates.
- (efmp-407-u04-illustrate, illustrate, agy) Independent G3 English review and G5 Urdu review remain open and uncertified.
- (efmp-407-u04-translate-conflict1, fix, opencode) Unit 4 G2 row keeps the branch's refreshed gates pointer `20261107T111834578Z`, superseding main's stale `20261107T074842577Z`; main's Unit 3 rows are retained unchanged.
- (efmp-407-u04-translate-conflict1, fix, opencode) `static/content-status.json` is git-ignored and was regenerated locally only; a root-scope job must regenerate it before publication.

## Response snapshot

Authored EFMP-407 Unit 4's bilingual deck: 30 English and 30 Urdu cards, 10 per topic across 4.1,
4.2 and 4.3, every term and definition taken only from that topic's own English file and its Urdu mirror. Topic 4.1
carries Project-based learning, Inquiry-based learning, Driving question, Guided inquiry, Practice data, Claim,
evidence and reasoning, Limitation, Individual explanation, Pluralistic teaching and Evidence-based learning. Topic
4.2 carries Systems thinking, Boundary, Causal link, Feedback loop, Reinforcing loop, Delay, Futures thinking,
Probable future, Possible future and Preferable future. Topic 4.3 carries Lesson plan, Observable learning outcome,
Exit response, Individual check, Assessment criterion, Measure, Double counting, Barrier to participation, Fallback
and Reflection. Each definition keeps the caveat its topic attaches to the term: the inquiry card keeps "limited
enough to investigate and open enough that evidence matters", the reinforcing-loop card keeps "trace every arrow
before naming one", the feedback-loop card keeps that a circular drawing does not establish the loop, the measure
and double-counting cards keep that the two weekly records are different measures of the same sheet, the barrier
card keeps that another response format changes the barrier and not the intended learning, and the reflection card
keeps that a single task does not prove pupils careless or group work failed.

The unit's Urdu mirror is complete (index, three topics, assessment and teacher notes), so all 30 Urdu fronts are
surfaces the mirror itself writes and none is a translator proposal. All 30 match the mirror byte-for-byte with no
normalization. On the English side 9 of 30 match byte-for-byte and the other 21 differ only in letter case, because
the topics bold them mid-sentence in lower case ("A **causal link** states how a change in one factor could change
another", "The teacher gives the following invented **practice data**"), so the check strips bold and italic
markers, lifts JSX attribute text out before deleting tags, collapses whitespace and case-folds before matching.

Two Urdu pairs were corrected against the mirror before committing. "Access barrier" is written in the English
topic, but the mirror renders it as "رسائی کی ایک رکاوٹ", with ایک between the noun and the head word, so a
front of رسائی کی رکاوٹ would not be contiguous in its own topic; the card became Barrier to participation /
شرکت کی رکاوٹ, both contiguous in topic-03. Limitation takes the front سرحد, from "یہ اس سرحد کی نشاندہی
کرتی ہے جہاں تک وہ شواہد کسی بات کی حمایت کر سکتے ہیں", because topic-02 bolds **حد** for Boundary and one
deck should not carry the same Urdu front twice with two meanings.

specs/content/terminology.csv holds 150 rows and none is tagged EFMP-407. Exactly one deck head word has a full
bank pair, Lesson plan = سبقی منصوبہ, and the deck uses it. Two compound fronts carry the bank pair of their head
noun rather than the bank's bare entry: Observable learning outcome keeps Learning Outcome = نتیجہ ہائے تعلم
inside the mirror's قابلِ مشاہدہ نتیجہ ہائے تعلم, and Assessment criterion keeps Assessment = تشخیص in
تشخیص کا معیار. Where the concept graph's Label UR column and the topic disagree the topic wins, per the standing
rule: the graph writes نظام کی حدود for "System boundary and causal links" while topic-02 bolds the singular
**حد**, and the graph's شرائط پر مبنی ممکنہ مستقبل for Conditional futures has no single mirror surface, so the
deck carries the three lens fronts the topic does bold instead. The graph agrees with the deck on رہنمائی میں
تحقیق and تبدیلی کو تقویت دینے والا چکر.

No file under docs/, i18n/, specs/content/, static/img/ or glossary.json was edited, so this job ran no
prepare-gate-evidence, changed no tracker row and measured no SVG. The coverage run moved the unit from needed to
covered (97 to 98 covered, 72 to 71 needing) and printed no skip; the index registers efmp-407/4/1 through /4/3
pointing at /studio/flashcards/efmp-407/unit-04.json with the same shape as units 1 and 2. As on every prior deck
job the run re-wrote 23 tracked files under static/studio/flashcards/ for unrelated courses, reverted with
git checkout -- static/studio/flashcards/.

## Outcome

- Impact: EFMP-407 Unit 4 gains a bilingual flashcard deck and leaves flashcards-needed.json (98 units covered,
  71 still needing an authored deck, from 97 and 72 with the deck file moved aside).
- Tests: .crew/check-deck.mjs PASS (60 of 60 fronts attested in their own topic file; longest definition 269 English
  and 279 Urdu of the 300 allowed; equal en/ur counts per topic; no U+2014, U+2015, U+2E3A, U+2E3B and no en dash in
  the deck); validateDeck imported from scripts/build-studio-index.mjs reports 0 errors on all three topics;
  build-studio-index --coverage printed no skip for this unit; npm run build:content-status then npm run
  check:content, all 14 gates PASS. The branch had no commits ahead of origin/main when the job started, so there
  was no origin/main finding to compare against.
- Files: one new deck, one line removed from the needed list, this record and its misc twin.
- Next prompts: crew lead pushes and opens the PR. Unit 4 G3, G4 acceptance and G5 stay with other jobs.
- Reflection: testing every Urdu front against the mirror as a contiguous substring, instead of trusting a
  translation proposal table, is what caught the non-contiguous "رسائی کی ایک رکاوٹ"; the same test also forced
  the سرحد choice for Limitation, which a term-by-term reading of the English would not have surfaced.

## Handoff (for CEO and agents)

- Shipped / changed: specs/studio/flashcards/efmp-407/unit-04.json and the needed-list line, committed on
  crew/efmp-407-u04-flashcards, not pushed and no PR opened.
- Decisions the team must respect: decks stay outside the review evidence, so this job ran no prepare-gate-evidence
  and touched no tracker row, no topic MDX, no glossary.json and no terminology.csv. All 30 Urdu fronts are
  mirror-attested, not proposals, but the mirror is still draft (translation_status: draft on every Unit 4 page, G4
  unticked), so a later Urdu job that re-terms a bolded surface must be mirrored into this deck. terminology.csv has
  no EFMP-407 rows, so only Lesson plan (سبقی منصوبہ) is a bank pair; do not read the other 29 Urdu fronts as
  bank-approved. Two fronts are deliberate and should not be "corrected": Limitation is سرحد so that it does not
  collide with Boundary's bold **حد** in the same deck, and the inclusion card is شرکت کی رکاوٹ because the
  mirror's access wording is not contiguous.
- Pending / next owner: crew lead to push and open the PR. Carried from the brief's notes and still open after this
  job: Unit 4 G2 en-draft row points at gates:specs/content/efmp-407/reviews/unit-04/G2/20261127T223211050Z-gates.json,
  which this job left untouched; independent G3 English review and G5 Urdu review remain open and uncertified under
  ADR-0019, and no G3/G5 row was marked done here; the banner fig-U4-7 was placed by the earlier illustrate job.
  Browser, 360px and A4 print inspection of Unit 4 was not run here because the brief forbids builds and Chromium.
  If a repair rewords a bolded or quoted sentence in a Unit 4 topic, mirror it into this deck.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none blocked the run. Three were caught before commit by the headword script rather than
  by a gate. (1) An Urdu definition for Systems thinking came out at 303 characters against the 300 cap, so
  validateDeck skipped that topic; the card was shortened. (2) The front رسائی کی رکاوٹ reported as absent from
  topic-03 because the mirror writes "رسائی کی ایک رکاوٹ"; the pair was renamed rather than the term dropped.
  (3) The coverage run again re-ordered 23 tracked decks under static/studio/flashcards/ for unrelated courses,
  reverted before staging.
- Graders run and results (PASS/FAIL): headword-verbatim script PASS; validateDeck PASS (0 errors, three topics);
  long-dash and en-dash scan PASS (0 each); build-studio-index --coverage PASS (no skip, unit left the needed list);
  npm run check:content PASS (14/14).
- Prompt variant (if applicable): crew brief v1, same shape as efmp-407-u01 and u02.
- Next experiment (smallest change to try): have the flashcards checker also report Urdu fronts that occur only
  with an intervening word (regex-tolerant) versus contiguous, because the contiguous rule is the one that silently
  rejects a correct pairing and tempts the worker to drop a term the topic does define.
