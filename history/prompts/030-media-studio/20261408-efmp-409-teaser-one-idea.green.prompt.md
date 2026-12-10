---
id: 20261408
title: EFMP-409 Urdu teaser rewritten around one connected idea
stage: green
date: 2026-12-10
surface: agent
model: claude-opus-5-5
feature: 030-media-studio
branch: crew/efmp-409-u00-teaser_script-r1
user: M Yousif Channa
command: none
labels: [claude, media-studio, studio-teaser]
links:
  spec: specs/030-media-studio/spec.md
  ticket: null
  adr: history/adr/0037-unified-media-studio.md
  pr: null
files:
  - specs/studio/teasers/efmp-409.json
  - specs/studio/teasers/media-teasers.json
  - history/prompts/030-media-studio/20261408-efmp-409-teaser-one-idea.green.prompt.md
tests:
  - node scripts/notebook-studio/teaser.mjs check efmp-409 (QG0 pass)
  - npm run check:content (14 of 14 pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

(The brief: the owner rejected the efmp-409-ur script, "take any one idea, all clips should be connected".
Revise the script to answer that note, pass QG0, rehash, stop at `scripted`.)

## Response snapshot

The rejected script taught five unrelated facts in five settings. The new one is a single story from
Topic 3.4: a school's leaking tap becomes a lesson through John Dewey's five-step inquiry cycle. Shot 1
asks whether one tap can teach a whole lesson; shots 2 to 6 are the five steps in order (problem,
observation, hypothesis, test, reflection). Every shot's visual repeats the same courtyard, tap and
teacher, and shots 2 to 6 the same four pupils, because the clip prompt carries only `visual`, not
`visual_style`.

Kept: six shots, presenter and dress, end card, course summary and existing keywords. Changed to match
the story: YouTube title (it is also the thumbnail hook), sources, two added keywords, and the presenter
shot numbers in `visual_style` and `narrator` (they said shot 5 in a six-shot script).

## Outcome

- ✅ Impact: the owner has a connected script to approve; no credit was spent.
- 🧪 Tests: QG0 pass; all 14 content gates pass.
- 📁 Files: one script, its ledger item, this PHR.
- 🔁 Next prompts: `crew approve-script efmp-409-ur` or `crew reject efmp-409-ur <note>`.
- 🧠 Reflection: shots are generated independently, so continuity has to be written into every visual.

## Handoff (for CEO and agents)

- Shipped / changed: efmp-409-ur is `scripted` with sha256 507b70fb93ebefa1ded5c936bc27c3c08665aced57cafc4337b019d1f55488bb.
- Decisions the team must respect: owner, on this teaser: one idea, all clips connected.
- Pending / next owner: the owner approves the script; no Flow credit before that (FR-012).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: QG0 cannot see that value lines are unrelated.
- Graders run and results (PASS/FAIL): QG0 PASS, check:content PASS.
- Prompt variant (if applicable): teaser@4
- Next experiment (smallest change to try): at clip review, compare the six strips side by side for the same tap, teacher and pupils.
