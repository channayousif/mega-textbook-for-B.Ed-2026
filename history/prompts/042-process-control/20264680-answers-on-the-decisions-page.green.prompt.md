---
id: 20264680
title: Every item that waits for the owner can be answered on the Decisions page
stage: green
date: 2027-01-01
surface: agent
model: claude-opus-5-6
feature: 042-process-control
branch: feat/042-answers-on-page
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/042-process-control/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/media/pack/preview.mjs
  - scripts/crew/media.mjs
  - scripts/crew/crew.mjs
  - scripts/crew/owner-queue.mjs
  - scripts/crew/decisions-sync.mjs
  - scripts/crew/waiting.mjs
  - scripts/crew/tick.sh
  - src/lib/ownerDecisions.ts
  - src/pages/app/admin/decisions.tsx
  - specs/studio/gnas-301/media-unit-03.json
  - ops/processes.json
  - ops/crew/README.md
  - .claude/skills/studio-pack/SKILL.md
tests:
  - tests/crew/answers-on-page.test.mjs
  - tests/unit/ownerDecisions.test.mjs
---

## Prompt

"Check crew"

"Yes, approved" (to merging #1452 and #1453)

"1. And 2. Nothing is there to submit

The page needs to be refined"

(1 and 2 are the GNAS-301 Unit 3 video question and the four content packs, which the status report had named as waiting on the Decisions page.)

## Response snapshot

Feature 042 step 2 had listed these items with no button, only a command to type. The packs were worse: their videos existed on the server alone, so there was nothing
to watch. Both can now be decided on the page.

## Outcome

- A finished pack is watched on the page through private links, then approved or sent back. The yes is tied to those files and recorded in `qa.json` by a crew job.
- A blocked Study Studio item offers *try again* and *leave it out*; each starts a crew job with that instruction.
- The page shows what asks for something first. What has nothing to press is folded under "In progress" and no longer counted in the message or `crew status`.

## Handoff (for CEO and agents)

- **Shipped:** in a pull request. The private copies of the four waiting packs are already in the `lecture-previews` bucket.
- **Checked:** crew and unit tests; the page component with the live waiting list in Chromium (phone and desktop, accessibility, both answers sent to a stand-in
  database); a copy downloaded through its signed link and decoded from start to end; without a link it is refused. **Not checked:** playing on the live page, and the
  crew jobs that follow an answer.
- **Respect:** never list an item for the owner without an answer on the page. Write "Waiting on owner:" texts in plain words.
- **Pending:** nothing uploads or publishes a content pack yet; an approved pack waits for that step. Shorts blocked for a ruling still have no button; the one left
  (LICENCE-E) is cleared by #1456.
- **Issues:** none.
