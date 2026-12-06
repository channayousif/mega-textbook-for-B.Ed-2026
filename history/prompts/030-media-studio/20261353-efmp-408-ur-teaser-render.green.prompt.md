---
id: 20261353
title: EFMP-408 Urdu teaser rendered, reviewed and uploaded private (7-shot 30 to 60 s band)
stage: green
date: 2026-12-02
surface: agent
model: qwen
feature: 030-media-studio
branch: studio/teaser-value-first
user: M Yousif Channa
command: none
labels: [board-direct, qwen, notebook-studio, media-studio, youtube-shorts]
links:
  spec: specs/030-media-studio/spec.md
  ticket: null
  adr: history/adr/0040-content-pack-v2-supersedes-the-teaser-model.md
  pr: 1039
files:
  - specs/studio/teasers/media-teasers.json
  - specs/studio/teasers/efmp-408.json
  - specs/studio/recipes/teaser@4.json
  - scripts/notebook-studio/teaser.mjs
  - scripts/media/teaser-clips.mjs
  - history/prompts/030-media-studio/20261353-efmp-408-ur-teaser-render.green.prompt.md
tests:
  - scripts/heavy.sh node scripts/notebook-studio/media-qa.mjs <out> --kind short --stage encoded
  - node scripts/notebook-studio/media-qa.mjs <clip> --kind clip
---

## Prompt

Scheduled run, verbatim:

You are in a fresh scheduled run for the textbook.com.pk repo (mega_book_for_B.Ed). Task: render the efmp-408-ur course teaser. Read AGENTS.md and .claude/skills/studio-teaser/SKILL.md first, plus .claude/skills/media-studio/SKILL.md.

Worktree: /home/a2ahs/wt-teaser-value, branch studio/teaser-value-first (PR #1039). The Flow media window (15:00-09:00 PKT) is now open. Ledger state for key efmp-408-ur in specs/studio/teasers/media-teasers.json is script-approved, script_sha256 b96142b6923bd5c38c666da932da5f12734974b603a1c800e5a2bd7904e1973d, gates.script = approve/owner/2026-12-02. Script file: specs/studio/teasers/efmp-408.json (5 shots, beats hook then value x4, brand_in_narration false).

Owner-set stop point: continue THROUGH private upload only. Never make a Short public, never merge, never self-approve, never append a tracker row or sign evidence.

Order:
1. Read Flow credits (profile a2ahs-alpha via gflow_get_credits) and check both sides of the spend: 5 veo_lite shots x 10 = 50 credits, floor 100, so require balance-50 >= 100 before generating. Run `node scripts/media/pacing.mjs check gflow.video` and require ok, not hold. If either fails, stop and report one CREW-HANDOFF line with the next allowed time; do not idle or spin up timers.
2. `node scripts/media/teaser-clips.mjs efmp-408` (refuses unless the ledger approval matches the file hash; exit 3 quota, 4 no producer, 5 held).
3. QG2: view every shot's 3-frame strip and read its transcript. Reject classroom-imagery violations (D-2026-0081), answer-key content, invented numbers, garbled readable on-screen text. Max 2 retakes per shot. Record each with `node scripts/notebook-studio/teaser.mjs clipqa efmp-408-ur <N> <take> --json '{"verdict":"pass","by":"Claude QG2","date":"2026-12-02"}'`, then `advance efmp-408-ur clips-generated` and `advance efmp-408-ur clips-qa` with gates.clips. Every ledger change goes through teaser.mjs, never hand-edit the JSON.
4. Assemble serially under the heavy-slot guard, media kept out of git in ~/studio-media/teasers/efmp-408/ur/: `scripts/heavy.sh node scripts/notebook-studio/assemble-teaser.mjs efmp-408 ur <out.mp4> <shot1..5>`, then `advance efmp-408-ur assembled --json '{"encoded_file":"..."}'`. Check `free -m` first; if MemAvailable is under 3 GB, wait rather than stacking load on the production host.
5. QG1: `scripts/heavy.sh node scripts/media/media-qa.mjs <out> --kind short --stage encoded` (<=60 s, vertical, -16 LUFS, peak <= -1 dBTP) plus a frame strip eyeball. Specifically check whether the amber-outlined shoutout pill (kit mark + textbook.com.pk, y 232-336, three 2.2 s windows) stays legible over real Veo footage. Then `advance efmp-408-ur qa-pass`.
6. `node scripts/notebook-studio/teaser.mjs meta efmp-408-ur`; `node scripts/media/pacing.mjs check youtube.upload` before uploading; upload PRIVATE via the youtube-uploader MCP, then `node scripts/media/pacing.mjs record youtube.upload`; via update_video set playlist PLCJn7gAoYIJs and AI disclosure contains_synthetic_media:true; `advance efmp-408-ur uploaded-private`.
7. QG3: verify metadata through list_videos only (it has no playback stats), record qa3 notes stating that watching the Short is left to the owner, never claim it was watched. `advance efmp-408-ur qa3-pass` only on a real pass.
8. Write one PHR (next free ID is the highest number across ALL git refs in history/prompts; stage green; labels include board-direct, qwen, notebook-studio, media-studio, youtube-shorts; zero em dash anywhere). Commit ledger + specs/studio/teasers/efmp-408.json + PHR only and push to PR #1039. Report credits spent, per-shot verdicts, QG1 numbers, and the youtube id.

Owner follow-up, verbatim:

approve efmp-408-ur and continue the render

## Response snapshot

The brief carried four stale preconditions, so the render did not start until they were reconciled against
live state and the owner answered.

Precondition vs live state:

| Brief said | Live was |
| --- | --- |
| state `script-approved` | `scripted` |
| sha `b96142b6...` | `7c3684b9...` |
| `gates.script = approve/owner` | absent |
| 5 shots, beats hook + value x4 | 7 shots, beats hook + value x6 |

Cause: PR #1039 reviewer direction moved the teaser to a 30 to 60 s band with 5 to 7 shots per script, the
efmp-408 script grew to seven shots, and the owner then ruled "Withdraw to scripted", which cleared the
approval and re-hashed. The scheduled brief had been written before that ruling.

Reporting the mismatch instead of guessing earned the owner instruction "approve efmp-408-ur and continue
the render", which is the FR-012 approval recorded in `gates.script`.

The approval was recorded with `teaser.mjs advance ... script-approved` on this branch, not with
`crew approve-script`. Reason: the live dispatcher runs from `/home/a2ahs/crew-system`, where
`specs/studio/teasers/efmp-408.json` is still the old 5-shot file (sha `14454c82...`) because PR #1039 is
unmerged. A crew approval writes crew state from that checkout, which would have satisfied `clipsAllowed`
and let the 15-minute tick spend credits on the rejected 5-shot script. `makeClips` only requires
`gates.script.by === "owner"` plus a matching hash, so the `advance`-recorded gate is sufficient and
self-consistent.

Render: 8 veo_lite takes (7 shots, 1 retake), QG2 per take, `clips-generated`, `clips-qa`, assemble under
`scripts/heavy.sh`, QG1, `assembled`, `qa-pass`, private upload, `uploaded-private`, QG3, `qa3-pass`.

Shot 2 take 1 was failed for a burned-in glyph, found by a deterministic static-pixel test rather than by
reading the picture: the corner near-white count was 105 to 428 px in every sampled frame while the dolly
move shifted the scene behind it. The retake measures 0 px. Three apparent defects (shot 6 "CIRCLES /
OVALS", shot 7 caption "دس منٹ", a shot 4 poster title) were proved to be hallucinations from scaled reads
by re-checking at native 1:1; the shot 4 poster title was disproved by three different 1:1 reads returning
three different strings.

## Outcome

- ✅ Impact: first Short on the value-first recipe (teaser@4) is rendered and live on the channel as
  private `MeJmFE1Bo4A`, 39.5 s with six value beats before any brand moment, which is the reviewer's
  learnability goal demonstrated end to end rather than only in the recipe JSON.
- 🧪 Tests: `media-qa.mjs --kind clip` passed all 8 takes; `media-qa.mjs --kind short --stage encoded`
  passed the assembled file (39.5 s inside the 30 to 60 band, `length_warning` null, 1080x1920 h264
  30 fps, -15.9 LUFS integrated, -3.1 dBTP, 0 silences, 0 black runs, 24.7 MB).
- 📁 Files: `specs/studio/teasers/media-teasers.json` (state, 5 gates, 8 clip rows), this PHR. The script
  file was unchanged this session, so it contributes no diff. Media stayed in `~/studio-media`, out of git.
- 🔁 Next prompts: owner watches `https://youtube.com/shorts/MeJmFE1Bo4A` then replies
  `crew publish efmp-408-ur`; the other five scripted keys (efmp-409-ur, efpc-411-ur, efpg-402-ur,
  gcce-400-ur, gent-401-ur) each need the same owner approval before credits.
- 🧠 Reflection: a scheduled brief is a snapshot, not a contract. Four of its preconditions were stale and
  one pointed at a path that does not exist (`scripts/media/media-qa.mjs`; the real path is
  `scripts/notebook-studio/media-qa.mjs`). Re-verifying state before spending non-refundable credits was
  the step that mattered, and the crew-checkout hazard only surfaced because the approval command was
  traced into `~/.crew` state instead of being run on faith.

## Handoff (for CEO and agents)

- Shipped / changed: `efmp-408-ur` is at `qa3-pass` in `specs/studio/teasers/media-teasers.json` with
  `gates.qg0 pass`, `gates.script approve/owner`, `gates.clips pass-with-notes`, `gates.qa1 pass`,
  `gates.qa3 pass`, 8 clip takes, `youtube_id MeJmFE1Bo4A`. On the channel it is private, in playlist
  `PLCJn7gAoYIJs`, with `contains_synthetic_media: true`. Flow balance 504 to 434; pacing `gflow.video`
  80/200 today and 80/1000 this cycle, `youtube.upload` 1/4.
- Decisions the team must respect:
  - Recording `gates.script` through `teaser.mjs advance` on the feature branch is the correct route while
    PR #1039 is unmerged. `crew approve-script` reads the crew-system checkout and would credit the stale
    5-hash; do not use it for a branch-only script.
  - QG2 verdicts are not the ASR score. `missing` tokens can be whisper spelling noise (جانچ seen as جانج
    or جانت, 75 spoken as پچھتر against a digit target, curve as کرو). Confirm against the strip and the
    script line, and never report a spelling variance as lost speech.
  - Judge overlays at native 1:1. Upscaled and thumbnail reads produced three confident false readings in
    one session. For a suspected burned-in overlay, use the static-pixel test (pixels fixed while the camera
    moves) instead of trusting a visual impression.
  - `list_videos` returns only id, title, description, published_at, privacy_status and thumbnail_url. It
    has no duration and no playback stats, so QG3 verifies metadata only and never claims the Short was
    watched.
  - Only `qa3-pass` items land on the must-watch sheet; reaching `qa3-pass` also stops the dispatcher
    queueing a duplicate `media_assemble` upload for this key after merge.
- Pending / next owner: watch the private Short and decide publish (`crew publish efmp-408-ur`) or reject.
  Short-format registration is not machine-verifiable here, so that judgement is the owner's. Approving the
  remaining five scripted scripts is also the owner's call: 30 credits each per attempt, 7 shots on
  gcce-400 and gent-401.
- Paperclip issues affected: none. PR #1039 carries this work; no tracker row was appended and no evidence
  was signed (owner stop point).

## Evaluation notes (flywheel)

- Failure modes observed:
  - The brief's preconditions had drifted from live state; executing blindly was impossible.
  - `crew approve-script` would have approved a script the live dispatcher cannot see, risking a 70-credit
    spend on rejected content. Avoided by tracing `makeClips` rather than assuming the CLI was required.
  - `sleep 240; tail ...` was blocked as a hung command; the form must be a standalone
    `sleep N # intentional-sleep: <reason>` followed by a separate call.
  - `media-qa.mjs` at the briefed path failed, and the exit code was masked by `2>&1 | tail`, so the run
    looked like it had produced no verdict rather than a missing module.
  - A pill crop at `crop=1000:260:40:300` cut the overlay box (design y 232, height 104) and made a legible
    pill look broken. A near-fail on the owner's key question was my sampling bug, not a render defect.
  - Credits booked 80 (8 x 10) while the balance moved 70. Flow's own counter may post a take late; reported
    as unreconciled rather than smoothing either figure.
  - I first told the owner that pacing books 20 units per clip and about 10 spends a day. The final counter
    proved 10 units per clip and about 20 a day. The binding limits that day were hourly, not daily:
    `gflow.video` held until 12:43:17Z after 8 clips and `youtube.upload` allows 1 per hour (held to
    13:34:11Z).
- Graders run and results (PASS/FAIL): QG0 PASS; `teaser-clips` exit 0 (PASS); per-take `media-qa --kind
  clip` 8/8 PASS; QG2 7 PASS-with-notes / 1 FAIL (shot 2 take 1) plus 1 PASS retake (PASS after retake,
  within the 2-retake budget); `assemble-teaser` under heavy.sh PASS; QG1 `--kind short --stage encoded`
  PASS; upload PASS; QG3 PASS (metadata only, playback deferred to owner); ledger adjacency rules accepted
  every transition, 0 hand-edits to `media-teasers.json`.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to follow up):
  1. Have `teaser-clips.mjs` and the skill print the producer path it used, and fix the brief template to
     cite `scripts/notebook-studio/media-qa.mjs`, since the wrong path is what made a run look silent.
  2. Make `crew approve-script` refuse (or warn) when the crew checkout's script hash differs from the
     current branch's, which is the real hazard here, not the agent's judgement.
  3. Add the static-pixel overlay check to QG2 so a burned-in glyph fails mechanically instead of relying on
     a reviewer noticing it.
