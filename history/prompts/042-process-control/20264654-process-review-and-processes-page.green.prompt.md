---
id: 20264654
title: Review of all scheduled work, and the Processes page
stage: green
date: 2026-12-31
surface: agent
model: claude-opus-5-6
feature: 042-process-control
branch: feat/042-processes-page
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/042-process-control/spec.md
  ticket: null
  adr: null
  pr: 1432
files:
  - ops/processes.json
  - scripts/crew/processes.mjs
  - scripts/crew/decisions-sync.mjs
  - supabase/migrations/0066_process_status.sql
  - src/lib/processes.ts
  - src/lib/dashboardNav.ts
  - src/pages/app/admin/processes.tsx
  - src/pages/app/admin/index.tsx
  - ops/crew/README.md
  - ops/OWNER-PROMPTS.md
tests:
  - tests/crew/processes.test.mjs
  - tests/unit/processes-page.test.mjs
  - tests/rls/process-status.test.mjs
  - tests/e2e/admin-and-dashboard-a11y.spec.ts
---

## Prompt

"review my repo, I believe my processes are not efficient and not properly integrated, there are scheduled items like social media posts, shorts, videos, career posts, analytics, gsc etc. i have to initiate most of them, those workflows heavily depend on me , processes cannot keep track, most are invisible. I have a dashboard, some of the processes are wired with it and other are not."

Answers to the questions: "One weekly approval", "Both, 09:00", "Yes, guide me", "One page showing everything". The owner then approved the plan.

## Response snapshot

The review found that most jobs run by themselves; seeing them, being told the truth about them and approving them was the problem.
Step 1 of five is built: one page with every scheduled job, its last and next run, and what failed or waits.

## Outcome

- Migration 0066 was applied to the live database on 2026-12-31, as the approved plan says. It only adds a table and a function.
- First real run: blocked Shorts, two failed video jobs, late Shorts analytics, a missing search-data key and a LinkedIn sign-in that ends on 17 January 2027.
- The nightly clean-up of test accounts had skipped itself on every run ("no service-role credentials"). CI runs the same clean-up with its own key, so
  no test accounts had piled up. Not repaired here.
- Three crontab lines were on no list. They are private and now stand in the host file.

## Handoff (for CEO and agents)

- **Shipped:** the Processes page (FR-01 to FR-05).
- **Respect:** a new scheduled job needs a line in `ops/processes.json`, or in `~/.crew/mega-book/processes-private.json` when it is private.
- **Pending, owner:** look at the page and say what is missing; a new LinkedIn sign-in before 17 January; the search-data key.
- **Pending, session:** steps 2 to 5 (`specs/042-process-control/tasks.md`).
- **Issues:** none.
