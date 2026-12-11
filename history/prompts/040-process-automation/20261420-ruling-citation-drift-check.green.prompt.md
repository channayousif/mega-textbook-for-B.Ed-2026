---
id: 20261420
title: Ruling-citation drift check for skills and prompts
stage: green
date: 2026-12-11
surface: agent
model: claude-opus-5-5
feature: 040-process-automation
branch: feature/040-ruling-drift
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/040-process-automation/spec.md
  ticket: "#1104"
  adr: null
  pr: null
files:
  - scripts/check-ruling-citations.mjs
  - tests/crew/ruling-citations.test.mjs
  - .claude/skills/weekly-maintenance/references/survey-checklist.md
tests:
  - node --test tests/crew/*.test.mjs (320 pass, 3 new)
  - node scripts/check-ruling-citations.mjs (70 files, 90 rulings, 4 findings)
---

## Prompt

approved, merge on green. Move on..

## Response snapshot

#1137 is set to merge on green. T018 follows.

New `scripts/check-ruling-citations.mjs` reads `specs/decisions/log.md` as a graph of which ruling
amends, supersedes or reverses which. It then scans the files that restate rulings for agents and the
owner: AGENTS.md, CLAUDE.md, the skills, the agents, `ops/OWNER-PROMPTS.md`, the crew README, the
studio prompts and the recipes README. It reports three kinds of finding:
- `unknown`: a cited code that is not in the log;
- `pending`: a cited ruling still pending owner review;
- `amended`: a cited ruling that a later confirmed ruling changed, where the file does not also cite
  the newer one.

Two parsing rules came from checking the first run against the log:
- "amended by" counts only on an entry's own Status line. In other places it describes another
  document: D-2026-0016's "the contract as amended by D-2026-0012" first produced a false link.
- The amending ruling must be the newer code, because D-codes run in date order.

A list of fixed stale phrases was considered and dropped. "A Short over 30 s fails QG1" in the
media-studio skill looked like drift from D-2026-0107, but it correctly describes the older teaser@2
recipe. Only the citation graph is reliable.

The first live run finds 4 `amended` leads, all in media skills:
- generate-figures cites D-2026-0085, which D-2026-0094 amends;
- media-studio cites D-2026-0100, which D-2026-0101 amends;
- studio-teaser cites D-2026-0082 and D-2026-0083, which later rulings amend, up to D-2026-0104.

These skills are not edited here. The weekly maintenance survey checklist now runs the check, and a
worker turns each lead into a task after reading the text against the newer ruling. The check stays
out of `scripts/lib/gates.mjs`, and a test asserts that, so no G2 evidence can go stale through it.

## Outcome

- ✅ Impact: copies of owner rulings that later rulings changed are now found every week instead of by chance.
- 🧪 Tests: 320 crew tests pass (3 new, including one on the real log).
- 📁 Files: the check, its test, the maintenance survey checklist. The T018 tick moves to a follow-up PR, because adjacent ticks in other open PRs would conflict.
- 🔁 Next prompts: T015-T016 calibration of agent G3 verdicts against the CMY desk certifications.
- 🧠 Reflection: a citation graph is precise; prose matching is not. The one tempting phrase rule would have raised a false alarm on its first run.

## Handoff (for CEO and agents)

- Shipped: `scripts/check-ruling-citations.mjs` and the survey checklist line.
- Decisions to respect: keep it out of content gates and CI; it is advisory. A ruling's "amended by" belongs on its Status line so the graph sees it.
- Pending: the owner approves this PR. The next maintenance survey triages the 4 leads.
- Issues: closes #1104.
