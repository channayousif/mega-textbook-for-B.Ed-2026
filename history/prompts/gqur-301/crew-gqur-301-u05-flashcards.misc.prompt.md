---
id: crew-gqur-301-u05-flashcards
title: crew flashcards GQUR-301 unit 5
stage: misc
date: 2026-12-23
surface: agent
model: opencode_subq
feature: gqur-301
branch: crew/gqur-301-u05-flashcards
user: crew
command: crew flashcards
labels: ["crew", "opencode_subq", "flashcards"]
links:
  spec: specs/content/gqur-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/studio/flashcards/gqur-301/unit-05.json
 - specs/studio/flashcards-needed.json
tests:
 - node scripts/build-studio-index.mjs --coverage
 - npm run build:content-status && npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

Brief, quoted verbatim (the untrusted notes from earlier jobs are not repeated here):

# Crew job gqur-301-u05-flashcards

You are the opencode_subq worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gqur-301-u05-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for GQUR-301 Unit 5 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/gqur-301/unit-05.json` as { "course": "GQUR-301", "unit": 5, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
GQUR-301 Unit 5 only: its docs/licence and i18n files, its rows and folders under
`specs/content/gqur-301/`, and `static/img/figures/gqur-301/unit-05/`.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.

## Response snapshot

Authored 24 bilingual term cards (48 entries across the three topics, 8 per topic) from the English topic files of GQUR-301 Unit 5 and their Urdu mirror. Terms follow each topic's bold and defined terms; every English term is used in its topic's English text and every Urdu term appears in the Urdu topic wording, since terminology.csv has no pair for these statistics terms. Regenerated the coverage list (no skip for this unit) and ran the 14 content gates.

## Outcome

- ✅ Impact: GQUR-301 Unit 5 now has an authored flashcard deck and is removed from flashcards-needed.json.
- 🧪 Tests: coverage build printed no skip for this unit; all 14 content gates passed.
- 📁 Files: one new deck, regenerated flashcards-needed.json.
- 🔁 Next prompts: independent Urdu check of the deck wording; the crew planner derives the unit's next stage from main after merge.
- 🧠 Reflection: the coverage run also rewrites tracked static deck files of other courses; those changes were reverted so the commit stays in scope.

## Handoff (for CEO and agents)

- Shipped / changed: GQUR-301 Unit 5 flashcard deck at specs/studio/flashcards/gqur-301/unit-05.json, plus the regenerated flashcards-needed.json, committed on the branch, not pushed.
- Decisions the team must respect: Urdu card terms follow the Urdu topic wording because terminology.csv has no statistics pairs; definitions stay within 300 characters and add no facts beyond the topics.
- Pending / next owner: Urdu deck wording has no independent review yet; G3/G5 are untouched.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Graders run and results (PASS/FAIL): content gates PASS.
- Prompt variant (if applicable): crew brief v1.
- Next experiment (smallest change to try): none.
