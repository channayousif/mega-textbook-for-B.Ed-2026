---
id: 20261446
title: Merge PR 1210 once its checks pass
stage: general
date: 2026-12-13
surface: agent
model: not recorded
feature: none
branch: fix/licence-objectives-and-answer-keys
user: owner (Yousif) via Claude Duet
command: none
labels: [board-direct, claude-duet]
links:
  spec: null
  ticket: null
  adr: null
  pr: https://github.com/channayousif/mega-textbook-for-B.Ed-2026/pull/1210
files:
  - history/prompts/general/20261446-merge-pr-1210-on-green.general.prompt.md
  - history/prompts/general/20261445-licence-objectives-and-public-answers.general.prompt.md
tests:
  - none run for this prompt (the PR's own CI decides the merge)
---

## Prompt

Approved, merge on green

(Context: the owner's answer to "Should I merge #1210 once its checks pass?", for the PR recorded
in PHR 20261445. The owner then added a standing instruction: "When you work on any connected
GitHub repo, always follow the instructions in Claude.MD and agents.md".)

## Response snapshot

Re-read `CLAUDE.md` and `AGENTS.md` and checked PR #1210 against them. Added this PHR (the merge
touches production, so it needs its own record in the same PR) and filled the PR link in PHR
20261445. The merge waits until every CI check on the final head is green: no `--admin`, no
bypass, no merge while any check is red or pending. After the merge, main auto-deploys; the
deploy and both fixes are then checked on the live site.

## Outcome

- ✅ Impact: owner approval recorded; merge is gated on green CI as the rulebook requires.
- 🧪 Tests: none for this prompt; the PR's CI (build, rls, e2e, figure-geometry) gates the merge.
- 📁 Files: this PHR, and the PR link in PHR 20261445.
- 🔁 Next prompts: owner decisions listed in PHR 20261445's Handoff.
- 🧠 Reflection: a merge approval is a production prompt and needs its PHR before the merge.

## Handoff (for CEO and agents)

- Shipped / changed: nothing new in code; PR #1210 is approved by the owner to merge on green.
- Decisions the team must respect: do not merge #1210 past a red or pending check, and do not use
  `--admin`. If a check fails, fix the cause first.
- Pending / next owner: (Claude Duet session) merge when all checks pass, then confirm the deploy
  and that licence objective lists stay and answer keys are gone on textbook.com.pk. (owner) the
  decisions in PHR 20261445's Handoff, including `static/g3-desk.json`.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Graders run and results (PASS/FAIL): none for this prompt.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none
