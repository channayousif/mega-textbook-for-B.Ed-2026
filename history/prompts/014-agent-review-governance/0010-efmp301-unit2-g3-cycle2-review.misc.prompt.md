---
id: 0010
title: EFMP-301 Unit 2 G3 cycle 2 review
stage: misc
date: 2026-12-13
surface: agent
model: LongCat-2.5
feature: 014-agent-review-governance
branch: crew/efmp-301-u02-review_en-r1
user: owner
command: Read and execute .crew/brief.md
labels: [claude_crew, efmp-301, g3-review, advisory]
links:
  spec: specs/014-agent-review-governance/spec.md
  ticket: null
  adr: history/adr/0019-independent-agents-for-g3-g5-review.md
  pr: null
files:
 - specs/content/efmp-301/reviews/unit-02/G3/crew-cycle2-20261213.json
 - specs/content/efmp-301/reviews/unit-02/G3/crew-cycle2-20261213/
 - history/prompts/014-agent-review-governance/0010-efmp301-unit2-g3-cycle2-review.misc.prompt.md
tests:
 - validate:content, check:depth-gate, check:figures, check:no-em-dash, check:no-answer-keys, check:docs-sync, check:content, check:concept-graph, check:bloom-bands, check:source-floor, figures:variants:check all exit 0.
 - measure-figure-text exits 0 on all 32 unit SVGs locally and with --ci-fonts.
 - render-review exits 0 against https://textbook.com.pk (deployed SHA e67f75df); scroll-confirmation clean.
 - node scripts/review-evidence.mjs validate: pass.
---

## Prompt

# Crew job efmp-301-u02-review_en-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-301-u02-review_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of EFMP-301 Unit 2 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/efmp-301/reviews/unit-02/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/efmp-301/unit-02/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs EFMP-301 2 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-301 Unit 2 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-301/`, and `static/img/figures/efmp-301/unit-02/`.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.

## Response snapshot

Produced an independent advisory G3 pass for Unit 2 cycle 2. Re-verified all eleven
findings from the last real report (`22ba096a`, agent:agy, escalate) against HEAD
`f0b5147c8`: every blocking item is resolved (blueprint 3/3/2/2 and 2/3/2/3 with a
dedicated U2-5 item, seifert-hk bound in sources and coverage, practical-work
attribution, fig-U2-6 geometry, Urdu Glossary import, MCQ keys 1a/5b/3c/1d, 109-125 cm
wording, social-development passages bound). Ran render-inspect against the deployed
SHA (identical to HEAD for the unit), resolved its single lazy-load false positive on
fig-U2-6.svg with a scroll-confirmation pass, and recorded the combined render-review
log and 14 PNGs. Report validates structurally as pass. No content, tracker,
registry or publication state was changed.

## Outcome

- ✅ Impact: G3 cycle-2 evidence is complete and tied to the current Unit 2 bytes; the advisory row is ready for the parent.
- 🧪 Tests: all seven required commands plus check:content and five extra gates exit 0; measure-figure-text clean locally and with --ci-fonts; render-review clean; evidence validate pass.
- 📁 Files: new review report and evidence folder (41 artifacts), this PHR.
- 🔁 Next prompts: parent/owner decides whether to accept the advisory pass and transition the tracker; a separate author may act on the bare-URL advisory.
- 🧠 Reflection: a render driver that measures naturalWidth without scrolling will flag below-fold lazy figures; the host record should say so plainly.

## Handoff (for CEO and agents)

- Shipped / changed: advisory G3 pass report `specs/content/efmp-301/reviews/unit-02/G3/crew-cycle2-20261213.json` plus its evidence folder, and this PHR, on branch `crew/efmp-301-u02-review_en-r1`.
- Decisions the team must respect: G3 stays open and unsigned. No self-signing, human initials, tracker edit, registry entry or publication. The reviewer is `agent:claude`, model LongCat-2.5, run `crew-cycle2-20261213`.
- Pending / next owner: accept or reject the advisory pass; if accepted, a trusted signer and the tracker transition are still required. Carried advisory: bare-URL Further Reading link text.
- Paperclip issues affected: none supplied; crew job efmp-301-u02-review_en-r1.

## Evaluation notes (flywheel)

- Failure modes observed: render-inspect's desktop pass does not scroll, so the below-fold lazy figure fig-U2-6.svg reports natural=0x0 and exits 1; the asset is served and byte-identical. The first scroll-check hung because it waited on hidden `display:none` dark variants; fixed by filtering to visible images and adding a timeout.
- Graders run and results (PASS/FAIL): PASS all deterministic gates, PASS measure-figure-text (local and --ci-fonts), PASS render scroll-confirmation, PASS evidence validation (pass).
- Prompt variant (if applicable): None.
- Next experiment (smallest change to try): give scripts/render-inspect.mjs a scroll-to-bottom step before the desktop naturalWidth measurement, so lazy figures are not flagged.
