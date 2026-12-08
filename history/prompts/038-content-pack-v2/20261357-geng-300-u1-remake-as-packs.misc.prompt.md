---
id: 20261357
title: GENG-300 Unit 1 remade as Content Pack v2
stage: misc
date: 2026-12-08
surface: agent
model: claude-opus-5-5
feature: 038-content-pack-v2
branch: studio/geng-300-u1-packs
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/0040
  pr: null
files:
  - specs/studio/packs/geng-300/unit-01/topic-01/topic.json
  - specs/studio/packs/geng-300/unit-01/topic-01/pack.json
  - specs/studio/packs/geng-300/unit-01/topic-02/topic.json
  - specs/studio/packs/geng-300/unit-01/topic-02/pack.json
  - specs/studio/packs/geng-300/unit-01/topic-03/topic.json
  - specs/studio/packs/geng-300/unit-01/topic-03/pack.json
tests:
  - node scripts/media/pack/pack.mjs status geng-300 1 1..3 (intake done, next stage angle)
---

## Prompt

redo all those geng 300 videos, follow new instructions debranding and our four character cast. those videos are according to old instructions and are generic notebooklm videos.

## Response snapshot

The six GENG-300 Unit 1 videos (three audio briefs, three video overviews) were made with the
Feature 029 Study Studio recipe: plain NotebookLM output with no debranding and no cast. The current
recipe is Content Pack v2 (Feature 038, ADR-0040, studio-pack skill): one pack per topic, a script the
owner approves, the NotebookLM Explainer trimmed by `debrand.mjs` after the owner confirms the cut
points, Gemini Task (Neon) assembly with the cast, `frame.mjs` brand frame, then Shorts, statics and
metadata.

Ran `intake.mjs geng-300 1 {1,2,3}` and wrote a `pack.json` per topic: Flow skipped (Gemini makes the
scenes), narration from NotebookLM, ElevenLabs allowed for short skit lines, and the cast set to all
four characters (Noor mentor, Sami trainee, Lena skeptic, Zara student). With `crew packs on` (already
on), the crew queues `pack_prep` for each topic once this merges.

## Outcome

- ✅ Impact: three GENG-300 Unit 1 packs exist on main once merged; the crew writes angle and script next.
- 🧪 Tests: pack.mjs status shows intake done and angle next for all three topics.
- 📁 Files: three topic.json and three pack.json under specs/studio/packs/geng-300/unit-01/.
- 🔁 Next prompts: owner approves each script (`pack.mjs approve-script`), then confirms cut points.
- 🧠 Reflection: the EFMP-301 Unit 4 Topic 1 sample pack still waits at cut-point confirmation, so no
  v2 lesson has been assembled end to end yet; GENG-300 will be the second and third run.

## Handoff (for CEO and agents)

- Shipped: pack intake and config for GENG-300 Unit 1 Topics 1-3.
- Decisions to respect: cast is all four characters for these packs (owner 2026-12-08). The old
  Feature 029 videos stay as they are (two public, four private) until the pack lessons replace them;
  do not approve the old GENG-300 Unit 1 Study Studio card.
- Pending: crew `pack_prep` writes angle.md and script.md (crew); script approval, cut-point
  confirmation, Shorts approval, QA and the public switch (owner).
- Issues: none.
