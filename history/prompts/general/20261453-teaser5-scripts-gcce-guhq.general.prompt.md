---
id: 20261453
title: Rewrite unpublished teaser scripts to teaser@5
stage: general
date: 2026-12-15
surface: agent
model: claude-sonnet-5-5
feature: none
branch: feat/teaser-5-scripts
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/gcce-400.json
  - specs/studio/teasers/guhq-400.json
  - specs/studio/teasers/media-teasers.json
  - scripts/media/screenshot.mjs
tests:
  - node scripts/notebook-studio/teaser.mjs check (QG0, both scripts pass)
  - node --test tests/crew/*.test.mjs (352 pass)
  - vitest teaser v5, kinetic captions, screenshot policy (37 pass)
  - npm run check:content, check:no-em-dash (pass)
---

## Prompt

the scripts should be according to the new teaser recipe, it should solve the problems we discussed in the plan. rewrite the scripts if needed.

## Response snapshot

Rewrote the two unpublished teaser scripts (gcce-400, guhq-400) as teaser@5, 9 shots each: hook-first
opening line of 7 words naming a concrete number or scene, hook_text, visual_hook, Roman Urdu captions
with key words, an open loop, two circle (pip) shots showing real course figures, a closing line that
returns to the opening, one spoken subscribe line in the last shot and an A-or-B comment question.
Facts come only from the listed topic pages (Orangi infant mortality 128 to 37 per 1,000, 5,479 lanes,
98,527 houses; lā as prohibition with a jussive verb versus negation with an indicative verb). Both pass
QG0 and were rehashed, so the owner must approve each script again before any credits are spent. The
24 public teasers were left alone (owner ruling: new Shorts only). Also hardened the screenshot tool:
it now scrolls until a lazy figure mounts and its image has loaded, after test captures showed figures
clipped to a fraction of their height.

## Outcome

- ✅ Impact: two scripts ready for owner approval under teaser@5; screenshot tool fixed for lazy figures.
- 🧪 Tests: see front matter.
- 📁 Files: two scripts, ledger hashes, screenshot tool.
- 🔁 Next prompts: owner approves scripts; decide how to reach 6 pilot Shorts; stats script.
- 🧠 Reflection: the hook-sentence limit counts words up to the first full stop, so a short first clause matters.

## Handoff (for CEO and agents)

- Shipped: gcce-400-ur and guhq-400-ur scripts rewritten to teaser@5, state still `scripted`, new script hashes (gcce 4393c0ab, guhq 3f35459b). Both need the owner's script approval again.
- Decisions to respect: `CURRENT_TEASER_RECIPE` is still teaser@4; the two scripts name `recipe.version 5` themselves. teaser@5 costs about 90 credits a Short; check `gflow_get_credits` (floor 100) before the owner approves.
- Pending, owner: approve the two scripts; decide how to reach the 6-script pilot (one script per course id, so more pilot Shorts need new ids or courses with no teaser); say when the default recipe switches. Pending, Claude: stats script for the 7-day comparison.
- Issues affected: none.
