---
id: 20261364
title: Gemini producer confirms Task mode or fails fast
stage: green
date: 2026-12-10
surface: agent
model: claude-opus-5-5
feature: 038-content-pack-v2
branch: fix/gemini-task-mode
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/0040
  pr: null
files:
  - scripts/media/producers/gemini-web.mjs
  - tests/crew/gemini-producer.test.mjs
tests:
  - node --test tests/crew/gemini-producer.test.mjs (5 pass)
  - live read-only check on profile 1 (temporary tab, closed after): Chat aria-pressed=true, Task aria-pressed=false on a new chat
---

## Prompt

yes, do the fix PR

## Response snapshot

The crew had been idle since 2026-12-09 19:00 PKT. EFMP-301 4.1 `pack_make-t01` recorded the owner's
cut-point approval (cuts.json confirmed in its worktree), then hung in the Gemini Task assembly
until the 3 hour timeout. Its retry quit after 15 minutes. The crew then marked it "avoid
claude_crew", but no other worker is available, so it stayed queued forever. Because pack jobs share
one slot, it also held back GENG-300 1.1 pack_make and GENG-300 1.3 pack_prep.

The worker left an uncommitted fix in its worktree: `newChat` clicked the "Task" text once without
checking that the click landed, so a run could start in Chat mode, which has no shell or Computer
tool. A read-only look at profile 1 (a temporary tab, closed afterwards) confirmed that the switch is a
pair of buttons with `aria-pressed`, and that Chat is pressed by default. This PR keeps the worker's
approach of clicking until the button is pressed. It adds a pure `modeState` helper with tests, and
fails fast with `no-task-mode` instead of carrying on in Chat. Image runs (Chat) still work on a page
with no switch. Profile 2 has no switch today: it shows "Auto" and "Upgrade", so it is not on Pro.

## Outcome

- ✅ Impact: a Task run either starts in Task mode or fails within about 20 s, instead of timing out after 3 hours.
- 🧪 Tests: 5 node:test cases pass (2 new for modeState).
- 📁 Files: gemini-web.mjs (newChat, modeState, clearer geminiTask error); gemini-producer test.
- 🔁 Next prompts: after merge, `crew retry efmp-301-u04-pack_make-t01`.
- 🧠 Reflection: a job that failed twice on the only live worker waits forever; the board should say so.

## Handoff (for CEO and agents)

- Shipped: Task-mode confirmation in the Gemini web producer.
- Decisions to respect: the owner approved the EFMP-301 4.1 cut points on the console (2026-12-08); the
  retried job re-confirms cuts.json against sha f226d3ba8c7e before it records the approval.
- Pending: lead retries `efmp-301-u04-pack_make-t01` after merge. The owner re-signs profile 2 into Gemini
  Pro (it shows Upgrade and has no Task mode), and approves the GENG-300 1.2 script on the console.
- Issues: none.
