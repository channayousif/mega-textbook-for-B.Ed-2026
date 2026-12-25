---
id: crew-social-2026-12-25-publish
title: Social publish 2026-12-24 feature post, FB and IG live, LinkedIn paced
stage: misc
date: 2026-12-25
surface: agent
model: claude-sonnet-5-6
feature: none
branch: crew/social-2026-12-25-publish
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
  - history/prompts/general/crew-social-2026-12-25-publish.misc.prompt.md
tests:
  - node scripts/social/updates.mjs snapshot (wrote specs/social/updates.json)
  - npm run check:content (all 14 gates passed)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

One approved post, 2026-12-24-feature (approved by owner via web, 2026-12-25T05:22Z). Publish results:
- Facebook posted: https://www.facebook.com/1404300426106517_122121001215545614
- Instagram posted: https://www.instagram.com/p/DhXhmWBDTnH/
- LinkedIn failed once: paced, hourly cap of 1 reached, next at 2026-12-25T12:14:53Z.

LinkedIn was not retried inside the pacing window.

## Outcome

- ✅ Impact: Facebook and Instagram live; LinkedIn left for the next publish run.
- 🧪 Tests: snapshot written; content gates passed.
- 📁 Files: specs/social/updates.json, this PHR.
- 🔁 Next prompts: next publish run after 12:14Z.
- 🧠 Reflection: the LinkedIn failure is our own pacing limit, not a platform error.

## Handoff (for CEO and agents)

- Shipped / changed: 2026-12-24-feature on Facebook and Instagram; ledger snapshot committed.
- Decisions the team must respect: do not repost Facebook or Instagram.
- Pending / next owner: LinkedIn retry in the next publish run, after 2026-12-25T12:14:53Z.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: LinkedIn held by the hourly cap.
- Graders run and results (PASS/FAIL): check:content PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none.
