---
id: 20261450
title: Shorts recipe teaser@5, QG0 rules and schema
stage: general
date: 2026-12-15
surface: agent
model: claude-opus-5-5
feature: 030-media-studio
branch: feat/teaser-5-recipe
user: owner
command: board-direct session
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/recipes/teaser@5.json
  - specs/studio/recipe.schema.json
  - specs/studio/teaser-script.schema.json
  - scripts/media/recipes.mjs
  - scripts/notebook-studio/teaser.mjs
  - tests/unit/teaser-recipe-v5.test.mjs
  - specs/decisions/log.md
tests:
  - tests/unit/teaser-recipe-v5.test.mjs
  - tests/unit/notebook-studio-teaser.test.mjs
---

## Prompt

for more refined shorts creating recipe : the hook in first two seconds need to be more impactful and should have audio and visual effects to grab attention at key moments, the subtitles are built in the video are placed in a box, they should animate word by word in roman Urdu, English and others. should be optimised for grabbing the attention and maintain it throughout the video with hooks and techniques(find some). provide value and also ask them to subscribe for more. in a nutshell, our videos barely cross 100 views and people are not subscribing. we have to solve it. we may need some research. be a YouTube specialist and look for solutions.

Follow-ups: captions in Roman Urdu; new Shorts only; "quality matters the timings may be 40 to 60 seconds, the narrator may be sent to a corner inside a circle when we want to show something important. we can use dava host to make screenshots remotely, I have already setup the chrome profile. enabled analytics api."

## Response snapshot

Pulled YouTube Analytics (first Shorts-only numbers: 888 views, 81% average viewed, 1 subscriber from Shorts, retention sag in seconds 5 to 10), researched Shorts retention and caption practice, planned recipe teaser@5, and built step 1: the recipe, both schemas, QG0 rules (hook length, hook_text, Roman Urdu captions, ask in the last shot only, pip limits, comment question), the pinned-comment question and D-2026-0113.

## Outcome

- ✅ Impact: scripts on teaser@5 can now be written and checked; nothing renders them yet.
- 🧪 Tests: 52 passed (11 new, 41 existing teaser tests).
- 📁 Files: see front matter.
- 🔁 Next prompts: step 2, kinetic captions and hook cues in the assembler; then the screenshot tool and circle layout.
- 🧠 Reflection: CURRENT_TEASER_RECIPE stays at 4 until the assembler can render v5.

## Handoff (for CEO and agents)

- Shipped / changed: teaser@5 recipe, schema fields, QG0 rules, decision D-2026-0113.
- Decisions the team must respect: new scripts stay on teaser@4 until teaser@5 becomes the default (a later PR); the spoken subscribe ask is allowed in the last shot only; no re-cuts of published Shorts.
- Pending / next owner: owner confirms which davinci Chrome profile holds the screenshot setup (assumed workspace-chrome, port 9222, tunnel 18802); owner sets a channel trailer, a "Start here" playlist and pinned comments.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: a JSON rewrite reformatted both schemas (reverted, minimal edits used).
- Graders run and results (PASS/FAIL): vitest teaser tests PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): assemble one sample with kinetic captions from existing clips.
