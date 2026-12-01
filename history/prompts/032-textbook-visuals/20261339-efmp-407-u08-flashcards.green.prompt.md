---
id: 20261339
title: Crew efmp-407-u08-flashcards - EFMP-407 Unit 8 bilingual flashcard deck
stage: green
date: 2026-12-01
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-407-u08-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-407/unit-08.json
  - specs/studio/flashcards-needed.json
tests:
  - node .crew/author-deck.mjs (repo validateDeck; English headwords verbatim in their own topic;
    Urdu fronts contiguous in their own mirror; 300-char cap; no long dash; stray-script and duplicate-front scans)
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit, efmp-407/8 leaves the needed list)
  - npm run build:content-status
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-407-u08-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-407-u08-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-407 Unit 8 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-407/unit-08.json` as { "course": "EFMP-407", "unit": 8, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-407 Unit 8 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-407/`, and `static/img/figures/efmp-407/unit-08/`.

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
- (efmp-407-u08-repair_en-r1-conflict1, fix, claude_crew) Unit 8 G3/G5 remain open and uncertified; the branch's advisory G3 row leaves G3 unticked.
- (efmp-407-u08-repair_en-r1-conflict1, fix, claude_crew) `specs/content/efmp-407/tasks.md` is the recurring collision point for parallel EFMP-407 unit jobs; expect further conflicts on the next merge.
- (efmp-407-u08-repair_en-r1, repair_en, agy) All findings from 20261122T175629Z-g3-desk-21c4765e.json are verified resolved in EN and UR mirrors; G3 tracker row appended leaving G3 unticked.
- (efmp-407-u08-repair_en-r1, repair_en, agy) G2 gate evidence at specs/content/efmp-407/reviews/unit-08/G2/20261110T024249494Z-gates.json remains valid and all 14 content gates pass.
- (efmp-407-u08-repair_en-conflict1, fix, opencode) Unit 8 G3/G5 remain open and uncertified; the branch's advisory row leaves G3 unticked.

## Response snapshot

`git log origin/main..HEAD` was empty and `git status` clean, so this attempt started from origin/main and
authored the deck from scratch rather than resuming an earlier run.

Unit 8 has two topics, so the deck is 20 English cards and 20 Urdu cards, 10 and 10, in the same order per topic.

Topic 8.1 carries School sustainability project, Whole School Approach, Curriculum and pedagogy, Campus
operations, School ethos and culture, Community links, Baseline evidence, Project Plan Matrix, Measurable
indicators and Continuous monitoring. The four Whole School Approach dimensions each get their own card
because the topic defines them as a numbered set, and the Whole School Approach card names all four so a
learner who draws only that card still gets the framework. Each definition stops at the topic's own sentence
and keeps its qualifier: the project card keeps "monitor measurable indicators over time and evaluate their
long-term impact" and the contrast with a standalone event; the matrix card keeps the five column names from
the activity ("Task, Who is responsible, Timeline, Resources needed, Success indicator") plus the worked
example's closing observation about a named person and a bounded time; the indicators card keeps the three
families the topic lists (resource, ecological, social and behavioural) with one example each taken from the
text; the monitoring card keeps "an ongoing habit of scientific observation and civic stewardship" and the
consequence the topic states, that without it "enthusiasm fades within days of the initial event". The
six-stage cycle is not carded stage by stage: the stages are memorised in the topic's own retrieval question 1,
and the deck spends the cards on the terms a learner has to define.

Topic 8.2 carries School Management Committee (SMC), School Improvement Plan (SIP), Contextual ecological
knowledge, Social ownership and sustained protection, Information (Passive audience), Consultation,
Collaboration and co-ownership, Reporting, Transparency and accountability and Multimodal reporting plan.
The SMC card keeps Section 16 of the Sindh Right of Children to Free and Compulsory Education Act, 2013, the
nine members, the principal or head teacher as chair and the four equal-representation groups, but not the
three-meetings-a-year rule or the grant-oversight duties, since those fit better in the separate reporting and
SIP cards; the Consultation card keeps the clause that does the work, that staff "retain total control over
whether those opinions are used"; the Collaboration card keeps "from the beginning" and the topic's closing
claim that lasting initiatives occur when participation progresses toward it; the Reporting card carries the
four purposes as a list so one card covers the whole enumeration; and the Multimodal reporting plan card
carries the misconception it answers, "rather than a long document nobody reads", plus the four formats the
topic tailors to audiences.

Unlike Unit 5, this unit has a complete Urdu mirror: `i18n/ur/docusaurus-plugin-content-docs/current/semester-3/efmp-407/unit-08/`
holds index, both topics, the assessment and the teacher notes. So the brief's second limb ("the term as the
Urdu topic writes it") governs, and every one of the 20 Urdu fronts was taken verbatim from its own topic's
mirror rather than proposed: اسکول کا پائیداری کا منصوبہ, مکمل اسکول کا نقطۂ نظر, نصاب اور تدریسیات,
احاطے کا انتظام, اسکول کا مزاج اور ثقافت, برادری سے روابط, ابتدائی شواہد, منصوبے کا خاکہ, قابلِ پیمائش
اشاریے, مسلسل نگرانی, اسکول مینجمنٹ کمیٹی (SMC), اسکول کی بہتری کا منصوبہ, سیاق سے جڑا ماحولیاتی علم,
سماجی ملکیت اور مستقل حفاظت, اطلاع (خاموش سامع), مشاورت, اشتراک اور مشترکہ ملکیت, رپورٹنگ, شفافیت اور
جواب دہی, کثیر جہتی رپورٹنگ کا منصوبہ. None is a translator proposal, and no Urdu front is borrowed from
another unit or from the concept graph. The bank join returned nothing to use: `specs/content/terminology.csv`
has 151 rows (EFMP-301/302/304/305 and GPKS-402 core terms), and an exact case-insensitive join of the
finished 20-headword list against it yields 0 pairs, so the first limb of the brief is genuinely empty here
and this count was measured, not inherited from the Unit 5 record.

Two candidate terms were dropped rather than invented, both because the mirror only writes them in a form that
is not a usable front. "Anchor institution" appears only inside "ایک مرکزی (لنگر) ادارے کے طور پر", where
ادارے is the oblique case, so no nominative surface exists in the topic to put on a card; and "learner agency"
is split by the mirror into "سیکھنے والے کے اختیار اور پہل", two nouns joined by اور where English has one
term. Carding either would have meant writing an Urdu headword the published mirror does not contain, which
the contiguity rule forbids, so both concepts remain in the prose only. If G4 later normalises those surfaces,
they are the first candidates for an 11th card in each topic (validateDeck allows up to 12).

Verification, all by script before the file was written: the repo's own `validateDeck` returns 0 problems for
both topics; 20 of 20 English headwords occur in their own topic file after lifting JSX attribute text out of
tags, stripping bold and italic markers and collapsing whitespace, matched case-insensitively (the topics bold
several terms in lower case, so "Project Plan Matrix" and "Baseline evidence" needed the case-insensitive
limb); 20 of 20 Urdu fronts are contiguous substrings of their own mirror; longest definition is 295 characters
in English and 278 in Urdu, inside the 300 cap; en and ur counts are equal per topic; no U+2014, U+2015, U+2E3A
or U+2E3B anywhere; no duplicate front in either language within a topic or across the deck; no stray
non-Arabic, non-Latin glyph in the Urdu side. The file is script-generated, not typed, and re-serialising it with
`JSON.stringify(deck, null, 1)` plus a trailing newline reproduces the bytes exactly, matching the shape of the
course's Unit 1, 2 and 5 decks.

No file under `docs/`, `i18n/`, `specs/content/`, `static/img/` or `glossary.json` was edited, so no G2 gate
evidence was refreshed, no tracker row changed, and no SVG needed measuring. The coverage run rewrote 23
tracked files under `static/studio/flashcards/` for unrelated courses; they were reverted with
`git checkout -- static/studio/flashcards/` before staging.

## Outcome

- Impact: EFMP-407 Unit 8 gains its first bilingual flashcard deck and leaves flashcards-needed.json
  (100 units covered, 69 still needing a deck, from 99 and 70 on origin/main).
- Tests: validateDeck PASS (0 errors, two topics, 10 and 10 cards); headword-verbatim PASS (20 of 20 in their
  own English topic); Urdu-front contiguity PASS (20 of 20 in their own mirror); bank-pair join PASS (0 of 20,
  correctly none); long-dash, stray-script and duplicate-front scans PASS; `build-studio-index --coverage` PASS
  (no skip line for efmp-407 unit 8, unit left the needed list, authored cards confirmed in the generated
  `static/studio/flashcards/efmp-407/unit-08.json` and indexed at efmp-407/8/1 and efmp-407/8/2);
  `npm run check:content` PASS, 14 of 14 content gates.
- Files: one new deck, one line removed from the needed list, this record and its misc twin.
- Next prompts: crew lead to push and open the PR. Unit 8 G3, G4 review and G5 stay with their own jobs.
- Reflection: the headword trap for a unit that does have a mirror is not bold markup but Urdu case. The
  contiguity check is what turned two plausible cards into a deliberate omission, so it has to run against
  each topic's own mirror, never against the unit folder as a whole.

## Handoff (for CEO and agents)

- Shipped / changed: specs/studio/flashcards/efmp-407/unit-08.json (20 EN + 20 UR cards, 10 per topic across
  8.1 and 8.2) and the needed-list line, plus this PHR pair at ID 20261339, committed on
  crew/efmp-407-u08-flashcards. Not pushed, no PR opened by this job.
- Decisions the team must respect: decks stay outside the review evidence, so this job ran no
  prepare-gate-evidence, touched no tracker row, no topic MDX, no glossary.json and no terminology.csv, and
  certifies nothing. All 20 Urdu fronts are mirror-attested, not proposals, so they can be read as the unit's
  published Urdu wording; the 0-pair bank result was measured with an exact case-insensitive join of the final
  headword list, not by grep.
- Pending / next owner: crew lead to push and open the PR. Still open from the brief's notes: Unit 8 G3 and G5
  remain unticked and uncertified, and specs/content/efmp-407/tasks.md is the recurring collision point for
  parallel EFMP-407 unit jobs, so expect a conflict there on the next batch merge. specs/studio/flashcards-needed.json
  is generated and one sorted array, so a concurrent deck branch that deletes the neighbouring efmp-407/7 line
  will conflict; resolve by keeping both deletions.
- Notes for the next job on this unit:
  - If a repair rewords a quoted sentence in a Unit 8 topic, mirror it into this deck. The cards most tied to
    specific wording are the SMC card (Section 16, nine members, the four representative groups), the SIP card
    (official authority, community oversight, approved maintenance grants), the Reporting card (the four
    purposes) and the Continuous monitoring card ("enthusiasm fades within days of the initial event").
  - Two terms are available for an 11th card each if the Urdu surface is fixed: Anchor institution (the mirror
    has only the oblique مرکزی (لنگر) ادارے) and Learner agency (the mirror splits it into اختیار اور پہل).
  - The deck covers neither the six stage names individually nor the four community partner groups; a slides
    or study-guide job on this unit should not assume the deck already carries them.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: one, caught before the file was written. Two good English terms had no usable Urdu
  front: the mirror writes "anchor institution" only in the oblique case and splits "learner agency" across two
  nouns joined by اور. A worker without a contiguity check would have inflected a nominative form the
  published mirror does not contain; the check turned that into a recorded omission instead.
- Graders run and results (PASS/FAIL): validateDeck PASS; headword-verbatim PASS (20 of 20); Urdu contiguity
  PASS (20 of 20); bank-pair join PASS (0 of 20); long-dash PASS; stray-script PASS; duplicate-front PASS;
  build-studio-index --coverage PASS (no skip, unit left the list); npm run check:content PASS (14 of 14).
- Prompt variant (if applicable): crew brief v1, same wording as the Unit 5 flashcards job.
- Next experiment (smallest change to try): add one line to the flashcards brief stating what to do when the
  mirror only carries an oblique or split form of a term (drop the card and record it, never inflect a new
  nominative), because the current wording assumes every term appears somewhere in the mirror in citation form.
