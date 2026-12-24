---
id: 20264592
title: Redraw GSOS-301 Unit 1 schematics
stage: misc
date: 2026-12-24
surface: agent
model: claude-sonnet-5-6
feature: gsos-301
branch: crew/gsos-301-u01-refresh_figures
user: M Yousif Channa
command: crew refresh_figures
labels: [claude]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - static/img/figures/gsos-301/unit-01/ (fig-U1-1 to fig-U1-6, EN, UR and dark)
  - specs/content/gsos-301/tasks.md
  - specs/content/gsos-301/reviews/unit-01/G2/
tests:
  - measure-figure-text (default and --ci-fonts)
  - check:svg-style
  - check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Redrew the six Unit 1 schematics as layered SVGs with named nodes and edges, rebuilt the Urdu twins with the previous Urdu labels and the RTL mirror, derived dark variants, regenerated G2 evidence and added an open G3 row.

## Outcome

- ✅ Impact: Unit 1 schematics meet the layered drawing standard; labels fit their shapes.
- 🧪 Tests: text geometry (both font sets) and svg-style pass; check:content passes (14 gates).
- 📁 Files: 24 SVG files, tracker, G2 evidence.
- 🔁 Next prompts: fresh independent G3 run.
- 🧠 Reflection: the text measure does not catch text that starts outside every rect, so renders were read.

## Handoff (for CEO and agents)

- Shipped / changed: six schematics redrawn, same file names, ids, alt text and labels; not pushed.
- Decisions the team must respect: none new.
- Pending / next owner: G3 reviewer (figures changed); G5 should check the Urdu labels.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: first layout had edge-to-edge English labels in two figures, fixed after rendering.
- Graders run and results (PASS/FAIL): measure-figure-text PASS, check:svg-style PASS, check:content PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): have the measure script check text against node rects by group.
