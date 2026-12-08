---
id: 20261358
title: Content pack console shows each stage's files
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
  pr: null
files:
  - scripts/media/pack/review.mjs
  - scripts/media/pack/pack.mjs
  - scripts/media/pack/README.md
  - src/lib/contentPacks.ts
  - src/pages/app/admin/content-packs.tsx
  - tests/unit/media-pack-review.test.mjs
  - .claude/skills/studio-pack/SKILL.md
tests:
  - vitest media-pack-review, media-pack-system, media-pack-scripts (32 pass)
  - tsc --noEmit (no errors in the changed files)
  - live pack.mjs sync efmp-301 4 1 uploaded 22 review files; cut stills checked by eye
---

## Prompt

on/app/admin/content-packs page things are difficult to understand and verify, files or scripts should be displayed there.

## Response snapshot

The console showed only statuses, a generic checklist and a command per stage; the script, cut points
and Short candidates lived only on the crew host. Now `pack.mjs sync` (which every crew pack job
already runs last) gets the row id back and uploads a review bundle to the private
`content-pack-uploads` bucket at `<pack>/<stage>/review-<name>`, replaced on each sync:
topic.json, angle.md, script.md and its approval, NotebookLM mind map, infographic, deck and narrator
transcript, three overview stills, cuts.json with stills of the title slide, the last kept frame and
the removed end card, highlights.json with an opening still per candidate, and metadata, QA, links and
performance files. Video never goes to the bucket (its MIME list has none), only stills.

The page shows these under "What this stage made" in each stage: images inline with captions, text
and JSON readable in place (cuts.json as plain sentences, highlights.json as a table, the approval as
one line), PDFs through signed links. A banner at the top lists every stage waiting for the owner.
The files to judge open on their own when a stage waits for the owner.

## Outcome

- ✅ Impact: the owner can read the script and check the cut points on the page instead of the host.
- 🧪 Tests: 32 unit tests pass; live sync of the EFMP-301 Unit 4 Topic 1 sample uploaded 22 files.
- 📁 Files: new review.mjs and its test; pack.mjs sync, the console page and lib, README, skill.
- 🔁 Next prompts: approving the script, cut points and Shorts from the page (needs a host step that
  turns a page approval into the committed approval files).
- 🧠 Reflection: the owner gates are still CLI commands; showing the files is half of verifying.

## Handoff (for CEO and agents)

- Shipped: review bundle upload in `pack.mjs sync`; file viewer on /app/admin/content-packs.
- Decisions to respect: review files are named `review-*` and overwritten each sync; owner uploads keep
  timestamped names. Never upload video to the bucket.
- Pending: owner approval buttons on the page (proposed, not built). The EFMP-301 sample already has
  its files on the console from a live sync.
- Issues: none.
