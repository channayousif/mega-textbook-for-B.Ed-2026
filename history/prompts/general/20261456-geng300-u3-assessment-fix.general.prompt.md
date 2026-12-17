---
id: 20261456
title: GENG-300 Unit 3 assessment fixes
stage: general
date: 2026-12-17
surface: agent
model: claude-sonnet-5-5
feature: none
branch: fix/geng-300-u03-assessment
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/content/geng-300/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
  - docs/semester-1/geng-300/unit-03/unit-assessment.mdx
  - specs/content/geng-300/tasks.md
  - specs/content/geng-300/reviews/unit-03/G2/
tests:
  - npm run check:content
---

## Prompt

fix the GENG-300 Unit 3 assessment errors

## Response snapshot

Fixed the two defects from the G3 cycle 2 review: RRQ 1's scheme now totals the stated 6 marks (one per C named
with an example), and RRQ 7's model answer now answers its own question ("his classroom") in place of ERQ 3's
sentence. Regenerated the Unit 3 G2 gate evidence and repointed the tracker row.

## Outcome

- ✅ Impact: two answer-key errors removed.
- 🧪 Tests: see front matter.
- 📁 Files: assessment, tracker row, G2 evidence.
- 🔁 Next prompts: owner decides whether to authorise a further G3 review of Unit 3.
- 🧠 Reflection: a content edit re-opens G2, so the evidence is regenerated in the same PR.

## Handoff (for CEO and agents)

- Shipped: GENG-300 Unit 3 assessment fix. No gate was marked beyond the automatic G2 row.
- Pending, owner: a further G3 review of Unit 3 needs authorisation (ADR-0019 cycle limit). The advisory fig-U3-6 cross-reference in topic-02.mdx was not changed.
- Issues affected: none.
