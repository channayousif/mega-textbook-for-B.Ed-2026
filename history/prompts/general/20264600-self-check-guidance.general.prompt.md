---
id: 20264600
title: Self-check writing and guidance separated, cluster 8 part 1
stage: general
date: 2026-12-24
surface: agent
model: claude-opus-5-6
feature: 039
branch: feat/self-check-contact
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: "#1000"
  adr: null
  pr: null
files:
  - src/lib/selfCheckGuide.ts
  - src/components/ReadingTools.tsx
  - src/rehype/topic-enhance.mjs
  - src/css/custom.css
  - tests/unit/selfCheckGuide.test.mjs
  - tests/e2e/self-check.spec.ts
tests:
  - vitest selfCheckGuide (3 pass)
  - e2e self-check (CI)
---

## Prompt

Next

(Continuing "Organize into clusters and start solving."; the clusters are listed in PHR 20264597.)

## Response snapshot

- Each "Check your understanding" question has two separate controls: a pencil, "Write your answer", and a bulb, "See guidance".
- Guidance says how to approach that kind of question, by its Bloom's tag, and links back to the explanation. It holds no answer.
- One line explains the Bloom's tags, and a signpost links the questions, the checklist and the summative task.
- Built at page level for all 531 topics in both languages; no content file changed.

## Outcome

- Impact: closes #1000.
- Tests: listed above.
- Next: #1008, the contact form.

## Handoff (for CEO and agents)

- Shipped: #1000.
- Decisions to respect: guidance text is generic per level; never put a question's answer there.
- Pending: Urdu review of `src/lib/selfCheckGuide.ts` and the two strings in `src/rehype/topic-enhance.mjs`.
- Issues affected: #1000.
