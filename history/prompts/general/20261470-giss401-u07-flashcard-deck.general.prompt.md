---
id: 20261470
title: GISS-401 Unit 7 flashcard deck
stage: general
date: 2026-12-22
surface: agent
model: opencode/deepseek-v4.1-flash-free
feature: none
branch: crew/giss-401-u07-flashcards
user: crew
command: crew job giss-401-u07-flashcards
labels: [opencode, crew, flashcards, giss-401, unit-07]
links:
  spec: specs/032
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/giss-401/unit-07.json
  - specs/studio/flashcards-needed.json
  - history/prompts/general/20261470-giss401-u07-flashcard-deck.general.prompt.md
tests:
  - node scripts/build-studio-index.mjs --coverage
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Authored the bilingual flashcard deck for GISS-401 Unit 7 from its single English topic and its Urdu mirror: 8 cards on professional ethics, ethics, amanah, akhlaq, educational leadership, consultation (shura), role model and accountability. Used the terminology.csv pair for Professional ethics, followed the Urdu topic's wording for the other terms, kept definitions within 300 characters with no long dashes, and regenerated Studio index coverage so the unit leaves flashcards-needed.json.

## Outcome

- ✅ Impact: GISS-401 Unit 7 has an authored deck and leaves flashcards-needed.json.
- 🧪 Tests: validateDeck returned no errors; build-studio-index --coverage printed no skip for this unit; check:content passed all 14 content gates.
- 📁 Files: the deck, flashcards-needed.json and this record.
- 🔁 Next prompts: decks for the units still listed in flashcards-needed.json.
- 🧠 Reflection: the index build rewrites tracked files under static/studio/flashcards; restore them before committing.

## Handoff (for CEO and agents)

- Shipped / changed: GISS-401 Unit 7 deck, committed locally, not pushed.
- Decisions the team must respect: decks stay outside specs/content and the review evidence; Professional ethics follows the terminology.csv pair, other Urdu terms follow the Urdu topic.
- Pending / next owner: crew merges the branch.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Graders run and results (PASS/FAIL): content gates run before commit.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none.
