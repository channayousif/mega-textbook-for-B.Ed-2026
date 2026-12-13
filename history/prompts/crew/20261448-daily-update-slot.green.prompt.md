---
id: 20261448
title: The daily update card gets its own posting slot
stage: green
date: 2026-12-13
surface: agent
model: claude-sonnet-5-5
feature: none
branch: feat/daily-update-slot
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/decisions/log.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/media/pacing.mjs
  - scripts/crew/resources.mjs
  - scripts/notebook-studio/social-post.mjs
  - scripts/social/publish.mjs
  - scripts/crew/social.mjs
  - specs/decisions/log.md
  - .claude/skills/social-updates/SKILL.md
  - .claude/skills/media-studio/SKILL.md
  - tests/crew/daily-slot.test.mjs
tests:
  - node --test tests/crew/*.test.mjs (352 pass, 5 new)
---

## Prompt

add a separate slot for daily update only

## Response snapshot

**Why it was held:** on 2026-12-13 cross-posts and an earlier post used all three daily posts on
Facebook and LinkedIn, so the daily update card waited until the caps reset.

**The change (D-2026-0112):**
- `pacing.mjs`: Facebook, Instagram and LinkedIn gain `dailySlot: 1`. A call that asks for the
  `daily` slot takes it first; other calls count only against the ordinary cap of 3. The ledger records
  which slot a post used. The 2 h gap, hourly limit and media hours count every post.
- `publish.mjs` asks for the slot for `kind: content` cards only; `social-post.mjs` passes it through.
- `resources.mjs` `dailyRoom` sees a free slot, so the crew launches the publish job.

**Read as:** "separate" means an extra post, so a platform's most is now 4 a day, not 3. If the owner
meant to reserve one of the three, it is a one-line change.

## Outcome

- ✅ Impact: cross-posts can no longer hold the daily update back.
- 🧪 Tests: 352 crew tests pass, 5 new.
- 📁 Files: as listed.
- 🔁 Next prompts: merge on green.
- 🧠 Reflection: a cap shared by two queues lets one starve the other.

## Handoff (for CEO and agents)

- **Shipped:** the daily update card's own slot.
- **Decisions to respect:** D-2026-0112. Only `kind: content` cards use it. Gap and media hours unchanged.
- **Pending:** none.
- **Issues affected:** none.
