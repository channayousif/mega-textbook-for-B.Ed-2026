---
id: 20264614
title: Lecture edit engine and script style rules
stage: general
date: 2026-12-25
surface: agent
model: claude-opus-5-6
feature: 041-lecture-studio
branch: feat/lecture-edit-engine
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/041-lecture-studio/spec.md
  ticket: 1337
  adr: null
  pr: 1349
files:
  - scripts/media/lecture/edit.mjs
  - scripts/media/lecture/align.mjs
  - scripts/media/lecture/props.mjs
  - scripts/media/lecture/sound.mjs
  - scripts/media/lecture/script.mjs
  - scripts/media/lecture/sync.mjs
  - scripts/media/kaggle/render_lecture.py
  - scripts/media/kaggle-encode.mjs
  - specs/studio/lectures/c06-1/script.json
  - specs/041-lecture-studio/
  - video-studio/remotion/src/lecture/
  - src/lib/lectureStudio.ts
  - src/pages/app/admin/lecture-studio.tsx
  - .claude/skills/studio-lecture/SKILL.md
  - .claude/skills/media-studio/SKILL.md
tests:
  - tests/unit/media-lecture-edit.test.mjs
---

## Prompt

> build the lecture edit engine, #1337
> Stop referring to guide in the scripts,
> گائیڈ کہتی ہے
> Note it

> The script creation should also focus on clarity of idea, may add some humor , friendly tone, real liFe examples. I will record video in 720p,

> For the terms use both English and Urdu translation

> (plan approved)

> Check out for Merge conflicts

## Response snapshot

Rewrote the C06-1 script to the owner's style rules and added checks for them. Built the edit engine: ingest,
align, cut, render, status. Drew the 13 screen effects that had no drawing.

## Outcome

- ✅ Impact: a recording can now become a finished lecture video; the script no longer quotes the guide.
- 🧪 Tests: 898 unit, 388 crew and 33 video-studio tests pass. A stand-in recording with known cut points: all 8
  lines found, the broken take skipped, -16.0 LUFS. A full-length
  render (413 s) on Kaggle: 24.6 minutes in all, output hash verified, picture and voice the same length, -16.0 LUFS.
- 📁 Files: listed above.
- 🔁 Next prompts: approve the new script; send the 30-second test (#1338).
- 🧠 Reflection: speech recognition puts a word up to a second away from where it was said when a pause is near.
  The first cut lost the word "اچھا" while its match score was 0.98. Only comparison with a recording whose cut
  points were known showed it. Cutting pieces into MKV also lost 7 pictures in 51 seconds, a slow drift no test of
  the parts would have shown.

## Handoff (for CEO and agents)

- **Shipped:** T007. The `studio-lecture` skill holds the commands and the script style.
- **Checked:** local tests and a full-length stand-in render: yes. CI: green before main was merged in; it runs again
  on the merge commit. Live: not checked (the admin page changes deploy after the merge), nor any real recording.
- **Merge conflict (2026-12-26):** #1348 changed the same step of the `studio-lecture` skill. Both kept: the edit commands
  and the pointer to the Remotion guides.
- **Decisions to respect (owner, 2026-12-25):** no spoken script refers to the guide; clear idea first, friendly, some
  humour, real-life examples; terms in both Urdu and English; the owner records at 720p.
- **Changed from the plan:** the cut runs on the host, piece by piece, instead of on Kaggle. It needs little memory
  and sends the raw recording nowhere. Only the edited camera file goes to Kaggle, in a private dataset that is deleted
  after the render.
- **Pending, owner:** approve the new C06-1 script (the earlier approval was for the old text), then the test recording.
- **Pending, Claude:** T008 to T011. The score limit and the noise setting may move after the owner's test.
