---
id: crew-guhq-301-u06-review_en
title: crew review_en GUHQ-301 unit 6
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: guhq-301
branch: crew/guhq-301-u06-review_en
user: crew
command: crew review_en
labels: ["crew", "qwen", "review_en"]
links:
  spec: specs/content/guhq-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/guhq-301/reviews/unit-06/G3/crew-guhq-301-u06-review_en.json
 - specs/content/guhq-301/reviews/unit-06/G3/crew-guhq-301-u06-review_en/manifest.json
 - specs/content/guhq-301/reviews/unit-06/G3/crew-guhq-301-u06-review_en/summary.md
 - specs/content/guhq-301/reviews/unit-06/G3/crew-guhq-301-u06-review_en/source-checks.md
 - specs/content/guhq-301/reviews/unit-06/G3/crew-guhq-301-u06-review_en/assessment-solutions.md
 - specs/content/guhq-301/reviews/unit-06/G3/crew-guhq-301-u06-review_en/limitations.md
 - specs/content/guhq-301/reviews/unit-06/G3/crew-guhq-301-u06-review_en/advisory-tracker-row.md
 - specs/content/guhq-301/reviews/unit-06/G3/crew-guhq-301-u06-review_en/renders/render-inspect.log
 - specs/content/guhq-301/reviews/unit-06/G3/crew-guhq-301-u06-review_en/logs-20261130T095314Z/lazy-load-diagnostic.txt
 - specs/content/guhq-301/reviews/unit-06/G3/crew-guhq-301-u06-review_en/logs-20261130T095314Z/asset-http-check.txt
 - specs/content/guhq-301/tasks.md
 - history/prompts/guhq-301/crew-guhq-301-u06-review_en.misc.prompt.md
tests:
 - node scripts/review-evidence.mjs validate specs/content/guhq-301/reviews/unit-06/G3/crew-guhq-301-u06-review_en.json (structurally valid: escalate)
 - npm run check:content (14/14 gates PASS, exit 0)
 - scripts/heavy.sh node scripts/render-inspect.mjs GUHQ-301 6 --base https://textbook.com.pk --no-pdf (exit 1, tool limitation)
 - scripts/heavy.sh node scripts/measure-figure-text.mjs (normal and --ci-fonts, exit 0)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

(The brief tasks the qwen worker as the INDEPENDENT G3 English reviewer of GUHQ-301 Unit 6,
following .claude/skills/review-unit/SKILL.md and .claude/agents/g3-reviewer.md: produce the
evidence report and an advisory tracker row under specs/content/guhq-301/reviews/unit-06/G3/,
never tick G3, never self-sign or use human initials; inspect the production build at
https://textbook.com.pk for render/print evidence, never build or serve locally; commit all work
with a conventional message, do not push or open a PR; finish with CREW-SUMMARY.)

## Response snapshot

Ran the review-unit skill on the frozen English unit (author run commit:cbb8a50d7). Prepared the
input manifest (92 inputs), ran the eight deterministic gates (all exit 0) plus measure-figure-text
in normal and --ci-fonts modes (exit 0). Re-retrieved primary sources live: api.quran.com Uthmani +
Saheeh International for 93/108/107/49:13/22:4/5:3 (quotations faithful, verse divisions correct),
and OpenAlex W4283369090 + DOI 10.6007/ijarbss/v12-i6/13322 (both resolve to the correct Kadir 2022
paper whose abstract supports the generality rule). Solved all 25 assessment items independently;
derived MCQ key B B B B B B B A B B equals the supplied key 10/10. Inspected production renders
(deployed SHA f761c87b6, unit-06 dir and figures identical to HEAD 81ceff75b) at 1280/360/A4: no
overflow, no clipping, scrollable rubric table, culturally appropriate illustrations. render-inspect
exited 1 on the known tool limitation (below-fold fig-U6-3.svg lazy-load + placed fig-U6-5.webp
probed as .svg/.dark.svg); proved false via asset-http-check.txt (all HTTP 200) and an
incremental-scroll diagnostic (every figure loads, wide table last column reachable at 360px).

Wrote the contract report (disposition escalate, all seven criteria pass on content, five advisory
findings), summary, source-checks, assessment-solutions, limitations and advisory-tracker-row under
reviews/unit-06/G3/; validated the report; appended an advisory G3 tracker row (status ▢, no
initials). npm run check:content passes 14/14 (no finding beyond origin/main).

## Outcome

- ✅ Impact: Independent G3 evidence for GUHQ-301 Unit 6 recorded; content verified factually sound
  (no blocking/uncertain finding); escalation is the render-review tool limitation, not content.
- 🧪 Tests: review-evidence validate (valid: escalate); check:content 14/14 PASS; render-inspect
  exit 1 (tool artifact, proven); measure-figure-text exit 0 both modes; eight gates exit 0.
- 📁 Files: report JSON + 6 evidence docs + renders/ + logs-20261130T095314Z/ under
  reviews/unit-06/G3/; one advisory row in specs/content/guhq-301/tasks.md; this PHR.
- 🔁 Next prompts: a repair job may address advisories F1-F4; a fresh independent reviewer on a
  fresh manifest owes any recheck; the render-review inspector fix or owner ruling is the pass blocker.
- 🧠 Reflection: Unit 6 is the first GUHQ unit with no blocking content defect; the honest
  disposition is escalate (tool limitation), not pass (contract needs render-review exit 0) and not
  revise (no blocking content defect). Did not repair assets or record a false exit 0.

## Handoff (for CEO and agents)

- Shipped / changed: G3 advisory evidence report (escalate) for GUHQ-301 Unit 6 + advisory tracker
  row; no unit prose, translation_status, registry or gate status changed; G3 not ticked, no initials.
- Decisions the team must respect: render-review exit 1 is the render-inspect .webp-probe +
  lazy-load tool limitation (proven HTTP 200 + scroll diagnostic), NOT a content defect; do not
  repair the assets; a clean pass needs an inspector fix or an owner ruling. Content has only
  advisory findings F1-F4 (MCQ key B9/A1; concept-graph mis-maps; sources verse over-listing;
  bare-URL further reading).
- Pending / next owner: owner/tooling decides the render-inspect fix or ruling; a qualified Islamic
  Studies scholar (content-spec drafting note 7) and the protected acceptance host owe certification;
  next author may fix F1-F4; any recheck needs a fresh manifest + fresh independent reviewer (ADR-0019).
- Paperclip issues affected: none (no ticket; links.ticket null).

## Evaluation notes (flywheel)

- Failure modes observed: render-inspect false exit 1 on placed .webp illustrations and below-fold
  SVG lazy-load (recurring across GUHQ units); avoided by proving HTTP 200 + incremental scroll.
- Graders run and results (PASS/FAIL): review-evidence validate PASS; check:content PASS (14/14);
  deterministic gates PASS; render-review FAIL (tool limitation, documented).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): inspector scroll-before-measure + probe actual .webp src
  would let factually clean units like this one reach a pass without an owner ruling.
