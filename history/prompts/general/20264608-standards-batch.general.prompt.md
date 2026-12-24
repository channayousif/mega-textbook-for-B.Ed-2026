---
id: 20264608
title: The standards batch (style guide v4.7, constitution 5.1.0, four checks)
stage: general
date: 2026-12-24
surface: agent
model: claude-opus-5-6
feature: 034
branch: docs/standards-batch
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/034-backlog-tracking/tasks.md
  ticket: "#821, #828, #831, #839, #858, #1204"
  adr: history/adr/0027-unit-scoped-evidence-binding.md
  pr: null
files:
  - specs/content/style-guide.md
  - .specify/memory/constitution.md
  - history/adr/0027-unit-scoped-evidence-binding.md
  - .claude/skills/review-unit/references/g5.md
  - specs/content/terminology.csv
  - specs/content/geng-300/content-spec.md
  - scripts/lib/review-evidence.mjs
  - scripts/lib/unit-depth.mjs
  - scripts/check-concept-graph.mjs
  - scripts/check-no-answer-keys.mjs
  - specs/decisions/log.md
  - specs/content/*/reviews/unit-NN/G2/ (refreshed evidence)
tests:
  - tests/review/evidence.test.mjs
  - tests/unit/concept-graph-gate.test.mjs
  - tests/unit/depth-gate.test.mjs
  - tests/unit/no-answer-keys.test.mjs
---

## Prompt

Ok

(In answer to: "Next is the standards batch, one pull request. Shall I start?" The owner then chose "Yes, add it" for the ADR-0027 text, "Yes, both" for the two constitution texts and "Yes, correct all 23" for the checklist entries.)

## Response snapshot

- The everyday Urdu rules are in the constitution, the style guide, the Urdu review checklist and the skills. The three GQUR-300 terms are in the word list.
- Four checks are stricter: a human sign-off that cites a report must cite a passing one (#821); prerequisites may cross units and courses, without loops (#828); a spec's checklist and topic list must agree (#831); Study Studio text is scanned for answer keys (#1204).
- A licence-track change no longer voids B.Ed review evidence (#858).
- The "23 mismatches" told to the owner was a counting error in a trial script. The real check found one, GENG-300 U1-04, and only that entry changed.

## Outcome

- Impact: closes #821, #828, #831, #839, #858 and #1204.
- Tests: listed above, plus every content gate.
- Next: the figure fixes (#811, #859) and content edits (#844, #847, #849), then one fresh English review for each unsigned unit.

## Handoff (for CEO and agents)

- Shipped: style guide v4.7, constitution 5.1.0, amended ADR-0027, four gate changes, one evidence refresh.
- Decisions to respect: D-2026-0118, D-2026-0119, D-2026-0120. Do not change the style guide, the constitution, `contracts/` or a gate script again without a new batch.
- Pending: five English reviews stopped on 2026-12-24 are queued again after the content edits. A branch opened before this merge must refresh its G2 evidence (`node scripts/prepare-gate-evidence.mjs --refresh-stale`).
- Issues affected: the six above.
