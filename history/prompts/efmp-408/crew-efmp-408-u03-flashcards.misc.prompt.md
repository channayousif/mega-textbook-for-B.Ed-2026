---
id: crew-efmp-408-u03-flashcards
title: crew flashcards EFMP-408 unit 3
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efmp-408
branch: crew/efmp-408-u03-flashcards
user: crew
command: crew flashcards
labels: ["crew", "qwen", "flashcards"]
links:
  spec: specs/content/efmp-408/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/032-textbook-visuals/20261345-efmp-408-u03-flashcards.green.prompt.md
 - history/prompts/efmp-408/crew-efmp-408-u03-flashcards.misc.prompt.md
 - specs/studio/flashcards-needed.json
 - specs/studio/flashcards/efmp-408/unit-03.json
tests:
 - npm run check:content
---

## Prompt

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

Authored and committed EFMP-408 Unit 3's bilingual flashcard deck (37 EN + 37 UR cards, 8/10/10/9 across topics
3.1 to 3.4, every front verbatim in its own topic or mirror file, and no terminology.csv pair for any headword,
so all 37 Urdu fronts are mirror-authored), moving the unit out of flashcards-needed.json with 14/14 content gates
green.

## Outcome

- Impact: flashcards for EFMP-408 Unit 3 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Authored and committed EFMP-408 Unit 3's bilingual flashcard deck (37 EN + 37 UR cards,
  8/10/10/9 across topics 3.1 to 3.4), moving the unit out of flashcards-needed.json with 14/14 content gates
  green.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify
  anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - An exact case-insensitive join of all 37 finished English headwords against `specs/content/terminology.csv`
    returned zero pairs, so every Urdu front is the term as the unit's own mirror writes it. This deck certifies
    nothing and Unit 3's G3 stays `▢` and unsigned; the `advisory-tracker-row.md` written by
    `efmp-408-u03-review_en-r1` is still waiting for the host to append it.
  - Sixteen English headwords (Test blueprint, Action verb, Cognitive mismatch, Marker unreliability, Analytic
    scoring guide, Scoring objectivity, Modified true/false items, Premises, Responses, Strict homogeneity,
    Absolute qualifiers, Hanging stem, Grammatical parallel, Length bias, Test-wiseness, Double-negative phrasing)
    occur in their topic only in lower case, bolded or as a heading, so a repair that re-cases or rewords those
    lines drops them from the verbatim test and silently breaks those cards.
  - Five Urdu fronts are transliterations or coined phrases a G5 ruling could move: ہالہ اثر (halo effect),
    ممتحن کی عدم اعتماديت (marker unreliability, with the mirror's `يت` spelling kept byte-for-byte),
    لٹکتے متن سوال (hanging stem, quoted in the mirror), سوالات کے جائزے کی فہرست (item review checklist) and
    مکمل اصلاح (sanitisation, taken from the summative-task bold rather than the workshop heading). Weightage
    takes the mirror's bare وزن.
  - Still open on this unit from earlier jobs, untouched here: the missing `glossary.json` entries for these unit
    key terms, ERQ 4 criterion 1 printing 18 marks as 35% and 12 marks as 25%, MCQ 10's Amri keyed option not yet
    checked against a bound source, and render/print inspection until a permitted render job runs against a deploy
    at HEAD.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).
