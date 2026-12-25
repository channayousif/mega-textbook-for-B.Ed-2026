---
id: 20264612
title: Lecture Studio, pilot script and admin page
stage: general
date: 2026-12-25
surface: agent
model: claude-opus-5-6
feature: 041-lecture-studio
branch: feat/lecture-studio
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/041-lecture-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/041-lecture-studio/
  - specs/studio/lectures/c06-1/script.json
  - scripts/media/lecture/script.mjs
  - scripts/media/lecture/sync.mjs
  - src/pages/app/admin/lecture-studio.tsx
  - src/lib/lectureStudio.ts
  - src/components/Teleprompter/
  - supabase/migrations/0065_lecture_studio.sql
  - video-studio/remotion/src/lecture/
  - .claude/skills/studio-lecture/SKILL.md
  - ops/development/README.md
tests:
  - tests/unit/lectureStudio.test.mjs
  - tests/rls/lecture-studio.test.mjs
  - tests/e2e/admin-lecture-studio.spec.ts
---

## Prompt

> Do you have video editing skills, I am planning to record my lecture series, want professional videos based on refined topics from teaching license track. A full workflow from script to finished video. You will provide script with directions, will give the video and you will edit it into a professional video. Search for tools, plugins, sound effects, animation tools, transitions , text effects, and other visual hooks , some resources can be fetched from web and some can be generated with our existing tools if required. Research properly on engaging educational videos.

> Add Lecture Studio in admin dashboard for to manage, work and be information. Add it in our plan too

> Yes, build it (Recommended)

> Yes (to keeping the database in memory with a 3 GB limit)

## Response snapshot

Wrote the pilot script for C06 (34 lines, about 6 minutes), its checker and shooting script, a 43-second
silent style sample, and the Lecture Studio page with teleprompter, line notes, timed preview notes,
version-bound approvals, series plan and guide. Set the live database to stay out of swap.

## Outcome

- ✅ Impact: the owner can read, note, approve and rehearse a lecture script from a phone.
- 🧪 Tests: unit tests pass; the page was driven at 1280 and 360 px with stand-in data, with no axe
  violation and no sideways scroll; the migration was run in a rolled-back transaction.
- 📁 Files: listed above.
- 🔁 Next prompts: approve the script; send the 30-second test recording; build the edit engine.
- 🧠 Reflection: a scroll box with padding taller than its row covered the buttons below it. Only a real
  click found it.

## Handoff (for CEO and agents)

- **Shipped:** Feature 041 part 1. Agents use the `studio-lecture` skill.
- **Decisions to respect:** real recording only, no change to the owner's face, body or voice; raw files in
  Drive and `~/studio-media/lectures/`, never in git; decisions are taken in the studio, not in
  `owner_queue`; nothing on the page can publish a video.
- **Database:** migration 0065 must be on the shared Supabase before CI runs the RLS and browser tests.
- **Server:** Supabase containers no longer use swap. The setting is lost if a container is recreated; see
  `ops/development/README.md`.
- **Pending, owner:** approve the script, and send the 30-second test.
- **Pending, Claude:** T007 to T011 in `specs/041-lecture-studio/tasks.md`.
- **ADR suggestion:** real-presenter lectures beside the generated packs of ADR-0040. Not written; it needs
  the owner's consent.
