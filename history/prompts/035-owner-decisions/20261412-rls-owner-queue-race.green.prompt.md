---
id: 20261412
title: Owner-decisions RLS test survives the live crew's queue push
stage: green
date: 2026-12-11
surface: agent
model: claude-opus-5-5
feature: 035-owner-decisions
branch: fix/rls-owner-queue-race
user: owner
command: none
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - tests/rls/owner-decisions.test.mjs
tests:
  - node --check; the rls job in CI runs it against the shared Supabase
---

## Prompt

yes, fix the test and start phase 2

## Response snapshot

On 2026-12-10, `tests/rls/owner-decisions.test.mjs` failed on #1107 with "this item is no longer
waiting on you". The test pushes a fake item into the shared, live `owner_queue`.
`decisions-fast.sh` replaced that queue within the same minute, every 3 minutes, and dropped the
item before the test recorded its decision. It was a race with the live crew, not a defect.

The test now re-pushes its item, keeping whatever the crew last pushed, before each step that
needs it. Each successful `record_owner_decision` goes through a helper that retries up to three
times, but only on that exact refusal. The final "replace without the item" step uses the current
queue instead of the snapshot taken at the start, so it no longer puts back a stale crew queue.
Every assertion is unchanged.

## Outcome

- ✅ Impact: PRs stop going red at random when their RLS run overlaps a crew queue push.
- 🧪 Tests: syntax checked locally; the shared-database run is CI's rls job (running it locally races CI on shared rows).
- 📁 Files: one test file.
- 🔁 Next prompts: Phase 2 of Feature 040 (#1096).
- 🧠 Reflection: any RLS test that writes a table the live crew also replaces needs the same re-push.

## Handoff (for CEO and agents)

- Shipped: race-proof owner-decisions RLS test.
- Decisions to respect: the retry is only for "no longer waiting on you"; every refusal the test asserts still has to fail.
- Pending: the owner approves this PR.
- Issues: none.
