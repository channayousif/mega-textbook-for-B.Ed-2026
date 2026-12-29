---
id: crew-efmp-301-u01-studio_media-r11
title: crew studio_media EFMP-301 unit 1
stage: misc
date: 2026-12-29
surface: agent
model: claude
feature: efmp-301
branch: crew/efmp-301-u01-studio_media-r11
user: crew
command: crew studio_media
labels: ["crew", "claude", "studio_media"]
links:
  spec: specs/content/efmp-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efmp-301/crew-efmp-301-u01-studio_media-r11.misc.prompt.md
 - specs/studio/efmp-301/media-unit-01.json
tests:
 - node scripts/check-studio-manifest.mjs
---

## Prompt

Crew job efmp-301-u01-studio_media-r11: run the Study Studio of EFMP-301 Unit 1 and carry every audio and video item to qa3-pass (brief at .crew/brief.md).

## Response snapshot

Only `t1-ur-video` remained. After upload-intent returned `go`, it was uploaded private as VpfRmapyPno, added to the EFMP-301 Urdu playlist with thumbnail and synthetic-media disclosure, confirmed private via list_videos, and advanced to qa3-pass. The owner sheet was generated.

## Outcome

- ✅ Impact: all 10 audio and video items at qa3-pass; mind maps and study guides already placed.
- 🧪 Tests: check-studio-manifest OK.
- 📁 Files: media-unit-01.json ledger, this PHR.
- 🔁 Next prompts: owner replies `crew approve-studio EFMP-301 1`.
- 🧠 Reflection: youtube-meta needs the lowercase course code.

## Handoff (for CEO and agents)

- Shipped / changed: t1-ur-video private upload https://youtu.be/VpfRmapyPno, ledger at qa3-pass.
- Checked (local / CI / live, or "not checked"): local manifest check; list_videos shows private; embed render not checked; CI not checked.
- Decisions the team must respect: nothing public until the owner approves.
- Pending / next owner: owner watches the sheet links and replies `crew approve-studio EFMP-301 1`.
- Paperclip issues affected: none

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check-studio-manifest PASS
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none
