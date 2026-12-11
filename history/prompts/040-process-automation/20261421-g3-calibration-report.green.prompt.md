---
id: 20261421
title: Agent-human G3 calibration report
stage: green
date: 2026-12-11
surface: agent
model: claude-opus-5-5
feature: 040-process-automation
branch: feature/040-calibration
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/040-process-automation/spec.md
  ticket: "#1101"
  adr: null
  pr: null
files:
  - scripts/review-calibration.mjs
  - tests/crew/review-calibration.test.mjs
  - specs/040-process-automation/calibration-2026-12-11.md
  - specs/040-process-automation/tasks.md
tests:
  - node --test tests/crew/*.test.mjs (321 pass, 4 new)
---

## Prompt

approved, merge on green. Move on..

## Response snapshot

T015, after T018 (#1138). New `scripts/review-calibration.mjs` compares agent G3 reports with the
owner's CMY desk records. It reads review records only and changes nothing.

**How reports are paired.** An agent report and a desk record are paired only when both reviewed the
same version of the unit: the sha256 of every docs/ or licence/ file of that unit in their input
manifests is identical. When several desk records exist for one version, the latest is the owner's
verdict.
- Desk records carry batch export times (11 distinct `completed_at` values for 344 records), so the
  file name breaks ties.
- A weaker "next owner decision on the unit" view is reported separately and labelled.

**Results** (268 agent reports; 344 desk records on 119 units):
- 96 same-version pairs, and 98% agree on pass versus not pass.
- 2 false passes, EFMP-406 Units 1 and 5. An agent (`agent:g3-reviewer`) passed both, and the owner
  chose revise and escalate.
- 0 false alarms.
- Agents escalated 69% of the time, codex every time.

**What this evidence can and cannot show.** 188 of 189 paired desk records carry the agent report's
findings word for word, and both false-pass desk records mark every criterion as pass. So:
- the desk records the owner's verdict over the agent's report, which means the owner was not blind
  to the agent's verdict;
- the owner's reasons are in the desk ledger rows the records cite, not in the files.

The report says this first. It presents agreement as an upper bound and compares no findings. Two
things follow: activation under ADR-0019 is ruled out on this evidence because of the false passes,
and the next real evidence must be blind (T016's comparator set).

## Outcome

- ✅ Impact: the owner has a measured, honest baseline for agent G3 reviewers, with the two false passes named file by file.
- 🧪 Tests: 321 crew tests pass (4 new: version pairing, latest owner record, the independence measure, the rule-of-three bound, real records).
- 📁 Files: the script, its test, the dated report, tasks.md.
- 🔁 Next prompts: T016, the blind comparator set and the behaviour fixture test.
- 🧠 Reflection: the first draft read the 98% as agreement. Checking the two false passes showed the desk copies the agent's findings, which changes what the number means.

## Handoff (for CEO and agents)

- Shipped: `scripts/review-calibration.mjs` and `specs/040-process-automation/calibration-2026-12-11.md`.
- Decisions to respect: do not cite the agreement figure as blind evidence. ADR-0019 activation stays the owner's ADR decision.
- Pending:
  - The owner approves this PR.
  - The owner may want to look at the EFMP-406 Units 1 and 5 desk ledger rows, which hold the reasons for the two false passes.
- Issues: closes #1101.
