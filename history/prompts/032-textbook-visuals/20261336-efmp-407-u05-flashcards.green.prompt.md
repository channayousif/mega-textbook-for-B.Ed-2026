---
id: 20261336
title: Crew efmp-407-u05-flashcards - EFMP-407 Unit 5 bilingual flashcard deck
stage: green
date: 2026-12-01
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-407-u05-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-407/unit-05.json
  - specs/studio/flashcards-needed.json
tests:
  - node .crew/author-deck.mjs (validateDeck, headwords verbatim in their own topic file, 300-char limit, no long dash)
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit, efmp-407/5 leaves the needed list)
  - npm run build:content-status
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-407-u05-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-407-u05-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-407 Unit 5 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-407/unit-05.json` as { "course": "EFMP-407", "unit": 5, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-407 Unit 5 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-407/`, and `static/img/figures/efmp-407/unit-05/`.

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
- (efmp-407-u05-repair_en-r1, repair_en, opencode) Narrow-screen and A4 print render inspection plus author-runtime provenance remain unverifiable under the crew brief.
- (efmp-407-u05-repair_en-r1, repair_en, opencode) G3/G5 stay open and unsigned; a fresh independent review bundle is required after these repairs.
- (efmp-407-u05-repair_en-r1, repair_en, opencode) The glacier-grafting paragraph is framed at the level Munir et al. (2021)'s abstract supports; a fresh reviewer should check the full text for the ice-combination mechanics.
- (efmp-407-u05-repair_en, repair_en, opencode) Narrow-screen and A4 print render inspection remains undone (crew brief blocks build/browser); accessibility is unverified.
- (efmp-407-u05-repair_en, repair_en, opencode) The glacier-grafting paragraph is framed at the level Munir et al. (2021)'s abstract supports; a fresh reviewer should check the full text for the ice-combination mechanics.

## Response snapshot

Authored the Unit 5 deck: 26 cards in English and 26 in Urdu across the unit's three topics (8, 9 and 9). Topic
5.1 carries Peace education, Negative peace, Positive peace, Gender, Gender equality, Social justice,
Environmental injustice and Waari. Topic 5.2 carries Inclusive education, Access, Participation, Achievement,
Human rights, Article 25A, Differentiated instruction, Formative feedback and Structural discrimination. Topic 5.3
carries Indigenous knowledge systems, Traditional ecological knowledge (TEK), Karez, Shabana, Rod-Kohi, Glacier
grafting, Two-eyed seeing, Circular, reciprocal worldview and Earthen granary. Each definition restates only its
own topic's wording and keeps that topic's caveats: the negative-peace card keeps "the guns are quiet, but the
underlying tensions, discrimination and grievances remain unresolved", the waari card keeps the escalation to
legal battles, economic sabotage or physical confrontation, the inclusive-education card keeps "disability is an
important dimension of inclusion, but it is not the only one", the achievement card keeps that low expectations
for disadvantaged pupils are the problem it answers, the karez card keeps that flow adjusts to the water table so
it cannot drain an aquifer dry, and the shabana card keeps that a family's time turn follows both its agreed
share and its share of shaft maintenance. The glacier-grafting card deliberately stops where Munir et al. (2021)
is framed in the repaired topic (ice transported and combined at height to build a small reservoir feeding
gravity-contoured canals) and adds no mechanism the topic does not state.

Unit 5 has no Urdu mirror: `specs/content/efmp-407/translation/unit-05.md` records that G4 has not started and
all six English pages remain to be translated, and no unit-05 folder exists under
`i18n/ur/docusaurus-plugin-content-docs/current/semester-3/efmp-407/`. The brief's source rule ("the Urdu term
from terminology.csv when a pair exists, otherwise the term as the Urdu topic writes it") therefore has no second
limb here, so the Urdu side was built from an explicit fallback chain, recorded per card below.

Three cards use a real `specs/content/terminology.csv` pair, matched case-insensitively against the final headword
list rather than by grep: Inclusive Education = شمولیتی تعلیم, Differentiated Instruction = متنوع ہدایات and
Formative Feedback = تشکیلی تاثرات. The bank has no row for any of the other 23 English headwords. Nine Urdu
fronts come from this unit's own concept graph `specs/content/efmp-407/concepts/unit-05.md` (مثبت امن and منفی امن
from CON:EFMP-407-5-2, صنفی مساوات from 5-3, سماجی انصاف from 5-4, انسانی حقوق from 5-5, رسائی، شرکت اور کامیابی from
5-7, مقامی اور روایتی علمی نظام from 5-8, روایتی ماحولیاتی علم from 5-9 and دو رخی نگاہ from 5-10); that file
states that none of its eleven labels is bank-derived. Eleven are surfaces attested in the published Urdu corpus
outside this unit: امن کی تعلیم (امن and تعلیم both attested), وااری (باری 58 files), صنف (77), ماحولیاتی
ناانصافی (both halves attested, ناانصافی 34 files), ساختی امتیاز (attested as a phrase once, in
`i18n/ur/.../semester-2/efmp-303/unit-05/unit-assessment.mdx`), and the local terms کریز, گلیشیئر, پھالو, آبکش،
گودام, بندھن, گدھر and کششِ ثقل, each taken from the spelling the corpus itself uses. Nothing on the Urdu side
is a bare invention; where no attested compound existed the front is a translator proposal built from attested
parts, and every one is listed here as such for the G4 job to reconcile.

Two deliberate deviations are recorded rather than hidden. First, this unit's concept graph writes صنفی مساوات
for gender equality while the course's published mirrors for Units 1, 3 and 6 write جنسی مساوات and جنسی مساویت,
which is also what the Unit 1 deck chose; the deck follows the unit's own concept graph so the deck and this
unit's future mirror agree, and flags the divergence for G4. Second, the bank pair متنوع ہدایات reads as "diverse
instructions" rather than a teaching term, but the brief makes the bank authoritative when a pair exists and there
is no mirror to outweigh it, so the deck carries it unchanged and lets the Urdu definition (تصور تک متعدد راستے)
do the disambiguating work; G5 should confirm it. شبانہ is likewise a proposal with a live collision: in this
course's mirrors شبانہ is a pupil's name (EFMP-407 Unit 2), not the karez governance term, so a G4 pass must keep
the two senses apart.

Verification: all 26 English headwords occur in their own topic file after stripping bold and italic markers,
lifting JSX attribute text before deleting tags and collapsing whitespace, matched case-insensitively (the Unit 1
note that the topics bold several terms in lower case held here too). Longest English definition 278 characters,
longest Urdu 226, both inside the 300 cap; en and ur counts are equal per topic; no U+2014, U+2015, U+2E3A or
U+2E3B anywhere; no duplicate Urdu front within a topic or across the deck. A script-generated file, not typed by
hand, so the JSON shape, indent and trailing newline match Units 1 and 2 exactly. One non-Urdu character (a CJK
glyph typed into the waari definition) was caught by a stray-script scan and removed before the deck was written
to its final path.

No file under `docs/`, `i18n/`, `specs/content/`, `static/img/` or `glossary.json` was edited, so no G2 gate
evidence was refreshed, no tracker row changed, and no SVG was measured. The coverage run again rewrote 23
tracked files under `static/studio/flashcards/` for unrelated courses; they were reverted with
`git checkout -- static/studio/flashcards/`.

## Outcome

- Impact: EFMP-407 Unit 5 gains a bilingual flashcard deck and leaves flashcards-needed.json (98 units covered,
  71 still needing a deck, from 97 and 72 before this commit).
- Tests: generator checks PASS through the repo's own `validateDeck` (0 errors, three topics; 8, 9 and 9 cards);
  verbatim-headword script PASS (26 of 26 found in their own topic file); long-dash and stray-script scans PASS;
  the coverage run printed no skip for this unit and dropped efmp-407/5 from the needed list; content gates
  reported in the misc twin after the run completed.
- Files: one new deck, one line removed from the needed list, this record.
- Next prompts: crew lead to push and open the PR. Unit 5 G3, G4 and G5 stay open for other jobs.
- Reflection: the bank-pair step nearly got missed because it was first probed with anchored, case-sensitive
  greps; only an exact case-insensitive join of the final headword list against terminology.csv surfaced all
  three pairs. That check is now part of the deck script rather than an afterthought.

## Handoff (for CEO and agents)

- Shipped / changed: specs/studio/flashcards/efmp-407/unit-05.json (26 EN + 26 UR cards, 8/9/9 across topics
  5.1-5.3) and the needed-list line, committed on crew/efmp-407-u05-flashcards, not pushed and no PR opened.
- Decisions the team must respect: decks stay outside the review evidence, so this job ran no
  prepare-gate-evidence and touched no tracker row, no topic MDX, no glossary.json and no terminology.csv.
  Unit 5 has no Urdu mirror at all, so every Urdu front is a fallback: three bank pairs, nine concept-graph
  labels from specs/content/efmp-407/concepts/unit-05.md (which itself states none is bank-derived), and eleven
  corpus-borrowed or proposed surfaces. None of that is bank-approved and none of it certifies G4. Do not read
  the deck's Urdu as the unit's published translation.
- Pending / next owner: crew lead to push and open the PR. Carried from the brief's notes and still open after
  this job: G3 and G5 stay unticked and unsigned, and a fresh independent review bundle is required after the
  repair runs, including a reviewer checking Munir et al. (2021) full text for the ice-combination mechanics the
  topic now claims; narrow-screen, 360px and A4 print render inspection still need a permitted job running
  scripts/render-inspect.mjs against https://textbook.com.pk, never a local server. The G4 translate-unit job
  owns reconciling the Urdu fronts listed above. If any repair rewords a quoted sentence in a Unit 5 topic,
  mirror it into this deck, especially the glacier-grafting paragraph and the waari escalation clause.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: two, both caught before commit. (1) Looking the terminology bank up with anchored
  case-sensitive greps reported only Inclusive Education, Environment and Achievement Test as near hits and
  implied the deck needed no bank pairs at all; an exact case-insensitive join against the finished headword
  list then returned three real pairs (Differentiated Instruction and Formative Feedback included), and the
  deck had already invented Urdu for both. The brief's "when a pair exists" limb is only satisfiable by joining
  the final list, not by keyword search. (2) A CJK glyph typed into an Urdu definition survived every
  length, dash and count check; only a script-based stray-character scan found it.
- Graders run and results (PASS/FAIL): validateDeck PASS (0 errors); headword-verbatim script PASS (26 of 26);
  bank-pair join PASS (3 of 3 used, 23 of 26 correctly unmatched); long-dash scan PASS; stray-script scan PASS
  after one fix; build-studio-index --coverage PASS (no skip, unit left the needed list); npm run check:content
  PASS (see the misc twin for the gate count).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to tell this apart from a glossary-derived deck): have the crew
  flashcards brief name the Urdu fallback chain explicitly for units with no G4 mirror (bank pair, then the
  unit's concept-graph Label UR, then corpus-attested surfaces, then a labelled proposal), because the current
  wording assumes a mirror exists and otherwise leaves each worker to invent a different order.
