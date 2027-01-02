---
id: 20264674
title: A daily look at red jobs and blocked Shorts
stage: green
date: 2027-01-01
surface: agent
model: claude-opus-5-6
feature: 042-process-control
branch: feat/042-daily-look
user: owner
command: /plan
labels: [board-direct]
links:
  spec: specs/042-process-control/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/triage.mjs
  - scripts/crew/crew.mjs
  - scripts/crew/envelope.mjs
  - scripts/crew/workers.mjs
  - scripts/crew/maintjobs.mjs
  - scripts/crew/brief.mjs
  - ops/processes.json
  - ops/crew/README.md
  - specs/042-process-control/tasks.md
tests:
  - tests/crew/triage.test.mjs
  - tests/crew/envelope.test.mjs
---

## Prompt

"/plan show me current plan progress"

(Then, in answer to questions: "Finish Feature 042"; "Everything now"; "Two a day"; "Open a fix PR (Recommended)"; and the approval of the plan. This is the second part of task T006.)

## Response snapshot

Once a day, from 10:00 PKT, one worker looks at one stopped item: the oldest red job or blocked Short that no owner ruling holds. It fixes the cause in a pull request,
has the job retried once, or puts one question on the Decisions page.

## Outcome

- `scripts/crew/triage.mjs` chooses the item, writes the brief with logs fenced as evidence, reads the single `CREW-TRIAGE:` result and carries it out.
- The limits are enforced in code: no gate list, approval, merging, publishing or pacing code, no content, no review evidence. In the Shorts ledger it may lift only that item's
  block and add to its history, because that file also holds the owner's approvals and extra takes.
- A test caught one fault before merge: the crew counts red jobs as active, so a look that gave up would have stopped all later looks.

## Handoff (for CEO and agents)

- **Shipped:** in a pull request.
- **Checked:** the full crew test suite, and a read-only trial of the choice on the live board. **Not checked:** a real look from the heartbeat; that comes after the merge.
- **Respect:** a fix that touches `scripts/` still waits for the owner's word to merge. The same item is not looked at again for seven days unless the owner answers a question about it.
- **Pending:** read the first real result.
- **Issues:** none.
