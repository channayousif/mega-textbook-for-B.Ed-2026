---
id: crew-social-2026-12-29-publish
title: Social publish 2026-12-28 feature post to Facebook, Instagram and LinkedIn
stage: misc
date: 2026-12-29
surface: agent
model: claude-sonnet-5-6
feature: none
branch: crew/social-2026-12-29-publish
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
  - history/prompts/general/crew-social-2026-12-29-publish.misc.prompt.md
tests:
  - node scripts/social/updates.mjs check 2026-12-28-feature (pass)
  - node scripts/social/updates.mjs snapshot (wrote specs/social/updates.json)
  - npm run check:content (all 14 gates passed)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

One approved post, 2026-12-28-feature (approved by owner via web, 2026-12-29T10:51:31Z).
`updates.mjs publish 2026-12-28-feature` returned state `posted`, at 2026-12-29T11:03:22Z:

- Facebook posted: https://www.facebook.com/1404300426106517_122121856959545614
- Instagram posted: https://www.instagram.com/p/Dhh7O0SF6nr/
- LinkedIn posted: https://www.linkedin.com/feed/update/urn:li:share:7543632751560638465/

No platform failed or returned `unknown`, so there is no SOCIAL-HOLD.

## Outcome

- ✅ Impact: the approved platform update is posted on all three platforms.
- 🧪 Tests: post check passed; 14 content gates passed.
- 📁 Files: specs/social/updates.json, this PHR.
- 🔁 Next prompts: none for this post.
- 🧠 Reflection: nothing to retry.

## Handoff (for CEO and agents)

- Shipped / changed: 2026-12-28-feature on Facebook, Instagram and LinkedIn; ledger snapshot committed.
- Checked (local / CI / live, or "not checked"): local gates passed; CI not checked (not pushed); live permalinks returned by the publish command, pages not opened.
- Decisions the team must respect: do not repost this post.
- Pending / next owner: none.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Graders run and results (PASS/FAIL): check:content PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none.
