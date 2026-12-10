---
id: crew-social-2026-12-10-roundup
title: Social roundup 2026-12-10: feature draft rendered, awaiting owner
stage: misc
date: 2026-12-10
surface: agent
model: claude-sonnet-5-5
feature: 031-social-updates
branch: crew/social-2026-12-10-roundup
user: crew
command: crew job social-2026-12-10-roundup
labels: [claude, social_roundup]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/social/updates.json
tests:
  - updates.mjs check 2026-12-10-feature: pass
---

## Prompt

Make today's social roundup of deployed work: collect, write EN/UR copy for feature highlights from their PRs, check, render and inspect the card, snapshot the ledger. Never approve a feature post.

## Response snapshot

`collect` added one draft, 2026-12-10-feature, with one highlight (PR #1083, content pack decisions console). Wrote the EN and UR caption and card lines with `copy`, `check` passed, `render` produced the card. Read the JPEG: nothing clipped, Urdu right to left, textbook.com.pk visible. Snapshot written to specs/social/updates.json.

## Outcome

- Impact: one feature post waits for owner approval; nothing published.
- Tests: check pass.
- Files: specs/social/updates.json
- Next prompts: owner runs `crew post 2026-12-10-feature` or `crew reject-post`.
- Reflection: `copy` takes the highlight index (1), not the PR number.

## Handoff (for CEO and agents)

- Shipped / changed: feature draft 2026-12-10-feature rendered (card in ~/studio-media/social and the public social-cards bucket).
- Decisions the team must respect: feature posts are approved only by the owner.
- Pending / next owner: owner approves with `crew post 2026-12-10-feature`; then a publish run posts it.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: first `copy` call used the PR number as the highlight id.
- Graders run and results (PASS/FAIL): updates.mjs check PASS.
