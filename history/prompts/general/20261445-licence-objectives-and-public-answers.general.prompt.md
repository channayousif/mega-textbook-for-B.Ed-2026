---
id: 20261445
title: Fix vanishing licence objectives and public answer keys
stage: general
date: 2026-12-13
surface: agent
model: not recorded
feature: none
branch: fix/licence-objectives-and-answer-keys
user: owner (Yousif) via Claude Duet
command: none
labels: [board-direct, claude-duet]
links:
  spec: null
  ticket: null
  adr: null
  pr: https://github.com/channayousif/mega-textbook-for-B.Ed-2026/pull/1210
files:
  - src/components/LicenceObjectives.tsx
  - src/remark/withhold-answers.mjs
  - docusaurus.config.ts
  - tests/unit/withhold-answers.test.mjs
  - tests/unit/no-iterable-spread.test.mjs
  - history/prompts/general/20261445-licence-objectives-and-public-answers.general.prompt.md
tests:
  - npx vitest run tests/unit/withhold-answers.test.mjs tests/unit/no-iterable-spread.test.mjs tests/unit/assessment-cards.test.mjs tests/unit/licence.test.mjs
  - npm test
  - npm run build (en + ur), then a jsdom hydration check of the built licence heading pages
  - npm run check:no-answer-keys (with build/ present)
---

## Prompt

Fix the two bugs

(Context: the owner's 2026-12-13 public review of textbook.com.pk found (1) on every licence
heading page the "syllabus objectives" list shows for a moment and then disappears once the page
finishes loading, and (2) unit assessment pages show the full MCQ answers, model answers and
rubrics to anyone with no sign-in, while the page says the answers stay hidden.)

## Response snapshot

1. Licence objectives: `LicenceObjectives.tsx` built its group list with `[...new Set(...)]`.
   The browser build transpiles that to `[].concat(set)`, so the client saw one "group" that was
   the Set itself, matched no objective, and replaced the server-rendered list with an empty one
   (React hydration error #418). Reproduced on a local build with jsdom (11 items before
   hydration, 0 after). Fixed with `Array.from(new Set(...))`, the same fix as
   `src/lib/assignments.ts`. A unit test now fails if a reader component spreads a Set, Map or
   iterator into an array literal.
2. Public answers: new remark plugin `src/remark/withhold-answers.mjs`, registered as a
   `beforeDefaultRemarkPlugins` entry on the main docs instance. On `unit-assessment.mdx` and
   `course-review.mdx` (EN and UR) it removes the final `## Answers and marking guidance` section
   before MDX compiles, so the answers are absent from the HTML, the JS bundle, the TOC and the
   search index, and leaves the heading with a short note (unit assessments also point to the
   server-marked "Check my answers" card). No content file changed, so G3/G5 evidence bound to
   those files stays valid; the answers stay in Git.

## Outcome

- ✅ Impact: licence heading pages keep their objective list in the browser; unit assessment and
  course review pages no longer publish answer keys, model answers or rubrics.
- 🧪 Tests: new unit tests pass and fail without the fixes; full `npm test`; full build; jsdom
  hydration check; built-output grep for answer text; `check:no-answer-keys`.
- 📁 Files: one component line, one new remark plugin, one config line, two tests, this PHR.
- 🔁 Next prompts: owner decision on who may see the withheld answers (see Handoff).
- 🧠 Reflection: the Set-spread trap was already documented in `src/lib/assignments.ts` but not
  guarded; the new test guards reader components.

## Handoff (for CEO and agents)

- Shipped / changed: the two fixes above, in one PR, not merged and not deployed.
- Decisions the team must respect: the public build no longer shows the bounded answers section
  of unit assessments and course reviews. Keep authoring that section as before (the content
  contract and `check:no-answer-keys` are unchanged); do not add answers anywhere else.
  Constitution Art. V.2 still says the section MAY be public; this change uses that MAY and does
  not amend it. Whether to amend the wording is the owner's call.
- Pending / next owner: (owner) decide whether teachers (for example `verified_teacher`) should be
  able to see the withheld answers, which would need a backend-gated view; decide whether licence
  topic and practice pages, which carry the same kind of section with CRQ/ERQ rubrics, should
  also be withheld (left public here); `static/g3-desk.json`, a public file built by
  `scripts/build-g3-desk.mjs`, quotes G3 reviewer findings that include MCQ answer letters for some
  units (not changed here). Same Set-spread trap remains in admin-only code:
  `src/lib/g3Desk.ts:364` and `src/pages/app/admin/g3-signoff.tsx:287,292,374` (not changed here).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: server/client divergence from Babel's loose array spread; reader-facing
  copy ("the right options stay hidden") contradicted by content on the same page.
- Graders run and results (PASS/FAIL): unit tests PASS; build PASS; hydration check PASS after fix.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): a lint rule banning array spread of iterables in src/.
