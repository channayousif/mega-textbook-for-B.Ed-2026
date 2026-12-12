---
id: 20261435
title: Cross-posting queue, owner-approved, five hours apart
stage: green
date: 2026-12-12
surface: agent
model: claude-opus-5-5
feature: none
branch: feat/crosspost-queue
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/decisions/log.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/social/crossposts.mjs
  - scripts/notebook-studio/social-post.mjs
  - scripts/crew/owner-queue.mjs
  - scripts/crew/decisions-sync.mjs
  - scripts/crew/crew.mjs
  - scripts/crew/tick.sh
  - src/lib/ownerDecisions.ts
  - src/pages/app/admin/decisions.tsx
  - supabase/migrations/0062_owner_queue_crosspost.sql
  - tests/crew/crossposts.test.mjs
  - specs/decisions/log.md
tests:
  - node --test tests/crew/*.test.mjs (342 pass, 6 new)
  - npx vitest run tests/unit/ownerDecisions.test.mjs tests/unit/media-pack-decisions.test.mjs (13 pass)
  - crossposts.mjs sync on the repo ledgers into a scratch state file (26 candidates)
---

## Prompt

course pack videos, shorts and audios should be uploaded to their own playlists with Course full Name and code on youtube. check if everything is being uploaded to other platforms also.

(Answers: Shorts to Reels/TikTok, lessons to FB/LinkedIn, finish the teaser backlog, "schedule them to publish when possible with at least 5 hours gap between them.")

## Response snapshot

**Audit:**
- The daily update cards reach Facebook, Instagram and LinkedIn (15 of 15).
- Teaser Shorts were cross-posted only by hand, and only partly: of 22 public teasers, Instagram has
  12, Facebook 13, TikTok 13 and LinkedIn 7.
- Study Studio videos and pack videos were on YouTube only.

**Part 2 (this PR; course playlists are #1177):**
- **`scripts/social/crossposts.mjs`** is a host-side queue.
  - `sync` lists public teaser Shorts (Instagram, Facebook, TikTok, LinkedIn), public or placed Study
    Studio videos (Facebook Page video, LinkedIn) and pack lessons and Shorts from `links.json`, each
    as `proposed`.
  - A platform the teaser ledger already records counts as posted.
  - `approve` and `reject` record the owner's decision.
  - `run` posts at most one platform of one approved video. It waits until that platform's last post,
    the daily cards included, is at least 5 h old, then applies social pacing. Each post is a durable
    action (`crosspost:<key>:<platform>`) in the action ledger, so a crash never double-posts.
- **`social-post.mjs postVideo`** takes the caller's caption, and adds Facebook Page video for
  landscape lessons.
- **Owner queue:** kind `crosspost` (`crew crosspost` / `crew reject-crosspost`). Its item key has
  one colon only, as the 0059 check requires.
- **The Decisions page** shows a "Cross-posts" group with the caption and platforms.
- **Migration 0062** widens `owner_queue_kind_check` to include `crosspost`. It must be live before
  this merges, as 0061 was.
- **D-2026-0111** records the ruling.

## Outcome

- ✅ Impact: every public video can reach the other platforms, with the owner's approval and 5 h spacing.
- 🧪 Tests: 342 crew tests (6 new) and 13 decision-library tests pass. A live sync listed 26
  candidates: 15 teasers and 11 Studio lessons.
- 📁 Files: as listed.
- 🔁 Next prompts: the owner approves, and 0062 is applied to the live database before merge. Then the
  owner decides the 26 cards on /app/admin/decisions.
- 🧠 Reflection: a database check constraint is part of the contract. A key format that passes in
  code can break the whole queue snapshot.

## Handoff (for CEO and agents)

- Shipped: the cross-post queue and its owner gate.
- Decisions to respect:
  - D-2026-0111: owner approval per video, at least 5 h per platform.
  - TikTok lands as a draft.
- Pending:
  - The owner approves.
  - Migration 0062 goes live before merge.
- Issues: none.
