---
id: crew-efmp-407-u07-flashcards
title: crew flashcards EFMP-407 unit 7
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efmp-407
branch: crew/efmp-407-u07-flashcards
user: crew
command: crew flashcards
labels: ["crew", "qwen", "flashcards"]
links:
  spec: specs/content/efmp-407/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/032-textbook-visuals/20261341-efmp-407-u07-flashcards.green.prompt.md
 - history/prompts/efmp-407/crew-efmp-407-u07-flashcards.misc.prompt.md
 - specs/studio/flashcards-needed.json
 - specs/studio/flashcards/efmp-407/unit-07.json
tests:
 - npm run check:content
---

## Prompt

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

Authored EFMP-407 Unit 7's first bilingual flashcard deck (19 EN + 19 UR cards across topics 7.1 and 7.2, Urdu fronts sourced as 2 bank pairs, 2 unit concept-graph labels, 7 whole-word-attested corpus surfaces and 8 labelled translator proposals because the unit has no Urdu topic mirror), dropped efmp-407/7 from flashcards-needed.json via a clean coverage run, and filed the PHR pair at ID 20261341 with all 14 content gates passing.

## Outcome

- Impact: flashcards for EFMP-407 Unit 7 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Authored EFMP-407 Unit 7's first bilingual flashcard deck (19 EN + 19 UR cards across topics 7.1 and 7.2, Urdu fronts sourced as 2 bank pairs, 2 unit concept-graph labels, 7 whole-word-attested corpus surfaces and 8 labelled translator proposals because the unit has no Urdu topic mirror), dropped efmp-407/7 from flashcards-needed.json via a clean coverage run, and filed the PHR pair at ID 20261341 with all 14 content gates passing.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Unit 7's 8 unattested Urdu fronts (led by شواہد کی سیڑھی، سیکھنے کا حاصلِ کار، معاونت کے ساتھ تیاری کا چکر) are proposals for the G4 job to reconcile; glossary.json's definition_ur for National education policy claims a federal issuer and nationwide scope that topic 7.1 never states, and EFMP-409 u05 publishes پالیسی کا نفاذ where this unit's graph has پالیسی پر عمل, so G4 owns that choice.
  - Still owed on the unit and untouched here: a fresh independent G3 (f45bf9fe repeats r1 findings already fixed in b02ba6e6e/a9c118a0a), G4/G5 reconciliation of the four new Urdu figure twins, and the NEP 2009 section 6.2 locator into Urdu topic-01.
  - If a repair rewords these quoted sentences, mirror them into the deck; validateDeck allows 12 cards per topic, so Activity and Accessible materials still fit without a shape change.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
