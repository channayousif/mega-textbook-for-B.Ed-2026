---
id: 20264607
title: Decisions sync leaves CI test rows alone
stage: general
date: 2026-12-24
surface: agent
model: claude-opus-5-6
feature: 035
branch: fix/sync-test-rows
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: null
  ticket: "#1159"
  adr: null
  pr: null
files:
  - scripts/crew/decisions-sync.mjs
  - tests/crew/owner-decisions.test.mjs
  - video-studio/.claude/settings.json
tests:
  - node --test tests/crew/*.test.mjs (all pass)
---

## Prompt

Approved, merge on green, us, yes

(Answers to four questions: approve #1315 and #1316; merge #1315 on green; remove the matching line in the video-studio settings; make the sync change as its own PR.)

## Response snapshot

- The live decisions sync runs every three minutes against the database CI tests use. On 2026-12-24 it marked a test's decision before the test did, and an unrelated PR failed. It now skips decisions whose key starts with a test course code (`zzrls-`, `zze2e-`).
- The unmatched `Write(...)` deny line is removed from the video-studio settings too. The `Edit(...)` rule stays.

## Outcome

- Impact: one cause of random failures in the access tests is gone.
- Tests: listed above.
- Next: none.

## Handoff (for CEO and agents)

- Shipped: the two changes above.
- Decisions to respect: test rows in shared tables use a course code starting with `zzrls-` or `zze2e-`.
- Pending: `replace_owner_queue` still replaces the whole list, so a sync in the same second can remove a test's queue item. That is much rarer.
- Issues affected: #1159.
