---
id: 20261422
title: G3 comparator set with draft labels and the behaviour fixture test
stage: green
date: 2026-12-11
surface: agent
model: claude-opus-5-5
feature: 040-process-automation
branch: feature/040-comparator
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/040-process-automation/spec.md
  ticket: "#1102"
  adr: null
  pr: null
files:
  - scripts/review-comparator.mjs
  - tests/review/comparator/labels.json
  - tests/review/comparator/items/c02.md ... c10.md
  - tests/review/comparator.test.mjs
tests:
  - node --test tests/review/*.test.mjs (47 pass, 5 new)
  - node --test tests/crew/*.test.mjs (317 pass)
---

## Prompt

approved, merge on green. Move on..

## Response snapshot

T016, the blind evidence that T015's calibration showed is missing. T015 found that the owner's desk
records were written over the agent reports, so they cannot serve as blind evidence.

- **Items.** Ten short items under `tests/review/comparator/`:
  - c01 is the Feature 014 behaviour fixture (`tests/review/behavior-fixture/en.md`, wrong answer key);
  - c02-c08 each plant one G3 defect: a misrepresented source, a reference not in the sources list, an
    outcome with a heading but no teaching, postgraduate jargon for an HSC reader, an activity
    infeasible in its stated rural context, meaningless alternative text with "click here", and an
    answer leaked outside the bounded section;
  - c09-c10 are clean controls, one of them a disclosed illustrative classroom case.
- **Labels.** They sit apart, in `labels.json`, with the expected verdict, the defect and the
  keywords that show it was named. Each is a draft (`confirmed_by: null`) until the owner confirms it.
- **Scorer** (`scripts/review-comparator.mjs`):
  - `prepare <dir>` copies the items and a brief, never the labels, into an empty folder outside the
    repository, so a reviewer under test cannot read the answers;
  - `score <results.json>` reports false passes, false alarms, defects named, escalations and the
    rule-of-three bound;
  - it says plainly that draft labels make the run practice, not ADR-0019 evidence.
- **Tests** (in `test:review`, so CI runs them). They check that:
  - both behaviour fixtures keep their planted defects (en: key A instead of B; ur: "always" for "does
    not always", and the carried-over key);
  - every G3 criterion has a seeded item and there are two controls;
  - each label's keywords match its own defect statement;
  - no item names its own defect;
  - `prepare` never copies labels and refuses a folder inside the repository;
  - the scorer works on ideal, all-pass, all-escalate and partial reviewers.

tasks.md is left alone here. #1137 and #1139 tick adjacent lines, so T016 and T018 are ticked in one
follow-up PR after the Phase 3 PRs merge, which keeps approvals from being dismissed by conflicts.

## Outcome

- ✅ Impact: there is now a blind, repeatable test for agent G3 reviewers, and the behaviour fixture is guarded.
- 🧪 Tests: review suite 47 pass (5 new); crew suite 317 pass.
- 📁 Files: the scorer, the labels, nine new items, the test.
- 🔁 Next prompts: the owner confirms or edits the ten labels; then one reviewer run per agent through `prepare` and `score`; the follow-up tick PR for T016 and T018.
- 🧠 Reflection: ten items can reveal a bad reviewer but cannot prove a good one. With zero false passes in 8 seeded items the bound is still about 38%, so ADR-0019 would need a much larger owner-labelled set.

## Handoff (for CEO and agents)

- Shipped: the comparator items, the draft labels, `scripts/review-comparator.mjs` and its tests.
- Decisions to respect:
  - Never give `labels.json` to a reviewer under test.
  - Never correct the behaviour fixture's planted defects.
  - Labels become evidence only when the owner fills `confirmed_by`.
- Pending: the owner approves this PR and reviews the labels. T016's tick lands in the follow-up PR.
- Issues: closes #1102.
