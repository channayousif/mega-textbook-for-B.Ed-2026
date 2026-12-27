---
id: crew-licence-a-u00-teaser_clips
title: LICENCE-A teaser clips, shots 1 to 3, held on the Flow hourly cap
stage: green
date: 2026-12-27
surface: agent
model: claude-sonnet-5-6
feature: 029-notebook-studio
branch: crew/licence-a-u00-teaser_clips
user: M Yousif Channa
command: none
labels: [claude, crew, teaser, licence-a]
links:
  spec: specs/029-notebook-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
  - history/prompts/029-notebook-studio/crew-licence-a-u00-teaser_clips.green.prompt.md
tests:
  - media-qa.mjs clip (QG1) on three takes
  - qg2.mjs transcript match on three takes
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

The script was already `script-approved` with a matching hash. The first run failed on shots 1 and 2
before submission: gflow could not find Flow's new-project button (UI selector drift). The Flow
balance stayed at 920, so nothing was charged, and the run was stopped. `licence-a-ur` was then mapped
in `~/.cache/mega-book/gflow-projects.json` to the existing shared project
`f9e83902-4bb8-40fa-bd93-db53c1e36c7a`. Shots 1, 2 and 3 generated (30 credits). Shot 4 hit the hourly
cap of 5 (MEDIA-HOLD, exit 3), so the job stopped as the brief directs.

Verdicts: shot 1 pass; shot 2 fail (teacher bareheaded); shot 3 pass-with-notes (teacher lip-syncs a
voice-over line, light blue instead of teal).

## Outcome

- ✅ Impact: two of eight shots have a passing take.
- 🧪 Tests: QG1 pass and QG2 at least 0.93 on all three takes.
- 📁 Files: the teaser ledger item and this record.
- 🔁 Next prompts: rerun `teaser_clips` after the hold.
- 🧠 Reflection: passing QG1 and QG2 says nothing about dress; the frames caught shot 2.

## Handoff (for CEO and agents)

- Shipped / changed: three takes recorded in the ledger; the item stays `script-approved`. No upload.
- Checked (local / CI / live, or "not checked"): local QG1, QG2 and frame review; CI not checked; live not checked.
- Decisions the team must respect: none new. No video was made public, unlisted or scheduled.
- Pending / next owner: crew reruns after 2026-12-27T14:48:11Z. Run `node scripts/media/teaser-clips.mjs licence-a` for shots 4 to 8, and `--shots 2` for the first retake of shot 2.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: gflow cannot create a new Flow project on the migrated host; teacher bareheaded despite the dupatta rule in `visual_style`.
- Graders run and results (PASS/FAIL): QG1 PASS x3; dress review PASS x2, FAIL x1.
- Prompt variant (if applicable): teaser@6.
- Next experiment (smallest change to try): if shot 2 fails dress again, propose a shot text that names the dupatta.
