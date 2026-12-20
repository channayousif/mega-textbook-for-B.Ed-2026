---
id: 20261462
title: Pagefind search build and client
stage: general
date: 2026-12-20
surface: agent
model: claude-sonnet-5-5
feature: 039-ux-audit-2026-11
branch: feat/pagefind-search
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: "#1004"
  adr: null
  pr: null
files:
  - scripts/build-search-index.mjs
  - src/lib/pagefindSearch.ts
  - src/components/SiteSearch/
  - src/theme/SearchBar/
  - src/pages/search.tsx
  - docusaurus.config.ts, package.json, package-lock.json, AGENTS.md
  - i18n/ur/code.json
  - tests/unit/pagefind-search.test.mjs, tests/e2e/search.spec.ts
tests:
  - vitest tests/unit/pagefind-search.test.mjs
  - npm run build (postbuild writes build/pagefind)
  - playwright tests/e2e/search.spec.ts
---

## Prompt

(plan approved in plan mode: replace the 42.6 MiB and 36.5 MiB search indexes with Pagefind; owner answers
"Pagefind, static" and "Yes, planned" to the Cloudflare move; see D-2026-0116 and PR #1254)

## Response snapshot

Removed `@easyops-cn/docusaurus-search-local` and its two large indexes. `npm run build` now runs
`scripts/build-search-index.mjs` as postbuild: Pagefind over the finished build, page by page so pages marked
`noindex` (placeholder units) stay out, `maxFragments` 1000 per language, failing the build on an empty index or any
search file over 1 MB. The navbar box (swizzled `SearchBar`) and a `/search/` page load Pagefind lazily on first
focus, normalise the Arabic-script kaf and yeh, and show an honest failed-load state with a retry. Urdu strings are
in `i18n/ur/code.json` (machine-authored, to be reviewed).

## Outcome

- ✅ Impact: no search file above 1 MB; first query about 150 KB instead of an 8 to 11 MiB gzipped download; Urdu indexed as its own language.
- 🧪 Tests: see front matter.
- 🔁 Next prompts: owner consent to the ADR-0002 amendment; after deploy, repeat the read-only file count on the live site.
- 🧠 Reflection: the CLI `pagefind --site build` would have indexed `noindex` placeholder pages, which the old plugin skipped; the Node API closes that gap.

## Handoff (for CEO and agents)

- Shipped: Pagefind build step, new search box and page, tests.
- Decisions to respect: D-2026-0116 (Pagefind, no Worker, no Cloudflare token); placeholder units must stay out of search.
- Pending: ADR-0002 amendment (owner consent); Urdu review of the nine new strings; post-deploy file count; the production host and CI both run `npm ci`, so pagefind installs there.
- Issues affected: #1004 and #1006 (done by this PR); #1003 stays open until the ADR.
