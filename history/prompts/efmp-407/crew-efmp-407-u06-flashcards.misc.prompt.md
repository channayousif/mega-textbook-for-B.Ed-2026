---
id: crew-efmp-407-u06-flashcards
title: crew flashcards EFMP-407 unit 6
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efmp-407
branch: crew/efmp-407-u06-flashcards
user: crew
command: crew flashcards
labels: ["crew", "qwen", "flashcards"]
links:
  spec: specs/content/efmp-407/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/032-textbook-visuals/20261338-efmp-407-u06-flashcards.green.prompt.md
 - history/prompts/efmp-407/crew-efmp-407-u06-flashcards.misc.prompt.md
 - specs/studio/flashcards-needed.json
 - specs/studio/flashcards/efmp-407/unit-06.json
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-407-u06-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-407-u06-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-407 Unit 6 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-407/unit-06.json` as { "course": "EFMP-407", "unit": 6, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-407 Unit 6 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-407/`, and `static/img/figures/efmp-407/unit-06/`.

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
- (efmp-407-u06-illustrate, illustrate, agy) Placed banner fig-U6-7.webp in English and Urdu index.mdx and updated unit-06.banner.md to placed.
- (efmp-407-u06-illustrate, illustrate, agy) Refreshed G2 gate evidence to 20261108T144356015Z-gates.json with all 14 content gates passing cleanly.
- (efmp-407-u06-illustrate, illustrate, agy) Independent G3 English review and G5 Urdu review remain open and uncertified.
- (efmp-407-u06-translate, translate, codex) G4 tracker unchanged per translate-unit Step 7; terminology proposals and validation logs are recorded in the handoff.
- (efmp-407-u06-translate, translate, codex) Translation remains draft; browser geometry, narrow-screen/A4 inspection and independent G5 remain pending.

## Response snapshot

Authored EFMP-407 Unit 6's bilingual flashcard deck (29 EN + 29 UR cards across topics 6.1 to 6.3, every headword
and every Urdu front attested in its own topic file, since this unit does have a full G4 draft mirror), declined
the unit's only terminology.csv pair (خود انضباطی, the classroom self-discipline sense) in favour of the mirror's
اپنی نگرانی خود کرنا, dropped efmp-407/6 from flashcards-needed.json, and filed the PHR pair at ID 20261338, all
committed on crew/efmp-407-u06-flashcards with 14/14 content gates passing.

## Outcome

- Impact: flashcards for EFMP-407 Unit 6 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Authored EFMP-407 Unit 6's bilingual flashcard deck (29 EN + 29 UR cards across topics 6.1 to
  6.3), dropped efmp-407/6 from flashcards-needed.json, filed the PHR pair at ID 20261338; committed on
  crew/efmp-407-u06-flashcards with 14/14 content gates passing.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify
  anything, and decks stay outside the review evidence.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - All 29 Urdu fronts are mirror-attested (28 byte-for-byte, 1 after stripping the mirror's italic on *سب کو
    شامل کرنے والی*), so unlike Unit 5 none is a translator proposal, but none is bank-approved either.
  - The deck uses the mirror's اپنی نگرانی خود کرنا for Self-regulation and rejects the bank pair خود انضباطی as
    the classroom sense; if G5 changes that mirror wording, change the card.
  - G3/G5 still unsigned; the translate job's browser geometry and narrow-screen/A4 checks are still open, and
    unit-06/index.mdx still shows the untranslated badge with translation_status: draft on every topic.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
