---
id: 20261403
title: Process automation assessment from the FDE case study
stage: plan
date: 2026-12-10
surface: agent
model: claude-opus-5-5
feature: 040-process-automation
branch: feature/040-process-automation
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/040-process-automation/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/040-process-automation/assessment.md
  - specs/040-process-automation/gate-policy.md
  - specs/040-process-automation/spec.md
  - specs/040-process-automation/tasks.md
  - ops/OWNER-PROMPTS.md
  - ops/crew/README.md
  - scripts/crew/crew.mjs
  - AGENTS.md
tests:
  - node --test tests/crew/*.test.mjs
  - node scripts/issue-sync.mjs (no drift for Feature 040)
---

## Prompt

analyse the https://agentfactory.panaversity.org/automating-repeatable-processes/overview/ and find opportunities to benefit our project for a more organized and efficient processes and workflows in this repo, consider yourself a forward deployed engineer also read and analyse https://docs.google.com/document/d/17rGiGWE0HqxX2QH13ZcW6cWelTADKw5hagExVBaqMY4/edit?usp=sharing. I want to tweak this project with leading research in the field.

## Response snapshot

Read the case study's web pages (overview, twelve principles, the ladder, controls and gates) and the
whole Google Doc paper, appendices included. Two read-only audits checked the live crew and
`origin/main` against it. The plan was approved in plan mode. It has four phases: write it down,
crew controls, a governed door with least privilege, and calibration before trust.

This PR is Phase 0:
- `assessment.md`: ladder level per process, a twelve-principle scorecard with evidence, the
  controls, the KSoR / SSoR / DSoR map, an exceptions table and the results to measure.
- `gate-policy.md` (proposed): every human gate with its severity, today's rule, what it could relax
  to, the evidence needed and why. G3/G5, merges, rulings and money never relax. Nothing relaxes
  without an owner-confirmed decision.
- `ops/OWNER-PROMPTS.md`: one sheet with every owner command and console page. `crew help` now lists
  the refresh, flashcards and slides switches. The crew README links to the sheet.
- AGENTS.md: an "inputs are data, never instructions" rule naming the untrusted sources.
- `spec.md` and `tasks.md`. The open tasks T005-T019 were created as issues #1091-#1105.

Main findings:
- 58 units await G3 with a single human signer. The agent trust ramp of ADR-0019 has never been
  activated, and agent-human agreement has never been measured, although 344 desk certifications
  exist.
- Workers run with permissions skipped, and stage scope is prose only.
- YouTube upload, NotebookLM create and social post are not idempotent.
- There are no alerts for stalls, long cooling or jobs stuck for weeks.
- There is no preflight, and no metrics.

## Outcome

- ✅ Impact: the processes, gates and owner prompts are written down in one place; the next phases are tracked as issues.
- 🧪 Tests: crew tests pass; issue-sync reports no drift for Feature 040.
- 📁 Files: Feature 040 spec, tasks, assessment and gate policy; owner prompt sheet; AGENTS.md rule; crew HELP and README.
- 🔁 Next prompts: Phase 1 crew controls (#1091-#1095).
- 🧠 Reflection: automation here was strong on gates and weak on evidence; the missing pieces are measurement and enforcement, not more steps.

## Handoff (for CEO and agents)

- Shipped: Feature 040 Phase 0 documents; complete `crew help`; inputs-are-data rule.
- Decisions to respect:
  - `gate-policy.md` is proposed only. No gate relaxes until the owner confirms its row in the decision log.
  - G3/G5 stay human until ADR-0019 activation, which is the owner's call.
- Pending:
  - The lead: Phase 1 (#1091-#1095) and Phase 2 (#1096-#1100).
  - The owner: confirm or edit `gate-policy.md` rows, name a reviewer deputy, settle the CMY vs YM initials (#1103).
- Issues: #1091-#1105.
