---
id: 20261324
title: Sample script approved, crew packs on, merge chain
stage: green
date: 2026-11-29
surface: agent
model: claude-opus-5-5
feature: 038-content-pack-v2
branch: feature/038-stage5-9-pack-system
user: M Yousif Channa
command: board-direct session
labels: ["board-direct", "content-pack", "crew", "ops"]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/0040-content-pack-v2-supersedes-the-teaser-model.md
  pr: https://github.com/channayousif/mega-textbook-for-B.Ed-2026/pull/969
files:
 - specs/studio/packs/efmp-301/unit-04/topic-01/script.approval.json
 - scripts/crew/resources.mjs
 - tests/crew/media-stages.test.mjs
tests:
 - node --test tests/crew/*.test.mjs (234 pass)
 - ops: ~/.crew/mega-book/control.json packs=on (backup in the session scratchpad), owner note added
---

## Prompt

review and merge on green, approve script and turn on the crew packs

## Response snapshot

Recorded the owner's approval of the EFMP-301 U4 T1 script (`pack.mjs approve-script ... --by "curriculum
owner"`, sha256 bound). Set `packs: on` in the crew control state with an owner note; it takes effect when
the pack stages reach main. Own review pass found `pack_prep` on the notebook lanes although it only writes
text; moved it to the text slots (test added). Replaced the two merge watchers with one chain that uses
`gh pr update-branch` (no local checkout) and merges #966, #960, #963, #968 and #969 in order, each only
when green and approved by the crew's independent reviewer (never by this session: it authored them).

## Outcome

- ✅ Impact: the sample pack can proceed to NotebookLM; the crew will drive packs once the code is on main.
- 🧪 Tests: crew 234 pass.
- 📁 Files: listed above.
- 🔁 Next prompts: crew reviews (agy/codex) approve the PRs; the chain merges them; first pack_make run on the sample.
- 🧠 Reflection: watchers must not depend on which branch a shared worktree has checked out.

## Handoff (for CEO and agents)

- Shipped / changed: script approval; packs on; pack_prep in text slots.
- Decisions the team must respect: approvals of these PRs come only from the reviewer account's independent review.
- Pending / next owner: none; reviews are queued for the crew reviewer.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the old #968 watcher would have merged main into whichever branch the shared worktree held.
- Graders run and results (PASS/FAIL): crew tests PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none.
