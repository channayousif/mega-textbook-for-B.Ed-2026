---
id: 20261350
title: Teaser Shorts stop advertising after the hook (recipe teaser@4, 90/10)
stage: green
date: 2026-12-01
surface: agent
model: qwen
feature: 029-notebook-studio
branch: studio/teaser-value-first
user: M Yousif Channa
command: none
labels: [board-direct, qwen, notebook-studio, media-studio, youtube-shorts]
links:
  spec: specs/029-notebook-studio/spec.md
  ticket: null
  adr: history/adr/0040-content-pack-v2-supersedes-the-teaser-model.md
  pr: null
files:
  - specs/studio/recipes/teaser@4.json
  - specs/studio/recipe.schema.json
  - specs/studio/teaser-script.schema.json
  - specs/studio/recipes/README.md
  - specs/studio/teasers/efmp-408.json
  - specs/studio/teasers/efmp-409.json
  - specs/studio/teasers/efpc-411.json
  - specs/studio/teasers/efpg-402.json
  - specs/studio/teasers/gcce-400.json
  - specs/studio/teasers/gent-401.json
  - specs/studio/teasers/media-teasers.json
  - scripts/media/recipes.mjs
  - scripts/media/brand.mjs
  - scripts/notebook-studio/teaser.mjs
  - scripts/notebook-studio/assemble-teaser.mjs
  - scripts/crew/media.mjs
  - .claude/skills/studio-teaser/SKILL.md
  - .claude/skills/media-studio/SKILL.md
  - specs/decisions/log.md
  - tests/unit/notebook-studio-teaser.test.mjs
tests:
 - vitest tests/unit/notebook-studio-teaser.test.mjs: 36 passed (36) via scripts/heavy.sh
 - QG0 over all 25 teaser scripts: 0 failures (6 on teaser@4, 12 on teaser@3, 7 pre-recipe pilots)
 - npm run check:content: 14 of 14 gates pass (check:content-status needed npm run build:content-status in this fresh worktree)
 - npm run check:no-em-dash, check:studio, check:docs-sync: pass
---

## Prompt

show me current configs of course teaser creation flow, we have to ADD SOME VALUE FOR THE VIEWERS AFTER hook, here this flow feels awkward that we start advertising ourselves immediately after the hook, add some value for viewers, give some knowledge after it. follow 90/10 rule 90% value 10% CTA and branding, as already instructed for course pack flow

Clarifications the owner gave when asked:

- "it was work in progress by claude but its quota exhausted before finalisation" (on where the course pack 90/10 instruction came from)
- "Rewrite the 3 scripted only" (retroactive scope; the real number in the ledger was six)
- "Allow unit topic pages" (fact source for the new value lines)
- "shot duration may be increased as per need, a three second endcard, and small shoutout pills during video with logo." (the 10% brand budget)
- "Fresh branch off origin/main"

## Response snapshot

The configs explained the awkwardness exactly as the owner felt it. QG0 (`checkScript`) only asserted
"shot 1 is the hook" and "shot 5 is the call to action", and the beat vocabulary had no value beat at
all, so every script landed on `hook -> learn -> learn -> why -> cta`. In practice shots 2-4 inventoried
the syllabus and shot 5 was always the same sentence: "پورا کورس مفت پڑھیں textbook ڈاٹ کام ڈاٹ پی کے
پر۔ لنک نیچے ہے۔" That is roughly 5 s of a 29 s Short sold out loud, plus a 3 s end card and three 2.2 s
follow pills.

The Feature 038 rule the owner referred to is D-2026-0104 ("Packs, not adverts. About 90% teaching value,
10% brand"). Only the pack branch had it in prose, and its `PROMPTS.md` carries a TODO to lift the rule
into a gate, so there was nothing to import; I made the rule machine-checked for teasers.

Design: keep **five shots**. The schema, the ledger and the assembler all hardcode five, and Veo Lite
clips are fixed at 8 s with no duration argument, so a sixth shot would cost 10 credits and a rebuild of
three files. Instead the branding leaves the voice entirely. teaser@4 is:

- beats `hook -> value -> value -> value -> value`, and the recipe owns that order through a new `beats`
  field, so the shot-count or beat-shape never has to be edited in code again;
- `brand_in_narration: false` with a `brand_words` list (English and Urdu), checked per spoken line;
- `branding`: a 3 s end card that carries the ask, plus a small logo shoutout pill (kit mark and address,
  no ask) shown 2.2 s in three windows.

A used recipe is never edited, so this is a new immutable `teaser@4.json` and `CURRENT_TEASER_RECIPE`
moved to it. `checkScript` now defers the beat assertions to the recipe: a script whose recipe declares
`beats` is governed by it, one without falls back to the old two assertions, which is what keeps the
seven pre-recipe pilots and the twelve teaser@3 scripts valid, so no published evidence reopens.

The assembler gained `shoutoutPillSvg` (the real kit mark from `static/img/kit/icon-color.svg` plus the
address on a paper pill) and reads both the end-card length and the pill from the recipe, so a teaser@1-@3
render still reproduces today's output byte for byte.

Six scripts were still at `scripted` and unrendered, so they cost nothing to rewrite: EFMP-408, EFMP-409,
EFPC-411, EFPG-402, GCCE-400, GENT-401. Each now teaches four concrete things lifted from its own unit
pages (validity belongs to the inference, the Table of Specifications, difficulty index 0.90 versus 0.15,
the exit ticket; pragmatism, the six places a policy stalls, literacy at 38.9%; one or two observation
dimensions per visit, the 10-15 minute briefing, teacher-talk minutes, specific feedback; inductive versus
deductive and the magnet misconception, low-cost materials; three dimensions of citizenship, fundamental
rights above ordinary law, liberty under the rule of law, the five checks before sharing; demand plus
deliverable cost, fixed versus variable, the month-end budget check, the pitch that starts on the problem).
Those topic pages were added to `sources`, and each key was rehashed, which reopens it for owner approval.

Result: about 3 s of 32 s carries the brand, and it is never spoken. That is the 90/10 the owner asked for,
with no extra credits and no schema surgery.

## Outcome

- ✅ Impact: the teaser lane teaches before it sells, and QG0 refuses a script that does not, so the rule
  survives the next session instead of living in prose.
- 🧪 Tests: 36 unit tests pass; QG0 clean on all 25 scripts; all 14 content gates pass; em-dash, studio
  manifest and docs-sync pass.
- 📁 Files: one new recipe, two schemas, six rewritten scripts, the ledger, three scripts, two skills, the
  decision log, four new tests.
- 🔁 Next prompts: owner re-approves the six keys at the new hashes; then clip generation for them.
- 🧠 Reflection: the awkwardness was a gate gap, not a taste problem. Where a rule exists only in a skill's
  prose, expect the next author to break it; the fix is a field on the recipe plus a finding in QG0.

## Handoff (for CEO and agents)

- Shipped / changed: recipe `teaser@4` is current (`CURRENT_TEASER_RECIPE`), value-first beats, brand speech
  banned from narration, recipe-driven end card and logo pill. Six scripts moved to it and rehashed. No
  credits spent, no clips, no uploads.
- Decisions the team must respect: **D-2026-0107** (value after the hook, about 90% teaching and 10% brand,
  branding on screen and never in the voice). teaser@1-@3 stay immutable and their published scripts stay as
  they are. ADR-0040 still retires new teaser work in favour of content packs; teaser@4 governs the lane that
  is live while the pack system is built, so do not treat this as a restart of teaser expansion.
- Pending / next owner:
  - owner: approve the six revised scripts, one command per key, e.g.
    `T advance efmp-408-ur script-approved --json '{"gates":{"script":{"verdict":"approve","by":"owner","date":"<today>"}}}'`
    and the same for efmp-409-ur, efpc-411-ur, efpg-402-ur, gcce-400-ur and gent-401-ur. They sit at
    `scripted`, so the rehash was legal and no Veo credit can be spent until the owner signs each new sha256
    (`advance` to `script-approved` refuses a hash mismatch);
  - owner: whether the pill should carry the mark plus address (current) or address only;
  - Claude or crew: generate clips for the six only after approval; keep the crew `teaser_script` brief on v4.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: `clean` was used in `recipes.mjs` before it was imported (ReferenceError at the
  first brand check); the brand test expected `مفت` but the sample line also contained `چینل`, and
  `brand_words` reports the first match; the v4 fixture kept the base script's English advert line, which the
  new gate correctly rejected; `check:content-status` failed in a fresh worktree until
  `npm run build:content-status` was run.
- Graders run and results (PASS/FAIL): vitest PASS 36/36; QG0 PASS 25/25 scripts; check:content PASS 14/14;
  check:no-em-dash PASS; check:studio PASS; check:docs-sync PASS. No render check was run (no clips exist for
  the six, and a synthetic ffmpeg pass is the next step after approval).
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): render one v4 Short from synthetic clips and time the pill against
  the Nastaliq caption box, to confirm the shoutout never collides with the subtitle.
