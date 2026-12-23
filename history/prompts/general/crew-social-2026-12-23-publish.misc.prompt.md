---
id: crew-social-2026-12-23-publish
title: Social publish 2026-12-23 feature post, LinkedIn live, FB and IG paced
stage: misc
date: 2026-12-23
surface: agent
model: claude-sonnet-5-5
feature: none
branch: crew/social-2026-12-23-publish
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
  - history/prompts/general/crew-social-2026-12-23-publish.misc.prompt.md
tests:
  - node scripts/social/updates.mjs snapshot (wrote specs/social/updates.json)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task. (Brief: publish every approved social post with `node scripts/social/updates.mjs publish <id>`, print results, SOCIAL-HOLD on repeated failure or unknown platform, snapshot and commit `specs/social/updates.json` with the PHR.)

## Response snapshot

One approved post, 2026-12-23-feature (approved by owner via web). First publish: LinkedIn posted (urn:li:share:7541492676433457152); Facebook (code 324 missing or invalid image) and Instagram (9004 media could not be fetched) failed, although the card URL returned HTTP 200 right afterwards. Retry was blocked by pacing (hourly cap of 1): Facebook next at 2026-12-23T15:20Z, Instagram at 15:21Z.

## Outcome

- ✅ Impact: LinkedIn live; Facebook and Instagram left for the next publish run.
- 🧪 Tests: snapshot written.
- 📁 Files: specs/social/updates.json, this PHR.
- 🔁 Next prompts: next publish run after 15:21Z.
- 🧠 Reflection: first FB/IG failure looked like a card fetch race right after upload.

## Handoff (for CEO and agents)

- Shipped / changed: LinkedIn post for 2026-12-23-feature; ledger snapshot committed.
- Decisions the team must respect: no unknown platforms; nothing reposted to LinkedIn.
- Pending / next owner: Facebook and Instagram retry in the next publish run (after pacing window); if it fails again, inspect the card URL fetch.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: FB 324 and IG 9004 on a reachable URL (transient).
- Graders run and results (PASS/FAIL): none run beyond snapshot.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): retry after pacing window.
