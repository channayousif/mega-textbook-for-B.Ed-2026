---
id: 20261412
title: EFPG-402 Urdu teaser rewritten around one magnet law
stage: green
date: 2026-12-11
surface: agent
model: claude-opus-5-5
feature: 030-media-studio
branch: crew/efpg-402-u00-teaser_script-r1
user: M Yousif Channa
command: none
labels: [claude, media-studio, studio-teaser]
links:
  spec: specs/030-media-studio/spec.md
  ticket: null
  adr: history/adr/0037-unified-media-studio.md
  pr: null
files:
  - specs/studio/teasers/efpg-402.json
  - specs/studio/teasers/media-teasers.json
  - history/prompts/030-media-studio/20261412-efpg-402-teaser-one-idea.green.prompt.md
tests:
  - node scripts/notebook-studio/teaser.mjs check efpg-402 (QG0 pass)
  - npm run check:content (14 of 14 pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

(The brief's task, verbatim:)

The owner rejected the current efpg-402-ur script: "take any one idea, all clips should be connected Also use english terminology with urdu قاعدہ /Law". Revise `specs/studio/teasers/efpg-402.json` to answer that note (keep what was not criticised), run `node scripts/notebook-studio/teaser.mjs check efpg-402` until it passes, then `node scripts/notebook-studio/teaser.mjs rehash efpg-402-ur`. Stop at `scripted`: the owner approves with `crew approve-script efpg-402-ur`. Never call gflow, Flow, Veo or any image or video generator in this job, and never record an approval: no credit may be spent before the owner approves the script (FR-012). Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before starting.

## Response snapshot

The rejected script taught five separate facts. The new one is one magnet lesson from Topic 3.5: should
the teacher tell the law or let pupils find it? A group tests eight objects, makes a first law (a magnet
attracts every metal), meets aluminium foil, corrects the law (inductive), then predicts for a new
object (deductive). "Law یعنی قاعدہ" is said once, then "law"; the other terms are English too.

Every visual repeats the same classroom, teacher, pupils, red magnet and tray, because the clip prompt
carries only `visual`. Kept: six shots, presenter and dress, end card, course summary and all keywords.
Also changed: YouTube title (the thumbnail hook), sources, two added keywords, and the presenter shot
numbers that still described a five-shot script.

## Outcome

- ✅ Impact: the owner has a connected script to approve; no credit was spent.
- 🧪 Tests: QG0 pass; all 14 content gates pass.
- 📁 Files: one script, its ledger item, this PHR.
- 🔁 Next prompts: `crew approve-script efpg-402-ur` or `crew reject efpg-402-ur <note>`.
- 🧠 Reflection: third teaser rejected with the same note; scripts should start from one worked example on one page.

## Handoff (for CEO and agents)

- Shipped / changed: efpg-402-ur is `scripted` with sha256 1d47d16e58813bd218e29f4e1f5cae9a554be6fb0500fd8df784286bbfb36061.
- Decisions the team must respect: owner, on this teaser: one idea, all clips connected; English terms with Urdu (law / قاعدہ).
- Pending / next owner: the owner approves the script; no Flow credit before that (FR-012).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: QG0 cannot see that value lines are unrelated or that a technical term was translated.
- Graders run and results (PASS/FAIL): QG0 PASS, check:content PASS.
- Prompt variant (if applicable): teaser@4
- Next experiment (smallest change to try): at clip review, check that the foil stays on the tray in shot 4 and the two piles in shot 5 are right.
