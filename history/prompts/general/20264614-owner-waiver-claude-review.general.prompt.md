---
id: 20264614
title: Owner waiver so Claude may run five review_en jobs
stage: general
date: 2026-12-27
surface: agent
model: claude-sonnet-5-5
feature: crew
branch: crew/claude-crew-worker
user: owner
command: none
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: history/adr/0019
  pr: null
files:
  - scripts/crew/crew.mjs
  - history/prompts/general/20264614-owner-waiver-claude-review.general.prompt.md
tests:
  - none (dry-run tick checked the launch decision)
---

## Prompt

Let the Claude review five jobs as special permission

Context from the same session: five queued review_en jobs had no eligible reviewer. Their authors and repairers were Anthropic, Google and LongCat, and the only other families (OpenAI codex, Qwen) were cooling until 2027-01-01 and 2026-12-30.

## Response snapshot

Added an owner waiver to `excludedFamilies` in `scripts/crew/crew.mjs`: a job may carry `waiveFamilies`, and those families are removed from its exclusion list. Set `waiveFamilies: ["anthropic"]` on efmp-301-u05, efmp-304-u03, efmp-305-u01, efmp-407-u03 and gqur-301-u08 (review_en, round 1), each with a history line. A dry-run tick then launched efmp-301-u05-review_en-r1 on claude. The board backup is `board.json.bak-20261227-waiver`.

## Outcome

- ✅ Impact: the five reviews can run on claude, one at a time, instead of waiting for codex (Jan 1) or qwen (Dec 30).
- 🧪 Tests: none added; the dry-run tick showed the launch. CI not checked. Live run not yet seen.
- 📁 Files: crew.mjs (waiver filter), this PHR.
- 🔁 Next prompts: decide whether a repair by claude_crew or opencode should count as a producer family for the reviewer pool.
- 🧠 Reflection: repairing units with longcat-family workers removed the reviewers the crew had left.

## Handoff (for CEO and agents)

- Shipped / changed: waiver support in crew.mjs and the five job flags. Committed locally on crew/claude-crew-worker, not pushed, no PR yet. crew.mjs is a protected file, so the owner merges.
- Decisions the team must respect: the waiver lifts only the Anthropic exclusion, only on these five jobs, by the owner's word on 2026-12-27. The reviews stay advisory. G3 certification is the owner's human sign-off (ADR-0019); an agent result is never a gate pass.
- Pending / next owner: owner G3 sign-off for the reviewed units; owner merge of the PR that carries this change.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the independence rule left no eligible reviewer, so five jobs sat queued with no signal on the board.
- Graders run and results (PASS/FAIL): check:no-em-dash on crew.mjs PASS (0 matches); dry-run tick PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): show "no eligible reviewer" on the board for a queued review.
