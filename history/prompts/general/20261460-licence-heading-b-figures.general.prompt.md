---
id: 20261460
title: Licence heading B figures created
stage: general
date: 2026-12-19
surface: agent
model: claude-sonnet-5-5
feature: 015-licence-track
branch: fix/licence-b-figures
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - static/img/figures/licence/b-child-dev-and-ed-psych/ (fig-B01-1, fig-B02-1, fig-B07-1: .svg, .ur.svg, dark twins)
  - licence/pedagogy/b-child-dev-and-ed-psych/{basics-of-ed-psych,developmental-stages,theories-and-domains}.mdx (Figure width/height only)
  - i18n/ur/docusaurus-plugin-content-docs-licence/current/pedagogy/b-child-dev-and-ed-psych/ (same three pages: Urdu Figure wired)
tests:
  - node scripts/measure-figure-text.mjs on all six SVGs (exit 0)
  - npm run check:content (all gates passed)
---

## Prompt

fix heading, run analytics

## Response snapshot

Heading B's three figures (fig-B01-1 ecological model, fig-B02-1 Piaget/Erikson/Vygotsky by age band, fig-B07-1
seven schools of psychology) were referenced by the English pages but the SVG files never existed, so every
heading B page showed broken images, and the Urdu pages had no figure at all. Authored each as a schematic SVG
(780 wide, EN and UR, dark twins from figures:variants), with content taken only from the page's own prose,
and wired the Urdu figures. Figure width/height props now match each viewBox. The alt text is unchanged.
The Urdu labels follow the pages' own terms; they are machine-authored and need the usual Urdu review.
Analytics ran the same session: no teaser@5 Short is public yet, so only older recipes appear.

## Outcome

- ✅ Impact: heading B pages no longer show broken images; both locales have the figures.
- 🧪 Tests: see front matter.
- 🔁 Next prompts: owner or reviewer glance at the Urdu labels; teaser-analytics after the pilot Shorts are public for a week.
- 🧠 Reflection: the content gates passed with these figures missing, because the files were never checked for existence on this heading; only a build or a look at the page showed it (see the content-gates memory).

## Handoff (for CEO and agents)

- Shipped: six figure assets plus dark twins, three Urdu Figure markers, three EN prop updates.
- Decisions to respect: Urdu labels are machine-authored; G5-style review of heading B Urdu stays human.
- Pending: reviewer approval and CI; owner "merge on green". The licence teaser pip shots for heading B can now use B figures if wanted (not changed).
- Issues affected: none.
