---
id: 2499
title: GQUR-301 Unit 10 flashcard deck
stage: green
date: 2026-12-23
surface: agent
model: subq-savant-1.4-free
feature: 032
branch: crew/gqur-301-u10-flashcards
user: crew
command: Read .crew/brief.md and carry it out
labels: [opencode, flashcards, gqur-301]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/gqur-301/unit-10.json
  - specs/studio/flashcards-needed.json
tests:
  - node scripts/build-studio-index.mjs --coverage
  - npm run build:content-status && npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

Task section of the brief, verbatim:

## Task
Author the flashcard deck for GQUR-301 Unit 10 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/gqur-301/unit-10.json` as { "course": "GQUR-301", "unit": 10, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Response snapshot

Authored 16 bilingual term cards (32 entries across the two topics: 7 and 9) from the English topic files of GQUR-301 Unit 10 and their Urdu mirror. Terms follow the topics' bold and defined terms plus supporting terms used in each topic's own text. Each Urdu term follows the Urdu topic wording since terminology.csv has no pair for these statistics terms. Regenerated the coverage list and ran the content gates.

## Outcome

- ✅ Impact: GQUR-301 Unit 10 now has an authored flashcard deck and is removed from flashcards-needed.json.
- 🧪 Tests: coverage build printed no skip for this unit; all 14 content gates passed.
- 📁 Files: one new deck, regenerated flashcards-needed.json.
- 🔁 Next prompts: independent Urdu check of the deck wording.
- 🧠 Reflection: the coverage run also rewrites tracked static deck files of other courses; those changes were reverted so the commit stays in scope.

## Handoff (for CEO and agents)

- Shipped / changed: Unit 10 flashcard deck, committed on the branch, not pushed.
- Decisions the team must respect: Urdu card terms follow the Urdu topic wording; definitions stay within 300 characters and carry no new facts.
- Pending / next owner: Urdu wording is not independently reviewed.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Graders run and results (PASS/FAIL): content gates PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): none.
