---
id: 20264609
title: A longer time limit for the database access tests
stage: general
date: 2026-12-24
surface: agent
model: claude-opus-5-6
feature: null
branch: fix/rls-timeout
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - vitest.rls.config.ts
tests:
  - CI `rls` job
---

## Prompt

Ci failed

## Response snapshot

- The `rls` job failed on #1320, #1324 and two crew pull requests with "timed out in 30000ms", on a different test each time, with every other test passing.
- The test database runs on the production host. During the last failure its disk did 17 times more work than ten minutes earlier, and several healthy tests took about 25 seconds.
- The limit is now 90 seconds for tests and their set-up. No assertion changed.

## Outcome

- Impact: a busy server no longer turns a good pull request red.
- Tests: the CI `rls` job on this pull request.
- Next: if a test ever needs more than 90 seconds, treat it as a real stall and look for a database lock.

## Handoff (for CEO and agents)

- Shipped: the longer limit.
- Decisions to respect: do not add automatic retries to this suite; a retry could hide a real access fault.
- Pending: crew PRs #1278 and #1285 are red for the same reason. Update them from main once this is merged.
- Issues affected: none.
