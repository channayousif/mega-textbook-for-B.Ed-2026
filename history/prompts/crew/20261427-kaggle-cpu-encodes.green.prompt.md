---
id: 20261427
title: Long media encodes run on Kaggle CPU
stage: green
date: 2026-12-12
surface: agent
model: claude-opus-5-5
feature: crew
branch: feat/kaggle-cpu-encode
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/038-content-pack-v2/PLAN-v2.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/media/kaggle-encode.mjs
  - scripts/media/kaggle/encode.py
  - scripts/media/pack/frame.mjs
  - scripts/media/pack/pack.mjs
  - tests/unit/media-kaggle-encode.test.mjs
  - specs/decisions/log.md
  - .claude/skills/studio-pack/SKILL.md
tests:
  - npx vitest run tests/unit/media-kaggle-encode.test.mjs tests/unit/media-pack (54 pass, 6 new)
  - end-to-end frame.mjs on the EFMP-301 4.1 longform via Kaggle: run 1 exited KAGGLE-WAIT, run 2 resumed; ffmpeg 471 s on Kaggle, 1080p 479.3 s output verified by SHA-256; 0 datasets and 0 kernels left
---

## Prompt

move to next task

if heave job gets killed due to resource constraints, check the feasibility of moving it to kaggle CPU or GPU

kaggle CPU is free and have plenty of usage, we should use it for encoding jobs.

## Response snapshot

The EFMP-301 Unit 4 Topic 1 pack job had failed again and again with exit -1. What I found:
- The journal shows the crew's `development-crew.slice`, which has a 3 GB `MemoryMax`, OOM-killed the
  job at 02:01 and 02:19 PKT on 12 Dec.
- The killed step was `frame.mjs`, the brand-frame encode of the 8-minute 1080p lesson. Measured
  outside the slice, it peaks at 3.35 GB, so it can never fit.
- Each kill left a truncated `longform.mp4` with no moov atom. The pack status counted it as done
  because it checked only that the file existed.

I re-encoded the file outside the slice, replaced the broken one and retried the job. A probe kernel
showed that Kaggle CPU has ffmpeg 6.1.1 with libx264 and aac, 4 cores and 32 GB RAM. The owner
ruled that encoding jobs use Kaggle CPU (D-2026-0110).

What was built:
- **`scripts/media/kaggle-encode.mjs`:** runs one ffmpeg command in a private CPU kernel.
  - The input files go up as a private dataset.
  - The output comes back verified by SHA-256.
  - The dataset and the kernel are deleted after the job.
  - It is resumable. A call waits at most 8 min, then exits `KAGGLE-WAIT` (75). Running the same
    command again carries on with the same kernel, because the job id hashes the arguments and the
    inputs.
  - A failure is `KAGGLE-HOLD`, and the encode is never retried locally.
- **`frame.mjs`:** inputs longer than a minute encode on Kaggle, and Shorts stay local.
  `MEDIA_ENCODE` forces either side.
- **`pack.mjs`:** a `.mp4` counts as made only when ffprobe reads a duration (`playable`).
- **Docs:** the decision-log entry, and studio-pack skill lines.

## Outcome

- ✅ Impact: long pack encodes no longer die under the crew's memory cap, and a broken encode no
  longer passes as done.
- 🧪 Tests: 54 media-pack and encode unit tests pass. The end-to-end Kaggle encode of the EFMP-301
  4.1 longform resumed across one KAGGLE-WAIT. ffmpeg took 471 s on Kaggle, the output was verified
  by SHA-256, and nothing was left on Kaggle.
- 📁 Files: kaggle-encode.mjs, kaggle/encode.py, frame.mjs, pack.mjs, test, decision log, skill.
- 🔁 Next prompts: the owner approves. Other long encodes (`debrand.mjs render`, `audio-to-video.mjs`)
  can move to `runEncode` the same way.
- 🧠 Reflection: an exit -1 with no exit file means the process group was killed. Look in the user
  journal in local time (PKT) for `oom-kill` before blaming the worker.

## Handoff (for CEO and agents)

- Shipped: Kaggle CPU encodes for `frame.mjs`, and the playable-video check in the pack status.
- Decisions to respect:
  - D-2026-0110.
  - Never fall back to a local encode on `KAGGLE-HOLD`.
  - On `KAGGLE-WAIT`, rerun the same command.
  - No media stays on Kaggle.
- Pending: the owner approves this PR. `efmp-301-u04-pack_make-t01-r1` is requeued with a good
  `longform.mp4`, made locally outside the slice.
- Issues: none.
