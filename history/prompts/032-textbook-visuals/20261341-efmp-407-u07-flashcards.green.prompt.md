---
id: 20261341
title: Crew efmp-407-u07-flashcards - EFMP-407 Unit 7 bilingual flashcard deck
stage: green
date: 2026-12-01
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-407-u07-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-407/unit-07.json
  - specs/studio/flashcards-needed.json
tests:
  - node .crew/author-deck.mjs (repo validateDeck; English headwords verbatim in their own topic;
    300-char cap; no long dash; duplicate-front and stray-script scans; no invented figures)
  - node .crew/provenance.mjs (whole-word Urdu front provenance against the corpus, bank and unit concept graph)
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit, efmp-407/7 leaves the needed list)
  - npm run build:content-status
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-407-u07-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-407-u07-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-407 Unit 7 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-407/unit-07.json` as { "course": "EFMP-407", "unit": 7, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-407 Unit 7 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-407/`, and `static/img/figures/efmp-407/unit-07/`.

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
- (efmp-407-u07-refresh_figures, refresh_figures, qwen) The four Urdu twins are newly authored proposals (no prior .ur.svg existed); G4/G5 must reconcile them, especially جمانی اور عباسی (Jumani and Abbasi) and بی ایڈ (B.Ed).
- (efmp-407-u07-refresh_figures, refresh_figures, qwen) Fresh independent G3 still owed (latest ⏳ CMY 2026-11-27 predates the redraw; ▢ stale-G3 row appended); the repair_en handoff to carry the NEP 2009 section 6.2 locator into Urdu topic-01 remains open.
- (efmp-407-u07-refresh_figures, refresh_figures, qwen) fig-U7-1 is a vertical timeline so its Urdu twin mirrors once (year column right), not the twice-LTR rule for horizontal number lines; fig-U7-5 banner is a placed raster left untouched.
- (efmp-407-u07-repair_en-r1-conflict1, fix, agy) Unit 7 G3 needs a fresh independent review: report f45bf9fe repeats the r1 findings that b02ba6e6e and a9c118a0a had already fixed.
- (efmp-407-u07-repair_en-r1-conflict1, fix, agy) The Urdu side has only index.mdx; the translate job must carry the "section 6.2 (Curriculum Reform), policy action 5" locator into the Urdu topic-01.

## Response snapshot

Unit 7 has two topics and no Urdu topic mirror, so the deck is 9 + 10 cards per locale (19 EN, 19 UR) at
specs/studio/flashcards/efmp-407/unit-07.json, and every Urdu front is sourced from the documented fallback chain
instead of the unit's own mirror.

Topic 7.1 carries National education policy, Policy implementation, ESD integration, Three dimensions, Commitment,
Planned provision, Learning product, Learning outcome and Evidence ladder. The five levels of the topic's own reading
aid are carded individually because the topic defines each in its own sentence, and the Evidence ladder card names all
five so a learner who draws only that card still gets the framework. "Activity", the middle level, is deliberately not
carded on its own: as a bare front it teaches nothing that the ladder card does not already carry, so the ninth slot
went to Three dimensions, which the topic defines by naming all three parts. Topic 7.2 carries Curriculum, Curriculum
reform, Alignment, Trade-off, Teacher education, Pre-service education, In-service learning, Initiative, Supported
preparation cycle and School-community partnership. Each definition stops inside the topic's own sentence and keeps the
qualifier that does the work: the policy card keeps the 2009 section 6.2 (Curriculum Reform) policy action 5 locator,
the implementation card keeps "not evidence that every pupil received the promised learning opportunity", the ladder
card keeps "an author-designed reading aid, not a government monitoring framework", Alignment keeps the compare
example's criterion clause, Trade-off keeps the cleaning-routine burden that the topic states, and In-service learning
keeps "attendance shows participation rather than teaching competence".

The unit's i18n folder holds only index.mdx, which is a picture-only page at status untranslated with the line
"اس یونٹ کا مکمل اردو ترجمہ ابھی دستیاب نہیں ہے". No topic mirror exists, so the brief's second limb ("the term as the
Urdu topic writes it") is undefined here and the fallback chain was applied per card, measured by whole-word search
rather than substring search so that a short front cannot be falsely reported as attested inside a longer word:
2 fronts are frozen-bank pairs (Learning outcome = نتیجہ ہائے تعلم, Curriculum = نصاب, an exact case-insensitive join
of the finished headword list against terminology.csv), 2 are this unit's concept-graph Label UR (ESD integration =
پائیدار ترقی کی تعلیم کا انضمام, Curriculum reform = نصاب میں اصلاح), 5 are attested in EFMP-407's own published
mirrors (عہد in unit-01, ہم آہنگی and اقدام in unit-03, فائدے اور نقصان کا تبادلہ in unit-02 topic-02, where that
mirror glosses trade-off in parentheses, and اساتذہ کی تعلیم in unit-08 topic-01), 2 are attested only in other units
of the corpus (قومی تعلیمی پالیسی, 174 lines, and پالیسی پر عمل, both in EFMP-303), and 8 are translator proposals
with no attested surface for the whole phrase (پائیداری کی تین جہتیں، منصوبہ بند فراہمی، سیکھنے کا حاصلِ کار،
شواہد کی سیڑھی، پیشے میں آنے سے پہلے کی تربیت، دورانِ ملازمت سیکھنا، معاونت کے ساتھ تیاری کا چکر،
اسکول و برادری کی شراکت داری). Every one of those eight is built only from components that are attested in the
corpus, and the proposal for "Learning product" takes حاصلِ کار from the bank's own row
"Differentiating content / process / product => مواد / عمل / حاصلِ کار میں تنوع" rather than from پیداوار, which this
corpus uses for the output of a reflective stage.

Two divergences were measured, not assumed, and both go to G4 rather than being edited away. root glossary.json
already holds a definition_ur for all three <Glossary> terms this unit calls, and its reading of National education
policy ("وفاقی حکومت کی طرف سے جاری کردہ ایک پالیسی دستاویز جو پورے ملک کے لیے تعلیم کے اہداف طے پاتی ہے") claims a
federal issuer and a nationwide scope that topic 7.1 never states, so the deck follows the topic and the glossary
entry was not reused; and EFMP-409 unit-05 publishes <Glossary term="Policy implementation">پالیسی کا نفاذ</Glossary>
while this unit's concept graph carries پالیسی پر عمل کے شواہد, so the deck took the unit's own graph stem پالیسی پر
عمل, per the standing rule that the unit's graph wins so the deck and the future mirror agree.

Verification ran before the file was written: the repo's own validateDeck returns 0 problems for both topics; 19 of 19
English headwords occur verbatim in their own topic file after lifting JSX attribute text out of tags, stripping bold
and italic markers and collapsing whitespace, matched case-insensitively (the topics bold several terms in lower case,
so "Policy implementation", "Curriculum reform" and "Trade-off" needed that limb); longest definition is 234 characters
in English and 284 in Urdu, inside the 300 cap; en and ur counts are equal per topic; no U+2014, U+2015, U+2E3A or
U+2E3B anywhere, and no U+2013 either; no duplicate front in either language within a topic or across the deck; no
stray non-Arabic, non-Latin glyph on the Urdu side; and no card contains a figure or date absent from its own topic
file. The file is script-generated and re-serialising it with JSON.stringify(deck, null, 1) plus a trailing newline
reproduces the bytes exactly, matching the shape of the course's other six decks.

No file under `docs/`, `i18n/`, `specs/content/`, `static/img/` or `glossary.json` was edited, so no G2 gate
evidence was refreshed, no tracker row changed, and no SVG needed measuring. The coverage run rewrote 23 tracked files
under `static/studio/flashcards/` for unrelated courses; they were reverted with
`git checkout -- static/studio/flashcards/` before staging.

## Outcome

- ✅ Impact: EFMP-407 Unit 7 gains its first bilingual flashcard deck (19 EN + 19 UR cards) and leaves
  flashcards-needed.json, which drops from 68 to 67 units (102 covered). No EFMP-407 unit stays on that list; unit 3 is
  covered by the glossary-derived fallback rather than an authored deck.
- 🧪 Tests: validateDeck PASS (0 errors, 9 and 10 cards); headword-verbatim PASS (19 of 19 in their own English topic);
  provenance PASS (2 bank, 2 concept-graph, 5 course-mirror, 2 other-unit-mirror, 8 labelled proposals); long-dash,
  en-dash, stray-script and duplicate-front scans PASS; no-invented-figures PASS (19 of 19);
  `build-studio-index --coverage` PASS (no skip line for efmp-407 unit 7, unit left the needed list, authored cards
  confirmed in the generated `static/studio/flashcards/efmp-407/unit-07.json` at efmp-407/7/1 and efmp-407/7/2);
  `npm run check:content` PASS.
- 📁 Files: one new deck, one line removed from the needed list, this record and its misc twin.
- 🔁 Next prompts: crew lead to push and open the PR. The unit's G4 translation job is now the one that must
  reconcile the 8 proposed Urdu fronts.
- 🧠 Reflection: with no topic mirror the real risk is not an over-long card but a false attestation claim. Substring
  matching reported عہد as course-attested because it sits inside عہدیدار; only a whole-word search separates a term
  the corpus really publishes from a letter sequence that happens to occur.

## Handoff (for CEO and agents)

- Shipped / changed: specs/studio/flashcards/efmp-407/unit-07.json (19 EN + 19 UR cards, 9 for topic 7.1 and 10 for
  topic 7.2) and the needed-list line, plus this PHR pair at ID 20261341, committed on crew/efmp-407-u07-flashcards. Not pushed, no PR
  opened by this job.
- Decisions the team must respect: decks stay outside the review evidence, so this job ran no prepare-gate-evidence,
  touched no tracker row, no topic MDX, no glossary.json and no terminology.csv, and certifies nothing. 11 of the 19
  Urdu fronts are sourced (2 frozen-bank pairs, 2 unit concept-graph labels, 7 mirror-attested by whole-word search);
  the other 8 are translator proposals and are NOT bank-approved wording.
- Pending / next owner: crew lead to push and open the PR. Still open from the brief's notes: Unit 7 still owes a fresh
  independent G3 (report f45bf9fe repeats r1 findings that b02ba6e6e and a9c118a0a already fixed), the four Urdu figure
  twins from the refresh_figures job need G4/G5 reconciliation, especially جمانی اور عباسی and بی ایڈ, and the
  repair_en handoff to carry the NEP 2009 section 6.2 (Curriculum Reform) policy action 5 locator into the Urdu
  topic-01 is still unclaimed. G4 will also have to settle three Urdu term choices this deck had to make blind:
  پالیسی پر عمل (unit graph) vs پالیسی کا نفاذ (EFMP-409 u05 published Glossary child); the glossary.json
  definition_ur for National education policy, whose federal/nationwide claim the English topic does not make; and
  پائیدار ترقی کی تعلیم کا انضمام, which no mirror has ever published.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: one, caught before any claim was recorded. Whole-phrase attestation cannot be tested by
  substring search in Arabic script: عہد is a substring of عہدیدار (officer), an unrelated word, so a naive check
  upgrades an invented front to "attested in the course mirror" and the next job inherits a false provenance.
  Additionally, this unit shows the brief's source chain has a hole when a unit has no topic mirror at all: "the term as
  the Urdu topic writes it" has no referent, and only a documented fallback order keeps the Urdu side honest.
- Graders run and results (PASS/FAIL): validateDeck PASS; headword-verbatim PASS (19 of 19); provenance PASS
  (whole-word, 8 proposals labelled); long-dash PASS; en-dash PASS; stray-script PASS; duplicate-front PASS;
  no-invented-figures PASS; build-studio-index --coverage PASS (no skip, unit left the list);
  npm run check:content PASS.
- Prompt variant (if applicable): crew brief v1, same wording as the Unit 6 and Unit 8 flashcards jobs.
- Next experiment (smallest change to try): state the fallback order in the flashcards brief itself (bank pair, then
  the unit's concept-graph Label UR, then a whole-word corpus search, then a labelled translator proposal), because
  the current wording assumes a topic mirror exists.
