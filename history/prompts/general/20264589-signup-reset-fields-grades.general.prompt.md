---
id: 20264589
title: Signup and reset pages, Grades 9-12 wording
stage: general
date: 2026-12-23
surface: agent
model: claude-opus-5-6
feature: 039
branch: feat/signup-reset
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: "#990, #1002"
  adr: null
  pr: null
files:
  - src/lib/authCopy.ts
  - src/components/AuthFields.tsx
  - src/components/AuthFields.module.css
  - src/pages/app/signup.tsx
  - src/pages/app/reset.tsx
  - docusaurus.config.ts
  - src/pages/about.mdx
  - src/pages/contact.mdx
  - src/pages/terms.md
  - tests/e2e/auth-signup.spec.ts
  - tests/unit/authCopy.test.mjs
tests:
  - vitest tests/unit/authCopy.test.mjs
  - e2e auth-signup, auth-reset (CI)
---

## Prompt

Ok move on to the next step of plan

Owner's ruling when asked whether Grades 9-12 is planned or available now: "Planned (Recommended)".

## Response snapshot

- Signup and reset are now in English and Urdu; both were English only, even under /ur/.
- Both have a show/hide password button, the 8-character rule in view and checks beside each field before anything is sent.
- Signup has Google's G mark, an "or" divider, a line on what each role does, the consent line with links to Terms and Privacy, and a search description that says what an account is for.
- Grades 9-12 removed from the search keywords, footer, contact and terms in both languages; the About page says it is planned.

## Outcome

- Impact: closes #990 and #1002.
- Tests: unit tests pass locally; e2e runs in CI.
- Next: cluster 5, reading page and navbar (#992, #996, #997).

## Handoff (for CEO and agents)

- Shipped: bilingual signup and reset with clearer fields.
- Decisions to respect: Grades 9-12 is planned (owner, 2026-12-23).
- Pending: Urdu review of `src/lib/authCopy.ts`; the sign-in page is unchanged and still English only.
- Issues affected: #990, #1002.
