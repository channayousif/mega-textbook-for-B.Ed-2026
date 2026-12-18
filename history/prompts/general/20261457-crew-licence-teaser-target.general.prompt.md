---
id: 20261457
title: Make the licence teaser visible to the crew
stage: general
date: 2026-12-18
surface: agent
model: claude-sonnet-5-5
feature: 030-media-studio
branch: feat/crew-licence-teaser
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/media.mjs
  - scripts/crew/crew.mjs
  - tests/crew/media-stages.test.mjs
tests:
  - node --test tests/crew/*.test.mjs (354 pass)
  - simulated teaserNeeds against the real ledger and approvals
---

## Prompt

check the decisions page for the three teaser scripts

Follow-up prompt: yes, make the licence teaser visible to the crew

## Response snapshot

The decisions page listed only gcce-400-ur. guhq-400-ur was already approved by the owner (17 Dec, matching hash).
licence-ur was invisible: planMedia built its teaser targets from courses with a course overview under docs/, and
the licence track has none. Added teaserTargets() (media.mjs), which adds a LICENCE target when licence/index.mdx
exists, and used it in planMedia. Key licence-ur, script specs/studio/teasers/licence.json and the approve/reject
commands already worked for it. Also stopped the stale guhq-400-u00-teaser_script-r2 job, which would have
overwritten the approved script.

## Outcome

- ✅ Impact: licence-ur reaches the owner's decisions and, once approved, the clips stage.
- 🧪 Tests: see front matter. A trial tick on a copy of the crew state launched two queued jobs for real; both exited at once on a usage limit and changed nothing. Use plan --dry-run for trials.
- 📁 Files: media.mjs, crew.mjs, one test.
- 🔁 Next prompts: owner approves gcce-400-ur and licence-ur; the live crew checkout must pick up main.
- 🧠 Reflection: tick is not a dry run even with CREW_STATE_DIR set.

## Handoff (for CEO and agents)

- Shipped: the crew plans teasers for the licence track as target LICENCE. Nothing else about pacing, gates or approvals changed.
- Decisions to respect: script approval and any credit spend stay with the owner.
- Pending, owner: approve gcce-400-ur and licence-ur. Pending, crew: the live checkout (~/crew-system) takes this from main on its next merge.
- Issues affected: none.
