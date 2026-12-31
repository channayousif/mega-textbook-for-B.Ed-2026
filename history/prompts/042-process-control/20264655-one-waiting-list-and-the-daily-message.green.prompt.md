---
id: 20264655
title: One waiting list for every surface, and the 09:00 message
stage: green
date: 2026-12-31
surface: agent
model: claude-opus-5-6
feature: 042-process-control
branch: feat/042-waiting-list
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/042-process-control/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/owner-queue.mjs
  - scripts/crew/waiting.mjs
  - scripts/crew/daily.mjs
  - scripts/crew/decisions-sync.mjs
  - scripts/crew/crew.mjs
  - scripts/crew/media.mjs
  - scripts/crew/doctor.mjs
  - scripts/crew/notify.mjs
  - scripts/crew/processes.mjs
  - scripts/crew/links.mjs
  - scripts/crew/tick.sh
  - scripts/social/crossposts.mjs
  - ops/processes.json
  - ops/crew/README.md
  - src/lib/ownerDecisions.ts
  - src/pages/app/admin/decisions.tsx
  - specs/042-process-control/tasks.md
tests:
  - tests/crew/daily.test.mjs
---

## Prompt

"Merged, posted"

"Proceed to next task step"

## Response snapshot

Step 2 of five. The Decisions page, `crew status` and a new daily message now read one list, and that list holds what was missing from it.

## Outcome

- **"Merged, posted":** #1427 and #1432 were checked as merged, green and approved; the third Facebook group post was recorded (3 of 10).
- **Added to the list:** scripts whose approval no longer counts, videos that wait for a ruling, content packs at the final check, TikTok drafts.
  No database change was needed: the new items use kinds that exist.
- **Daily message:** `scripts/crew/daily.mjs`, once a day from 09:00 in Pakistan, on WhatsApp and Discord. It replaces the old digest text. A channel that
  fails is tried again, three times in all, and shows as a failure on the Processes page.
- **Sign-in dates:** the daily setup check warns before the LinkedIn and TikTok sign-ins end.
- **A cause found on the way:** GCCE-400 was thought to wait for the owner. In fact the owner rejected it on 21 December and the redraft never started,
  because the planner's loop guard stops a script for good after two rounds. A new rejection now starts a new round.
- **Checks:** crew tests 439 of 440. The one that fails, "due only in media hours", fails on main too on this host because of the two-day hours
  override; it passes without that file. The message was printed from a copy of the day's real state, not sent.

## Handoff (for CEO and agents)

- **Shipped:** FR-06 and FR-07 (T003), in a pull request.
- **Respect:** a `blocked` note that needs the owner starts with "Owner decision:" or "Waiting on owner:"; without that it counts as a failure.
- **Pending, session, right after the merge:** remove the 23:00 `crew.mjs digest` line from the crontab (approved with the plan), then check that the
  09:00 message arrives on both channels and matches the page.
- **Pending, owner:** the items on the list; a new LinkedIn sign-in before 17 January.
- **Issues:** none.
