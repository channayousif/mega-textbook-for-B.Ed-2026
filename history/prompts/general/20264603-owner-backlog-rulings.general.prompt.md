---
id: 20264603
title: Owner rulings on the 47 waiting issues
stage: general
date: 2026-12-24
surface: agent
model: claude-opus-5-6
feature: 034
branch: docs/owner-rulings-1224
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/034-backlog-tracking/tasks.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/decisions/log.md
  - specs/gaps.md
  - specs/034-backlog-tracking/tasks.md
  - specs/001-content-platform/tasks.md
  - specs/027-video-studio/tasks.md
  - specs/039-ux-audit-2026-11/tasks.md
tests:
  - npm run check:content
---

## Prompt

Approved all

(The reply to a decision sheet covering all 47 open `blocked:owner` issues as decisions A to G.)

## Response snapshot

- D-2026-0118 records the seven decisions, their order and what they do not decide.
- Ten issues closed (the nine of A, and #824). Twenty-three no longer wait for the owner. Fourteen still do.

## Outcome

- Impact: the backlog is ruled on; the standards batch is the next large piece of work.
- Tests: `npm run check:content`.
- Next: the standards batch (B), the figures (C), then the fresh reviews (D).

## Handoff (for CEO and agents)

- Shipped: the record only; no content, gate or standard changed.
- Decisions to respect: D-2026-0118. Do not start the fresh G3 reviews of D before B and C have merged, or they are done twice.
- Pending: owner's yes on the search ADR amendment (#1003) and on the ADR-0027 text for #858.
- Issues affected: all 47 listed in D-2026-0118.
