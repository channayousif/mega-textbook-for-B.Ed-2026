---
id: 20261418
title: GENT-401 Urdu teaser rewritten around related questions
stage: green
date: 2026-12-11
surface: agent
model: claude-opus-5-5
feature: 030-media-studio
branch: crew/gent-401-u00-teaser_script-r1
user: M Yousif Channa
command: none
labels: [claude, media-studio, studio-teaser]
links:
  spec: specs/030-media-studio/spec.md
  ticket: null
  adr: history/adr/0037-unified-media-studio.md
  pr: null
files:
  - specs/studio/teasers/gent-401.json
  - specs/studio/teasers/media-teasers.json
  - history/prompts/030-media-studio/20261418-gent-401-teaser-questions.green.prompt.md
tests:
  - node scripts/notebook-studio/teaser.mjs check gent-401 (QG0 pass)
  - npm run check:content (14 of 14 pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

(The brief, verbatim:)

~~~~markdown
# Crew job gent-401-u00-teaser_script-r1

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gent-401-u00-teaser_script-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner rejected the current gent-401-ur script: "Also Make the viewers curious by asking related questions,". Revise `specs/studio/teasers/gent-401.json` to answer that note (keep what was not criticised), run `node scripts/notebook-studio/teaser.mjs check gent-401` until it passes, then `node scripts/notebook-studio/teaser.mjs rehash gent-401-ur`. Stop at `scripted`: the owner approves with `crew approve-script gent-401-ur`. Never call gflow, Flow, Veo or any image or video generator in this job, and never record an approval: no credit may be spent before the owner approves the script (FR-012). Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The GENT-401 teaser only: `specs/studio/teasers/gent-401.json` and its own item in `specs/studio/teasers/media-teasers.json` (no other item), plus your PHR. Media files live under ~/studio-media and never enter git.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.

## Notes from earlier jobs on this unit
- (gent-401-u00-teaser_script, teaser_script, qwen) owner approval pending via `crew approve-script gent-401-ur`; any script edit after approval needs rehash and re-approval.
- (gent-401-u00-teaser_script, teaser_script, qwen) ur objectives omitted (overview heading is "## Course outcomes", parser reads only "## Course learning outcomes"); the YouTube description will carry no objectives until reconciled.
~~~~

## Response snapshot

Every line now asks the viewer a question, and the questions follow one story: Imran's tuition centre
(Unit 5), from idea to pitch. The last line ends by asking for the viewer's own idea.

1. ایک idea کاروبار کیسے بنتا ہے؟ عمران tuition centre کھولنا چاہتا ہے: کیا اس کا idea چلے گا؟
2. کیا لوگ fee دیں گے؟ Demand بھی ہو اور خرچ بھی پورا ہو، تبھی idea ایک opportunity ہے۔
3. بچے نہ آئیں تو کون سا خرچ پھر بھی ہو گا؟ کرایہ fixed cost ہے، worksheets variable cost۔
4. کیا budget صرف اندازہ ہے؟ نہیں! یہ plan ہے: مہینے کے آخر میں اصل خرچ سے ملائیں۔
5. ماہانہ خرچ بیس ہزار، فی بچہ بچت سولہ سو: کتنے بچے چاہییں؟ تیرہ! یہی break-even point ہے۔
6. شروع کے پیسے کم ہیں، loan لیں یا investor؟ Loan میں قسط دیں، equity میں ملکیت کا حصہ۔
7. Investor آپ کی بات کیوں سنے گا؟ Pitch میں پہلے مسئلہ دکھائیں۔ بتائیں، آپ کا idea کیا ہے؟

The six teaching points (opportunity, costs, budget, break-even, funding, pitch) are kept. The visuals
of shots 2 to 6 now show the tuition centre, so the clips connect. The style and presenter notes now
name shots 1 and 7 as the presenter shots; they still described five shots. Shots 1 and 7, the end
card, title, keywords and course summary are unchanged.

## Outcome

- ✅ Impact: the owner has a revised script to approve; no credit was spent.
- 🧪 Tests: QG0 pass; all 14 content gates pass.
- 📁 Files: one script, its ledger item, this PHR.
- 🔁 Next prompts: `crew approve-script gent-401-ur` or `crew reject gent-401-ur <note>`.
- 🧠 Reflection: one story gives every question a reason to follow the one before.

## Handoff (for CEO and agents)

- Shipped / changed: gent-401-ur is `scripted` with sha256 9f015381894734c55fcb442733be8366b9b0bbb9e6008dc7cdf594b9e33efaf3.
- Decisions the team must respect: owner, on this teaser: make viewers curious by asking related questions.
- Pending / next owner: the owner approves the script; no Flow credit before that (FR-012).
- Issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: QG0 cannot see whether lines connect or raise curiosity.
- Graders run and results (PASS/FAIL): QG0 PASS, check:content PASS.
- Prompt variant (if applicable): teaser@4
- Next experiment (smallest change to try): carry the question pattern into the next teaser's first draft.
