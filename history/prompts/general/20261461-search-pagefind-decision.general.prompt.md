---
id: 20261461
title: Search moves to Pagefind decision
stage: general
date: 2026-12-20
surface: agent
model: claude-sonnet-5-5
feature: 039-ux-audit-2026-11
branch: docs/search-pagefind-decision
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: "#1003"
  adr: null
  pr: null
files:
  - specs/decisions/log.md (D-2026-0116)
  - specs/039-ux-audit-2026-11/{spec,plan,tasks}.md
tests:
  - node scripts/check-no-em-dash.mjs
  - npm run check:content
---

## Prompt

(the owner pasted advice to replace the 42.6 MiB and 36.5 MiB search indexes with Pagefind, after a read-only
file count for a Cloudflare free-plan check showed two files over 25 MiB; in plan mode the owner then answered
"Pagefind, static" and "Yes, planned" to two questions)

## Response snapshot

Measured Pagefind on the live site read-only (output outside the repo): 2,216 pages in 45 s at 0.9 GB peak,
1,390 files and 21 MiB at max_fragments 1000, largest file 184 KB, first query about 150 KB, Urdu indexed as its
own language and returning Urdu pages, indexed page set matching the old index. Recorded D-2026-0116 and
rewrote spec 039 FR-002, the plan's permanent-search section and T003/T016-T019 to match.

## Outcome

- ✅ Impact: the Worker plan is replaced by a static, chunked index; the Cloudflare 25 MiB limit has a path.
- 🧪 Tests: see front matter.
- 🔁 Next prompts: the build and client PR (feat/pagefind-search).
- 🧠 Reflection: my first Urdu test returned English pages because the test harness did not expose `<html lang>`; the index was fine.

## Handoff (for CEO and agents)

- Shipped: decision D-2026-0116 and the spec 039 rewrite; no code.
- Decisions to respect: Pagefind replaces the Worker route (owner, 19 Dec); no Worker, no Cloudflare token; Workers Paid stays forbidden.
- Pending: owner consent to the ADR-0002 amendment (`/sp.adr`); the implementation PR; Cloudflare move date from the owner.
- Issues affected: #989 and #1005 closed as superseded by this PR; #1003, #1004 and #1006 reworded in the tasks.
