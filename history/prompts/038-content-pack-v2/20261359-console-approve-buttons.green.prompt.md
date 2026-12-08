---
id: 20261359
title: Approve and reject pack gates from the console
stage: green
date: 2026-12-08
surface: agent
model: claude-opus-5-5
feature: 038-content-pack-v2
branch: feature/038-console-shows-files
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/0040
  pr: https://github.com/channayousif/mega-textbook-for-B.Ed-2026/pull/1065
files:
  - supabase/migrations/0061_owner_queue_pack_gate.sql
  - scripts/crew/media.mjs
  - scripts/crew/crew.mjs
  - scripts/crew/owner-queue.mjs
  - src/pages/app/admin/content-packs.tsx
  - src/pages/app/admin/decisions.tsx
  - src/lib/ownerDecisions.ts
  - tests/crew/pack-gates.test.mjs
  - .claude/skills/studio-pack/SKILL.md
tests:
  - npm run test:crew (269 pass, 0 fail)
  - vitest ownerDecisions, media-pack-review, media-pack-system (23 pass)
  - tsc --noEmit (no errors in the changed files)
---

## Prompt

yes, add approve buttons

## Response snapshot

The three pack owner gates (script, cut points, Shorts) were CLI commands on the host. They now use
the Feature 035 Decisions route. The crew tick lists each pack waiting at a gate in `board.packs.gates`
with the sha256 of the file decided on (script.md, cuts.json, highlights.json); `buildOwnerQueue`
turns them into `pack_gate` items (digest = that sha). The Content packs page shows "Your decision" in
the waiting stage, under the files: Approve, Reject with a note, and for Shorts a tick list of
candidates. It calls `record_owner_decision`; decisions-sync applies it with the new
`crew approve-pack` / `crew reject-pack` commands, which store the decision in media.json approvals
against the current sha. `packNeeds` then queues a pack job whose brief opens with the owner's
decision: check the sha, record the approval exactly (`pack.mjs approve-script`, `debrand.mjs confirm`,
or `"approved": true` on the ticked Shorts) or revise to the note, then carry on. A decision on an
older file is refused or ignored. The Decisions page lists these items and links to the packs page.

Fixed on the way: pack job ids had no topic, so several topics of one unit (GENG-300 Unit 1) shared
one id and one loop guard; pack ids now end in `-tNN`.

Migration 0061 widens `owner_queue_kind_check` to allow `pack_gate`. Applied to the live database
before merge (backward compatible) so the first tick after merge cannot fail the queue snapshot.

## Outcome

- ✅ Impact: the owner can approve or reject every pack gate from a phone, beside the files.
- 🧪 Tests: 269 crew tests and 23 unit tests pass; new tests/crew/pack-gates.test.mjs.
- 📁 Files: migration 0061, crew media/crew/owner-queue, the two admin pages and decisions lib, skill.
- 🔁 Next prompts: after merge, confirm the EFMP-301 4.1 cut points from the page as the first real run.
- 🧠 Reflection: the approval file is still written in git by a crew job, so git stays the record.

## Handoff (for CEO and agents)

- Shipped: console approve/reject for pack gates via owner_decisions; crew approve-pack/reject-pack.
- Decisions to respect: a pack approval is the owner's; a worker records it only when its brief names
  it and the sha matches. Pack job ids now carry `-tNN`.
- Pending: PR #1065 review and merge (reviewer account). Migration 0061 already live.
- Issues: none.
