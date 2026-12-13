---
id: crew-social-2026-12-13-roundup
title: Social roundup 2026-12-13: content draft approved and published
stage: misc
date: 2026-12-13
surface: agent
model: claude-opus-5
feature: 031-social-updates
branch: crew/social-2026-12-13-roundup
user: crew
command: crew job social-2026-12-13-roundup
labels: [claude_crew, social_roundup]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/social/updates.json
tests:
  - updates.mjs check 2026-12-13-content: pass
  - npm run check:content: all 14 content gates pass
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

Brief task (verbatim): Make today's social roundup of deployed work. Run `node scripts/social/updates.mjs collect`. For each new draft: if it is a feature post, write the English and Urdu line for every highlight marked needs_copy from its PR (`gh pr view <n>`) with `node scripts/social/updates.mjs copy <id> <n> --en "..." --ur "..." --card-en "..." --card-ur "..."` (the caption line explains the change in plain words for an ordinary reader, at most 320 characters; the card line is at most 68; never edit the ledger file by hand); then `node scripts/social/updates.mjs check <id>` until it passes and `node scripts/social/updates.mjs render <id>`, and read the card image (nothing clipped, Urdu right to left, the address visible). A content draft: `node scripts/social/updates.mjs approve <id> --by auto` (the ledger refuses during the pilot; then leave it for the owner) and `node scripts/social/updates.mjs publish <id>`. A feature draft: stop at the rendered card; the owner approves it. Follow the social-updates skill. Never post anything that is not approved; never approve a feature post yourself (only the owner does, with `crew post <id>`). When done, run `node scripts/social/updates.mjs snapshot` and commit `specs/social/updates.json` with your PHR.

## Response snapshot

`collect` added one content draft, 2026-12-13-content (GUHQ-400 Fehm-e-Quran - II course, 4 units, 4 Urdu translations, EFPG-402 Teaching of Science teaser). No highlight was marked needs_copy, so no PR copy was written. `check` passed and `render` produced the card; the JPEG was read: nothing clipped, Urdu right to left, textbook.com.pk visible. `approve --by auto` was accepted by the ledger (pilot flag off), and `publish` posted to Instagram; Facebook and LinkedIn were refused by the daily pacing cap (next allowed 2026-12-13T19:00Z) and stay queued for the next publish. Snapshot written to specs/social/updates.json.

## Outcome

- ✅ Impact: Content post published on Instagram; Facebook and LinkedIn remain queued for the next publish run.
- 🧪 Tests: updates.mjs check passed; npm run check:content passed all 14 gates.
- 📁 Files: specs/social/updates.json
- 🔁 Next prompts: a later publish run should retry Facebook and LinkedIn for 2026-12-13-content.
- 🧠 Reflection: The pacing cap is the only reason the roundup is not fully posted; the skill says a failed platform is retried on the next publish and a posted one is never repeated.

## Handoff (for CEO and agents)

- Shipped / changed: 2026-12-13-content approved and published on Instagram; ledger snapshot committed.
- Decisions the team must respect: feature posts are approved only by the owner; never approve a feature post from the crew.
- Pending / next owner: Facebook and LinkedIn for 2026-12-13-content were paced out and will be retried by the next publish run (after 2026-12-13T19:00Z).
- Paperclip issues affected: none

## Evaluation notes (flywheel)

- Failure modes observed: platform pacing cap blocks a second platform post in the same day.
- Graders run and results (PASS/FAIL): check PASS; check:content PASS
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none
