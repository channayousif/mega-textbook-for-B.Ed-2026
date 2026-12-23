---
id: 20264590
title: Signup form lost the first click
stage: general
date: 2026-12-24
surface: agent
model: claude-opus-5-6
feature: 039
branch: feat/signup-reset
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: "#990"
  adr: null
  pr: "#1294"
files:
  - src/components/AuthFields.tsx
  - src/pages/app/signup.tsx
  - src/pages/app/reset.tsx
  - tests/e2e/auth-signup.spec.ts
tests:
  - e2e auth-signup, auth-reset (CI)
---

## Prompt

Check out now

(Status check on the owner's earlier "merge on green, all three" for #1292, #1293 and #1294.)

## Response snapshot

- `e2e` failed on #1294 on all three tries: after a bad email, the first click on "Create account" did not submit.
- Cause: the error shown when a field lost focus moved the button down between press and release, so the click missed. Reproduced on CI's build of the English page: 0 submits as built, 1 with the check on blur suppressed.
- Fix: signup and reset now check on submit only; a message clears as soon as the field is right.

## Outcome

- Impact: a person with a typing mistake no longer has to click twice.
- Tests: the existing e2e test covers it; it runs in CI.
- Next: merge #1294 when green and approved.

## Handoff (for CEO and agents)

- Shipped: the fix, on #1294.
- Decisions to respect: do not add checks on blur above a submit button unless the space for the message is reserved.
- Pending: CI and reviewer approval of the new commit; Urdu review of `src/lib/authCopy.ts`.
- Issues affected: #990.
