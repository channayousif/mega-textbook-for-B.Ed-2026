---
id: 20264650
title: Licence practice pages get a CRQ workspace (write an answer, self-score on the rubric)
stage: green
date: 2026-12-29
surface: agent
model: claude-opus-5-5
feature: 024-licence-topic-design
branch: feat/licence-crq-workspace
user: M Yousif Channa
command: open the draft PR for the CRQ workspace
labels: [board-direct, licence]
links:
  spec: specs/024-licence-topic-design/spec.md
  ticket: null
  adr: null
  pr: https://github.com/channayousif/mega-textbook-for-B.Ed-2026/pull/1400
files:
  - src/lib/crqRubric.ts
  - src/components/CrqWorkspace.tsx
  - src/theme/DocItem/Content.tsx
  - src/css/custom.css
  - tests/unit/crq-rubric.test.mjs
tests:
  - npm test (95 files, 923 tests passed, including tests/unit/crq-rubric.test.mjs)
  - npx tsc --noEmit (no new errors; the two existing errors in CourseNavBar and Footer are unchanged)
  - npm run check:no-em-dash
  - docusaurus build --locale en and --locale ur (both succeeded)
  - jsdom check of mountCrqWorkspace on the 10 built practice pages: 62 items, every CRQ totals 15 marks and every ERQ 100
---

## Prompt

Earlier prompt (same session, the evaluation that led to this PR):

i want to strengthen the Teaching License section on my website, check the website https://www.sindhteachinglicense.com/ , it relates to our vision, check it and evaluate which features could be adapted or absorbed in a gracefull manner.

This prompt:

Open the draft PR

## Response snapshot

The evaluation found that the licence track already teaches Part II more deeply than the other
site, but lacks interactive practice; the first feature recommended was a CRQ workspace. This PR
adds it. On every licence practice page (`page_kind: practice`, five headings, both locales), each
`### CRQ n` and `### ERQ 1` under `## Practice questions` gets a "Write your answer" box and a
"Mark it with the rubric" panel. The panel lists that item's own rubric rows from
`## Answers and marking guidance` (tables, or bold "(N marks)" lines as on heading E in English),
with a marks box per criterion clamped to the row's maximum and a running total. Answers and marks
stay in localStorage. No idea, wording or question was taken from the other site.

## Outcome

- ✅ Impact: licence candidates can practise a CRQ the way Part II is marked, on the page, with no sign-in.
- 🧪 Tests: new unit test for the rubric helpers; full unit suite, type check, em-dash gate, both locale builds and a jsdom check of the 10 built practice pages.
- 📁 Files: one helper module, one component (vanilla-DOM mount function and hook), a two-line hook-up in DocItem/Content, CSS, one test, this PHR.
- 🔁 Next prompts: owner review of the draft PR; next features from the evaluation (FAQ and official sources block, study plan, flashcards, timed mock paper).
- 🧠 Reflection: the rubrics were already public by design (withhold-answers.mjs leaves licence pages out), so the panel reveals nothing new.

## Handoff (for CEO and agents)

- Shipped / changed: draft PR only, nothing merged. New `useCrqWorkspace` hook in `src/components/CrqWorkspace.tsx`, pure helpers in `src/lib/crqRubric.ts`, styles in `src/css/custom.css`, wired in `src/theme/DocItem/Content.tsx` for licence pages with `page_kind: practice`.
- Checked (local / CI / live, or "not checked"): local: unit suite, type check, em-dash gate, English and Urdu builds, and a jsdom run of the mount function on all 10 built practice pages (62 items, every CRQ 15 marks, every ERQ 100; typing a score updates the total, out-of-range input is clamped, cleanup removes the workspace). Not checked: a real browser (Playwright's Chromium could not be downloaded in the cloud session), CI (pending at the time of writing), live (not deployed).
- Decisions the team must respect: no content file is edited, so G3/G5 evidence stays valid; answers and marks are per-device only (no Supabase table, no RLS change); the panel shows only rubric rows the page already publishes; the workspace is hidden in print.
- Pending / next owner: owner reviews the draft PR and decides on merge; the CRQ/ERQ marker headings in `specs/024-licence-topic-design/contracts/licence-page.md` are now also what the workspace reads, so a change to them needs a matching change in `src/components/CrqWorkspace.tsx`.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: rubrics come in three shapes (tables; bold part labels with marks over tables; bold labels with marks and no table, as on heading E and the heading C ERQ), sometimes mixed in one item; the reader handles all three. A build run while files were stashed for a type check produced a bundle without the change, so the build was rerun.
- Graders run and results (PASS/FAIL): vitest crq-rubric PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): count how many readers open "Mark it with the rubric" (an analytics event) before building the timed mock paper.
