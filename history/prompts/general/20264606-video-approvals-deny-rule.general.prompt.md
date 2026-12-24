---
id: 20264606
title: Remove the unmatched deny rule for video approvals
stage: general
date: 2026-12-24
surface: agent
model: claude-opus-5-6
feature: 027
branch: fix/video-deny-rule
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: null
  ticket: "#1159"
  adr: history/adr/0031-video-studio-sub-project.md
  pr: null
files:
  - .claude/settings.json
tests:
  - node -e "JSON.parse(...)" on the file
---

## Prompt

Delete the Write(video-studio/episodes/**/approvals.jsonl) line in .claude/settings.json (#1159).,
Merge 1314

## Response snapshot

- The `Write(...)` deny line is removed, on the owner's direct instruction. Claude Code never matched it and printed a warning in every crew log.
- The `Edit(...)` rule for the same path stays. It covers every file-editing tool. The shell rules are unchanged.
- #1314 (the ADR-0002 search amendment) merged, on the owner's word.

## Outcome

- Impact: closes #1159 once a crew log runs without the warning.
- Tests: the file parses.
- Next: check the next crew job log for the warning.

## Handoff (for CEO and agents)

- Shipped: one line removed.
- Decisions to respect: the ADR-0031 guard is changed only by the owner.
- Pending: none.
- Issues affected: #1159, #1003.
