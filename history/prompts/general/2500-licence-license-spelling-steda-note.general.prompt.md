---
id: 2500
title: Licence track search titles use the "license" spelling, plus a STEDA note
stage: general
date: 2026-12-23
surface: agent
model: Claude (Claude Duet thread session)
feature: none
branch: board/licence-license-spelling-steda-note
user: owner
command: board-direct
labels: [board-direct, seo, licence]
links:
  spec: null
  ticket: null
  adr: null
  pr: https://github.com/channayousif/mega-textbook-for-B.Ed-2026/pull/1281
files:
  - src/lib/seoTitle.ts
  - src/data/seo-titles.json
  - src/data/seo-descriptions.json
  - src/theme/DocItem/Metadata/index.tsx
  - src/components/LicenceIndependenceNote.tsx
  - src/theme/DocItem/Footer.tsx
  - tests/unit/seoTitle.test.mjs
  - history/prompts/general/2500-licence-license-spelling-steda-note.general.prompt.md
tests:
  - npm test (81 files, 816 tests pass)
  - npx vitest run tests/unit/seoTitle.test.mjs (4 pass)
  - npm run check:no-em-dash (pass)
  - npm run check:docs-sync (pass)
  - npx tsc --noEmit (same 10 errors as main, none new)
---

## Prompt

See the conversation, analyse it, it's about our mega textbook repo: https://chatgpt.com/share/6b2b0974-3d54-83ec-a905-36d233226229?ogimg=plain

(The share page could not be opened, so the owner pasted the conversation: a ChatGPT keyword and
SEO plan for textbook.com.pk, followed by a teacher-licensing keyword cluster. The analysis
recommended two small fixes. Asked "Should I make those two fixes in a pull request for you to
review?", the owner replied:)

Yes, open the PR

## Response snapshot

Checked the ChatGPT plan against this repo, the live /licence/ page, STEDA's 2023 policy PDF and
Pakistan keyword data. The licence track already covers what the chat proposed for Part II. Two
gaps were real: searchers type "teaching license" while the site writes "licence", and no licence
page says the site is not STEDA. This PR fixes both at render time in `src/`, without touching
`licence/`, `docs/` or `i18n/` (G2 evidence stays intact), following the textbook-seo skill.

## Outcome

- ✅ Impact: English licence-track pages get search titles and descriptions naming the "Sindh Teaching License" test; every licence page (EN and UR) shows a note that the site is a study resource, not STEDA's official website, and issues no licence.
- 🧪 Tests: full unit suite passes; new seoTitle tests; no new type errors.
- 📁 Files: see `files`.
- 🔁 Next prompts: recheck the licence pages' queries in Search Console after 28 days (textbook-seo monthly review).
- 🧠 Reflection: the owner asked for an "isn't affiliated with STEDA" note, but the landing page lists STEDA under "Supporting:" (LogoCarousel), so the note avoids any claim about affiliation and says only what is certainly true.

## Handoff (for CEO and agents)

- Shipped / changed: `src/lib/seoTitle.ts` (licence-track title suffix, with fallback), `src/data/seo-titles.json` (hub title override), six licence entries in `src/data/seo-descriptions.json`, `LicenceIndependenceNote` in the DocItem footer.
- Decisions the team must respect: URLs, headings and front matter keep the British "licence"; only search titles and descriptions use "License". Urdu titles are unchanged.
- Pending / next owner: owner reviews the PR and the note's wording (especially the Urdu line); the generated /licence/pedagogy/ index is not a doc page and keeps its default title.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Graders run and results (PASS/FAIL): unit tests PASS; no-em-dash PASS; docs-sync PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): compare licence-page clicks for "teaching license" queries before and after.
