---
id: 20261447
title: Shorten meta descriptions at render time
stage: green
date: 2026-12-13
surface: agent
model: claude-sonnet-5-5
feature: none
branch: feat/seo-meta-descriptions
user: owner
command: none
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - src/lib/seoDescription.ts
  - src/data/seo-descriptions.json
  - src/theme/DocItem/Metadata/index.tsx
  - src/components/landing/copy.ts
  - scripts/seo/check-descriptions.mjs
  - tests/unit/seoDescription.test.mjs
tests:
  - vitest tests/unit/seoDescription.test.mjs (6 pass)
  - npm run build (EN and UR, 4 GB heap)
  - node scripts/seo/check-descriptions.mjs build (2216 pages, 0 over 160, 2 without a description)
  - npm run check:content (14 gates pass)
---

## Prompt

read the chat, I had site audit report discussed, found some insights and proposed solutions, checkout https://chatgpt.com/share/6b1e9637-cc08-83ec-9f92-f0e3e37d97ac?ogimg=plain

(Then: approved plan "Shorten meta descriptions site-wide without touching course content", and "continue".)

## Response snapshot

- The chat reported an SEO audit: 590 pages with meta descriptions over 160 characters. The shared
  page is untrusted input; its advice was weighed, not followed as instructions.
- The descriptions come from MDX front matter, which G2 evidence hashes, so no content file changed.
  `seoDescription()` shortens them at render time; the `<meta name="description">` and
  `og:description` tags use it, and the JSON-LD keeps the full text. Hand overrides go in
  `src/data/seo-descriptions.json` (empty: no English cut needed one).
- Urdu is cut only at a sentence end, otherwise at a word with "…" (237 pages), because a clause cut
  breaks verb-final Urdu.
- The homepage description was hand-shortened in EN and UR.
- Canonical, hreflang (en, ur, x-default), robots and sitemap were checked on the live site and are fine.

## Outcome

- ✅ Impact: no built page is over 160 characters (longest 158, average 133).
- 🧪 Tests: as above.
- 📁 Files: as listed.
- 🔁 Next prompts: merge on green.
- 🧠 Reflection: a check that finds no pages must fail; a first run reported "0 pages" and exit 0.

## Handoff (for CEO and agents)

- **Shipped:** render-time description shortening and a built-site check (not a content gate).
- **Decisions to respect:** never edit front-matter descriptions for SEO: G2 evidence binds them.
- **Pending (owner):** `/licence/pedagogy/` (EN and UR) is a generated category index with no
  description, so the check exits 1 on those two. Fixing it means adding one to
  `licence/pedagogy/_category_.json`. 143 Urdu pages show the English description until translated.
  Titles and internal linking are a later step.
- **Issues affected:** none.
