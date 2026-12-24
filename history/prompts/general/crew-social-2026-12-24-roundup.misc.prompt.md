---
id: crew-social-2026-12-24-roundup
title: Social roundup 2026-12-24 feature post copied and card rendered
stage: misc
date: 2026-12-24
surface: agent
model: claude-sonnet-5-5
feature: none
branch: crew/social-2026-12-24-roundup
user: crew
command: social-updates
labels: [claude]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/social/updates.json
  - history/prompts/general/crew-social-2026-12-24-roundup.misc.prompt.md
tests:
  - node scripts/social/updates.mjs check 2026-12-24-feature (pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.
(Brief: make today's social roundup of deployed work with `updates.mjs collect`, write feature copy, check, render, stop at the card for feature posts, snapshot and commit the ledger with a PHR.)

## Response snapshot

`collect` produced one draft, `2026-12-24-feature`, with one highlight needing copy (PR #1294, bilingual signup and reset pages). Wrote the EN and Urdu caption and card lines with `copy`, `check` passed, `render` produced the card (read: nothing clipped, Urdu right to left, address visible). Snapshot written to `specs/social/updates.json`. Not approved or published.

## Outcome

- ✅ Impact: Feature post drafted and rendered, waiting for the owner.
- 🧪 Tests: `updates.mjs check` passes.
- 📁 Files: ledger snapshot and this PHR.
- 🔁 Next prompts: owner runs `crew post 2026-12-24-feature` or `crew reject-post`.
- 🧠 Reflection: `copy <id> <n>` takes the highlight number, not the PR number.

## Handoff (for CEO and agents)

- Shipped / changed: draft `2026-12-24-feature` (PR #1294) with copy and rendered card; snapshot committed.
- Decisions the team must respect: feature posts are approved only by the owner.
- Pending / next owner: owner approval via `crew post 2026-12-24-feature`.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: first `copy` call used the PR number as highlight index and was refused.
- Graders run and results (PASS/FAIL): `updates.mjs check` PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): brief could say "highlight number".
