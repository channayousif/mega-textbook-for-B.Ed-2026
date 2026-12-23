---
id: 20264589
title: Outlined link cards on the control-border token, dark ratios corrected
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
  pr: "#1295"
files:
  - src/components/CourseCatalog/styles.module.css
  - src/css/app.css
  - src/css/tokens.css
  - history/prompts/039-ux-audit-2026-11/20264587-input-border-contrast.green.prompt.md
  - history/prompts/039-ux-audit-2026-11/20264588-pagination-link-border.green.prompt.md
tests:
  - contrast computed per ground (script, in session)
---

## Prompt

sweep the other outlined link cards too

## Response snapshot

Swept every border in src/ for outlines on elements rendered as links (Link or a). Two outlined
link cards found besides the pager link:

- Course catalogue cards (`CourseCatalog/styles.module.css`): linked cards (`.live`) had
  Infima's emphasis-200 outline (#ebedf0, 1.08:1 on paper; #444950, 1.67:1 on the dark page).
  `.live` now takes `--control-border`. Unlinked (coming-soon) cards keep the faint outline, which
  also tells them apart.
- Admin work cards (`.work-card`, src/css/app.css): no border in light (shadow only); in dark an
  `app-line` border (#2a4d52, 1.64:1 on #0e2a2e). Dark `.work-card` now takes `--control-border`;
  `.work-panel` (not a link) is unchanged.

Left alone: panels, tables, figure frames, search results containers and Studio blocks (not
links). Buttons with emphasis-300 outlines (carousel arrows, figure zoom) are controls, not link
cards; not in this prompt's scope.

Also corrected a transposed figure from 20264587: dark #82a2a4 is 5.51:1 on the page #0e2a2e and
4.47:1 on the surface #163a3f (earlier text said 4.47:1 and 3.55:1). The tokens.css comment and
both earlier PHRs are fixed; every ratio still clears 3:1.

## Outcome

- ✅ Impact: every outlined link card on the site now has a 3:1 boundary in both themes.
- 🧪 Tests: contrast computed; no build run in session; CI on PR 1295.
- 📁 Files: 3 source files, 2 PHR corrections.
- 🔁 Next prompts: optionally move the outlined buttons (carousel arrows, figure zoom) to `--control-border`.
- 🧠 Reflection: compute and paste ratios from one script output, not memory, to avoid transposing numbers.

## Handoff (for CEO and agents)

- Shipped / changed: `.live` course cards and dark `.work-card` use `--control-border`; tokens.css comment corrected.
- Decisions the team must respect: an outlined element that is a link or control takes `--control-border`; decorative and non-interactive outlines keep emphasis-200/300.
- Pending / next owner: PR 1295 CI and re-approval; Claude merges once green, per owner.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: transposed dark-mode ratios in earlier records (fixed here).
- Graders run and results (PASS/FAIL): contrast script PASS.
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): none.
