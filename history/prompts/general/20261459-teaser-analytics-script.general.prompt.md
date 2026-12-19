---
id: 20261459
title: Teaser recipe analytics script
stage: general
date: 2026-12-18
surface: agent
model: claude-sonnet-5-5
feature: 030-media-studio
branch: feat/teaser-analytics
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - scripts/notebook-studio/teaser-analytics.mjs
  - tests/unit/teaser-analytics.test.mjs
  - .claude/skills/studio-teaser/SKILL.md
tests:
  - vitest tests/unit/teaser-analytics.test.mjs (11 pass, fixtures only, no network)
  - live dry run of the script against the channel (prints only, writes nothing)
---

## Prompt

check the plan , complete unfinished tasks

## Response snapshot

Step 3 of the finished teaser@5 plan: a script that compares recipes. For every public Short it reads YouTube
Analytics for the first N days (views, engaged views, average percentage viewed, subscribers gained, retention
curve), groups the Shorts by the recipe of their script, and prints one table. The JSON goes to
~/.cache/mega-book/teaser-analytics/ and the script refuses to write inside the repository, which is public.
A live dry run worked against the real channel. No v5 Short is public yet, so the table shows teaser@1, @3, @4 only.

## Outcome

- ✅ Impact: after the pilot Shorts have been public for a week, one command gives the retention and subscriber comparison the plan asked for.
- 🧪 Tests: see front matter.
- 📁 Files: see front matter.
- 🔁 Next prompts: run it 7 days after the first licence heading Shorts go public and report the direction with the small-sample caveat.
- 🧠 Reflection: Shorts loop, so watch shares above 100% are normal; the output says so.

## Handoff (for CEO and agents)

- Shipped: `node scripts/notebook-studio/teaser-analytics.mjs [--window 7] [--min-views 20] [--dry-run]`.
- Decisions to respect: analytics numbers never go into git (public repo); only a summary in a PHR.
- Pending: owner screenshots "Stayed to watch" in YouTube Studio for each pilot Short (not in the API); run the comparison after 7 days.
- Issues affected: none.
