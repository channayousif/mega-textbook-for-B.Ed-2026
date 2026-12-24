---
id: 20264605
title: Everyday Urdu for the textbook
stage: general
date: 2026-12-24
surface: agent
model: claude-opus-5-6
feature: 034
branch: feat/urdu-everyday
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/034-backlog-tracking/tasks.md
  ticket: "#817, #851"
  adr: null
  pr: null
files:
  - specs/decisions/log.md
  - specs/gaps.md
  - .claude/skills/translate-unit/SKILL.md
  - .claude/skills/translate-unit/references/urdu-register.md
tests:
  - npm run check:content
---

## Prompt

Next, use ask tool for decisions

Owner's answers: terms "Exponent: قوت نما, Whole number: مکمل اعداد, Numeracy: عددی خواندگی, English Terms should be used in brackets along with Urdu translation"; reader address "Neutral wording"; style "Everyday style everywhere"; assessment "تشخیص for the concept"; the sample "Yes, like this"; order "Pilot, then follow English".

## Response snapshot

- D-2026-0119 records the ruling. The translation skill follows it from now on.
- Five queued English reviews were stopped at the owner's word, to be queued again after the standards batch: EFMP-301 U5, EFMP-304 U3, EFMP-305 U1, EFMP-407 U3, GQUR-301 U8.

## Outcome

- Impact: new and revised Urdu follows the everyday style.
- Tests: `npm run check:content`.
- Next: the pilot, EFMP-301 Unit 4 (six files, about 10,000 words).

## Handoff (for CEO and agents)

- Shipped: the ruling and the skill change.
- Decisions to respect: D-2026-0119. Do not start the wider rewrite before the owner has read the pilot.
- Pending: the pilot; the style guide, G5 checklist and terminology bank in the standards batch.
- Issues affected: #817, #851.
