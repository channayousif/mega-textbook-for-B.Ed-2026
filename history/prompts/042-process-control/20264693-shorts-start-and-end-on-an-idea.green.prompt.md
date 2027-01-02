---
id: 20264693
title: Shorts start and end on an idea, and their sound is checked
stage: green
date: 2027-01-02
surface: agent
model: claude-opus-5-6
feature: 038-content-pack-v2
branch: feat/038-short-cuts
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: null
  pr: 1481
files:
  - scripts/media/pack/shorts-check.mjs
  - scripts/media/pack/highlights.mjs
  - scripts/media/pack/captions.mjs
  - scripts/media/pack/frame.mjs
  - scripts/media/pack/preview.mjs
  - scripts/media/pack/publish.mjs
  - scripts/media/pack/pack.mjs
  - scripts/crew/media.mjs
  - scripts/crew/crew.mjs
  - scripts/crew/tick.sh
  - specs/studio/packs/geng-300/unit-01/topic-02/uploads.json
  - specs/studio/packs/geng-300/unit-01/topic-02/qa.json
  - .claude/skills/studio-pack/SKILL.md
tests:
  - tests/crew/pack-shorts-check.test.mjs
---

## Prompt

"Yes,"

(The answer to: may I stop the remaining GENG-300 1.2 uploads tonight and send its Shorts back to be recut; hold the rework of the other three packs until
the new check is live, which will refuse Shorts with mid-sentence cuts or distorted sound; and fix the preview fault in the same pull request, brought to the
owner before merging. The owner's note on three packs, 2027-01-01: "Some of the shorts start and/or end inappropriately (either mid sentence or idea) check
the cuts again and make sure the short video starts with unique idea and ends properly", and for EFMP-301 4.1 "Some of the shorts have unclear audio.")

## Response snapshot

Three of four finished packs came back from the owner with faults a script can find. The crew now finds them first and sends such a pack back to work.

## Outcome

- `shorts-check.mjs`: `ranges` lists clean ranges, `plan` checks the chosen ones, `run` listens to the finished files. The crew reads the result on each tick.
- Causes found: times typed by hand; a transcript that loses its full stops when a chunk begins mid sentence (now made again with other cuts); Shorts that share a
  stretch of the lesson; a last sound step that let peaks through (+3.4 dB measured, now a limiter: -2.2 dB on the same file).
- **EFMP-301 4.1, the real cause of "unclear audio":** the lesson's voice runs ahead of the picture from about 2:15, 17 s by minute 5, and cannot be made out
  after about 5:40. Its Shorts were cut from it, so their words and pictures do not match. The picture still follows `narration.mp4`, so putting that sound
  back repairs the lesson without a new render. The three GENG-300 lessons are in step.
- GENG-300 1.2: the owner's check is open again (`qa.json` removed); two Shorts already uploaded private are listed under `withdrawn`, the lesson upload stays.
- `preview.mjs` could not find its key in the crew's checkout, so no remade pack would have reached the page.

## Handoff (for CEO and agents)

- **Shipped:** in a pull request; the merge waits for the owner's word. `crew packs off` is set since 2027-01-02 19:59 PKT.
- **Checked:** crew and unit tests; the check run on the real files of all four packs; seven finished Shorts transcribed; the new sound step on one real Short.
  **Not checked:** a full remake by the crew, and the sound by a human ear.
- **After the merge:** `crew reject-pack geng-300 1 2 qa` with the owner's note, then `crew packs on`.
- **Respect:** never type a Short's time by hand; never change a lesson that is uploaded; all four packs come back to the owner before anything is uploaded.
- **Owner, optional:** delete the two withdrawn private Shorts in YouTube Studio.
