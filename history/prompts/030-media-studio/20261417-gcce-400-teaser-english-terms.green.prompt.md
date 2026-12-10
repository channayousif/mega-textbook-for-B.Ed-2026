---
id: 20261417
title: GCCE-400 Urdu teaser reworded with English terms
stage: green
date: 2026-12-11
surface: agent
model: claude-opus-5-5
feature: 030-media-studio
branch: crew/gcce-400-u00-teaser_script-r1
user: M Yousif Channa
command: none
labels: [claude, media-studio, studio-teaser]
links:
  spec: specs/030-media-studio/spec.md
  ticket: null
  adr: history/adr/0037-unified-media-studio.md
  pr: null
files:
  - specs/studio/teasers/gcce-400.json
  - specs/studio/teasers/media-teasers.json
  - history/prompts/030-media-studio/20261417-gcce-400-teaser-english-terms.green.prompt.md
tests:
  - node scripts/notebook-studio/teaser.mjs check gcce-400 (QG0 pass)
  - npm run check:content (14 of 14 pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

(The brief's task, verbatim:)

The owner rejected the current gcce-400-ur script: "use urdu and english terminology, Revise شہری تین چیزوں میں ہوتا ہے: قانونی حیثیت، حقوق اور فرائض کا عمل، اور تعلق کا احساس۔ revise اورنگی: لوگوں نے خود نالیاں بنائیں، شیر خوار اموات 128 سے 37 فی ہزار تک گر گئیں۔". Revise `specs/studio/teasers/gcce-400.json` to answer that note (keep what was not criticised), run `node scripts/notebook-studio/teaser.mjs check gcce-400` until it passes, then `node scripts/notebook-studio/teaser.mjs rehash gcce-400-ur`. Stop at `scripted`: the owner approves with `crew approve-script gcce-400-ur`. Never call gflow, Flow, Veo or any image or video generator in this job, and never record an approval: no credit may be spent before the owner approves the script (FR-012). Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before starting.

## Response snapshot

The seven lines are now:

1. شناختی کارڈ سے آپ citizen بنتے ہیں؟ یہ صرف registration ہے، citizenship یعنی شہریت اس سے بڑی ہے۔
2. Citizenship کے تین حصے ہیں: legal status، rights اور duties پر عمل، اور sense of belonging یعنی اپنائیت۔
3. Fundamental rights یعنی بنیادی حقوق ordinary law سے اوپر ہیں: simple majority انہیں بدل نہیں سکتی۔
4. Liberty یعنی آزادی law ختم ہونے سے نہیں، rule of law سے ملتی ہے۔
5. Duties صرف government servants کی نہیں: Article 5 ہر citizen سے loyalty اور law کی پابندی مانگتا ہے۔
6. Community engagement: اورنگی والوں نے خود sewer lines بنائیں، infant mortality 128 سے 37 per thousand رہ گئی۔
7. Cyber ethics نئی نہیں، وہی پرانی ethics ہے: share کرنے سے پہلے پانچ checks کریں۔

Lines 2 and 6, which the owner named, have new wording. The other five keep their idea, with the
technical terms in English and an Urdu gloss where the 18-word budget leaves room. In line 6 "نالیاں"
(drains) became "sewer lines", because Topic 4.2 says residents built sewers.

The presenter notes still described a five-shot script; they now say shots 1 and 7. Shots, visuals, end
card, title, keywords and course summary are unchanged.

## Outcome

- ✅ Impact: the owner has a revised script to approve; no credit was spent.
- 🧪 Tests: QG0 pass; all 14 content gates pass.
- 📁 Files: one script, its ledger item, this PHR.
- 🔁 Next prompts: `crew approve-script gcce-400-ur` or `crew reject gcce-400-ur <note>`.
- 🧠 Reflection: Urdu scripts need English technical terms from the first draft.

## Handoff (for CEO and agents)

- Shipped / changed: gcce-400-ur is `scripted` with sha256 7979fb9e5d8d2ca1949caab0c965b4a3bf0c854547bff7982d2b77e00492eac8.
- Decisions the team must respect: owner, on this teaser: use Urdu and English terminology.
- Pending / next owner: the owner approves the script; no Flow credit before that (FR-012).
- Issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: QG0 cannot see that a technical term was translated or that a line is unclear.
- Graders run and results (PASS/FAIL): QG0 PASS, check:content PASS.
- Prompt variant (if applicable): teaser@4
- Next experiment (smallest change to try): the script still teaches seven separate points; the owner asked for one connected idea on efpc-411 and efpg-402, but not here.
