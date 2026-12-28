---
id: crew-efmp-301-u01-studio_media-r4
title: EFMP-301 Unit 1 Study Studio, topic 1.1 Urdu audio brief at qa2-pass
stage: green
date: 2026-12-28
surface: agent
model: meituan/longcat
feature: 029-notebook-studio
branch: crew/efmp-301-u01-studio_media-r4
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
  - history/prompts/029-notebook-studio/crew-efmp-301-u01-studio_media-r4.green.prompt.md
tests:
  - node scripts/notebook-studio/media-ledger.mjs status EFMP-301 1 (t1-ur-audio-p1 qa2-pass, t2-ur-audio-p1 blocked at encoded)
  - node scripts/check-studio-manifest.mjs (5 manifests OK)
  - node scripts/media/pacing.mjs check nlm2.studio (hold: hourly cap of 2, next 2026-12-28T13:50:50.618Z)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Resumed EFMP-301 Unit 1 Study Studio on the second NotebookLM account. The second profile's login
had expired; refreshed it twice from davinci's second workspace Chrome over CDP
(`nlm login --profile second --provider openclaw --cdp-url http://127.0.0.1:18803`), and it expired
again about twenty minutes after each refresh, so every step re-checked auth.

Created `t1-ur-audio-p1` (topic 1.1 Urdu audio brief) in notebook
`901b89dd-935e-4b13-88a5-48ddc3ee2ced`, downloaded it, passed QG1 (106.1 s, no silences), encoded it
to 1920x1080 with its Urdu thumbnail, passed the encoded QG1 (loudness -16.9 LUFS, true peak
-1.5 dBTP), transcribed it with Workers AI whisper and checked it against the Urdu topic 1.1 text:
verdict `pass-with-notes` (faithful Ayesha case, W-L-C, L-P-S, O-E-C; it does not name the course
code or the topic title and leaves out the two boundaries and the contradicting proverbs). It is at
`qa2-pass`.

Created `t2-ur-audio-p1` next, but QG2 found it opened on topic 1.1's Ayesha case instead of topic
1.2's Sukkur in-service session and never named the Sukkur teachers, because the notebook holds all
eight topic sources and the creation did not restrict them. Blocked it at `encoded` with the reason
and the fix: regenerate with `--source-ids` for the topic-02 source only.

The next creation hit the `nlm2.studio` hourly cap of 2 (next allowed 2026-12-28T13:50:50.618Z), so
the job stops there. `youtube.upload` is also held until 2026-12-28T19:00:00.000Z, so no item could
reach `qa3-pass` this run.

## Outcome

- ✅ Impact: `t1-ur-audio-p1` is at `qa2-pass` with its encoded mp4 and Urdu thumbnail; `t2-ur-audio-p1` is blocked at `encoded` with a QG2 revise reason. Nothing was uploaded and nothing is public.
- 🧪 Tests: `check-studio-manifest` passes (5 manifests); the ledger status shows the two new states; no content gate was run because no content file changed.
- 📁 Files: `specs/studio/efmp-301/media-unit-01.json` (advanced and blocked through `media-ledger.mjs` only); this PHR. Media stays under `~/studio-media/`.
- 🔁 Next prompts: after 13:50:50Z, unblock `t2-ur-audio-p1`, regenerate it with the topic-02 source only, then continue with `t3-ur-audio-p1`, `t4-en-audio-p1`, `t4-ur-audio-p1`, `t1-ur-video` and `t1-ur-studyguide`; uploads resume after 19:00:00Z.
- 🧠 Reflection: audio and video creations must pass `--source-ids` for the one topic, because the unit notebook holds all eight sources and NotebookLM otherwise borrows a case from another topic.

## Handoff (for CEO and agents)

- Shipped / changed: `t1-ur-audio-p1` at `qa2-pass` (encoded mp4 and Urdu thumbnail under `~/studio-media/efmp-301/unit-01/topic-01/`); `t2-ur-audio-p1` blocked at `encoded`.
- Checked (local / CI / live, or "not checked"): local QG1, encoded QG1, QG2 transcript check and manifest check pass; CI not checked; no live page checked.
- Decisions the team must respect: second account only (`--profile second`, MCP profile switch `second`, never `make_default`); private first; every ledger change through `media-ledger.mjs advance`/`block`; audio and video creations must restrict `--source-ids` to the one topic's source.
- Pending / next owner: `nlm2.studio` hourly cap until 2026-12-28T13:50:50.618Z; `youtube.upload` held until 2026-12-28T19:00:00.000Z; the second profile's login expires about every twenty minutes, so refresh it from davinci's second Chrome before each creation batch; `t2-ur-audio-p1` needs a regenerate from the topic-02 source only.
- Paperclip issues affected: none

## Evaluation notes (flywheel)

- Failure modes observed: second-profile `nlm` login expiring every ~20 minutes; whole-notebook audio creation borrowing another topic's case; `nlm2.studio` hourly cap.
- Graders run and results (PASS/FAIL): QG1 PASS; encoded QG1 PASS; QG2 PASS with notes for `t1-ur-audio-p1`; QG2 FAIL (revise) for `t2-ur-audio-p1`; manifest PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): pass `--source-ids` for the topic's own source on every audio and video creation.
