---
id: 20264651
title: Review of PR 1400 and its follow-ups (PHR renumber, row-keyed marks, shared answer, contract note, browser test)
stage: green
date: 2026-12-30
surface: agent
model: claude-sonnet-5-6
feature: 024-licence-topic-design
branch: feat/licence-crq-workspace
user: M Yousif Channa
command: renumber the record, add the contract note, fix minor, and push
labels: [board-direct, licence]
links:
  spec: specs/024-licence-topic-design/spec.md
  ticket: null
  adr: null
  pr: https://github.com/channayousif/mega-textbook-for-B.Ed-2026/pull/1400
files:
  - src/lib/crqRubric.ts
  - src/components/CrqWorkspace.tsx
  - specs/024-licence-topic-design/contracts/licence-page.md
  - tests/unit/crq-rubric.test.mjs
  - tests/e2e/licence-crq-workspace.spec.ts
  - history/prompts/024-licence-topic-design/20264650-licence-crq-workspace.green.prompt.md
tests:
  - vitest tests/unit/crq-rubric.test.mjs (9 passed)
  - npx tsc --noEmit (no error in the CRQ files)
  - npm run check:no-em-dash (passed)
  - tests/e2e/licence-crq-workspace.spec.ts (not run locally; left to CI)
---

## Prompt

Earlier prompt (same session):

PR 1400 for the CRQ workspace passed all its automatic checks, including the browser tests. It's ready for your review.

It's still a draft, so it can't be merged yet. check the work if it fits in our repo

This prompt:

renumber the record, add the contract note, fix minor, and push

## Response snapshot

The review found the PR fits the repo. The pre-change workspace code and CSS, injected into the 10
live practice pages at 390px, gave every CRQ 15 marks and every ERQ 100 with no sideways overflow.
This follow-up renumbers the PR's PHR (20264630 was already used on main) to 20264650, keys saved
marks by part and criterion text, shares the written answer between English and Urdu, adds the
workspace's page dependencies to the licence page contract, and adds a browser test.

## Outcome

- ✅ Impact: a changed rubric no longer moves old marks to another row, and switching language keeps the answer.
- 🧪 Tests: unit test, type check and em-dash gate locally; browser test left to CI.
- 📁 Files: helper, component, contract, unit test, new e2e spec, two PHRs.
- 🔁 Next prompts: mark the PR ready and get the reviewer account's approval.
- 🧠 Reflection: nothing had shipped, so the storage format changed without a migration.

## Handoff (for CEO and agents)

- Shipped / changed: pushed to the draft PR 1400; nothing merged or deployed.
- Checked (local / CI / live, or "not checked"): local: unit test, type check, em-dash gate. CI: not checked at the time of writing. Live: not deployed.
- Decisions the team must respect: the licence page contract now lists what the workspace reads; marks stay per language because criterion text differs.
- Pending / next owner: owner marks the PR ready and decides on merge; reviewer account approval.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the original PHR reused an ID already on main.
- Graders run and results (PASS/FAIL): vitest crq-rubric PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): none.
