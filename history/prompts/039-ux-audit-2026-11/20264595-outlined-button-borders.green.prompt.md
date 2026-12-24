---
id: 20264595
title: Outlined buttons and the search page input on the control-border token
stage: green
date: 2026-12-24
surface: agent
model: claude-code
feature: 039
branch: claude/gifted-bohr-zs5ab2
user: board
command: direct prompt
labels: [board-direct, accessibility]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - src/components/landing/carousel.module.css
  - src/css/custom.css
  - src/components/LogoCarousel/styles.module.css
  - src/components/Studio/studio.module.css
  - src/css/app.css
  - src/pages/search.module.css
tests:
  - contrast computed per ground (script, in session)
---

## Prompt

Yes,

(Answering: "Should I move those buttons (carousel arrows, figure zoom) to the new border in a new PR?")

## Response snapshot

Follow-up to PR #1295 (merged), which added `--control-border` (light #74898c, dark #82a2a4) for
text inputs and outlined link cards. Swept every CSS rule with a low-contrast border whose class
is used on a button, select, summary or input element in src/. Six controls moved to
`--control-border`:

- Landing carousel arrow buttons (`carousel.module.css` `.btn`), emphasis-300.
- Figure zoom button (`custom.css` `.figure__zoom`), emphasis-300.
- Logo strip pause button (`LogoCarousel/styles.module.css` `.pause`), emphasis-400.
- Studio mind-map buttons (`Studio/studio.module.css` `.btn`), emphasis-400.
- Dashboard phone menu toggle and drawer close (`app.css`), `app-line`.
- Search page input (`pages/search.module.css` `.input`), emphasis-400; missed by #1295.

Before: emphasis-300 1.25 to 1.36:1 in light and 1.70 to 2.64:1 in dark; emphasis-400 1.42 to
1.55:1 in light; app-line 1.14 to 1.24:1 in light and 1.06 to 1.64:1 in dark. After: 3.39:1 or
better in light (white, paper, app ground) and 3.55:1 or better in dark (page, surface, #1f4a50).
Hover states are unchanged.

## Outcome

- ✅ Impact: every outlined button and text input on the site has a 3:1 boundary in both themes.
- 🧪 Tests: contrast computed; no build run in session; CI on the PR.
- 📁 Files: 6 CSS files, one line each.
- 🔁 Next prompts: none.
- 🧠 Reflection: sweeping by element type (button, input) rather than by class name found the search page input that the first pass missed.

## Handoff (for CEO and agents)

- Shipped / changed: six controls listed above use `--control-border`.
- Decisions the team must respect: any outlined button, input or link card takes `--control-border`; emphasis-200/300/400 and app-line are for non-interactive outlines only.
- Pending / next owner: PR review and merge (owner).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the first sweep (PR #1295) searched by property, not element, and missed the search page input.
- Graders run and results (PASS/FAIL): contrast script PASS.
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): a stylelint rule or unit test that flags emphasis-* borders on button/input selectors.
