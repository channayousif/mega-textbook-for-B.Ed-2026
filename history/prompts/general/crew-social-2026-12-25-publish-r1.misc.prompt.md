---
id: crew-social-2026-12-25-publish-r1
title: Social publish retry, 2026-12-24 feature post LinkedIn live
stage: misc
date: 2026-12-28
surface: agent
model: claude-sonnet-5-5
feature: none
branch: crew/social-2026-12-25-publish-r1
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
  - history/prompts/general/crew-social-2026-12-25-publish-r1.misc.prompt.md
tests:
  - node scripts/social/updates.mjs snapshot (wrote specs/social/updates.json)
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

One approved post, 2026-12-24-feature. `publish` retried only LinkedIn (Facebook and Instagram were already posted and not touched):
- Facebook posted (earlier): https://www.facebook.com/1404300426106517_122121001215545614
- Instagram posted (earlier): https://www.instagram.com/p/DhXhmWBDTnH/
- LinkedIn posted: https://www.linkedin.com/feed/update/urn:li:share:7543078396851994624/

No SOCIAL-HOLD: no platform failed or reported unknown.

## Outcome

- ✅ Impact: 2026-12-24-feature is now posted on all three platforms.
- 🧪 Tests: snapshot written; check:content all gates passed.
- 📁 Files: specs/social/updates.json, this PHR.
- 🔁 Next prompts: none pending for this post.
- 🧠 Reflection: the earlier LinkedIn hold was only our pacing cap.

## Handoff (for CEO and agents)

- Shipped / changed: LinkedIn post for 2026-12-24-feature; ledger snapshot committed.
- Decisions the team must respect: none new.
- Pending / next owner: nothing; no approved post waits.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Graders run and results (PASS/FAIL): check:content PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none.
