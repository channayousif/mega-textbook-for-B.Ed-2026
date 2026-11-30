---
id: 2494
title: Keep the media-QA stages on qwen4-max
stage: misc
date: 2026-11-30
surface: cli
model: qwen4-max
feature: 034-backlog-tracking
branch: crew/qwen-media-tier
user: qwen-code session (owner)
command: node --test tests/crew/*.test.mjs
labels: [crew, qwen, media, board-direct]
links:
  spec: null
  ticket: null
  adr: history/adr/0039-crew-model-routing-and-second-antigravity-account.md
  pr: 1016
files:
  - scripts/crew/workers.mjs
  - tests/crew/qwen-routing.test.mjs
  - ops/crew/README.md
  - history/adr/0039-crew-model-routing-and-second-antigravity-account.md
  - history/adr/README.md
tests:
  - node --test tests/crew/*.test.mjs (248 pass, 0 fail) on origin/main 2db1532d8
  - node -e import workers.mjs (27 qwen stages, 17 on qwen4-max, 10 on qwen3.8-flash, partition exact)
  - new test asserts audio_overview routes to the same model as studio_media
  - manual U+2014/2015/2E3A/2E3B scan of every changed file (0)
---

## Prompt

(asked after the first qwen media job finished, with its log as evidence:)

> Should the media stages stay on qwen3.8-flash now that we have seen what the clips job actually does?

- Answer: "Max for the two QA stages" (`teaser_clips` and `studio_media` keep qwen4-max;
  `media_assemble`, `media_publish`, `studio_publish` stay on flash).

> How should the parseOverview heading mismatch be tracked?

- Answer: "Create a standalone issue".

## Response snapshot

**The evidence that changed the tier.** PR #978 routed all six media stages to `qwen3.8-flash`,
because Claude routes them to Sonnet and the owner's chosen split mirrored that. Then the first qwen
clips job (`guhq-301-u00-teaser_clips`, merged in batch #979) showed what the stage actually does: it
recorded the owner's script approval against the matching sha, generated five Veo shots and two retakes
(70 Flow credits), read every strip and transcript with full-resolution frame checks, rejected shot 2
take 1 for a drawn viewfinder corner-bracket-and-REC overlay and shot 4 take 1 for a bindi-like forehead
mark (a forbidden religious symbol) plus a missing dupatta, and passed both retakes. It advanced the
ledger to `clips-qa` with a `pass-with-notes` gate and left the item on the owner's must-watch sheet.
That is visual and cultural judgement, not brief-following, so the owner moved the two generating and
reviewing stages back to max. Both media jobs had run on max anyway, because they finished before
#978 merged; this change keeps that behaviour instead of letting the next one drop to flash.

**One deliberate deviation from the option wording, reported rather than hidden.** The option the
owner approved listed `audio_overview` among the mechanical stages that stay on flash. That was my
wording error: `audio_overview` is `studio_media`'s legacy alias, kept so board rows queued before the
rename still launch, and it runs the same `studio-media` skill. It has zero live board rows today. It
is moved to max with `studio_media` so one kind of work never routes to two different models, and a
test now asserts the two agree. If the owner wants the literal wording instead, it is a one-line
reversal.

**The partition guard did its job.** `tests/crew/qwen-routing.test.mjs` pins that the two named tiers
partition exactly the stages carrying qwen, so moving three stages required updating both lists; the
suite would have failed otherwise. A new test names the media split explicitly and asserts the alias
agreement, so a later edit cannot quietly move a QA stage to flash.

**A verified bug came out of the same job log.** The job's handoff said Urdu objectives were omitted
because `parseOverview` reads `## Course learning outcomes` while the overview says `## Course
outcomes`. Confirmed: `scripts/notebook-studio/describe.mjs:53` matches only the first heading, and five
course overviews use the second (`docs/semester-2/gqur-301`, `docs/semester-4/gent-401`,
`docs/semester-4/efmp-409`, `docs/semester-4/gcce-400`, `docs/semester-3/guhq-301`), so those five
silently get zero outcomes in teaser and Studio descriptions. The owner chose a standalone issue rather
than a Feature 034 task; it is filed as #1015 with `area:media`, `type:fix`, `priority:p2`.

## Outcome

- ✅ Impact: the two media stages that generate and then judge media keep the stronger model, so a
  flash-tier job is not asked to catch a forbidden religious mark or a drawn overlay in a Veo take.
  Assembly and publish stay on flash, which is where the saving was meant to come from. 17 of the 27
  qwen stages are now max, 10 flash.
- 🧪 Tests: crew suite 248 of 248. The partition test forced both tier lists to be updated, and a new
  test pins the media split plus the `audio_overview`/`studio_media` agreement.
- 📁 Files: `scripts/crew/workers.mjs` (three table entries and the docblock),
  `tests/crew/qwen-routing.test.mjs`, `ops/crew/README.md`, the ADR-0039 amendment and its index row,
  this PHR.
- 🔁 Next prompts: watch the first flash-tier `media_assemble` job; the `parseOverview` issue is open
  for a fix; `QUOTA_RE` still has no observed qwen limit wording; the `agent_jobs` provider migration
  and qwen HOME isolation remain open.
- 🧠 Reflection: a routing table copied from another worker's tiers is a hypothesis, and the first real
  job is the experiment. Claude's Sonnet tier for media reflects what Claude is asked to do there;
  qwen's clips job showed the stage includes cultural-accuracy review, which is exactly the judgement
  the max tier exists for. Copy the pattern, then let the evidence adjust it.

## Handoff (for CEO and agents)

- Shipped / changed: `teaser_clips`, `studio_media` and `audio_overview` route to `qwen4-max`;
  `media_assemble`, `media_publish` and `studio_publish` stay on `qwen3.8-flash`. ADR-0039's amendment
  records the refinement and its evidence, the index row and `ops/crew/README.md` carry the new counts
  (17 max, 10 flash), and a test pins the alias agreement.
- Decisions the team must respect: media generation and visual review are judgement work and stay on
  max; `audio_overview` must always route to the same model as `studio_media`; do not move a QA stage
  to flash to save quota without the owner's ruling; the partition test is the guard, so update both
  tier lists together.
- Pending / next owner: this PR touches `scripts/` and `history/adr/`, both protected, so it needs the
  owner's approval and the reviewer-account merge path. The `parseOverview` bug is filed as #1015.
  Feature 039 (PR #1013) and its 26 issues are unaffected by this change.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: my own option wording misclassified `audio_overview` as mechanical, which
  would have left the same work on two models; caught by reading the stage table rather than trusting
  the option text, and reported as a deviation. The tier split itself was a reasonable hypothesis that
  the first real job disproved for two stages.
- Graders run and results (PASS/FAIL): `node --test tests/crew/*.test.mjs` PASS (248/248); the
  resolved-model table PASS (17 max, 10 flash, partition exact); em-dash scan of changed files PASS.
  `npm run check:content` was not run because no content file changed; CI runs the full gate suite.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): after the first flash-tier `media_assemble` job, compare
  its gate findings and attempt count with the max-tier clips jobs; if assembly degrades, move it by
  `CREW_QWEN_MODEL_MEDIA_ASSEMBLE=qwen4-max` on the host and record the observation before editing the
  table.
