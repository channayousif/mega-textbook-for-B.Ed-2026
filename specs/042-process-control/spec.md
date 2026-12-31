# Feature 042: One view and one weekly yes for all scheduled work

**Status**: in progress | **Created**: 2026-12-31 | **Owner**: curriculum owner (board-direct)

## Why

A review on 2026-12-31 found that most jobs already run by themselves, but nobody can see them in one place, the daily message
can say "Needs you: nothing" while work waits, analytics run only by hand, and approvals given one by one stop the flow. One
nightly job had skipped itself on every run since it was set up, and no one was told.

## Owner rulings (2026-12-31)

- One approval a week covers the next week's posts, scripts and videos.
- One daily message at 09:00 Pakistan time, on WhatsApp and Discord.
- The owner creates the read-only key for Search Console and Google Analytics, with guidance.
- The page comes first. The owner uses each step before the next one starts.

## Requirements

- **FR-01** `ops/processes.json` lists every scheduled process: who starts it, how often, where its last run is recorded and what makes it late.
  Private ones are listed the same way in a host file, never in git.
- **FR-02** Each process has one state, the first that fits: off, needs setup, failed, late, waiting for the owner, not tracked, working. A record that cannot
  be read is a failure, never silence. A skipped run counts as a failure where the job records it.
- **FR-03** `/app/admin/processes` shows what needs attention first, then every process by group with last run, next run and who starts it, in English and
  Urdu. It says so when the list is over 30 minutes old.
- **FR-04** Only admins read the table; only the crew's service key writes it. The page starts and stops nothing.
- **FR-05** A step of `tick.sh` that is missing from the list fails the crew tests; a crontab line that is missing shows on the page as a failure.
- **FR-06** One list of what waits on the owner feeds the Decisions page, `crew status`, the daily message and this page.
- **FR-07** The daily message says what went out, what goes out today, what failed and what waits. Sign-ins that are about to end are named 14 days before.
- **FR-08** Every Saturday the owner gets the next week's plan and approves it once, striking out what should not go. The yes is recorded per item with
  its digest; a changed or new item is not covered.
- **FR-09** Shorts, lecture and search reports run on schedule. Their figures never enter git.
- **FR-10** Red and blocked work is looked at once a day and ends in a fix PR or one clear question to the owner.

## Out of scope

New tools or paid services, changes to the content gates, merging the career repository into this one, and any code that sends a Facebook group post.
