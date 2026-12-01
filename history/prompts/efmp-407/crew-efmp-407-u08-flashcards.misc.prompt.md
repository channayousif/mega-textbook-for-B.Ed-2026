---
id: crew-efmp-407-u08-flashcards
title: crew flashcards EFMP-407 unit 8
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efmp-407
branch: crew/efmp-407-u08-flashcards
user: crew
command: crew flashcards
labels: ["crew", "qwen", "flashcards"]
links:
  spec: specs/content/efmp-407/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/032-textbook-visuals/20261339-efmp-407-u08-flashcards.green.prompt.md
 - history/prompts/efmp-407/crew-efmp-407-u08-flashcards.misc.prompt.md
 - specs/studio/flashcards-needed.json
 - specs/studio/flashcards/efmp-407/unit-08.json
tests:
 - node scripts/build-studio-index.mjs --coverage
 - npm run build:content-status
 - npm run check:content
---

## Prompt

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

Authored EFMP-407 Unit 8's bilingual flashcard deck (20 EN + 20 UR cards, 10 for each of topics 8.1 and 8.2).
English terms and definitions come only from the unit's own topic files; the unit has a complete Urdu mirror, so
all 20 Urdu fronts are verbatim substrings of their own topic's mirror and none is a proposal. An exact
case-insensitive join of the finished headword list against terminology.csv returned 0 bank pairs, so the
brief's first Urdu limb was empty for this unit. Dropped efmp-407/8 from flashcards-needed.json and filed the
PHR pair at ID 20261339, all committed on crew/efmp-407-u08-flashcards with 14/14 content gates passing.

## Outcome

- Impact: flashcards for EFMP-407 Unit 8 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree (14 of 14 content gates) after npm run build:content-status.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: specs/studio/flashcards/efmp-407/unit-08.json (20 EN + 20 UR cards, 10 per topic) and the
  needed-list line, plus the PHR pair, committed on crew/efmp-407-u08-flashcards.
- Decisions the team must respect: decks stay outside the review evidence; this PR certifies nothing and touched
  no tracker row, gate evidence, topic MDX, glossary.json or terminology.csv.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - All 20 Urdu fronts are mirror-attested, so this deck needs no G4 reconciliation, unlike the Unit 5 deck.
    Anchor institution and Learner agency were left out because the mirror only has an oblique form
    (مرکزی (لنگر) ادارے) and a split phrase (اختیار اور پہل); they are the first candidates if G4 normalises them.
  - If a repair rewords a quoted sentence in a Unit 8 topic, mirror it into this deck: the SMC card (Section 16,
    nine members, four groups), the SIP card, the four reporting purposes and the monitoring consequence clause.
  - Unit 8 G3 and G5 stay unticked and unsigned, and specs/content/efmp-407/tasks.md remains the collision point
    for parallel EFMP-407 jobs; a concurrent deck branch will also conflict on flashcards-needed.json (keep both
    deletions).
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
