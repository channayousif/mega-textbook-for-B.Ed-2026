---
id: 20264596
title: Reading page and navbar polish, cluster 5
stage: general
date: 2026-12-24
surface: agent
model: claude-opus-5-6
feature: 039
branch: fix/reading-navbar-polish
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: "#992, #996, #997"
  adr: null
  pr: null
files:
  - src/css/custom.css
  - src/components/LanguageToggle.tsx
  - src/components/LanguageToggle.module.css
  - src/components/DrawerSearch.tsx
  - src/components/ReaderBottomBar.module.css
  - src/theme/NavbarItem/ComponentTypes.tsx
  - src/pages/index.tsx
  - docusaurus.config.ts
  - specs/decisions/log.md
  - tests/e2e/reading-polish.spec.ts
tests:
  - e2e reading-polish (CI)
  - node --test tests/crew/*.test.mjs on #1285 combined with main (387 pass)
---

## Prompt

Merge, Start cluster 5

Owner's answers when asked: Urdu header "Keep July ruling"; what to merge "Both" (#1285 now, and cluster 5 once green and approved).

## Response snapshot

- Reading pages: every control is at least 24px and every piece of text at least 14px. Fixed: contents links, footer links, the Programmes menu, checklist boxes, figure credits, Bloom chips, previous and next labels, Study Studio labels, the Give feedback button and the phone "Text & display" button.
- Urdu: body text at 2.2 and headings at 2.6 line spacing on every page outside the app screens; topic titles were at 1.25 to 1.3.
- One language toggle serves the header and the homepage sample topic, always EN then Urdu.
- Phone drawer: search at the top, "Start reading" as a button, the Urdu label in its own font, 44px rows.
- The "No" button under "Was this page helpful?" was red on red, already on the live site; its label can be read again.
- The Urdu top bar is not mirrored (D-2026-0117). #1285 merged after its crew tests passed on current main.

## Outcome

- Impact: closes #992, #996 and #997.
- Tests: a repeatable sweep in `tests/e2e/reading-polish.spec.ts`, both languages at 320px, 360px and 1440px; it runs in CI.
- Next: split the JavaScript to finish #995.

## Handoff (for CEO and agents)

- Shipped: cluster 5 of the open-issue plan.
- Decisions to respect: D-2026-0117, the Urdu top bar and course sidebar keep the English positions.
- Pending: app screens (dashboards) keep their tighter Urdu spacing; not checked here.
- Issues affected: #992, #996, #997.
