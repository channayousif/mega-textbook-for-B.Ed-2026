---
id: 20261458
title: teaser@5 default recipe and licence heading Shorts
stage: general
date: 2026-12-18
surface: agent
model: claude-sonnet-5-5
feature: 030-media-studio
branch: feat/teaser-5-rollout
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - scripts/media/recipes.mjs
  - scripts/crew/media.mjs
  - scripts/notebook-studio/teaser.mjs
  - specs/studio/teaser-script.schema.json
  - specs/decisions/log.md
  - specs/studio/recipes/README.md
  - .claude/skills/studio-teaser/SKILL.md
  - ops/development/README.md
  - scripts/media/screenshot.mjs
  - specs/studio/teasers/licence-a.json to licence-e.json
  - specs/studio/teasers/media-teasers.json
  - tests/crew/media-stages.test.mjs
  - tests/unit/notebook-studio-teaser.test.mjs
  - tests/unit/teaser-recipe-v5.test.mjs
tests:
  - node --test tests/crew/*.test.mjs (356 pass)
  - vitest: notebook-studio-teaser, teaser-recipe-v5, studio-index-teasers (62 pass)
---

## Prompt

check the plan , complete unfinished tasks

Answers to the two questions asked: pilot size "Licence headings"; default recipe "Switch now".

## Response snapshot

Read the 15 Dec teaser@5 plan against main. Built and merged earlier: recipe, QG0, captions, circle layout,
screenshot tool. Unfinished: the crew brief still drafted teaser@4 and never took screenshots, only three
teaser@5 scripts existed, no analytics script, no host note for the screenshot route. This PR does step 1:
CURRENT_TEASER_RECIPE is teaser@5; the crew draft brief follows the current recipe; the assemble brief takes
the davinci screenshots and passes --pip-dir; the schema, route and crew targets allow licence-a to licence-e
(kind licence, heading a-e, route /licence/pedagogy/<dir>/); D-2026-0115 records the owner's two answers.
Step 2, in the same PR: five teaser@5 scripts licence-a to licence-e (one per syllabus heading: wait time and
revised Bloom, success seekers and failure avoiders, classroom routines, analytic and holistic rubrics, parents and
school), each passing QG0, planned in the ledger and `scripted`. Their circle shots were captured on davinci and read
against the lines (A, B, C, D from the Urdu pages; E from the English page, because the Urdu school-and-community
page has no figure). The screenshot tool now re-lays out wide figures at a wider viewport and ignores the hidden
dark-theme image when waiting for load. Finding for the owner: heading B has no figure SVGs on the site (the
fig-B0x assets 404), so its pages show broken images.

## Outcome

- ✅ Impact: new scripts and the crew follow teaser@5; licence heading Shorts can be scripted and reach the owner.
- 🧪 Tests: see front matter.
- 📁 Files: see front matter.
- 🔁 Next prompts: step 2 (five licence heading scripts), step 3 (analytics script).
- 🧠 Reflection: mediaTask is pure, so the assemble brief tells the agent to check the script for pip shots instead of the crew reading the file.

## Handoff (for CEO and agents)

- Shipped: teaser@5 default, recipe-aware crew briefs, licence heading ids, D-2026-0115.
- Decisions to respect: script approval and credit spend stay with the owner; teaser@4 and older scripts still assemble unchanged; a used recipe is never edited.
- Pending: five licence heading scripts (next PR), analytics script, the first real circle clip check. Owner approves scripts on the decisions page.
- Issues affected: none.
