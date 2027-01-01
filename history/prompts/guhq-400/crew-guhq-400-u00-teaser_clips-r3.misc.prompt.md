---
id: 20264682
title: Crew GUHQ-400 teaser clips, round 3 (male narrator retakes, quota hold)
stage: misc
date: 2027-01-02
surface: agent
model: claude-sonnet-5-6
feature: guhq-400
branch: crew/guhq-400-u00-teaser_clips-r3
user: crew
command: none
labels: [claude_crew, teaser_clips]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
  - history/prompts/guhq-400/crew-guhq-400-u00-teaser_clips-r3.misc.prompt.md
tests:
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Generated five clips (shots 8 and 9, then retakes of 8, 2 and 3), which used the hourly cap. Verdicts: shot 2 take 2 pass, shot 8 take 2 pass, shot 3 take 2 and shot 9 take 1 pass-with-notes, shot 8 take 1 fail (drawn viewfinder). Shot 6 take 3 was held by the gflow hourly cap before any credit was spent. Shots 4, 5 and 7 were not generated: the teaser@5 voice-over prompt still asks for an unseen woman narrator, against the owner's male-narrator ruling, and the recipe is outside this job's scope.

## Outcome

- ✅ Impact: shots 1, 2, 3, 8 and 9 now have a passing take; the item stays script-approved.
- 🧪 Tests: QG1 passed on every new take; voice checked by median pitch (167 to 190 Hz on new takes, 225 to 246 Hz on the old woman-voice takes); check:content run before commit.
- 📁 Files: teaser ledger and this record.
- 🔁 Next prompts: after a male option is added to the voice-over prompt, generate shots 4, 5, 7; generate shot 6.
- 🧠 Reflection: the circle-shot prompt still says "Behind her" but gave a male voice and picture on every take.

## Handoff (for CEO and agents)

- Shipped / changed: new takes and QG2 verdicts recorded in the teaser ledger.
- Checked (local / CI / live, or "not checked"): local checks only; CI not checked; nothing uploaded or live.
- Decisions the team must respect: owner's male narrator ruling; do not generate shots 4, 5, 7 with the current voice-over prompt.
- Pending / next owner: owner or lead to change prompt.voice_over in specs/studio/recipes/teaser@5.json to a male or neutral wording; next clips job makes shots 4, 5, 7 (take 2) and shot 6 (take 3, last).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: drawn viewfinder overlay on shot 8 take 1; recipe prompt contradicts the script on narrator gender.
- Graders run and results (PASS/FAIL): QG1 PASS, QG2 PASS on all new takes; visual review as above.
- Prompt variant (if applicable): teaser@5.
- Next experiment (smallest change to try): male wording in the voice-over prompt.
