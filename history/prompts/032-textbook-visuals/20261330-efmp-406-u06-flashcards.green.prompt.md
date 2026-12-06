---
id: 20261330
title: Crew efmp-406-u06-flashcards - EFMP-406 Unit 6 bilingual flashcard deck
stage: green
date: 2026-11-30
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-406-u06-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-406/unit-06.json
  - specs/studio/flashcards-needed.json
  - history/prompts/efmp-406/crew-efmp-406-u06-flashcards.misc.prompt.md
tests:
  - node .crew/check-u06-deck.mjs (validateDeck, verbatim headwords in their own topic file, 300-char limit, long-dash scan)
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit)
  - npm run build:content-status
  - npm run check:content (14 gates PASS)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-406-u06-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-406-u06-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-406 Unit 6 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-406/unit-06.json` as { "course": "EFMP-406", "unit": 6, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-406 Unit 6 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-406/`, and `static/img/figures/efmp-406/unit-06/`.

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
- (efmp-406-u06-review_ur, review_ur, agy) F1 blocking content defect: `topic-02.mdx:46` contains a truncated sentence dropping the clause translation for supported word reading (`اگر بچہ اس جملے کو پڑھ نہیں سکتا، ۔`), and `topic-01.mdx:76` omits words in the three-question list (`کردار ہے؟`).
- (efmp-406-u06-review_ur, review_ur, agy) Real browser rendering (desktop, 360px mobile, A4 print) was unverified under crew brief tool restrictions; an authorised browser session must inspect Nastaliq shaping and RTL layout before qualification.
- (efmp-406-u06-review_ur, review_ur, agy) Automated G5 certification remains open because the G3 dependency is an unsigned human desk review (CMY) and the earlier automated G3 manifest is stale against post-review commits.
- (efmp-406-u06-translate, translate, codex) Urdu remains draft; independent G5 and permitted browser, print and SVG geometry checks are pending.
- (efmp-406-u06-translate, translate, codex) Urdu remains draft; independent G5 and permitted browser, print and SVG geometry checks are pending.

## Response snapshot

Authored the Unit 6 deck: 20 cards in English and 20 in Urdu across the unit's two topics (10 and 10).
Topic 6.1 carries Literacy challenge, Developing contexts, Literacy rate, Access, Equity, Inclusion,
Out-of-school children, Gender barriers, Language of instruction and Evidence plan. Topic 6.2 carries
Contemporary literacy, Trend, Prediction, Commitment, Education for All, Sustainable Development Goals,
Multimodal text, Artificial intelligence, Decision record and Responsible reporting. Every term is a term
the topic itself defines or marks up: italic definitions in 6.1 ("A *literacy challenge* is a condition
that makes it difficult to gain, use or continue reading and writing", "*Access* means being able to reach
and use a learning opportunity"), the three `<Glossary>` calls Equity, Sustainable Development Goals and
Artificial Intelligence, the italic trend/prediction/commitment triplet in 6.2, and the bold section leads
"**Use a small evidence plan.**" and "**Use a decision record that can be reviewed.**". Each definition
restates only its own topic's wording and keeps that topic's caveats, for example that Equity is not a
licence to assume some children can never reach the goal, and that a generated story can look polished
while containing an error.

Unit 6 has its Urdu mirror, so every Urdu headword is the surface the Urdu topic file writes: خواندگی کا
مسئلہ، ترقی پذیر ماحول، شرح خواندگی، رسائی، انصاف، شمولیت، اسکول سے باہر بچے، جنسی رکاوٹیں، تعلیمی
زبان، شواہد منصوبہ for 6.1, and عصری خواندگی، رجحان، پیش گوئی، وعدہ، تعلیم برائے سب، پائیدار ترقیاتی
اہداف، کثیر نمطی متن، مصنوعی ذہانت، فیصلہ ریکارڈ، ذمہ دارانہ رپورٹنگ for 6.2. None of the 20 English
headwords has an exact row in `specs/content/terminology.csv` (checked programmatically: 0 of 20), so the
bank contributed no pair and the three `<Glossary>` Urdu surfaces come from `glossary.json`
`definition_ur` as the translation handoff records. Twelve of these forms appear as translator proposals in
`specs/content/efmp-406/translations/unit-06/handoff.md`, which keeps them unapproved pending G5. Where the
topic and the concept graph differ, the deck follows the topic: `concepts/unit-06.md` uses phrase labels
such as تعلیمی رسائی and خواندگی میں باہم جڑی رکاوٹیں, while the topic's own single-word surfaces are
رسائی and باہم جڑی/اوورلیپنگ رکاوٹیں.

The unit's own two known Urdu defects sit in sentences the deck does not cite: the truncated clause at
`topic-02.mdx:46` (the "supported word reading" sentence) and the omitted `کردار ہے؟` at
`topic-01.mdx:76`. No card definition depends on either passage, so a repair job can fix them without
touching this deck. A scratch script in `.crew/` checked each headword against its own topic file in both
languages with markdown and whitespace normalized, the 300-character limit, equal en/ur counts and the
long-dash ban before the file was written. Topic MDX, glossary.json, terminology.csv and everything under
specs/content were not edited, and no SVG was added or changed, so no figure measurement and no
`prepare-gate-evidence.mjs` run were needed.

## Outcome

- ✅ Impact: EFMP-406 Unit 6 gains a bilingual flashcard deck and leaves flashcards-needed.json (95 units
  covered, 74 still needing an authored deck).
- 🧪 Tests: verbatim-headword script PASS (40 of 40 headwords found in their own topic file, both locales);
  validateDeck 0 errors for both topics; longest definition 253 characters (English) and 248 (Urdu); the
  coverage run printed no "skipped" for this unit; all 14 content gates PASS, matching the origin/main
  baseline (HEAD equalled origin/main at 4587be322 when the job started, and no gate reads specs/studio).
- 📁 Files: one new deck, one line removed from the needed list, plus this record and its misc twin.
- 🔁 Next prompts: crew lead to push and open the PR. A repair job still owes the two Urdu sentences named
  by the review_ur notes.
- 🧠 Reflection: the u03 note about normalizing markdown and whitespace before the verbatim test was
  followed from the start, so no false miss appeared. `build-studio-index.mjs --coverage` again rewrote 23
  tracked files under `static/studio/flashcards/` for unrelated courses (card re-ordering only); they were
  reverted with `git checkout --` so the diff stays in scope.

## Handoff (for CEO and agents)

- Shipped / changed: `specs/studio/flashcards/efmp-406/unit-06.json` (10 cards per locale for topic 6.1 and
  10 for topic 6.2) and the removed `efmp-406/6` line in `specs/studio/flashcards-needed.json`, committed on
  `crew/efmp-406-u06-flashcards`, not pushed and no PR opened.
- Decisions the team must respect: decks stay outside the review evidence, so no G2 evidence refresh was run
  and no tracker row changed. All 20 Urdu headwords are the Urdu topic files' own forms and none is
  bank-approved terminology; do not cite them as approved. Where the topic and
  `specs/content/efmp-406/concepts/unit-06.md` label a concept differently, the deck follows the topic.
- Pending / next owner: crew lead to push and open the PR. If the F1 Urdu repair changes any definition
  sentence this deck quotes (topics 6.1 lines near the three-question list, 6.2 near the feedback and
  decision-record passages), mirror the change into the affected card. G4/G5 stay open for the Urdu mirror;
  this deck does not certify them.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none blocked this run. Two standing traps were pre-empted rather than discovered:
  the unrelated `static/studio/flashcards/` rewrite on every index rebuild, and a terminology bank that
  holds no pair for any literacy-access or future-trends term in this unit, so a worker trusting the bank
  alone would leave all 20 Urdu cards unpaired.
- 🧪 Graders run and results (PASS/FAIL): headword-verbatim script PASS; validateDeck PASS (0 errors, both
  topics); long-dash scan PASS; `build-studio-index.mjs --coverage` PASS (no skip);
  `npm run build:content-status` PASS; `npm run check:content` PASS (14/14).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): have the coverage run leave the unrelated
  `static/studio/flashcards/` files untouched so each crew diff stays in scope, and give the flashcards
  brief a fallback line for the case where no bank pair exists, which is the common case for this course.
