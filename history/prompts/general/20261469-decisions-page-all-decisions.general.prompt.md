---
id: 20261469
title: Every decision on the Decisions page, and a decision log
stage: general
date: 2026-12-22
surface: agent
model: claude-sonnet-5-5
feature: 035
branch: feat/decisions-everything
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/decisions-sync.mjs
  - scripts/crew/owner-queue.mjs
  - scripts/crew/links.mjs
  - scripts/crew/media.mjs
  - scripts/crew/social.mjs
  - scripts/crew/crew.mjs
  - src/lib/ownerDecisions.ts
  - src/pages/app/admin/decisions.tsx
  - supabase/migrations/0063_owner_queue_external.sql
  - tests/crew/owner-decisions.test.mjs
  - tests/unit/ownerDecisions.test.mjs
tests:
  - node --test tests/crew/*.test.mjs
  - vitest tests/unit/ownerDecisions.test.mjs
---

## Prompt

social roundup, career and all other decisions may be routed to decisions page. it will be more convenient to keep on place for all decisions and keep track of things we decide.

## Response snapshot

Planned in plan mode, then built. Owner answers: career as titles and links only; a searchable log on the page; maintenance proposals and chat messages also point to the page. Audit: social posts, cross-posts, crew questions (including maintenance PRs that touch protected paths such as history/adr and .claude) and packs were already on the page.

- Generic external sources: `decisions-sync.mjs` reads a host-local `decisions-sources.json` (never in Git), runs each source's queue command, merges its items (kind `external`, own key prefix, https links, approve and reject only), keeps the last good copy when a source fails, and hands a decision to the source's own apply command with keys and tokens scrubbed from its environment. The public repo names no career data.
- Career side lives in the private career repo: `owner-items.mjs` (titles and links only) and `owner-apply.mjs` (the existing Discord commands).
- Decision log section on the page: all decisions, newest first, 50 a page, filters for type, result and text.
- Chat prompts (media, social, crew questions, status) now start with the Decisions page link; typed commands still work.
- Migration 0063 only adds `external` to the queue kind list; `owner_decisions` already stored kind and title.

## Outcome

- ✅ Impact: one place for every decision and a record of what was decided.
- 🧪 Tests: crew suite and page library tests.
- 🔁 Next prompts: apply migration 0063, then create `~/.crew/mega-book/decisions-sources.json` (owner action, below).
- 🧠 Reflection: merging external items into the one pushed list avoided any change to `replace_owner_queue`.

## Handoff (for CEO and agents)

- Shipped: external sources, Decision log, chat prompts pointing to the page.
- Decisions to respect: career items show titles and links only, never post or resume text; sources are configured per host, not in Git; the sync scrubs secrets from a source's environment.
- Pending: the owner applies migration 0063 to the self-hosted Supabase and then creates the sources file; the career PR merges first.
- Issues affected: none.
