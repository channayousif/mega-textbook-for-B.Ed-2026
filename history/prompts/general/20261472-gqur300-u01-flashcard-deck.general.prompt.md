---
id: 20261472
title: GQUR-300 Unit 1 flashcard deck
stage: general
date: 2026-12-22
surface: agent
model: opencode/deepseek-v4.1-flash-free
feature: none
branch: crew/gqur-300-u01-flashcards
user: crew
command: crew job gqur-300-u01-flashcards
labels: [opencode, flashcards]
links:
  spec: specs/032-textbook-visuals
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/gqur-300/unit-01.json
  - specs/studio/flashcards-needed.json
  - history/prompts/general/20261472-gqur300-u01-flashcard-deck.general.prompt.md
tests:
  - node scripts/build-studio-index.mjs --coverage
  - npm run build:content-status
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Authored the bilingual flashcard deck for GQUR-300 Unit 1 from its three English topic files and their Urdu mirrors: topic 1 (what quantitative reasoning is and why it matters) 6 cards, topic 2 (number sense, estimation and approximation) 8 cards, topic 3 (logical reasoning and problem-solving strategies) 8 cards. Every term occurs in its topic's own text and is a bold or Glossary term where the topic marks one; English definitions restate only what the topic says (all under 300 characters). terminology.csv has no pair for these terms, so each Urdu card uses the Urdu topic's own wording with an Urdu definition matching the English. Then regenerated Studio coverage: gqur-300/1 leaves flashcards-needed.json and the unit is not skipped.

## Outcome

- Impact: GQUR-300 Unit 1 has an authored deck and leaves flashcards-needed.json.
- Tests: build-studio-index printed no skip for gqur-300/1; check:content passed all 14 gates.
- Files: the deck, flashcards-needed.json and this record.
- Next prompts: decks for the remaining units in flashcards-needed.json (gqur-300/2, 3, 4 and 6 among them).
- Reflection: the index build rewrites tracked generated files under static/studio/flashcards; they were restored so only the coverage list and the new deck are committed.

## Handoff (for CEO and agents)

- Shipped / changed: GQUR-300 Unit 1 deck at specs/studio/flashcards/gqur-300/unit-01.json, committed locally on crew/gqur-300-u01-flashcards, not pushed.
- Decisions the team must respect: decks stay outside specs/content and the review evidence; no topic MDX, glossary.json or terminology.csv was edited; Urdu terms follow the Urdu topic because terminology.csv has no pair for this unit's terms.
- Pending / next owner: crew merges the branch. G3 and G5 remain open and owner-gated, unrelated to this deck.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none; the deck passed the index's own validateDeck on the first run.
- Graders run and results (PASS/FAIL): content gates PASS (14/14).
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): a deck check that asserts each Urdu term appears in the Urdu topic text.
