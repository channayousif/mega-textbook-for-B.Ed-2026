---
id: crew-efmp-407-u05-flashcards
title: crew flashcards EFMP-407 unit 5
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efmp-407
branch: crew/efmp-407-u05-flashcards
user: crew
command: crew flashcards
labels: ["crew", "qwen", "flashcards"]
links:
  spec: specs/content/efmp-407/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/032-textbook-visuals/20261336-efmp-407-u05-flashcards.green.prompt.md
 - history/prompts/efmp-407/crew-efmp-407-u05-flashcards.misc.prompt.md
 - specs/studio/flashcards-needed.json
 - specs/studio/flashcards/efmp-407/unit-05.json
tests:
 - node .crew/author-deck.mjs
 - node scripts/build-studio-index.mjs --coverage
 - npm run build:content-status
 - npm run check:content
---

## Prompt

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

Authored EFMP-407 Unit 5's bilingual flashcard deck (26 EN + 26 UR cards, 8/9/9 across topics 5.1-5.3, every term
and definition taken only from the unit's own English topics), removed efmp-407/5 from flashcards-needed.json,
filed the PHR pair at ID 20261336, and committed it all with all 14 content gates passing.

Unit 5 has no Urdu mirror (specs/content/efmp-407/translation/unit-05.md records G4 not started, and no unit-05
folder exists under i18n/ur/.../semester-3/efmp-407/), so the Urdu side was assembled from a fallback chain
rather than quoted from a mirror: three exact terminology.csv pairs (Inclusive Education = شمولیتی تعلیم,
Differentiated Instruction = متنوع ہدایات, Formative Feedback = تشکیلی تاثرات), nine fronts from this unit's
concept graph Label UR column, and eleven corpus-attested or proposed surfaces. The full per-card provenance and
the two recorded deviations (صنفی مساوات here versus the course mirrors' جنسی مساوات, and the bank's ہدایات
wording) are in the green PHR.

## Outcome

- Impact: flashcards for EFMP-407 Unit 5 by qwen (attempt 1); 98 units covered, 71 needing a deck, from 97 and 72.
- Tests: all 14 content gates PASS (validate:content, pipeline, depth, figures, svg-style, no-em-dash,
  no-answer-keys, concept-graph, bloom-bands, source-floor, licence, licence:map:check, content-status,
  docs-sync) after npm run build:content-status; validateDeck 0 errors; 26 of 26 English headwords verbatim in
  their own topic file; longest definitions 278 EN / 226 UR of 300; no long dash; no stray non-Urdu script.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: specs/studio/flashcards/efmp-407/unit-05.json and the needed-list line, plus this PHR pair,
  committed on crew/efmp-407-u05-flashcards, not pushed and no PR opened.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR certifies nothing.
  Decks stay outside the review evidence: no prepare-gate-evidence run, no tracker row change, no topic MDX,
  glossary.json or terminology.csv edit, and no SVG measured.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Unit 5 has no G4 Urdu mirror yet, so none of the deck's 26 Urdu fronts is mirror-attested. The G4
    translate-unit job owns reconciling them: three bank pairs are authoritative, nine come from
    specs/content/efmp-407/concepts/unit-05.md (which states none of its labels is bank-derived), and the rest
    are proposals built from corpus-attested parts.
  - Two divergences to settle at G4/G5: this unit's concept graph uses صنفی مساوات while the course's published
    Unit 1, 3 and 6 mirrors and the Unit 1 deck use جنسی مساوات / جنسی مساویت; and the bank pair متنوع ہدایات
    reads as "diverse instructions" for a teaching concept. شبانہ also collides with a pupil's name of the same
    spelling in the Unit 2 mirror, so keep the karez sense distinct.
  - If any repair rewords a quoted sentence in a Unit 5 topic, mirror it into this deck. The glacier-grafting
    card deliberately stays inside the repaired topic's framing; a reviewer checking Munir et al. (2021) full
    text may still change that paragraph.
  - Still open on this unit and not touched here: G3 and G5 unsigned pending a fresh independent review bundle,
    and narrow-screen/360px/A4 print inspection needs a permitted render-inspect.mjs run against
    https://textbook.com.pk, never a local server.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: near-miss on the terminology bank. Anchored, case-sensitive greps for the headwords
  implied EFMP-407 had no usable pairs, so Urdu was invented for two cards that the bank actually covers
  (Differentiated Instruction, Formative Feedback); an exact case-insensitive join of the finished headword
  list against terminology.csv found all three real pairs. A stray CJK glyph in one Urdu definition also passed
  every length, dash and count check and was caught only by a script-based stray-character scan.
- Graders run and results (PASS/FAIL): validateDeck PASS; headword-verbatim PASS (26/26); bank-pair join PASS
  (3/3 used); long-dash PASS; stray-script PASS after one fix; build-studio-index --coverage PASS (no skip,
  unit left the needed list, 23 unrelated static/studio/flashcards files reverted); npm run check:content PASS
  (14/14).
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): give the flashcards brief an explicit Urdu fallback chain for units
  with no G4 mirror, and make the bank lookup a case-insensitive join on the final headword list instead of a
  keyword grep.
