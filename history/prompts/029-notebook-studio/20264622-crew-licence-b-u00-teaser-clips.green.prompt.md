---
id: 20264622
title: Crew LICENCE-B teaser clips generated and checked
stage: green
date: 2026-12-29
surface: agent
model: claude-sonnet-5-6
feature: 029-notebook-studio
branch: crew/licence-b-u00-teaser_clips
user: crew
command: teaser_clips
labels: [claude, crew, teaser, licence-b]
links:
  spec: specs/029-notebook-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
tests:
  - QG1 per take
  - QG2 transcript match per generated take
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Generated the eight LICENCE-B shots through gflow (veo_lite), checked every take and advanced licence-b-ur
to clips-qa. Passing takes: shot 1 take 3, shots 2 to 8 take 1. Nothing assembled or uploaded.

- The first two attempts failed before submission: Flow's new-project button was not found
  (UiSelectorDriftError). Credits stayed at 880. The first run was stopped, and licence-b-ur was pointed at
  the Flow project that licence-a, licence-d and two course teasers already share
  (~/.cache/mega-book/gflow-projects.json). All takes were then made there.
- Shot 1 take 1 had a drawn gibberish subtitle; take 2 (one paid retake) had a drawn camera interface.
  Take 3 is a free ffmpeg crop of take 1 to 88% height.
- Calls were spaced to stay inside the 5-per-hour pacing cap, so no hold was triggered.
- Flow balance went from 880 to 790 (9 clips). The pacing ledger also counts 20 for the two unsubmitted
  attempts.

## Outcome

- ✅ Impact: LICENCE-B teaser is ready for assembly.
- 🧪 Tests: QG1 pass and QG2 0.938 to 1.0; content gates pass.
- 📁 Files: teaser ledger and this record; media under ~/studio-media, outside git.
- 🔁 Next prompts: media_assemble for licence-b-ur.
- 🧠 Reflection: failing shots were both presenter takes with Veo-drawn overlays.

## Handoff (for CEO and agents)

- Shipped / changed: licence-b-ur at clips-qa in the teaser ledger.
- Checked (local / CI / live, or "not checked"): local QG1, QG2, contact sheets, check:content; CI not
  checked; live not checked (nothing uploaded).
- Decisions the team must respect: none new.
- Pending / next owner: crew media_assemble; owner listens to "Step four" in shot 7 at spot-check.
  gflow cannot create new Flow projects until its selector is fixed (new teaser ids will fail the same way).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: Flow new-project selector drift; Veo-drawn subtitle and camera interface.
- Graders run and results (PASS/FAIL): content gates PASS.
- Prompt variant (if applicable): teaser@6.
- Next experiment (smallest change to try): update gflow-cli on davinci, then create one new project.
