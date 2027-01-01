---
id: 20264673
title: Reports run on schedule and two Facebook group posts are prepared a day
stage: green
date: 2027-01-01
surface: agent
model: claude-opus-5-6
feature: 042-process-control
branch: feat/042-reports-and-groups
user: owner
command: /plan
labels: [board-direct]
links:
  spec: specs/042-process-control/spec.md
  ticket: null
  adr: null
  pr: https://github.com/channayousif/mega-textbook-for-B.Ed-2026/pull/1461
files:
  - scripts/ops/reports.mjs
  - scripts/social/fb-groups.mjs
  - scripts/seo/fetch-search-data.mjs
  - scripts/crew/tick.sh
  - scripts/crew/crew.mjs
  - scripts/crew/daily.mjs
  - scripts/crew/processes.mjs
  - ops/processes.json
  - ops/crew/README.md
  - .claude/skills/textbook-seo/reference.md
  - specs/042-process-control/tasks.md
tests:
  - tests/crew/reports.test.mjs
  - tests/crew/group-posts.test.mjs
---

## Prompt

"/plan show me current plan progress"

(Then, in answer to questions: "Finish Feature 042"; "Everything now"; "Two a day"; "Open a fix PR (Recommended)"; and the approval of the plan. This is task T005.)

## Response snapshot

The Shorts report had last run on 19 December and the lecture report only by hand. Both now start by themselves, and so does the search report once Google's key is on
the host. One Facebook group post is filled in from 15:30 and one from 20:00 PKT; the owner presses Post.

## Outcome

- `scripts/ops/reports.mjs` starts the three existing scripts when due: Mondays from 10:00 PKT, and 5, 10 and 31 days after a lecture is published. A failed report is
  tried again the next day, three times in all, and its reason shows on the Processes page.
- `fb-groups.mjs due` picks the newest public lecture with a chosen group left. `crew group done | skip <why> | status | resume` takes the owner's answer from a phone.
- The plan had two pull requests here. They edit the same four files, so they are one.

## Handoff (for CEO and agents)

- **Shipped:** in PR 1461.
- **Checked:** the full crew test suite and the lecture publishing tests. **Not checked:** a real run from the heartbeat; that comes after the merge.
- **Respect:** nothing in code presses Post in a Facebook group. No group name and no analytics figure goes into a message, a log, a pull request or git.
- **Pending, owner:** Google's read-only key for the search report (steps in `.claude/skills/textbook-seo/reference.md`); copy it to the host yourself, never into a chat.
- **Known limit:** the first lecture is unlisted, so no group post is prepared until a lecture is public.
- **Issues:** none.
