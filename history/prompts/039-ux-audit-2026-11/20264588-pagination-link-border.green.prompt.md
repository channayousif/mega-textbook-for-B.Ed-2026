---
id: 20264588
title: Pagination link border on the control-border token
stage: green
date: 2026-12-23
surface: agent
model: claude-code
feature: 039
branch: claude/gifted-bohr-zs5ab2
user: board
command: direct prompt
labels: [board-direct, accessibility]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: null
  adr: null
  pr: "#1295"
files:
  - src/css/custom.css
tests:
  - contrast computed against the page grounds (paper #f8f5ef 3.39:1, dark #0e2a2e 4.47:1)
---

## Prompt

sweep the pagination link borders too

## Response snapshot

Follow-up to 20264587 on the same PR. The doc pager's "previous" link card outlined itself with
Infima's emphasis-300 (#dadde1, about 1.25:1 on paper). Pointed `.pagination-nav__link`
border-color at `--control-border` (light #74898c, dark #82a2a4). The "next" link is already a
filled primary button (src/css/tokens.css) and keeps its own border; hover still turns the
border primary.

## Outcome

- ✅ Impact: the previous-page link card now has a 3:1 boundary in both themes.
- 🧪 Tests: contrast computed; no build run in session; CI on PR 1295.
- 📁 Files: src/css/custom.css (one line).
- 🔁 Next prompts: none.
- 🧠 Reflection: the push restarts PR 1295's CI queue; batching the sweep before review would have saved a cycle.

## Handoff (for CEO and agents)

- Shipped / changed: `.pagination-nav__link` border uses `--control-border`.
- Decisions the team must respect: interactive outlined surfaces (inputs, link cards) take `--control-border`; decorative outlines keep emphasis-300.
- Pending / next owner: PR 1295 CI and merge (Claude merges once green, per owner).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Graders run and results (PASS/FAIL): contrast script PASS.
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): none.
