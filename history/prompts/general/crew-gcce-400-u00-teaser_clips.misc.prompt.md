---
id: crew-gcce-400-u00-teaser_clips
title: crew teaser_clips GCCE-400, script approved, Flow hold
stage: misc
date: 2027-01-01
surface: agent
model: claude-sonnet-5-5
feature: 030-media-studio
branch: crew/gcce-400-u00-teaser_clips
user: crew
command: crew teaser_clips
labels: ["crew", "claude_crew", "teaser_clips"]
links:
  spec: specs/030-media-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
tests:
  - none run
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. The brief: record the owner's
approval of the gcce-400-ur script, then run `node scripts/media/teaser-clips.mjs gcce-400`, review each take
and advance the ledger; on MEDIA-HOLD (exit 3, 4 or 5) commit and stop.

## Response snapshot

Advanced gcce-400-ur from scripted to script-approved (sha256 ec7bd01a...). `teaser-clips.mjs gcce-400` exited 3:
shots 1 and 2 failed because Flow redirected to its public landing page (flow.google.com/about), which points to an
expired Flow sign-in on the producer; shot 3 hit the gflow2.video hourly cap of 5. No clips were recorded.

## Outcome

- ✅ Impact: approval recorded; no credits spent on a usable take.
- 🧪 Tests: not run (no content changed).
- 📁 Files: specs/studio/teasers/media-teasers.json
- 🔁 Next prompts: rerun teaser_clips after the Flow sign-in is checked and the cap resets.
- 🧠 Reflection: a first run piped through tail hid progress and hit the 10 minute background limit; log to a file instead.

## Handoff (for CEO and agents)

- Shipped / changed: gcce-400-ur is `script-approved`; clips list is empty.
- Checked (local / CI / live, or "not checked"): local ledger only; CI not checked; nothing uploaded.
- Decisions the team must respect: script sha256 ec7bd01a... is the approved one; any script edit needs a rehash and a new approval.
- Pending / next owner: owner to check the Flow sign-in on davinci (landing-page redirect); then rerun `node scripts/media/teaser-clips.mjs gcce-400` after 2027-01-01T13:19Z.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: Flow landing-page redirect on shots 1 and 2; hourly cap.
- Graders run and results (PASS/FAIL): none.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): check `gflow_auth_status` before the run.
