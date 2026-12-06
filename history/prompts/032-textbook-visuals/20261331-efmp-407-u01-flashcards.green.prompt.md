---
id: 20261331
title: Crew efmp-407-u01-flashcards - EFMP-407 Unit 1 bilingual flashcard deck
stage: green
date: 2026-12-01
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-407-u01-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-407/unit-01.json
  - specs/studio/flashcards-needed.json
tests:
  - node .crew/author-unit01-deck.mjs (headwords verbatim in their own topic file, 300-char limit, no long dash)
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit)
  - npm run build:content-status
  - npm run check:content (14 gates PASS)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-407-u01-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-407-u01-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-407 Unit 1 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-407/unit-01.json` as { "course": "EFMP-407", "unit": 1, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-407 Unit 1 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-407/`, and `static/img/figures/efmp-407/unit-01/`.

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
- (efmp-407-u01-repair_en-r1-conflict1, fix, claude_crew) Unit 1 G3 is still unticked by design; the tracker row records the 3d3228c6 repairs as "already resolved on main", so a fresh independent G3 run is still the open owner action.
- (efmp-407-u01-repair_en-r1-conflict1, fix, claude_crew) The merged `tasks.md` still carries main's legacy duplicate-structure rows (Unit 5/8 multiple G3 rows); left as-is since main has them.
- (efmp-407-u01-repair_en-r1, repair_en, agy) Browser, narrow-screen, and A4 print rendering remain host-prohibited under the crew brief and are left as owner handoffs.
- (efmp-407-u01-repair_en-r1, repair_en, agy) Unit 1 G3 remains unticked pending fresh independent review and owner disposition under ADR-0019.
- (efmp-407-u01-repair_en, repair_en, agy) English author repairs for Orr disclosure and RRQ-09 uncertainty are resolved; Unit 1 is unblocked for Urdu translation (G4).

## Response snapshot

Authored the Unit 1 deck: 27 cards in English and 27 in Urdu across the unit's three topics (9, 10 and 8).
Topic 1.1 carries Development, Sustainable, Sustainable development, Needs, Limits, Future generations,
Ecological literacy, Brundtland definition and World Conservation Strategy. Topic 1.2 carries Stockholm
Conference, Stockholm Declaration, United Nations Environment Programme, Brundtland Report, Our Common Future,
World Commission on Environment and Development, Rio+20, The Future We Want, Education for Sustainable
Development and Sustainable Development Goals. Topic 1.3 carries Dimension, Environmental dimension, Economic
dimension, Social dimension, Trade-off, Three dimensions, Three-pillar idea and Sindh Environmental Protection
Act 2014. All but three headwords are set in bold, in italics or as a heading in their own English topic file;
the exceptions are Brundtland definition (the phrase Topic 1.1 uses in its own recall question), Three
dimensions and Three-pillar idea, and all three are defined in the topic's own prose. Each definition restates
only that topic's wording, keeping its caveats, for example that the ecological literacy card records that Orr
(1992) was read only in secondary accounts, and that the three-pillar card keeps Purvis et al. (2019) finding
no single origin and no rigorous theory behind the picture.

The Urdu side is uneven because the unit's mirror is partial. Under
`i18n/ur/.../semester-3/efmp-407/unit-01/` only `index.mdx` and `topic-01.mdx` exist, so Topic 1.1's nine Urdu
headwords are all surfaces that mirror writes (ترقی، پائیدار، پائیدار ترقی، ضروریات، حدود، آئندہ نسلیں،
ماحولیاتی خواندگی، برنٹ لینڈ تعریف، and عالمی تحفظ کی حکمتِ عمل from the Urdu figure alt). Topics 1.2 and
1.3 have no Urdu file at all, so their Urdu headwords are proposals built from
`specs/content/efmp-407/concepts/unit-01.md` Label UR (اسٹاک ہوم کانفرنس، برنٹ لینڈ رپورٹ، ریو+20، جہات،
لین دین), the unit's own Urdu `index.mdx`, and surfaces attested elsewhere in this course's Urdu (اقوام متحدہ
کا ماحولیاتی پروگرام in unit-06, پائیدار ترقی کی تعلیم in unit-08, جہت in units 02/03/08) plus the wider corpus
(پائیدار ترقی کے اہداف, ستون, اعلامیہ). Two of them are labelled deliberately: The Future We Want stays in
Latin script because no Urdu rendering of that title exists anywhere in the corpus, and سندھ ماحولیاتی تحفظ
ایکٹ 2014 is a translator proposal for a law name the corpus never renders.

`specs/content/terminology.csv` supplies exactly one pair for the 27 English headwords, Development = نشوونما,
and the deck does not use it. This unit's Urdu writes نشوونما for growth (معاشی نشوونما for economic growth,
and نشوونما کو ہدف بنانا for the Growth as the goal step) and ترقی for development, so the bank form would
contradict the published mirror and mislead the learner. The deck follows the topic and uses ترقی. Likewise,
the unit's Urdu index renders dimensions as پہلو while `concepts/unit-01.md` renders them as جہات; the deck
follows the concept graph and this course's dominant Urdu (units 02, 03 and 08) with جہت, and glosses پہلو
inside the Topic 1.3 dimension card. A scratch script in `.crew/` checked each English headword against its
own topic file with bold markers, tags and Figure alt text unwrapped and whitespace collapsed, checked each
Topic 1.1 Urdu headword against the mirror, and checked the 300-character limit, equal en/ur counts and the
long-dash ban before the file was written. Topic MDX, glossary.json, terminology.csv and everything under
specs/content were not edited, and no SVG was added or changed, so no figure measurement and no G2 evidence
refresh were needed.

## Outcome

- Impact: EFMP-407 Unit 1 gains a bilingual flashcard deck and leaves flashcards-needed.json (95 units covered,
  74 still needing a deck).
- Tests: verbatim-headword script PASS (54 of 54 definitions inside the limit, longest 288 characters, all 27
  English headwords found in their own topic file, all 9 mirror-backed Urdu headwords found in the Urdu topic);
  validateDeck returns 0 errors for all three topics; no long dash or en dash anywhere in the deck; the coverage
  run printed no skip for this unit; all 14 content gates pass, the same as the origin/main baseline (the branch
  had no commits ahead of origin/main when the job started).
- Files: one new deck, one line removed from the needed list, this record.
- Next prompts: crew lead to push and open the PR. The G4 Urdu job still owes topic-02 and topic-03.
- Reflection: reading the Urdu mirror first, before choosing headwords, is what exposed that it stops at
  topic-01; had the deck been drafted from the English side alone, 18 Urdu cards would have looked sourced from
  a mirror that does not exist.

## Handoff (for CEO and agents)

- Shipped / changed: specs/studio/flashcards/efmp-407/unit-01.json and the needed-list line, committed on
  crew/efmp-407-u01-flashcards, not pushed and no PR opened.
- Decisions the team must respect: decks stay outside the review evidence, so no G2 evidence refresh was run and
  no tracker row changed. Only the Topic 1.1 Urdu headwords are mirror-attested; the 18 in Topics 1.2 and 1.3 are
  proposals and are not bank-approved terminology. The deck uses ترقی for Development, not the terminology bank's
  نشوونما, because this unit's Urdu reserves نشوونما for growth.
- Pending / next owner: crew lead to push and open the PR. Unit 1 G3 remains unticked pending a fresh independent
  review, which is the open owner action recorded on this branch's brief. The G4 Urdu job still owes
  `topic-02.mdx` and `topic-03.mdx` under the unit's i18n folder, and once it writes them this deck's 18 proposed
  Urdu headwords must be reconciled with what the topics actually say, especially جہت against the unit index's
  پہلو and the two labelled cards (The Future We Want, سندھ ماحولیاتی تحفظ ایکٹ 2014). If any repair rewords a
  quoted sentence in an English topic, mirror it into this deck.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none blocked this run. Three traps were pre-empted rather than discovered: the coverage
  run again rewrote 23 tracked files under `static/studio/flashcards/` for unrelated courses (reverted with
  `git checkout -- static/studio/flashcards/`); a raw substring test would have false-failed the World
  Conservation Strategy headword because the English writes it inside `*...*` italics and the Urdu surface sits
  inside a Figure `alt` attribute; and terminology.csv looks authoritative but is silent on 26 of this deck's 27
  headwords, while its one hit contradicts the unit's own Urdu.
- Graders run and results (PASS/FAIL): headword-verbatim script PASS; validateDeck PASS (0 errors, three topics);
  long-dash scan PASS; build-studio-index --coverage PASS (no skip, unit left the needed list);
  npm run check:content PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to tell this apart from an authored Urdu deck): have the deck schema carry an
  optional per-card Urdu provenance tag (mirror, concept-graph, corpus, proposal) so a G5 job can see at a glance
  which headwords still need a human, instead of relying on the PHR.
