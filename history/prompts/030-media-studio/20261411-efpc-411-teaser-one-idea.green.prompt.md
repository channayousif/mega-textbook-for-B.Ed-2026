---
id: 20261411
title: EFPC-411 Urdu teaser rewritten around specific feedback
stage: green
date: 2026-12-10
surface: agent
model: claude-opus-5-5
feature: 030-media-studio
branch: crew/efpc-411-u00-teaser_script-r1
user: M Yousif Channa
command: none
labels: [claude, media-studio, studio-teaser]
links:
  spec: specs/030-media-studio/spec.md
  ticket: null
  adr: history/adr/0037-unified-media-studio.md
  pr: null
files:
  - specs/studio/teasers/efpc-411.json
  - specs/studio/teasers/media-teasers.json
  - history/prompts/030-media-studio/20261411-efpc-411-teaser-one-idea.green.prompt.md
tests:
  - node scripts/notebook-studio/teaser.mjs check efpc-411 (QG0 pass)
  - npm run check:content (14 of 14 pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

(The brief's task, verbatim:)

The owner rejected the current efpc-411-ur script: "take any one idea, all clips should be connected Also use english terminology with urdu واپسی -> feedback مخصوص -> Specific". Revise `specs/studio/teasers/efpc-411.json` to answer that note (keep what was not criticised), run `node scripts/notebook-studio/teaser.mjs check efpc-411` until it passes, then `node scripts/notebook-studio/teaser.mjs rehash efpc-411-ur`. Stop at `scripted`: the owner approves with `crew approve-script efpc-411-ur`. Never call gflow, Flow, Veo or any image or video generator in this job, and never record an approval: no credit may be spent before the owner approves the script (FR-012). Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before starting.

## Response snapshot

The rejected script taught five separate facts. The new one teaches one idea, specific feedback, as one
story: a student teacher calls a lesson "very good", then picks one focus (wait time), records the fact
(eleven questions, about two seconds), opens with the teacher's own view, shows the fact, and agrees a
next step (five seconds). Facts come from Topics 1.3, 1.4 and 2.2. Spoken terms are English (feedback,
specific, lesson, focus, wait time, fact, opinion, next step).

Every visual repeats the same classroom, two women and red notebook, because the clip prompt carries
only `visual`, not `visual_style`. Kept: six shots, presenter and dress, end card, course summary,
objectives and existing keywords. Also changed: YouTube title (the thumbnail hook), sources, two added
keywords, and the presenter shot numbers that still described a five-shot script.

## Outcome

- ✅ Impact: the owner has a connected script to approve; no credit was spent.
- 🧪 Tests: QG0 pass; all 14 content gates pass.
- 📁 Files: one script, its ledger item, this PHR.
- 🔁 Next prompts: `crew approve-script efpc-411-ur` or `crew reject efpc-411-ur <note>`.
- 🧠 Reflection: same owner note as EFMP-409 the same day; unconnected value lines are the common fault.

## Handoff (for CEO and agents)

- Shipped / changed: efpc-411-ur is `scripted` with sha256 251f10a6ec091fc8bccf9521d0695e330976761109fa53b9f82f2c342a41a32e.
- Decisions the team must respect: owner, on this teaser: one idea, all clips connected; English terms inside Urdu (feedback, specific).
- Pending / next owner: the owner approves the script; no Flow credit before that (FR-012).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: QG0 cannot see that value lines are unrelated or that a technical term was translated.
- Graders run and results (PASS/FAIL): QG0 PASS, check:content PASS.
- Prompt variant (if applicable): teaser@4
- Next experiment (smallest change to try): at clip review, compare the six strips for the same room, women and notebook.
