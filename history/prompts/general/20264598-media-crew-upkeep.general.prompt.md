---
id: 20264598
title: Media and crew upkeep, cluster 9
stage: general
date: 2026-12-24
surface: agent
model: claude-opus-5-6
feature: null
branch: fix/media-crew-upkeep
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: null
  ticket: "#1015, #1163, #1164"
  adr: null
  pr: null
files:
  - scripts/notebook-studio/describe.mjs
  - scripts/media/pack/debrand.mjs
  - scripts/notebook-studio/audio-to-video.mjs
  - .claude/skills/generate-figures/SKILL.md
  - .claude/skills/media-studio/SKILL.md
  - .claude/skills/studio-teaser/SKILL.md
  - .claude/skills/studio-media/SKILL.md
  - .claude/skills/studio-pack/SKILL.md
tests:
  - vitest media-kaggle-encode, media-pack-scripts, notebook-studio-describe, notebook-studio-media (48 pass)
  - node --test tests/crew/*.test.mjs (387 pass)
  - node scripts/check-ruling-citations.mjs (0 findings)
---

## Prompt

Organize into clusters and start solving.

(The clusters are listed in PHR 20264597. This is cluster 9.)

## Response snapshot

- #1015: video descriptions now find the outcomes under "Course outcomes" too. Six courses were affected, not five (GUHQ-400 as well). An outcome that runs over two lines is no longer cut.
- #1163: four skill lines brought in step with the later rulings.
- #1164, part: the NotebookLM trim and the audio-brief encode go to Kaggle CPU when longer than a minute.

## Outcome

- Impact: fuller descriptions for new uploads; long encodes no longer risk the crew's 3 GB cap.
- Tests: listed above; both encoders were also run once through Kaggle with generated clips.
- Next: measure the teaser assembler and `reframe.mjs`, which handle clips of about a minute and stay local for now.

## Handoff (for CEO and agents)

- Shipped: #1015 and #1163 closed; #1164 stays open for the measurement above.
- Decisions to respect: D-2026-0110 (no silent local fallback after a Kaggle failure).
- Pending: the public teasers of GQUR-301, GUHQ-301, EFMP-409 and GENT-401 were published without their outcomes. Their live descriptions were not touched; updating them is the owner's call.
- Issues affected: #1015, #1163, #1164.
