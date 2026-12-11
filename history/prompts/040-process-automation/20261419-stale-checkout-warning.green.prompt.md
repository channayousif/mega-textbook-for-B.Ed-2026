---
id: 20261419
title: Stale owner-checkout warning in crew status and crew doctor
stage: green
date: 2026-12-11
surface: agent
model: claude-opus-5-5
feature: 040-process-automation
branch: feature/040-stale-checkout
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/040-process-automation/spec.md
  ticket: "#1105"
  adr: null
  pr: null
files:
  - scripts/crew/checkout.mjs
  - scripts/crew/crew.mjs
  - scripts/crew/doctor.mjs
  - tests/crew/checkout.test.mjs
  - specs/040-process-automation/tasks.md
tests:
  - node --test tests/crew/*.test.mjs (320 pass, 3 new)
---

## Prompt

merged

## Response snapshot

After #1135 merged, Phase 3 continued with its smallest task, T019. Board-direct sessions start in the
owner's own checkout and load AGENTS.md and the skills from it. Measured live, that checkout is on
`fix/e2e-landing-specs`, 1,624 commits behind main, and 26 of those commits change AGENTS.md or the
skills.

New `scripts/crew/checkout.mjs`:
- `checkoutFacts` reads the owner checkout's branch, how many commits behind main it is, and how many
  of those commits change AGENTS.md, CLAUDE.md, skills or agents. It counts in the crew's own clone,
  which is fetched every tick, and falls back to the checkout's own origin/main.
- `checkoutLine` returns a warning only at 50 or more commits behind.

`crew status` shows the warning line, and `crew doctor` shows a warn row with the fix: commit or stash,
then switch to main and pull, or start sessions in a fresh worktree. It only reads; it never switches,
pulls or stashes anything in the owner's checkout. The path can be overridden with
`CREW_OWNER_CHECKOUT`.

## Outcome

- ✅ Impact: the owner and the crew can now see when sessions would run on old rules and skills.
- 🧪 Tests: 320 crew tests pass (3 new, including one on a real temporary git checkout, checking that HEAD and the branch are unchanged).
- 📁 Files: checkout.mjs, crew.mjs (status line), doctor.mjs (warn row), test, tasks.md.
- 🔁 Next prompts: T018 ruling-citation drift check; T015-T016 calibration.
- 🧠 Reflection: the fix is the owner's to run, because the checkout may hold their uncommitted work; the crew only reports.

## Handoff (for CEO and agents)

- Shipped: the stale-checkout warning in `crew status` and `crew doctor`.
- Decisions to respect: never switch, pull or stash the owner's checkout automatically.
- Pending: the owner approves this PR; the owner decides when to move the checkout to main.
- Issues: closes #1105.
