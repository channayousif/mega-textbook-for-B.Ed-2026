---
id: lead-efmp-408-u04-merge
title: lead merge fix for efmp-408 Unit 4 author
stage: misc
date: 2026-12-06
surface: agent
model: claude-opus-5-5
feature: efmp-408
branch: crew/efmp-408-u04-author
user: owner
command: none
labels: ["board-direct", "crew", "lead"]
links:
  spec: specs/content/efmp-408/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/efmp-408/tasks.md
 - glossary.json
 - specs/content/efmp-408/reviews/unit-0{1,2,3,5,6}/G2/20261206T1811*-gates.json
tests:
 - npm run check:content (14 of 14 pass)
---

## Prompt

check the red efmp-408 author job, also red pr

## Response snapshot

The job efmp-408-u04-author had been gate_red since 2026-11-25, after five crew merge fixes.
Sibling Unit 2, 5 and 6 jobs kept changing the shared tracker, the glossary and the G2 manifests.

With the siblings now merged, the lead merged origin/main once (1509 commits) and resolved the two conflicts:
- `tasks.md`: main's tracker plus the Unit 4 rows and the reading-time note.
- `glossary.json`: main's 595 terms plus the eight Unit 4 terms (603 in total).

The merge staled the G2 evidence for Units 1, 2, 3, 5 and 6, so it was refreshed with
`node scripts/prepare-gate-evidence.mjs --refresh-stale`, and the tracker rows were repointed.
All 14 content gates pass.

## Outcome

- Impact: Unit 4 can join the next batch.
- Tests: check:content passes.
- Files: tracker, glossary and refreshed G2 evidence.
- Next prompts: the batch PR passes CI, including the site build, and the reviewer account approves it.
- Reflection: jobs that share a tracker should be merged together, not one at a time.

## Handoff (for CEO and agents)

- Shipped: the efmp-408 Unit 4 author branch now merges cleanly with main and passes the content gates.
- Decisions to respect:
  - This was a lead resolution.
  - No G3 is claimed.
  - Unit 4 is English only, with the untranslated notice.
- Pending:
  - The batch PR and its reviewer approval.
  - G3 review and Urdu translation for Unit 4.
- Issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: a red merge loop on the shared tracker and on G2 manifests bound across units.
- Graders run and results (PASS/FAIL): check:content PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): run refresh-stale automatically after each merge fix.
