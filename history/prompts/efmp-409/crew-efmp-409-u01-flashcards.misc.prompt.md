---
id: crew-efmp-409-u01-flashcards
title: crew flashcards EFMP-409 unit 1
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efmp-409
branch: crew/efmp-409-u01-flashcards
user: crew
command: crew flashcards
labels: ["crew", "qwen", "flashcards"]
links:
  spec: specs/content/efmp-409/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/032-textbook-visuals/20261348-efmp-409-u01-flashcards.green.prompt.md
 - history/prompts/efmp-409/crew-efmp-409-u01-flashcards.misc.prompt.md
 - specs/studio/flashcards-needed.json
 - specs/studio/flashcards/efmp-409/unit-01.json
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-409-u01-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-409-u01-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-409 Unit 1 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-409/unit-01.json` as { "course": "EFMP-409", "unit": 1, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-409 Unit 1 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-409/`, and `static/img/figures/efmp-409/unit-01/`.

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
- (efmp-409-u01-review_en, review_en, claude_crew) A rendered-page and A4 print inspection of the current bytes is still owed: deploy this commit (or an owner-run build) and re-run `scripts/render-inspect.mjs EFMP-409 1 --base https://textbook.com.pk --no-pdf`; the report escalates until then.
- (efmp-409-u01-review_en, review_en, claude_crew) The Islamic material (Qur'an 96:1-5, 39:9; tarbiyah, ta'lim, ta'dib) was checked against the bound notes and the live Susanti article, but content-spec drafting note 8 still requires a qualified scholar.
- (efmp-409-u01-review_en, review_en, claude_crew) The reviewer does not edit the tracker; the crew lead should append `advisory-tracker-row.md` to `specs/content/efmp-409/tasks.md` (G3 stays unticked).
- (efmp-409-u01-illustrate, illustrate, agy) Unit 1 G3 en-review and G5 ur-review rows remain open and require fresh independent review runs following banner placement.
- (efmp-409-u01-illustrate, illustrate, agy) The Islamic material in Topic 1.1 (Qur'an 96:1-5, 39:9; tarbiyah, ta'lim, ta'dib with al-Attas attribution) requires checking by a qualified scholar during review.

## Response snapshot

Authored EFMP-409 Unit 1's bilingual flashcard deck (20 EN + 20 UR cards, 10 per topic across topics 1.1 and 1.2,
every front verbatim in its own topic or mirror file, 1 terminology.csv pair of 20), removed the unit from
flashcards-needed.json, and filed its two PHRs, with all 14 content gates green.

## Outcome

- Impact: flashcards for EFMP-409 Unit 1 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: `specs/studio/flashcards/efmp-409/unit-01.json` (20 EN + 20 UR cards) and the `efmp-409/1`
  line removed from `specs/studio/flashcards-needed.json`, committed as `e27c87672`, not pushed, no PR opened.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify
  anything. Decks stay outside the review evidence: no topic MDX, glossary.json, terminology.csv, tracker row or
  specs/content file was touched, so no G2 evidence was refreshed and no SVG was measured.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - 2 case-folded English fronts (Narrow meaning, Broad meaning) match only after case folding because Topic 1.1
    bolds them in lower case; mirror any re-casing repair into unit-01.json.
  - Urdu fronts to watch: بنیادیں is the prose form, while the concept graph's تعلیم کی بنیادیں appears only in the
    Further reading title; تعلیم is both "education" and the Muslim term Ta'lim, split only by its definition;
    قدرِیات and فلسفۂ تعلیم copy the mirror's kasra and construct byte-for-byte.
  - not carded, and why: formal / non-formal / informal education, because the Urdu body and summary disagree on
    غیر رسمی (non-formal in the body's list, informal in the summary), so the trio waits for a G5 ruling; educare
    and educere, because the mirror keeps both as bare Latin italics with no coined Urdu surface, which would print
    the same string on both sides.
  - still open on this unit, untouched here: the unappended `advisory-tracker-row.md` for Unit 1 G3, the
    qualified-scholar check on the Islamic material (Qur'an 96:1-5, 39:9; tarbiyah, ta'lim, ta'dib with the al-Attas
    attribution, which the Ta'dib card prints), and render/A4 print inspection until the deploy reaches HEAD.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: one Urdu definition hit 301 characters against the 300 cap, which drops the whole topic
  silently; trimmed to 287 and re-checked.
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): have the coverage line report authored versus glossary-derived units, so
  "no skip" also proves the authored cards were the ones read.
