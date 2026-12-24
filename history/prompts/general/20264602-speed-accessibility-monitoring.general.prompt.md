---
id: 20264602
title: Speed and accessibility monitoring
stage: general
date: 2026-12-24
surface: agent
model: claude-opus-5-6
feature: 039
branch: feat/monitoring
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: "#1007, #1168"
  adr: null
  pr: null
files:
  - .lighthouserc.json
  - .github/workflows/ci.yml
  - src/lib/webVitals.ts
  - src/theme/Root.tsx
  - src/css/tokens.css
  - src/components/LogoCarousel/index.tsx
  - tests/e2e/public-a11y.spec.ts
  - tests/e2e/admin-content-packs.spec.ts
  - tests/unit/webVitals.test.mjs
  - src/pages/privacy.md
  - src/css/custom.css
  - src/pages/app/admin/content-packs.tsx
tests:
  - vitest webVitals (3 pass)
  - the accessibility sweep, run against the live site (20 pages, all clean)
---

## Prompt

Ok, next

## Response snapshot

- Lighthouse budgets now fail the build. They only warned before, and two of the three pages had been over budget. Limits sit about 8% above the sizes reached in #1307.
- The first CI run caught a real fault: the Urdu homepage jumped while loading (layout shift 0.15, limit 0.1), because the device font is wider than the Urdu web font. Stand-in fonts scaled to the real width bring it to about 0.01; the English heading font has one too.
- The weight limits then caught a second one: four partner logos from #1309 were being embedded in the main script, 22 KB on every page and again in the homepage. They now load as ordinary files.
- An accessibility sweep of ten public pages in both languages: no serious or critical WCAG A/AA problem allowed.
- The first full browser run then caught faults on the site itself: the outlined red "No" button in the feedback box, white text on the pale "To do", "Done", "Waiting" and red badges, dark text on solid red buttons in dark mode, and a link on the Content packs page told apart by colour alone. All now pass the 4.5:1 contrast rule in light and dark.
- Real readers' loading, response and layout-shift readings go to the existing Google Analytics, grouped by kind of page. The privacy page says so in both languages.

## Outcome

- Impact: closes #1007 and #1168 (an admin test of the Content packs console).
- Tests: listed above.
- Next: lower the limits as pages get lighter; the goals are 400 KB for the homepage and 150 KB for a topic.

## Handoff (for CEO and agents)

- Shipped: enforced budgets, the sweep and the speed readings.
- Decisions to respect: a weight limit is raised only for a reason given in the PR.
- Pending: `page_type` and `metric_rating` must be added once as custom dimensions in Google Analytics (owner) before they show in its reports.
- Issues affected: #1007, #995, #1168. #1167 needs the owner to lock the cast sheets, #919 needs a keep-or-drop decision, and #1169 has moved on to quality checks.
