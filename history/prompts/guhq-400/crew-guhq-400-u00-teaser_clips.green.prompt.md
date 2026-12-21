---
id: crew-guhq-400-u00-teaser_clips
title: GUHQ-400 teaser clips, first three shots
stage: green
date: 2026-12-21
surface: agent
model: claude-sonnet-5-5
feature: guhq-400
branch: crew/guhq-400-u00-teaser_clips
user: crew
command: crew job guhq-400-u00-teaser_clips
labels: ["claude", "crew", "teaser"]
links:
  spec: specs/studio/teasers/guhq-400.json
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
  - history/prompts/guhq-400/crew-guhq-400-u00-teaser_clips.green.prompt.md
tests:
  - scripts/heavy.sh npm run check:content (all 14 gates pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Recorded the owner's script approval, generated shots 1 to 3 of guhq-400-ur on Veo Lite, recorded their
verdicts (shot 1 fail, shot 2 pass, shot 3 pass-with-notes) and stopped on the Flow hourly cap (MEDIA-HOLD).

## Outcome

- ✅ Impact: 2 of 9 shots have a passing take; the item stays at script-approved.
- 🧪 Tests: check:content passes; clip QG1 passes on all three takes.
- 📁 Files: the teaser ledger and this PHR; media stays in ~/studio-media.
- 🔁 Next prompts: retake shot 1, then make shots 4 to 9.
- 🧠 Reflection: the first shot of a new teaser depends on gflow's new-project button, which now fails.

## Handoff (for CEO and agents)

- Shipped / changed: shots 1 to 3 recorded in the teaser ledger; nothing assembled or uploaded.
- Decisions the team must respect: shot 1 take 1 failed for readable writing on the blackboard.
- Pending / next owner: crew claude worker retakes shot 1 and makes shots 4 to 9 after 21:31 PKT on
  2026-12-21 (within media hours). Ops: davinci has gflow-cli 0.106.0 (0.121.0 is out) and its
  new-project button selector fails on Flow, so every new teaser will fail at its first shot.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: UiSelectorDriftError on the new-project button (two attempts, balance unchanged
  at 1050 afterwards). Worked around by setting guhq-400-ur to the existing GUHQ-301 Flow project in
  ~/.cache/mega-book/gflow-projects.json, a departure from one Flow project per teaser. The two failed
  submissions still count as 20 credits in the local pacing ledger.
- Graders run and results (PASS/FAIL): QG1 PASS ×3; QG2 1.0, 1.0, 0.938; visual review 2 PASS, 1 FAIL.
- Prompt variant (if applicable): teaser@5.
- Next experiment (smallest change to try): upgrade gflow-cli on davinci and create one new project.
