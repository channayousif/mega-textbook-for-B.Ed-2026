---
id: 20264658
title: Crew licence-e teaser clips r3
stage: misc
date: 2027-01-01
surface: agent
model: claude-sonnet-5-6
feature: none
branch: crew/licence-e-u00-teaser_clips-r3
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
  - teaser-clips QG1 and QG2 on five takes
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Made the first retakes of shots 1, 3, 4, 6 and 8 of licence-e-ur. Shot 9 was stopped by the gflow hourly cap (MEDIA-HOLD until 2027-01-01T01:47:41Z). Verdicts: shots 1 and 3 usable, shots 4, 6 and 8 fail. No upload.

## Outcome

- ✅ Impact: shots 1, 2, 3, 5 and 7 now have a usable take.
- 🧪 Tests: QG1 pass on all five takes; QG2 0.882 to 1.0; frames read by eye.
- 📁 Files: teaser ledger and this record.
- 🔁 Next prompts: retake shot 9; settle changed shots 6 and 8 with the owner.
- 🧠 Reflection: QG2 passes takes whose picture fails, so every strip must be read.

## Handoff (for CEO and agents)

- Shipped / changed: five clip takes recorded with verdicts; item stays `script-approved`.
- Checked (local / CI / live, or "not checked"): local only; CI not checked; live not checked.
- Decisions the team must respect: none new.
- Pending / next owner: crew job: first retake of shot 9, second retake of shot 4. Owner: shots 6 and 8 failed twice the same way. Proposed wording (needs a new script approval): shot 6, "the teacher and every mother have the dupatta drawn over the head, no bookshelf, no open books, plain unpainted walls"; shot 8, "the teacher's dupatta is drawn over her head and covers her hair, plain unpainted wall".
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: uncovered hair, drawn viewfinder brackets, lettered book covers.
- Graders run and results (PASS/FAIL): QG1 PASS, QG2 PASS, visual review FAIL on three of five.
- Prompt variant (if applicable): teaser@5.
- Next experiment (smallest change to try): name the head covering inside each shot's visual line.
