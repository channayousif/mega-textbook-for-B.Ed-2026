---
id: 20261454
title: Licence teaser script for teaser@5
stage: general
date: 2026-12-16
surface: agent
model: claude-sonnet-5-5
feature: none
branch: feat/teaser-5-licence
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/gcce-400.json
  - specs/studio/teasers/guhq-400.json
  - specs/studio/teasers/licence.json
  - specs/studio/teasers/media-teasers.json
tests:
  - node scripts/notebook-studio/teaser.mjs check licence (QG0 pass)
  - node --test tests/crew/*.test.mjs (352 pass)
  - npm run check:content, check:no-em-dash (pass)
---

## Prompt

both flow acconts are functional now, one has 300 and other has 1050 credits, scripts need some modifications. make more scripts for remaining courses

Follow-up prompt: "i rejected scripts with notes on decisions page. chick there". The rejection notes (crew
reject, 15 Dec) were: guhq-400-ur "qadam ki jaga step karen, a male teacher should lead the narration at the end
of each shot, an example will claify the idea, starting with 'jese k ...'"; gcce-400-ur "find some other example
of citizenship".

## Response snapshot

Revision after the rejections: guhq-400 now says "step", is led by a male lecturer (presenter and voice-over),
and every line before the last ends with a "jaise ke" example. gcce-400 swaps the identity-card example for the
Nawabshah Class 10 pupil who runs her school's cleanliness committee (unit 1 topic 2, card D). The licence
script also says "step". All three were rehashed and need approval again.


Checked the catalog against the ledger: all 26 B.Ed courses with content (semesters 1 to 4) already have a
teaser script (24 public, 2 scripted), semesters 5 to 8 have no content, so the only unscripted track is the
licence track. Wrote `licence.json` as a teaser@5 script (9 shots, one circle shot over the live licence
headings table): hook "75 percent marks only in Part II", Part II structure, five headings and 57 objectives,
classroom management absent from the B.Ed scheme, the Butler comments-versus-grades finding as the open loop and
payoff, one spoken subscribe line. Facts come from licence/index.mdx, the feedback page and the practice page.
Added `licence-ur` to the ledger at `scripted` with its hash. The Urdu feedback page is not yet live on the
site, so no circle shot uses it.

## Outcome

- ✅ Impact: licence teaser script ready for owner approval (QG0 pass, hash recorded).
- 🧪 Tests: see front matter.
- 📁 Files: licence script, ledger.
- 🔁 Next prompts: owner states the changes wanted on gcce-400 and guhq-400; owner decides on per-unit ids for more pilot Shorts.
- 🧠 Reflection: the schema allows one licence script and one script per course code, so more scripts need a schema change.

## Handoff (for CEO and agents)

- Shipped: `licence-ur` script at `scripted`; `gcce-400-ur` and `guhq-400-ur` revised per the owner's rejection notes (new hashes 30a4fdd8, de6473a6; licence aa6bdb2f). All three need the owner's script approval before any credits are spent.
- Decisions to respect: teaser@5 for this script; recipe default still teaser@4.
- Pending, owner: say which changes gcce-400 and guhq-400 need; choose whether to extend the schema to per-unit or per-heading ids (`licence-a` to `licence-e`, or `<course>-uNN`) for more pilot Shorts.
- Issues affected: none.
