---
id: 561
title: agy2 light use only in the crew
stage: general
date: 2026-12-16
surface: agent
model: claude-sonnet-5-5
feature: none
branch: crew/agy2-light-use
user: owner
command: board-direct
labels: [board-direct, crew, agy2]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/workers.mjs
  - tests/crew/worker-chains.test.mjs
  - tests/crew/social-stage.test.mjs
  - scripts/crew/crew.mjs
  - scripts/media/pacing.mjs
tests:
  - node --test tests/crew/*.test.mjs (353 pass)
---

## Prompt

this is agy account, the agy2 is works again

we should use them but strictly for light use, not the high-volume continous crew loops. we shold change the crew configuration.

Follow-up prompt: there should be some time gap between the requests to agy2 to be on safer side.

## Response snapshot

The primary agy account was disabled by Google for a ToS violation (appeal pending). agy2 works again. agy2 and agy2_claude were removed from every stage chain except the low-volume ones: review_en, review_ur, intel_distill, maint_review and pr_review. The chain test now asserts the light-use rule. Follow-up: agy2 and agy2_claude share a 30 minute minimum gap between launches (workers.mjs AGY2_MIN_GAP_MIN, env CREW_AGY2_MIN_GAP_MIN; crew.mjs passes lastStart to pickWorker), and the agy2.image channel is paced at 10 min gap, 3 an hour, 10 a day.

## Outcome

- ✅ Impact: agy2 cannot be picked for authoring, translation, figures, fix, media or social loops.
- 🧪 Tests: 353 crew tests pass.
- 📁 Files: see front matter.
- 🔁 Next prompts: after merge and ~/crew-system sync, set agy2 and agy2_claude to ok in health.json under tick.lock.
- 🧠 Reflection: health stays `down` until the chain change is live, or agy2 would re-enter authoring loops.

## Handoff (for CEO and agents)

- Shipped: agy2 and agy2_claude limited to review, distill, maint_review and pr_review stages.
- Decision to respect: primary agy and agy_claude stay `down` (account disabled, appeal at antigravity.google.com/appeal). agy2 is light use only, serial, never continuous loops (owner, 2026-12-16).
- Pending (owner/lead): merge, fast-forward ~/crew-system, then flip agy2 and agy2_claude health to ok under flock on tick.lock. The illustrate lane (agy2.image) is unchanged; use it manually and sparingly.
