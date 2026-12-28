---
id: 20264620
title: GUHQ-400 Unit 3 G3 repairs (crew job repair_en)
stage: green
date: 2026-12-28
surface: agent
model: claude-sonnet-5-6
feature: guhq-400
branch: crew/guhq-400-u03-repair_en
user: M Yousif Channa
command: crew repair_en
labels: [claude, crew, repair]
links:
  spec: specs/content/guhq-400/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
  - docs/semester-4/guhq-400/unit-03/
  - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/guhq-400/unit-03/
  - static/img/figures/guhq-400/unit-03/fig-U3-3, fig-U3-8 (EN, UR, dark)
  - specs/content/guhq-400/ (tasks.md, sources, figures, G2 evidence)
tests:
  - npm test (94 files, 911 passed)
  - npm run check:content (pass)
  - measure-figure-text, default and --ci-fonts (pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Applied the eight findings of G3 report 2620db26 (5 blocking, 3 advisory) in English and Urdu, refreshed G2 evidence and appended an advisory G3 tracker row. G3 stays unticked.

## Outcome

- ✅ Impact: imperative formation, Form IV passive, the 59:18 / 2:283 error, the 2:83 word and the tafsir claim are corrected. A misquoted 39:20 example, not in the report, was replaced by 22:47.
- 🧪 Tests: npm test, check:content and both figure text checks pass.
- 📁 Files: unit 3 MDX (EN, UR), two figures, sources, figure manifest, tracker, G2 evidence.
- 🔁 Next prompts: fresh independent G3 review of Unit 3.
- 🧠 Reflection: compare every quoted verse with the API text; the earlier author pass had recorded misquotes as checked.

## Handoff (for CEO and agents)

- Shipped / changed: repairs committed on the branch; not pushed, no PR.
- Checked (local / CI / live, or "not checked"): local checks passed and the figures were rendered in Chromium; CI and live site not checked.
- Decisions the team must respect: fig-U3-8 cites Tafsir Ibn Kathir for 2:83 (read on Quran.com); Maududi was not consulted.
- Pending / next owner: crew G3 review, then G5. Urdu wording changed here needs G5.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: fabricated or misattributed verse wording that passes every gate.
- Graders run and results (PASS/FAIL): content gates PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): a gate that compares quoted Arabic with a cached Quran text.
