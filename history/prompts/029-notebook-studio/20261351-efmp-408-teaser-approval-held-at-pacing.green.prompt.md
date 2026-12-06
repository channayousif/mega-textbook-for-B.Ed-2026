---
id: 20261351
title: EFMP-408 teaser approved on teaser@4, render held by the media-hours gate
stage: green
date: 2026-12-02
surface: agent
model: qwen
feature: 029-notebook-studio
branch: studio/teaser-value-first
user: M Yousif Channa
command: none
labels: [board-direct, qwen, notebook-studio, media-studio, youtube-shorts]
links:
  spec: specs/029-notebook-studio/spec.md
  ticket: null
  adr: history/adr/0040-content-pack-v2-supersedes-the-teaser-model.md
  pr: 1039
files:
  - specs/studio/teasers/efmp-408.json
  - specs/studio/teasers/media-teasers.json
  - history/prompts/029-notebook-studio/20261351-efmp-408-teaser-approval-held-at-pacing.green.prompt.md
tests:
  - node scripts/notebook-studio/teaser.mjs check efmp-408: pass (before and after the wording fix)
  - npm run check:content: all content gates passed
  - npm run check:no-em-dash, check:studio: pass
  - node scripts/media/pacing.mjs check gflow.video / gflow2.video: hold (outside media hours)
---

## Prompt

brand mark + address, then render one teaser

(The two open items PHR 20261350 handed to the owner: what the shoutout pill should carry, and whether
to spend credits on one real render.)

Asked which teaser, how far, and whether the lines were approved, the owner answered: **efmp-408-ur**,
**"Show me all six first"**, **"Continue to private upload"**, then after reading all six,
**"Tighten shot 4, then approve"**.

## Response snapshot

**The pill needed no change.** `shoutoutPillSvg` (`scripts/notebook-studio/assemble-teaser.mjs:124`)
already draws the kit mark through `brandMark()` beside the address, mark on the reading-start side
(right for UR, left for EN), and `teaser@4` carries `branding.pill.style: "logo"`. "Brand mark + address"
is what D-2026-0107 item 3 already decided and what `085f218a2` shipped, so the owner's ruling confirmed
the design instead of reopening it.

**The open render question about pill versus caption collision was answerable without credits.** Computed
from the real functions rather than the constants: the pill occupies y 232-336 of the 1080x1920 frame,
and the widest Urdu caption of the six scripts (efmp-408 shot 3, 94 characters with six embedded English
runs) puts its box at y 1076-1560. 740 px of clearance, so the shoutout can never sit on the Nastaliq
band. What one real render still proves is legibility of a paper-white pill over bright or busy Veo
footage, which no synthetic pass can show.

**Shot 4 was tightened, not just approved.** QG0 proves a source file exists, not that a line repeats it.
Checked all four value lines of efmp-408 against their cited pages: validity belongs to the inference
(`unit-02/topic-02.mdx:40`), the two-dimensional Table of Specifications over content and Bloom
(`unit-03/topic-01.mdx:43`), the exit ticket in the final five minutes that sets tomorrow's start
(`unit-01/topic-02.mdx:47`) - all faithful. The difficulty line read "0.90 مطلب بہت آسان، 0.15 مطلب بہت
مشکل" while `unit-05/topic-03.mdx:41` says *easy* and *hard*. Both "بہت" were dropped so the spoken claim
matches the page. Doing this before approval was deliberate: `rehash` is legal only while the state is
`scripted` (`teaser.mjs:332`), and a change after signing would have voided the hash match that
`advance` to `script-approved` enforces (`teaser.mjs:176`).

**Approval recorded, render refused by the host gate.** `efmp-408-ur` moved to `script-approved` with
`gates.script = {approve, by: owner, date: 2026-12-02}` against sha256 `b96142b6...`, and the ledger hash
was verified against the file byte for byte. Then `pacing.mjs check gflow.video` and `gflow2.video` both
returned `hold: outside media hours (15:00-9:00 PKT); next at 2026-12-02T10:00:00.000Z` - it was 09:06 PKT,
six minutes after the window closed. No `gflow_generate_video` call was made. Flow balance re-read after
the stop: **504, unchanged**; `~/studio-media/teasers/efmp-408/` does not exist; the ledger shows zero
clips. Zero credits spent.

## Outcome

- ✅ Impact: the first teaser@4 script is fully owner-approved against its final text, and the
  mark-plus-address pill question is closed with no code churn.
- 🧪 Tests: QG0 pass before and after the edit; all content gates pass; em-dash and studio manifest pass.
  The render is gated off, not skipped: pacing returned hold.
- 📁 Files: one narration line tightened, two ledger fields and two history rows, this PHR.
- 🔁 Next prompts: in the next media window, "generate the efmp-408 clips and take it to private upload".
- 🧠 Reflection: a pacing window is a hard stop, not a delay to wait out. Spending the turn on the
  fact-check that QG0 cannot do turned the wait into a caught overstatement.

## Handoff (for CEO and agents)

- Shipped / changed: `efmp-408-ur` at `script-approved`, script sha256 `b96142b6923bd5c38c666da932da5f12734974b603a1c800e5a2bd7904e1973d`,
  shot 4 wording corrected to its source page. Pill content confirmed as mark plus address. No clips,
  no assembly, no upload, no credits.
- Decisions the team must respect: **D-2026-0107** unchanged and now confirmed on the pill question.
  Credits stay unspent until the media-hours gate allows the lane; the approval is bound to this exact
  sha256, so any further edit to `efmp-408.json` reopens it.
- Pending / next owner:
  - crew or Claude: in the window (15:00-09:00 PKT, next opens 2026-12-02 15:00 PKT) run
    `node scripts/media/teaser-clips.mjs efmp-408` (5 shots, 50 credits, floor 100, balance 504),
    review each strip, `T clipqa`, advance `clips-generated` then `clips-qa`, assemble under
    `scripts/heavy.sh`, run QG1, then upload private per the skill.
  - owner: the remaining five keys (`efmp-409-ur`, `efpc-411-ur`, `efpg-402-ur`, `gcce-400-ur`,
    `gent-401-ur`) still sit at `scripted` awaiting the same approval.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: three probes were wrong before they were right - the pacing channel is
  `gflow.video`, not `clip.generate`; `studio-teaser` is not registered as a session skill, so the
  procedure had to come from `.claude/skills/studio-teaser/SKILL.md`; and the ledger items are an array
  under `items`, not a map keyed by teaser. None of these changed the repo.
- Graders run and results (PASS/FAIL): QG0 PASS; check:content PASS; check:no-em-dash PASS; check:studio
  PASS; pacing gflow.video HOLD (expected, not a failure); credits read PASS 504.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): one real efmp-408 render in the window, then read the pill
  frames for legibility over bright footage. Closes the only question PHR 20261350 could not answer
  locally.
