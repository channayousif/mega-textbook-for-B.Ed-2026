---
id: crew-social-2026-12-22-roundup
title: Social roundup 2026-12-22 feature post copied and card rendered
stage: misc
date: 2026-12-22
surface: agent
model: deepseek-v4.1-flash-free
feature: none
branch: crew/social-2026-12-22-roundup
user: crew
command: social-updates
labels: [opencode]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/social/updates.json
  - history/prompts/general/crew-social-2026-12-22-roundup.misc.prompt.md
tests:
  - "node scripts/social/updates.mjs check 2026-12-22-feature: pass"
  - "npm run check:content: no new findings against origin/main"
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Collect made one feature draft (2026-12-22-feature, three highlights: PR #1259, #1257, #1256) and no content draft. Read each PR and wrote the English and Urdu caption and card lines with `updates.mjs copy` for all three: item-level feedback on Study Studio items (admin decisions), a comment box on each Short or teaser scene, and the new faster Pagefind site search. `check` passed, the card was rendered and read (nothing clipped, Urdu right to left, address visible), and the post stopped at the rendered card for the owner's approval.

## Outcome

- ✅ Impact: today's feature roundup card is ready for the owner to approve with `crew post 2026-12-22-feature`.
- 🧪 Tests: draft check passes; `npm run check:content` shows no finding that origin/main does not also report.
- 📁 Files: ledger snapshot and this PHR.
- 🔁 Next prompts: owner approves or rejects the rendered feature card; after approval, publish.
- 🧠 Reflection: `copy <id> <n>` takes the highlight index, not the PR number listed in the brief's example.

## Handoff (for CEO and agents)

- Shipped / changed: 2026-12-22-feature drafted with EN/UR copy and a rendered card (public social-cards URL), waiting for the owner.
- Decisions the team must respect: feature posts are never auto-approved.
- Pending / next owner: owner runs `crew post 2026-12-22-feature` or `crew reject-post 2026-12-22-feature <note>`.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the brief's `copy <id> <n>` example looks like a PR number but the CLI expects the 1-based highlight index.
- Graders run and results (PASS/FAIL): social draft check PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): accept a PR number or document the highlight index in the brief.
