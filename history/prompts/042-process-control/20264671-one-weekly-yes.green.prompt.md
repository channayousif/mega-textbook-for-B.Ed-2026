---
id: 20264671
title: One weekly yes for the coming week
stage: green
date: 2027-01-01
surface: agent
model: claude-opus-5-6
feature: 042-process-control
branch: feat/042-weekly-yes
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/042-process-control/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/weekly.mjs
  - scripts/crew/decisions-sync.mjs
  - scripts/crew/owner-queue.mjs
  - scripts/crew/waiting.mjs
  - scripts/crew/daily.mjs
  - scripts/crew/media.mjs
  - scripts/crew/crew.mjs
  - src/lib/ownerDecisions.ts
  - src/pages/app/admin/decisions.tsx
  - specs/decisions/log.md
  - specs/040-process-automation/gate-policy.md
  - ops/processes.json
  - ops/crew/README.md
tests:
  - tests/crew/weekly.test.mjs
  - tests/unit/ownerDecisions.test.mjs
---

## Prompt

"Yes"

(The answer to two questions: may the deploy script be changed so the site always gets the newest version that passed its checks, and shall step 3, the weekly
approval, start. The first is PHR 20264670.)

## Response snapshot

From Saturday 09:00 the Decisions page shows the plan for the coming week. The owner unticks what should not go and approves once. Each item gets its own recorded
decision, tied to the version shown; videos wait for their planned day and can be withdrawn until then.

## Outcome

- The plan is frozen when it is made. A changed item is refused at once, a new one waits for the next plan, and a struck one stays a decision of its own.
- An uploaded lecture with its comment, poll and post texts is now on the Decisions page too. Before, its yes could only be typed as a command.
- No database change: the planned time and the version the owner saw are in the decision's existing `payload`.

## Handoff (for CEO and agents)

- **Shipped:** in a pull request. D-2026-0124 and T004.
- **Checked:** crew tests, page unit tests, the real page component in Chromium with sample data (phone and desktop, accessibility, pressing the button), the new query
  and a dry run against the live list. **Not checked:** a real weekend. The first plan comes on the first Saturday 09:00 after the merge.
- **Respect:** G3, merges, rulings, crew questions, content pack gates and Facebook group posts never enter the plan (`planRole` in `weekly.mjs`).
- **Known limits:** feature posts are written on the day, so most of them still need a single yes. Another crew's item is as safe as the digest that crew sends.
- **Pending, owner:** the word to merge; then the first weekly yes.
- **Issues:** none.
