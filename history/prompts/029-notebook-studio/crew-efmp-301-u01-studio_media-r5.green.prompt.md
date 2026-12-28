---
id: crew-efmp-301-u01-studio_media-r5
title: EFMP-301 Unit 1 Study Studio, topics 1.2 and 1.3 Urdu audio briefs at qa2-pass
stage: green
date: 2026-12-28
surface: agent
model: meituan/longcat
feature: 029-notebook-studio
branch: crew/efmp-301-u01-studio_media-r5
user: M Yousif Channa
command: none
labels: [claude_crew, crew, studio_media, efmp-301]
links:
  spec: specs/029-notebook-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/efmp-301/media-unit-01.json
  - history/prompts/029-notebook-studio/crew-efmp-301-u01-studio_media-r5.green.prompt.md
tests:
  - node scripts/notebook-studio/media-ledger.mjs status EFMP-301 1 (t2-ur-audio-p1 and t3-ur-audio-p1 qa2-pass; t1-ur-audio-p1, t4-en-audio-p1, t4-ur-audio-p1, t1-ur-video, t1-ur-studyguide still open)
  - npm run build:content-status && npm run check:content (all 14 content gates pass)
  - node scripts/check-studio-manifest.mjs (5 manifests OK)
  - node scripts/media/pacing.mjs check nlm2.studio (hold: daily cap of 6 reached, next 2026-12-28T19:00:00.000Z)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Unblocked and regenerated `t2-ur-audio-p1` from the topic-02 Urdu source only (the brief now opens on the Sukkur in-service session and names Mr Iqbal, Mrs Naz and Mr Junaid), then created and carried `t3-ur-audio-p1` through download, QG1, Kaggle encode, encoded QG1 and the QG2 transcript check. Both Urdu briefs are at `qa2-pass` with encoded mp4s and Urdu thumbnails under `~/studio-media/efmp-301/unit-01/`. The `nlm2.studio` daily cap then held (6 of 6 creations used), so the remaining audio, video and study guide items wait for the PKT day reset at 2026-12-28T19:00:00.000Z, which is also when `youtube.upload` resets.

## Outcome

- ✅ Impact: `t2-ur-audio-p1` and `t3-ur-audio-p1` are at `qa2-pass`; nothing was uploaded and nothing is public. Six audio/video items and one study guide remain open.
- 🧪 Tests: `check:content` passes (14 of 14 gates); `check-studio-manifest` passes (5 manifests); QG1, encoded QG1 and QG2 pass for both items.
- 📁 Files: `specs/studio/efmp-301/media-unit-01.json` (advanced only through `media-ledger.mjs`); this PHR. Media stays under `~/studio-media/`.
- 🔁 Next prompts: after 19:00:00Z create `t4-en-audio-p1`, `t4-ur-audio-p1`, `t1-ur-video` and `t1-ur-studyguide`, then upload the six `qa2-pass` items private and take them to `qa3-pass`.
- 🧠 Reflection: the second profile's login expired about twenty minutes after the health refresh, so refresh it immediately before each creation; a failed create still spends a pacing request and an hourly slot.

## Handoff (for CEO and agents)

- Shipped / changed: `t2-ur-audio-p1` regenerated and at `qa2-pass`; `t3-ur-audio-p1` created and at `qa2-pass`. Both have encoded mp4s and Urdu thumbnails under `~/studio-media/efmp-301/unit-01/topic-02/` and `topic-03/`.
- Checked (local / CI / live, or "not checked"): local content gates and studio manifest check pass; QG1, encoded QG1 and QG2 transcript checks pass for both items; CI not checked; no live page checked.
- Decisions the team must respect: second account only (`--profile second`, or `NLM_PROFILE=second` for the `download` subcommands, which take no profile flag; never `make_default`); private first; every ledger change through `media-ledger.mjs`; audio and video creations must restrict `--source-ids` to the one topic's source.
- Pending / next owner: `nlm2.studio` daily cap until 2026-12-28T19:00:00.000Z; `youtube.upload` held until 2026-12-28T19:00:00.000Z (4 uploads a day, one an hour, so six uploads need two days); `t1-ur-audio-p1` is `qa2-pass` and uploads first; `t2-ur-audio-p1` still records the old `artifact_id` (`ad92513a`) because it advanced from `encoded`, so set the new one (`e9aadc1b`) on its next advance; the second profile's login needs a CDP refresh before each creation batch.
- Paperclip issues affected: none

## Evaluation notes (flywheel)

- Failure modes observed: second-profile `nlm` login expiring mid-batch; a failed create consuming both a pacing request and an hourly slot; `nlm2.studio` daily cap reached.
- Graders run and results (PASS/FAIL): QG1 PASS for both; encoded QG1 PASS for both; QG2 PASS for `t2-ur-audio-p1`, PASS with notes for `t3-ur-audio-p1`; content gates PASS; manifest PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): refresh the second profile from davinci's second Chrome immediately before every creation, and check the pacing channel before a retry so a failed create does not silently spend an hourly slot.
