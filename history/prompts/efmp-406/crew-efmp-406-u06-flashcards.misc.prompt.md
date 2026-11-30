---
id: crew-efmp-406-u06-flashcards
title: crew flashcards EFMP-406 unit 6
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: efmp-406
branch: crew/efmp-406-u06-flashcards
user: crew
command: crew flashcards
labels: ["crew", "qwen", "flashcards"]
links:
  spec: specs/content/efmp-406/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/032-textbook-visuals/20261330-efmp-406-u06-flashcards.green.prompt.md
 - history/prompts/efmp-406/crew-efmp-406-u06-flashcards.misc.prompt.md
 - specs/studio/flashcards-needed.json
 - specs/studio/flashcards/efmp-406/unit-06.json
tests:
 - npm run check:content
---

## Prompt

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

Authored EFMP-406 Unit 6's bilingual flashcard deck (10 cards for topic 6.1 and 10 for topic 6.2, English and Urdu, every term and definition drawn only from that unit's own topic files), dropped efmp-406/6 from flashcards-needed.json, recorded both PHRs, and committed all of it on the crew branch with all 14 content gates passing.

## Outcome

- Impact: flashcards for EFMP-406 Unit 6 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Authored EFMP-406 Unit 6's bilingual flashcard deck (10 cards for topic 6.1 and 10 for topic 6.2, English and Urdu, every term and definition drawn only from that unit's own topic files), dropped efmp-406/6 from flashcards-needed.json, recorded both PHRs, and committed all of it on the crew branch with all 14 content gates passing.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - none of the 20 English headwords has a row in `specs/content/terminology.csv`, so all 20 Urdu headwords are the Urdu topic files' own surfaces (12 of them are translator proposals listed in `translations/unit-06/handoff.md`); do not cite them as bank-approved terminology.
  - the deck follows the topic where `concepts/unit-06.md` labels the same idea differently (رسائی for the topic's *Access*, where the graph's phrase label is تعلیمی رسائی); reconcile there, not here.
  - the two F1 Urdu defects stay open and no card depends on them: the truncated clause at `topic-02.mdx:46` and the omitted `کردار ہے؟` at `topic-01.mdx:76`. If a repair rewrites a sentence this deck quotes, mirror it into that card.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
