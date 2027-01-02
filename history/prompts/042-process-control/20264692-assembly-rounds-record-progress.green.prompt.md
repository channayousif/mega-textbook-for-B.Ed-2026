---
id: 20264692
title: A Short no longer stops for good after two assembly rounds
stage: green
date: 2027-01-02
surface: agent
model: claude-opus-5-6
feature: 042-process-control
branch: fix/042-assemble-progress
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/042-process-control/spec.md
  ticket: null
  adr: null
  pr: https://github.com/channayousif/mega-textbook-for-B.Ed-2026/pull/1472
files:
  - scripts/crew/media.mjs
  - tests/crew/daily.test.mjs
tests:
  - tests/crew/daily.test.mjs
---

## Prompt

"Check now"

## Response snapshot

LICENCE-A and LICENCE-B had not moved all night. The planner's loop guard stops a stage after two merged rounds unless the job records progress, and
`media_assemble` recorded none. Both Shorts had two merged rounds, so neither would ever have been planned again.

## Outcome

- `teaserNeeds` now gives a `media_assemble` job its ledger state as progress. A Short that moved on is planned again; one held in the same state is tried once a day.
- In the same turn `origin/main` was merged into PR 1461 (one conflict, the crew help line), and the crew tests were run again.

## Handoff (for CEO and agents)

- **Shipped:** in PR 1472.
- **Checked:** the full crew test suite. **Not checked:** the live planner; after the merge LICENCE-A and LICENCE-B should each get a `media_assemble` job.
- **Respect:** a new media stage must record `progress`, or the loop guard ends it after two rounds.
- **Pending:** the private uploads of LICENCE-A and LICENCE-B, then the owner's approval.
- **Issues:** none.
