---
id: 20261467
title: Claude on for two hours and media jobs first
stage: general
date: 2026-12-22
surface: agent
model: claude-sonnet-5-5
feature: none
branch: main
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - none (crew state only)
tests:
  - none
---

## Prompt

turn on Claude for 2 hours and prioritise media creation jobs,

## Response snapshot

Set the crew `claude` worker to `ok` under `tick.lock` and scheduled `crew-claude-off.timer` to set it `down` two hours later. Ran `crew prioritise` so the courses with queued media jobs (studio_media, teaser_clips, flashcards, slides, plan_illustrations, refresh_figures) come first. No tick was run by hand.

## Outcome

- ✅ Impact: media jobs launch ahead of other work while `claude` is on.
- 🧪 Tests: none.
- 🔁 Next prompts: restore the previous priority (GNAS-301 > GENG-300) when the media work is done, if wanted.
- 🧠 Reflection: the crew orders launches by the course priority list, then stage.

## Handoff (for CEO and agents)

- Shipped: nothing in the repo.
- Decisions to respect: previous priority was `GNAS-301 > GENG-300`; `claude` goes back to `down` about 12:45 PKT on 2026-12-22.
- Pending: commit this record with the next PR; the owner decides when to restore the old priority.
- Issues affected: none.

## Follow-up (same session)

Prompt: "specially teaser clips are the priority, ignore any restrictions for now."

Put LICENCE-D (the only teaser with an approved script) first in `crew prioritise`. The owner chose to loosen the media hours and the hourly cap: wrote `~/.config/mega-book/media-limits.json` (hours open 24 h, `gflow.video` and `gflow2.video` `perHourCount` 12) and scheduled `crew-limits-restore.timer` to delete it after 2 hours. The 6-minute gap, the daily and monthly credit pools, script approval and private-only uploads were not changed. The media-hours window is shared by every channel, so YouTube and social pacing also lost their hours limit until the restore.
