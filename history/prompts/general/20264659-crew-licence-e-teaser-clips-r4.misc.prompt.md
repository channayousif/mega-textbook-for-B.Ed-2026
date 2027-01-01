---
id: 20264659
title: Crew licence-e teaser clips r4
stage: misc
date: 2027-01-01
surface: agent
model: claude-sonnet-5-6
feature: none
branch: crew/licence-e-u00-teaser_clips-r4
user: crew
command: none
labels: ["claude", "crew", "teaser"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
tests:
  - media-qa clip stage on the cropped take of shot 9
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Retook shot 9 (second take) and shot 4 (third and last take). Shot 9 take 2 had a lettered wall poster, so it was cropped for free as take 3, which passes with notes. Shot 4 take 3 has a drawn camera interface and fails. The ledger item is blocked for an owner decision. Nothing uploaded.

## Outcome

- ✅ Impact: shots 1, 2, 3, 5, 7 and 9 have a usable take; 4, 6 and 8 do not.
- 🧪 Tests: QG1 pass; QG2 1.0 on both new takes; frames read by eye.
- 📁 Files: teaser ledger and this record.
- 🔁 Next prompts: owner decides the shot 4 crop and the wording of shots 6 and 8.
- 🧠 Reflection: the transcript match passes takes whose picture fails, so every frame strip must be read.

## Handoff (for CEO and agents)

- Shipped / changed: takes and verdicts recorded; `licence-e-ur` stays `script-approved` and is now blocked.
- Checked (local / CI / live, or "not checked"): local only; CI not checked; live not checked.
- Decisions the team must respect: none new.
- Pending / next owner: owner. (a) Shot 4: allow an 82% crop of take 3 as a fourth take (no credits; an unrecorded preview was clean in 16 sampled frames). (b) Shots 6 and 8: approve changed wording, which needs a new script approval. Shot 6: "the teacher and every mother have the dupatta drawn over the head, no bookshelf, no open books, plain unpainted walls". Shot 8: "the teacher's dupatta is drawn over her head and covers her hair, plain unpainted wall". Then `node scripts/notebook-studio/teaser.mjs unblock licence-e-ur`.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: drawn camera interface, lettered wall poster.
- Graders run and results (PASS/FAIL): QG1 PASS, QG2 PASS, visual review FAIL on both generated takes.
- Prompt variant (if applicable): teaser@5.
- Next experiment (smallest change to try): name the head covering and plain walls inside each shot's visual line.
