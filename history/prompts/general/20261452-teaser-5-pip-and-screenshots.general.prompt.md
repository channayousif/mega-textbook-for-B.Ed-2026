---
id: 20261452
title: Teaser@5 circle layout and remote screenshots
stage: general
date: 2026-12-15
surface: agent
model: claude-sonnet-5-5
feature: 030-media-studio
branch: feat/teaser-5-pip
user: owner
command: board-direct session
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - scripts/media/screenshot.mjs
  - scripts/media/screenshot-policy.mjs
  - scripts/notebook-studio/assemble-teaser.mjs
  - scripts/media/recipes.mjs
  - specs/studio/recipes/teaser@5.json
  - specs/studio/recipe.schema.json
tests:
  - tests/unit/screenshot-policy.test.mjs
  - tests/unit/kinetic-captions.test.mjs
  - tests/unit/teaser-recipe-v5.test.mjs
---

## Prompt

ok (proceed to the next step: the screenshot tool and the circle layout)

## Response snapshot

Built the screenshot tool on a small raw-CDP client (Playwright connectOverCDP hung against the davinci workspace Chrome, which has several tabs open) using a fresh browser context per shot, the allowlist policy shared with QG0, the pip layout (framed page card plus a ringed presenter circle that slides in), and a head-and-shoulders Veo prompt for pip shots. Real captures from textbook.com.pk worked (page and crop, signed out, tab count unchanged); rendered a private second sample.

## Outcome

- ✅ Impact: teaser@5 scripts can now use circle shots with real page screenshots.
- 🧪 Tests: 77 unit tests passed (11 new); crew tests run before the PR.
- 📁 Files: see front matter.
- 🔁 Next prompts: decide when teaser@5 becomes the default; stats script (Analytics API) and the first script batch.
- 🧠 Reflection: Playwright CDP attach is unusable here; the DevTools protocol over the built-in WebSocket is enough and adds no dependency.

## Handoff (for CEO and agents)

- Shipped / changed: screenshot tool, policy, pip layout, pip prompt template.
- Decisions the team must respect: screenshots come from a fresh signed-out context, textbook.com.pk only unless a source_note names the source and the owner approves the script; CURRENT_TEASER_RECIPE is still teaser@4.
- Pending / next owner: owner watches ~/studio-media/teasers/efmp-409/ur/sample-teaser5-pip.mp4; owner says when teaser@5 becomes the default.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: connectOverCDP timed out at 30 s and 120 s; the bubble face is small on wide Veo shots (fixed by the pip prompt, to be seen on the first real pip clip).
- Graders run and results (PASS/FAIL): vitest PASS; sample render 828 MB peak.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): generate one real pip clip with the head-and-shoulders prompt.
