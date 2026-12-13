---
id: 20261449
title: A textbook.com.pk SEO skill driven by search data
stage: green
date: 2026-12-13
surface: agent
model: claude-sonnet-5-5
feature: none
branch: feat/textbook-seo-skill
user: owner
command: none
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .claude/skills/textbook-seo/SKILL.md
  - .claude/skills/textbook-seo/reference.md
  - scripts/seo/fetch-search-data.mjs
  - scripts/seo/lib/searchData.mjs
  - scripts/seo/check-descriptions.mjs
  - tests/unit/searchData.test.mjs
tests:
  - vitest tests/unit/searchData.test.mjs (6 pass)
  - npm run build, then check-descriptions.mjs (2216 pages; canonical, hreflang, h1, alt all clean)
---

## Prompt

I have installed seo skills for Claude in this repo, analyse all and create a custom seo skills specially for this site (textbook.com.pk). after that you have to remove all those seo skill which are not needed.

Answers given to follow-up questions:
- "find some in the anthropic marketplace, I have installed but may be somewhere else."
- "Keep everything, "I have ahref, google analytics, gsc connected. want to use their data and insights for improvement of search engine rankings. can you explore skills and plugins marketplace for searching best for me""

(Then the plan was approved.)

## Response snapshot

- No SEO skill had landed in this repo or in Claude Code; the one new plugin was Podcast Production Kit.
  Owner ruled: keep everything.
- Ahrefs is on the free plan (no Search Console or project data). The GA and Search Console
  connectors are not visible in this Claude Code session.
- Marketplace best fits were "SEO Skills" and "GA4 Skills" (MIT). Their hooks send usage pings to the
  author's server, so they were not installed; the useful methods were written into the new skill
  with credit.
- New `textbook-seo` skill, a read-only Search Console and GA4 pull through a service account, a
  review draft, and page checks on the built site.
- Changed from the plan: reports stay under `~/.cache` because the repository is public.

## Outcome

- ✅ Impact: one site-specific SEO method, ready to run once access is set up.
- 🧪 Tests: as above. The live API pull is untested until the key exists.
- 📁 Files: as listed.
- 🔁 Next prompts: merge on green; set up the service account; run the first review.
- 🧠 Reflection: read a plugin's hooks before installing it.

## Handoff (for CEO and agents)

- **Shipped:** `.claude/skills/textbook-seo` and `scripts/seo/`.
- **Decisions to respect:** no content edits for SEO; no search data in git; no plugin whose hooks
  call out.
- **Pending (owner):** service account and `GA4_PROPERTY_ID` (steps in `reference.md`).
- **Pending (agents, after access):** first monthly review. The build check also found 340 titles over
  70 characters and the licence pedagogy index without a description.
- **Issues affected:** none.
