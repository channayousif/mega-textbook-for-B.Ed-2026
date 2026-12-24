---
id: 20264601
title: Contact form with email and admin page, cluster 8 part 2
stage: general
date: 2026-12-24
surface: agent
model: claude-opus-5-6
feature: 039
branch: feat/contact-form
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: "#1008"
  adr: null
  pr: null
files:
  - supabase/migrations/0064_contact_messages.sql
  - supabase/functions/contact-submit/
  - src/components/ContactForm.tsx
  - src/lib/contact.ts
  - src/pages/app/admin/messages.tsx
  - src/pages/contact.mdx
  - src/pages/privacy.md
  - tests/rls/contact-messages.test.mjs
  - tests/unit/contactMessage.test.mjs
  - tests/e2e/contact-form.spec.ts
tests:
  - vitest contactMessage (3 pass)
  - rls contact-messages, e2e contact-form (CI)
---

## Prompt

Next

Owner's answers when asked: where contact messages go, "Email and admin page"; merging #1307 to #1310, "Merge on green, all four".

## Response snapshot

- The reported duplicate "How to Reach Us" is not reproducible: the live page has one H1 and one H2 in each language (checked in the served HTML, 2026-12-24).
- The contact page has a name, email and message form in both languages, below the email and phone. Spam protection: a hidden trap field, server-side checks and a flood brake.
- Each message is saved, then emailed to the address on the contact page with the sender as reply-to. If the email fails, the message is still on `/app/admin/messages/`, marked as not emailed.
- Admins may read, mark as answered and delete. Nobody else has access. Messages older than 12 months are deleted. The privacy page says so in both languages.
- Migration 0064 was tried in a rolled-back transaction, then applied to the shared Supabase (new table only).

## Outcome

- Impact: closes #1008.
- Tests: listed above.
- Next: after merge, install the `contact-submit` function on the server and send one test message.

## Handoff (for CEO and agents)

- Shipped: the form, the function code and the admin page.
- Decisions to respect: messages hold personal data; never copy them into the repository, a PR or a log.
- Pending: function install after merge (approved by the owner); Urdu review of the form, admin page and privacy text.
- Issues affected: #1008.
