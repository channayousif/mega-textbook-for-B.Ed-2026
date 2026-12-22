---
id: 20261470
title: EFMP-408 Unit 4 flashcard deck
stage: general
date: 2026-12-22
surface: agent
model: subq-savant-1.4-free
feature: none
branch: crew/efmp-408-u04-flashcards
user: crew
command: crew job efmp-408-u04-flashcards
labels: [opencode_subq, subq, flashcards]
links:
  spec: specs/032-textbook-visuals
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-408/unit-04.json
  - specs/studio/flashcards-needed.json
  - history/prompts/general/20261470-efmp408-u04-flashcard-deck.general.prompt.md
tests:
  - node scripts/build-studio-index.mjs --coverage
  - npm run build:content-status
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Authored the bilingual flashcard deck for EFMP-408 Unit 4 from its three English topic files and their Urdu mirrors: topic 1 (performance-based assessment) 10 cards, topic 2 (rubrics) 7 cards, topic 3 (everyday techniques and feedback) 8 cards. Every term occurs in its topic's own text, English definitions restate only what the topic says (all under 300 characters), and each Urdu card uses the terminology.csv pair where one exists (Rubric, Peer Assessment, Self-Assessment) or the Urdu topic's own wording, with a matching Urdu definition. Then regenerated the Studio coverage.

## Outcome

- ✅ Impact: EFMP-408 Unit 4 has an authored deck and leaves flashcards-needed.json.
- 🧪 Tests: build-studio-index printed no skip for efmp-408/4; check:content passed all 14 gates.
- 📁 Files: the deck, flashcards-needed.json and this record.
- 🔁 Next prompts: decks for the 24 units still listed in flashcards-needed.json.
- 🧠 Reflection: the index build rewrites tracked files under static/studio/flashcards; they were restored so only the coverage list and the new deck are committed.

## Handoff (for CEO and agents)

- Shipped / changed: EFMP-408 Unit 4 deck at specs/studio/flashcards/efmp-408/unit-04.json, committed locally on crew/efmp-408-u04-flashcards, not pushed.
- Decisions the team must respect: decks stay outside specs/content and the review evidence; no topic MDX, glossary.json or terminology.csv was edited; Urdu terms follow the Urdu topic where terminology.csv has no pair (for example معیار for criterion, نمبروں کی تقسیم for mark scheme).
- Pending / next owner: crew merges the branch. G3 for this unit remains open with translation_status draft, unrelated to this deck.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: generated static deck files are tracked although git-ignored.
- Graders run and results (PASS/FAIL): content gates PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): untrack static/studio/flashcards.
