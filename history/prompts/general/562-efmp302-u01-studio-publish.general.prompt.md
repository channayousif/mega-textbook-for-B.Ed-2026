---
id: 562
title: EFMP-302 U1 studio publish
stage: general
date: 2026-12-24
surface: crew
model: claude-sonnet-5-5
feature: none
branch: crew/efmp-302-u01-studio_publish
user: crew
command: studio_publish
labels: [claude, studio-media]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/efmp-302/media-unit-01.json
  - specs/studio/efmp-302/unit-01.json
tests:
  - node scripts/check-studio-manifest.mjs
---

## Prompt

Crew job efmp-302-u01-studio_publish: advance the ten owner-approved EFMP-302 Unit 1 Study Studio items to approved, publish one video at a time through youtube.mjs publish, place them.

## Response snapshot

Advanced all ten keys to approved. Published t1-en-audio-p1 (1EDcts9vRag), advanced it to public and placed it. The next publish was held by pacing until 2026-12-24T11:18:55Z.

## Outcome

- Impact: 1 of 10 items public and placed; 9 remain approved.
- Tests: check-studio-manifest OK.
- Files: media ledger and unit manifest.
- Next prompts: rerun studio_publish after the hold.
- Reflection: place-media needs the lowercase course slug.

## Handoff (for CEO and agents)

- Shipped: ten items approved, t1-en-audio-p1 public and placed.
- Pending: nine items at approved (t1-en-video QzGr0miwe4c next), one publish per hour; crew reruns after 2026-12-24T11:18:55Z.
- Note: place-media.mjs takes `efmp-302` (lowercase); `EFMP-302` crashes.
