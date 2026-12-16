---
id: crew-social-2026-12-14-roundup
title: Social roundup 2026-12-16 content post published
stage: misc
date: 2026-12-16
surface: agent
model: claude-sonnet-5-5
feature: none
branch: crew/social-2026-12-14-roundup
user: crew
command: social-updates
labels: [claude]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/social/updates.json
  - history/prompts/general/crew-social-2026-12-14-roundup.misc.prompt.md
tests:
  - "node scripts/social/updates.mjs check 2026-12-16-content: pass"
  - "npm run check:content: all 14 content gates pass"
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Collect made one content draft (2026-12-16-content, four highlights) and no feature draft. Three generated lines were wrong and were rewritten with `updates.mjs copy`: the GENT-401 teaser was called a 30-second video (its QA record says 40.5 s), EFMP-408 read "1 new pictures and diagrams", and EFPG-402 repeated "Unit 3". The card was rendered and read, the post approved as auto (pilot is over) and published to Facebook, Instagram and LinkedIn.

## Outcome

- ✅ Impact: today's deployed work is announced on three platforms.
- 🧪 Tests: draft check passes; all 14 content gates pass.
- 📁 Files: ledger snapshot and this PHR.
- 🔁 Next prompts: fix the copy generator in scripts/social/updates.mjs (separate job).
- 🧠 Reflection: the built-in checks do not catch plural, duplicate-title or video-length errors.

## Handoff (for CEO and agents)

- Shipped / changed: 2026-12-16-content posted on Facebook, Instagram and LinkedIn.
- Decisions the team must respect: none new.
- Pending / next owner: `highlight()` in scripts/social/updates.mjs hardcodes "30-second" for teasers, does not handle a count of 1 for figures, and repeats "Unit N" when the event title already starts with it. Read generated content lines before publishing until fixed.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: three generator wording errors, all passing `check`.
- Graders run and results (PASS/FAIL): social draft check PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): unit test `highlight()` for count 1 and titles with a "Unit N:" prefix.
