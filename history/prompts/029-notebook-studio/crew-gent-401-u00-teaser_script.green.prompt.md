---
id: crew-gent-401-u00-teaser_script
title: Draft GENT-401 Urdu course teaser script (steps 1-3)
stage: green
date: 2026-11-30
surface: agent
model: qwen
feature: 029-notebook-studio
branch: crew/gent-401-u00-teaser_script
user: crew
command: .crew/brief.md
labels: ["crew", "qwen", "teaser-script"]
links:
  spec: specs/029-notebook-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/gent-401.json (new): teaser script for GENT-401 Entrepreneurship, recipe teaser@3
  - specs/studio/teasers/media-teasers.json (modified): added gent-401-ur item, planned then scripted
  - history/prompts/029-notebook-studio/crew-gent-401-u00-teaser_script.green.prompt.md (new): this PHR
tests:
  - node scripts/notebook-studio/teaser.mjs check gent-401 (QG0 pass)
  - npm run build:content-status && npm run check:content (all 14 gates pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Wrote `specs/studio/teasers/gent-401.json` on recipe teaser@3, modelled on the GCCE-400 and
GUHQ-301 scripts. Presenter (young woman teacher, navy blue shalwar kameez, white dupatta over
the hair) speaks in shots 1 and 5; shots 2-4 are voice-over over a dolly, a tracking shot and a
rising crane in a teacher-training college and school. Urdu lines run 13-17 words. Every fact
comes from `docs/semester-4/gent-401/course-overview.mdx` and `catalog/courses.json`: turning
ideas into working ventures, the entrepreneurial mindset, spotting and judging opportunities,
market research, planning, funding, marketing and growing a venture, one business plan built
step by step and presented at the end, and entrepreneurial thinking helping schools and pupils
solve real community problems. The visual style bars maps, flags, emblems and any readable
text; papers, cards and screens stay plain, blurred and unreadable. QG0 passed first try; the
ledger item `gent-401-ur` was planned and advanced to `scripted` with the file's sha256
(cf5c58b6955fef8cbdec21228be5e71a7d981e0b799b7f74fbd876b4b9d2f81f) and a QG0 gate. No gflow,
Flow or generator call was made and no approval was recorded.

## Outcome

- ✅ Impact: GENT-401 Urdu teaser script ready for the owner's script approval.
- 🧪 Tests: QG0 pass; build:content-status then check:content, all 14 gates pass.
- 📁 Files: one new script, one ledger item, this PHR.
- 🔁 Next prompts: owner runs `crew approve-script gent-401-ur`; then the clips stage.
- 🧠 Reflection: the overview's outcomes heading is "Course outcomes", which `parseOverview`
  does not read, so an Urdu `objectives` list would fail QG0 against a count of 0; it was left
  out and `course_summary` carries the overview's summary instead.

## Handoff (for CEO and agents)

- Shipped / changed: `specs/studio/teasers/gent-401.json`; ledger item `gent-401-ur` at `scripted`.
- Decisions the team must respect: no clip may be generated before `crew approve-script
  gent-401-ur` (FR-012); uploads stay private (FR-013); no maps, flags, emblems or readable
  text in any take (reject such takes at QG2).
- Pending / next owner: owner approves the script. The optional Urdu `objectives` were left out
  because `parseOverview` (`scripts/notebook-studio/describe.mjs`) only reads a
  "## Course learning outcomes" heading while the GENT-401 overview uses "## Course outcomes";
  the YouTube description will therefore carry no objectives until that is reconciled.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none this run; the known objectives-heading mismatch was avoided up front.
- Graders run and results (PASS/FAIL): teaser.mjs check PASS; check:content PASS (14/14).
- Prompt variant (if applicable): crew brief teaser_script.
- Next experiment (smallest change to try): let `parseOverview` accept "## Course outcomes" too.
