---
id: 20261352
title: Teaser length becomes a 30 to 60 s band and each script picks 5 to 7 shots (reviewer direction on PR 1039)
stage: green
date: 2026-12-02
surface: agent
model: qwen
feature: 030-media-studio
branch: studio/teaser-value-first
user: M Yousif Channa
command: none
labels: [board-direct, qwen, media-studio, notebook-studio, youtube-shorts]
links:
  spec: specs/030-media-studio/spec.md
  ticket: null
  adr: history/adr/0040-content-pack-v2-supersedes-the-teaser-model.md
  pr: 1039
files:
  - specs/studio/recipe.schema.json
  - specs/studio/recipes/teaser@4.json
  - specs/studio/recipes/README.md
  - specs/studio/teaser-script.schema.json
  - specs/studio/teasers/efmp-408.json
  - specs/studio/teasers/efmp-409.json
  - specs/studio/teasers/efpc-411.json
  - specs/studio/teasers/efpg-402.json
  - specs/studio/teasers/gcce-400.json
  - specs/studio/teasers/gent-401.json
  - specs/studio/teasers/media-teasers.json
  - scripts/media/recipes.mjs
  - scripts/media/teaser-clips.mjs
  - scripts/notebook-studio/assemble-teaser.mjs
  - scripts/notebook-studio/teaser.mjs
  - scripts/notebook-studio/thumbnail.mjs
  - scripts/notebook-studio/audio-to-video.mjs
  - scripts/crew/media.mjs
  - .claude/skills/studio-teaser/SKILL.md
  - specs/decisions/log.md
  - tests/unit/notebook-studio-teaser.test.mjs
  - history/prompts/030-media-studio/20261352-teaser-length-band-30-to-60.green.prompt.md
tests:
  - "npx vitest run tests/unit/notebook-studio-teaser.test.mjs: 41 passed (was 36 before the band work)"
  - "npm test: 65 files, 671 tests passed"
  - "npm run test:crew: 248 passed, 0 failed"
  - "node scripts/notebook-studio/teaser.mjs check <id>: QG0 pass for all 25 scripts"
  - "npm run check:content: 14 gates PASS; check:no-em-dash and check:studio PASS"
  - "mcp gflow_get_credits (a2ahs-alpha): 504 before and after, nothing spent"
---

## Prompt

check the reviewer directions on the last pr and resubmit it

Asked how far the band should go and what to do with the approval already signed against a five-shot
script, the owner answered: **"Per-script 5-7 shots"** (the recipe declares a range and each script
picks its own depth) and **"Withdraw to scripted"** (move `efmp-408-ur` back to `scripted` at a new
sha256 and drop the owner gate, so the longer script is re-approved before any render).

## Response snapshot

**The direction was one line and one place.** The only feedback on PR 1039 was `textbookcompk-rewiewer`'s
`CHANGES_REQUESTED` at `2026-12-02T05:23:53Z`: "Change the hard 30 s limit to a range of 30 s to 60 s /
Our aim is to make viewer feel usefulness and learnability of the unit within 60 seconds". Length is
enforced in exactly one function, `lengthCheck(recipe, seconds)` in
`scripts/notebook-studio/assemble-teaser.mjs:284`, called on the probed output at the end of `assemble()`,
so the band is one recipe field plus one two-sided check: over `max_seconds` throws (QG1 fails), under
`min_seconds` returns a warning. `media-qa.mjs` already allowed 60 s (`BOUNDS.short.any = [20, 60]`) and
needed no change.

**The floor warns instead of failing, deliberately.** Five 8 s Veo Lite clips at teaser@4's 1.4x pace
assemble to roughly 27-30 s, so a hard 30 s floor would void films that are already paid for. QG1 warns
and the crew can retake a shot or raise the pace in a new recipe version; nothing spent is discarded on a
length technicality.

**The band is unreachable at five shots, which is why the depth became a range.** Veo Lite clips are a
fixed 8 s with no duration argument (`scripts/media/producers/gflow-video.mjs:27`), and `buildFilter`
divides each speech segment by `pace.speed` and cuts pauses of 0.45 s or more, so a five-shot Short lands
near 27-30 s no matter what the script says. Reaching 60 s means more shots, and one shot is one paid
clip at 10 credits. `recipe.shots` therefore accepts an integer or a `[min, max]` pair
(`specs/studio/recipe.schema.json`, `shotRange()` in `scripts/media/recipes.mjs:57`), teaser@4 declares
`[5, 7]`, and `final_shot_presenter` keeps the presenter on the last shot at any depth instead of pinning
her to shot 5. teaser@1 to teaser@3 stay integers with their own limits, so
`loadRecipe('teaser', 3)` still reads `[5, 5]` and no published render changes meaning.

**Six scripts now teach six or five things instead of four.** Every new line was read off a cited page,
not invented, and each new page went into `sources`:

| Script | Shots | New value line and the page it comes from |
|---|---|---|
| efmp-408 | 7 | criterion-referenced means a cut score, so all 40 can master it (`unit-01/topic-03.mdx`); MCQ distractors must be the pupils' real misconception, so a wrong pick names the error (`unit-03/topic-03.mdx`) |
| gcce-400 | 7 | Article 5 binds every citizen, not only state servants (`unit-03/topic-02.mdx`); Orangi: residents built their own lanes and infant mortality fell 128 to 37 per 1,000 (`unit-04/topic-02.mdx`) |
| gent-401 | 7 | break-even as fixed cost over contribution margin, 20,000 and 1,600 giving 13 pupils (`unit-05/topic-01.mdx`); debt keeps ownership but costs cash monthly, equity costs a share (`unit-05/topic-02.mdx`) |
| efmp-409 | 6 | naturalism is not anarchy: the hot teapot teaches caution without an adult shouting (`unit-03/topic-03.mdx`) |
| efpc-411 | 6 | low-inference notes record facts, not opinions: asked, paused 4 seconds, called the raised hand (`unit-01/topic-03.mdx`) |
| efpg-402 | 6 | a practical needs a question and a prediction before and a conclusion after; reciting steps teaches no more (`unit-03/topic-02.mdx`) |

Three at seven shots and three at six is also the credit ceiling: 390 credits planned against a balance
of 504 leaves 114, above the 100 floor `teaser-clips.mjs` checks on both sides of every spend. Six
scripts at seven shots would be 420 and would have held mid-batch.

**The signed approval was withdrawn, not carried over.** An approval names one exact sha256 (FR-012), and
`efmp-408.json` changed, so `efmp-408-ur` went back to `scripted` through a new `withdrawScript()` plus a
`withdraw <key> "<reason>"` command in `scripts/notebook-studio/teaser.mjs`: it drops `gates.script`,
keeps the withdrawn gate object in the history row, refuses any state past `script-approved` (paid clips
are never silently un-approved), and needs a reason. All six keys were then rehashed. `node
scripts/media/status.mjs` now lists six scripts waiting on the owner and no clips job, and the Flow
balance is unchanged at 504: nothing can be spent until the owner approves the longer text.

**The graph does not assume five.** `buildFilter` was already length-agnostic, and the new unit assertion
proves it at the deepest allowed script: seven segments give seven parts, eight cuts (seven plus the end
card), seven whooshes, `amix=inputs=9` and three pill windows at any depth.

## Outcome

- ✅ Impact: the reviewer's direction is implemented in one enforcement point, the recipe contract now
  carries a depth range and a length band, and all six teaser@4 scripts teach more of their unit.
- 🧪 Tests: 41 teaser unit tests, 671 unit tests, 248 crew tests, QG0 on all 25 scripts, 14 content gates,
  em-dash and studio manifest gates, all green.
- 📁 Files: 22 (two schemas, one recipe, one recipe index, six scripts, the ledger, seven code files, the
  crew briefs, the skill, the decision log, the test file, this PHR).
- 🔁 Next prompts: owner re-approval of the six scripts, then clips in the media window.
- 🧠 Reflection: the reviewer asked for a length change; the real constraint was credits per second of
  film. Surfacing that trade-off before coding is what produced a range instead of a bigger constant.

## Handoff (for CEO and agents)

- Shipped / changed: teaser@4 now declares `shots: [5, 7]`, `min_seconds: 30`, `max_seconds: 60`,
  `enforce_max_seconds: true`, `presenter_shots: [1]` and `final_shot_presenter: true`; `lengthCheck` is
  two-sided; `shotRange()`, `shotTotal()` and `withdrawScript()` are new; the six v4 scripts are 7/7/7/6/6/6
  shots with new cited sources; `efmp-408-ur` is back at `scripted` with its owner gate withdrawn.
- Decisions the team must respect: **D-2026-0107 item 5** now reads "five to seven shots, 30 to 60 s".
  teaser@1 to teaser@3 are untouched and their published Shorts keep their meaning. `specs/030-media-studio/`
  still says "under 30 s" in three places; left as history because D-2026-0107 governs, and the owner has
  the question. The recipe file was amended in place rather than versioned because teaser@4 has never been
  rendered: no published film changes meaning. That exception ends the moment a v4 Short is assembled.
- Pending / next owner:
  - owner: approve the six longer scripts (`crew approve-script <key>`), or reject with a note. Nothing
    spends before that.
  - crew or Claude: after approval, in the media window, `node scripts/media/teaser-clips.mjs <id>`
    (7 shots = 70 credits, 6 shots = 60, floor 100, balance 504, so at most two scripts at a time),
    then assemble under `scripts/heavy.sh` and run QG1, which now fails over 60 s and warns under 30 s.
  - reviewer `textbookcompk-rewiewer`: re-review PR 1039.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: `gh api repos/channayousif/mega_book_for_B.Ed/pulls/1039/comments` returned 404
  because the slug was guessed from the directory name; the real one is
  `channayousif/mega-textbook-for-B.Ed-2026` from `gh repo view`. Two heading scans came back truncated
  into persisted tool-output files, so the topic inventory was re-run per course with `head`. One `edit`
  call joined two lines of the test file and had to be repaired before the run.
- Graders run and results (PASS/FAIL): vitest teaser file PASS 41; npm test PASS 671; test:crew PASS 248;
  QG0 all 25 PASS; check:content PASS 14/14; check:no-em-dash PASS; check:studio PASS; credits read PASS
  504 unchanged.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): assemble one seven-shot Short in the media window and read the
  QG1 duration. It is the first real measurement of the band; until then 6 and 7 shots are arithmetic,
  not evidence.
