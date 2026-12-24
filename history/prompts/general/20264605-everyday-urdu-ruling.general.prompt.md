---
id: 20264605
title: Everyday Urdu for the textbook, and the EFMP-301 Unit 4 pilot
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
  - i18n/ur/docusaurus-plugin-content-docs/current/semester-1/efmp-301/unit-04/ (six files)
  - static/img/figures/efmp-301/unit-04/ (fig-U4-2 to fig-U4-6, Urdu, light and dark)
tests:
  - npm run check:content
  - node scripts/measure-figure-text.mjs (five Urdu figures)
---

## Prompt

Next, use ask tool for decisions

Owner's answers: terms "Exponent: قوت نما, Whole number: مکمل اعداد, Numeracy: عددی خواندگی, English Terms should be used in brackets along with Urdu translation"; reader address "Neutral wording"; style "Everyday style everywhere"; assessment "تشخیص for the concept"; the sample "Yes, like this"; order "Pilot, then follow English".

Second prompt, after reading the pilot of Topic 4.1:

Read the page, it's good now, lot of improvement. Go on

## Response snapshot

- D-2026-0119 records the ruling. The translation skill follows it from now on.
- Five queued English reviews were stopped at the owner's word, to be queued again after the standards batch: EFMP-301 U5, EFMP-304 U3, EFMP-305 U1, EFMP-407 U3, GQUR-301 U8.

- The pilot is complete: the unit opening, three topics, question bank and teacher notes are rewritten from the accepted English. Questions, answer letters and marks are unchanged.
- The five Urdu diagrams use the same words. Two carried drawing faults from their first translation: fig-U4-4 had two column lines in the wrong place, fig-U4-2 lacked its first two row lines. Labels with punctuation now set their own direction, so the mark falls on the correct side.

## Outcome

- Impact: new and revised Urdu follows the everyday style.
- Tests: `npm run check:content`.
- Next: Urdu rewrites follow each unit's English acceptance.

## Handoff (for CEO and agents)

- Shipped: the ruling, the skill change and the pilot unit (still `draft`, no gate moved).
- Decisions to respect: D-2026-0119. The owner has read Topic 4.1 and approved the style; use this unit as the model.
- Pending: a fresh G5 review of this unit; its Study Studio slides still show the old Urdu wording; the style guide, G5 checklist and terminology bank in the standards batch.
- Issues affected: #817, #851.
