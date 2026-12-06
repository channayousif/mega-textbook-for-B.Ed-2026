---
id: lead-efmp-408-u04-true-merge
title: record the efmp-408 Unit 4 merge as a real merge
stage: misc
date: 2026-12-07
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
 - (merge commit only; no content change beyond origin/main)
tests:
 - npm run check:content (all content gates pass)
---

## Prompt

check

## Response snapshot

efmp-408-u04-author went red again at 2026-12-06T19:02Z ("could not join a batch after 5 merge
fixes"). Cause: the 12-06 lead resolution commit 699ffd44b had a single parent, so git did not
know main was merged and every batch re-conflicted on specs/content/efmp-408/tasks.md and
glossary.json. Redid it as a two-parent merge of origin/main, keeping the branch's resolved
versions of those two files (main has not changed them since 12-06). Only those two files differ
from main outside the Unit 4 additions. Content gates pass. Also fixed 10 board history entries
the lead wrote on 12-04 as objects instead of strings, which crashed BOARD.md rendering and the
intel step.

## Outcome

- Impact: the job can join the next batch without a conflict.
- Tests: check:content passes.
- Files: merge commit and this PHR.
- Next prompts: none.
- Reflection: when resolving by hand, commit with MERGE_HEAD present (git merge --no-commit, then
  resolve, then commit) and check `git log -1 --format=%P` shows two parents.

## Handoff (for CEO and agents)

- Shipped: true merge on crew/efmp-408-u04-author; job set back to ready.
- Decisions: board history entries are always "<ISO> text" strings.
- Pending: G3 review and Urdu translation of Unit 4 wait for a non-LongCat worker.
- Issues affected: none.
