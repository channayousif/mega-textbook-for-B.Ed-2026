---
id: crew-gqur-300-u02-flashcards
title: crew flashcards GQUR-300 unit 2
stage: misc
date: 2026-12-22
surface: agent
model: subq-savant-1.4-free
feature: gqur-300
branch: crew/gqur-300-u02-flashcards
user: crew
command: crew flashcards
labels: ["crew", "opencode_subq", "flashcards"]
links:
  spec: specs/content/gqur-300/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/gqur-300/unit-02.json
  - specs/studio/flashcards-needed.json
  - history/prompts/gqur-300/crew-gqur-300-u02-flashcards.misc.prompt.md
tests:
  - node scripts/build-studio-index.mjs --coverage: no skipped deck for GQUR-300 unit 2, unit leaves flashcards-needed.json
  - npm run check:content: pass, all 14 gates
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Authored the bilingual flashcard deck for GQUR-300 Unit 2 from its three English topic files and their Urdu mirrors: 6 cards for Topic 2.1, 6 for Topic 2.2 and 7 for Topic 2.3, each card a term used in the topic's own text with a one-or-two sentence definition, and an Urdu card in the same order using the Urdu topic's wording (terminology.csv had no pair for these terms). Ran the Studio index coverage build; it reported no skipped deck and GQUR-300/2 dropped out of flashcards-needed.json. The full content gate suite passed 14 of 14.

## Outcome

- ✅ Impact: GQUR-300 Unit 2 now has an authored flashcard deck, so its topics get flashcard items in the Studio index instead of the glossary-derived fallback.
- 🧪 Tests: `node scripts/build-studio-index.mjs --coverage` printed no "skipped" line and rewrote flashcards-needed.json without gqur-300/2; `npm run check:content` passed all 14 gates.
- 📁 Files: Added `specs/studio/flashcards/gqur-300/unit-02.json`, updated `specs/studio/flashcards-needed.json`, added this PHR.
- 🔁 Next prompts: Author the remaining GQUR-300 units (1, 3, 4, 6) the same way, or move on to the next unit in the crew queue.
- 🧠 Reflection: The Urdu mirror's own glossary labels are the reliable term source when terminology.csv has no pair; copying them keeps the two languages aligned card for card.

## Handoff (for CEO and agents)

- Shipped / changed: GQUR-300 Unit 2 flashcard deck (19 cards across 3 topics, English and Urdu) and the regenerated flashcards-needed.json.
- Decisions the team must respect: The deck stays outside specs/content and every review manifest; no topic MDX, glossary.json or terminology.csv was touched.
- Pending / next owner: Nothing for this unit; the next flashcards job can pick another unit from flashcards-needed.json.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: The coverage build rewrote every tracked file under static/studio/flashcards with harmless reorderings; they were restored so the commit stays scoped to this unit.
- Graders run and results (PASS/FAIL): `build-studio-index --coverage` PASS (no skipped deck); `check:content` PASS, 14 of 14 gates.
- Prompt variant (if applicable): crew flashcards brief v1.
- Next experiment (smallest change to try): Make the generated static deck output stable across runs so the coverage build stops dirtying tracked files.
