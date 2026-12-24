---
id: 20264587
title: Input border contrast to 3:1 with a control-border token
stage: green
date: 2026-12-23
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
  - src/css/tokens.css
  - src/css/custom.css
  - src/theme/SearchBar/styles.module.css
  - src/components/NotesWidget/styles.module.css
  - src/components/FeedbackWidget.tsx
tests:
  - contrast ratios computed for each border colour against every ground the controls sit on (script, in session)
---

## Prompt

fix the input border contrast in the repo

## Response snapshot

Found while extracting the design system: text inputs used Infima's `--ifm-color-emphasis-300`
(#dadde1 light, #606770 dark), which the repo never sets, giving 1.25:1 on paper and 1.36:1 on
white, below the 3:1 WCAG 1.4.11 asks of a control boundary. Added a `--control-border` token to
`src/css/tokens.css` (light #74898c, dark #82a2a4, both teal-greys in the brand family) and pointed
the four real text controls at it: the shared `.input` class (auth pages, DocItem footer forms),
the navbar search input, the Notes widget textarea and the Feedback widget textarea. Decorative
card, panel and section borders that also use emphasis-300 were left alone: they are not control
boundaries.

Measured ratios: light #74898c is 3.68:1 on white, 3.39:1 on paper #f8f5ef, 3.39:1 on the app
ground #f4f6f5. Dark #82a2a4 is 5.51:1 on #0e2a2e, 4.47:1 on the surface #163a3f (navbar) and
3.55:1 on #1f4a50.

## Outcome

- ✅ Impact: every text input and textarea on the site now has a visible boundary at 3:1 or better in both themes.
- 🧪 Tests: contrast computed per ground; no unit or e2e test covers these borders; no build run.
- 📁 Files: 5 source files (one token added, four borders switched).
- 🔁 Next prompts: optionally sweep the remaining emphasis-300 borders on interactive surfaces (pagination links) if the owner wants them at 3:1 too.
- 🧠 Reflection: the design-system extraction surfaced a contrast gap that per-page audits missed because Infima defaults are invisible in the repo's own tokens.

## Handoff (for CEO and agents)

- Shipped / changed: `--control-border` token (light #74898c, dark #82a2a4) in `src/css/tokens.css`; `.input`, search input, NotesWidget and FeedbackWidget textareas use it.
- Decisions the team must respect: new text controls take `border: 1px solid var(--control-border)`, not `--ifm-color-emphasis-300`, which is for decorative outlines only.
- Pending / next owner: owner to review the branch and open or merge a PR; the textbook.com.pk design system artifact can now drop its control-edge flag.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Graders run and results (PASS/FAIL): contrast script PASS (all grounds at 3:1 or above).
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): add a unit test that parses tokens.css and asserts `--control-border` stays at 3:1 on the declared grounds.
