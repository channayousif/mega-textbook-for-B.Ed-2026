---
id: 20261463
title: Comment on each scene on the Decisions page
stage: general
date: 2026-12-21
surface: agent
model: claude-sonnet-5-5
feature: 035
branch: feat/scene-comments
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/owner-queue.mjs
  - src/lib/ownerDecisions.ts
  - src/pages/app/admin/decisions.tsx
  - tests/crew/owner-decisions.test.mjs
  - tests/unit/ownerDecisions.test.mjs
tests:
  - node --test tests/crew/*.test.mjs
  - vitest tests/unit/ownerDecisions.test.mjs
---

## Prompt

on decisions page, I want comment on each scene for modification. currently it has only on holistic comment.
it will be convenient to provide specific feedback for correcting script and other errors.

## Response snapshot

Planned in plan mode; the owner chose teaser scripts and private Shorts. Teaser script and private Short cards
now list their scenes with a comment box under each. A rejection stores the comments in the existing
`owner_decisions.payload` (no migration) and the crew appends them to the note of `crew reject`, so the script
rewrite gets them shot by shot. A scene comment alone is enough to reject; approve and publish are not offered
while comments are typed, so none is dropped silently.

## Outcome

- ✅ Impact: feedback can point at one scene, for script errors and for faults seen in a finished Short.
- 🧪 Tests: crew suite 357 passed; page library 11 passed; typecheck clean for the changed files.
- 🔁 Next prompts: try it on the waiting teaser scripts after the deploy.
- 🧠 Reflection: composing the note on the crew side avoided a database migration and the 1000-character limit.

## Handoff (for CEO and agents)

- Shipped: per-scene comments on the Decisions page (scripts and private Shorts).
- Decisions to respect: comments travel in the payload as `{ scenes: [{ n, comment }] }`; the crew command stays `crew reject <key> <note>`.
- Pending: none for code. Rejecting a finished Short still holds it private; re-rendering is a separate step.
- Issues affected: none.
