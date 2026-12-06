---
id: crew-gqur-301-u15-repair_en-r1
title: crew repair_en GQUR-301 unit 15
stage: misc
date: 2026-12-07
surface: agent
model: claude
feature: gqur-301
branch: crew/gqur-301-u15-repair_en-r1
user: crew
command: crew repair_en
labels: ["crew", "claude", "repair_en"]
links:
  spec: specs/content/gqur-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/gqur-301/crew-gqur-301-u15-repair_en-r1.misc.prompt.md
 - specs/content/gqur-301/tasks.md
tests:
 - npm run check:content
---

## Prompt

# Crew job gqur-301-u15-repair_en-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gqur-301-u15-repair_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Apply the findings of the latest G3 report under specs/content/gqur-301/reviews/unit-15/G3/. Make the smallest edits that resolve each finding, then append a new tracker row for Unit 15 G3 whose Suggestion begins "advisory: revise; repairs applied" and names the report. Leave G3 unticked.

Follow `.claude/skills/revise-topic/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GQUR-301 Unit 15 only: its docs/licence and i18n files, its rows and folders under
`specs/content/gqur-301/`, and `static/img/figures/gqur-301/unit-15/`.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.

## Open findings from the latest G3 report
From `specs/content/gqur-301/reviews/unit-15/G3/20261202T210304Z-g3-desk-5e3e2d33.json` (disposition: revise). Resolve each one:
- [blocking] docs/semester-2/gqur-301/unit-15/topic-01.mdx (fig-U15-2), topic-02.mdx (fig-U15-3, fig-U15-4), topic-03.mdx (fig-U15-5, fig-U15-6): five live <Figure> elements point at /img/figures/gqur-301/unit-15/fig-U15-N.svg files that do not exist (only fig-U15-1 and its dark variant are committed); specs/content/gqur-301/figures/unit-15.md keeps these rows prompt-only with empty Src. Every topic page would render broken images, and check:figures passes silently. Repair: author the five schematic SVGs (plus dark variants) and move the rows through generated to placed, or restore the {/* FIGURE[...] *...
- [blocking] specs/content/gqur-301/figures/unit-15.md fig-U15-3 prompt and docs/semester-2/gqur-301/unit-15/topic-02.mdx fig-U15-3 alt: the figure marks z = 1.82 inside a two-tailed "do not reject" region, but it opens Topic 15.2, whose only worked example computes z = 1.84 for a right-tailed test and rejects H0 (p = 0.0329). A learner meets a figure that contradicts both the statistic and the decision. Repair: draw the right-tailed test (critical z = 1.645, z = 1.84 in the shaded rejection region) or explicitly label it a two-tailed variant of the same data with z = 1.84 and p = 0.065; update alt text...
- [blocking] specs/content/gqur-301/figures/unit-15.md fig-U15-2 prompt and docs/semester-2/gqur-301/unit-15/topic-01.mdx fig-U15-2 alt: says the observed mean 75 "falls in the right tail" beside shaded two-tailed rejection regions, implying rejection; the two-tailed critical mean is 72 + 1.96 x 1.69 = 75.31, so 75 lies just inside the non-rejection region (consistent with the topic's decision, p = 0.075). The prompt also asks for "the area beyond it ... labelled p/2 on each side", which conflates the p-value area with the 0.025 rejection areas. Repair: mark the critical values (about 68.7 and 75.3), pl...
- [blocking] docs/semester-2/gqur-301/unit-15/unit-assessment.mdx, ERQ 2 rubric key: wrong and self-contradictory. For z = 2.10 the two-tailed p is 0.0357 (0.036) and the one-tailed p is 0.0179. Teacher A's p is therefore the correct two-tailed value; A's only error is the causal claim "the new method works". The key instead says A "treats the one-tailed p-value as if the test is two-tailed" and in the next sentence that a two-tailed test with z = 2.10 gives 0.036. For Teacher B the key says the two-tailed p "would become 0.072" and be non-significant; in fact B mislabels 0.036 as one-tailed (it is 0.01...
- [blocking] docs/semester-2/gqur-301/unit-15/unit-assessment.mdx, RRQ 10 model answer: "1 - (0.95 x 0.05) ~ 0.0975" evaluates to 0.9525; the correct expression is 1 - 0.95^2 = 1 - 0.9025 = 0.0975 (independent tests). A learner who copies the printed working gets a probability above 0.95. Repair: write 1 - 0.95 x 0.95 = 0.0975.
- [blocking] Citations in docs/semester-2/gqur-301/unit-15/topic-01.mdx, topic-02.mdx, topic-03.mdx (Further reading and in-text locators): 6 of 9 deep links are broken or point to unrelated pages (see crew-20261023/source-inspection.md). Lane more_studies/hypothesis_testing.html, _z.html, _t.html return 404; OpenStax /9-3-single-mean-and-known-standard-deviation and /9-4-single-mean-and-unknown-standard-deviation return 404 (z and t conditions are both in 9.3 "Probability Distribution Needed for Hypothesis Testing"; 9.4 is "Rare Events..."); OpenStax "Section 9.2" is cited for the p-value and tail rule...
- [advisory] docs/semester-2/gqur-301/unit-15/topic-02.mdx Summative task: "A teacher's class of 44 pairs pupils" is garbled (delete "pairs"). Note for the marker: z = 1.66, one-tailed p = 0.0486, so the decision flips if a learner chooses alpha = 0.01; the rubric should accept a decision consistent with the learner's stated alpha.
- [advisory] docs/semester-2/gqur-301/unit-15/unit-assessment.mdx ERQ 5 key: "a class 1 marks above average" (grammar: "1 mark"); and "Contrast the z and t critical values for the same df" in unit-teacher-notes.mdx misconception table implies z has degrees of freedom (say "for the same sample size").
- [advisory] Rounding: docs/semester-2/gqur-301/unit-15/topic-03.mdx worked example t = 4/1.9365 = 2.07 unrounded (text 2.06 via the rounded SE; p 0.058 either way); RRQ 5 key t = 2.23 vs unrounded 2.236. Repair: state that either rounding route earns full marks, or compute from unrounded SE.
- [advisory] docs/semester-2/gqur-301/unit-15/unit-assessment.mdx RRQ 7 is labelled (Apply) but asks learners to state three conditions from Topic 15.2, which is recall (Remember), below the RRQ Understand-Analyze band. Repair: give a scenario and ask whether each condition holds.
- [advisory] docs/semester-2/gqur-301/unit-15/unit-assessment.mdx RRQ 10 and ERQ 5 assess false-alarm inflation across many tests (and ERQ 5's Band 3 requires effect sizes and multiple-comparison handling), but Topics 15.1-15.3 never teach multiple testing or effect size. Repair: add a short passage (for example in Topic 15.1 Step 2 or Topic 15.2 "What reject really means") or relax the rubric.
- [uncertain] Rendered accessibility unverified: the crew brief prohibits build, dev server and Playwright, so no 360px, keyboard or A4 print inspection and no page image exist (crew-20261023/render-limitation.md). Glyph overflow in fig-U15-1 was not measured. A fresh authorised render session must inspect all pages and all six figures in both themes after F1 is repaired.
- [uncertain] Sources: the frozen bundle binds no Unit 15 source passage; support was checked against live pages fetched 2026-10-23 that are not bound inputs. A new bundle should bind OpenStax 9.1/9.3, Lane 11 (Significance Testing) and 12 (single mean) and the correct NIST sections.
- [uncertain] Authority/provenance: specs/content/gqur-301/tasks.md shows Unit 15 G1 unit-spec open ("intake re-evaluation advised (D-2026-0070)"); no G1 approval binds this unit spec. The guide (2nd 2026.txt lines 519-522: 15.1 Concept of Hypothesis Testing, 15.2 z-test, 15.3 t-test) matches the spec. Author identity is taken from commits e9cb5127 and b66bd105 ("crew: gqur-301-u15-author (author, opencode)"); no exact author model version was supplied.

## Notes from earlier jobs on this unit
- (gqur-301-u15-illustrate-r1, illustrate, agy) Unit 15 G3/G5 remain open; review-host items (F12 rendered accessibility, F13 source bundle, F14 authority) remain pending.
- (gqur-301-u15-illustrate, illustrate, agy) agy2 image quota exhausted (resets 2026-12-03T12:22:45Z); fig-U15-9, fig-U15-10, and banner fig-U15-7 remain at prompt-only for next producer.
- (gqur-301-u15-illustrate, illustrate, agy) Unit 15 G3/G5 remain open; review-host items (F12 rendered accessibility, F13 source bundle, F14 authority) remain pending.
- (gqur-301-u15-plan_illustrations, plan_illustrations, claude) The Urdu Unit 15 topic files lack the new marker IDs fig-U15-8/9/10, so the illustrate job (or G4) must add them when it places these images.
- (gqur-301-u15-plan_illustrations, plan_illustrations, claude) G3/G5 for Unit 15 are still open; the review-host follow-ups listed in the brief still apply.

## Feedback from the previous attempt
worker exited 1:
error: Eligibility check failed: Your current account is not eligible for Antigravity. Verify your account to continue.

Alternatively, try signing in with another personal Google account.

Please verify your account in your browser to continue:
https://accounts.google.com/v3/signin/continue?plt=AKgnsbvBVho4paWsa34zISIMj0bI9LoNhEn0hFwGwjQyMNWwcrjx_rJMZ7UrIDA553bvZpLNpA-Hx4_pSfhEKVyEc9M6eRLbWFSP-vw_E46xZebN2UvNProWIxsHe0D--02FZ1nhpMox&continue=https://developers.google.com/gemini-code-assist/auth/auth_success_gemini&sarp=1&scc=1&flowName=GlifWebSignIn&authuser

## Response snapshot

Verified the latest G3 report's blocking and advisory findings are already resolved in the current bytes (figures commit 0f879048f placed fig-U15-2 to fig-U15-6 with corrected prompts and alt text; repair commit d0c5071bb rewrote the ERQ 2 key and RRQ 10 working, replaced the six broken citation links and bound the source passages, fixed the garbled class size, grammar and teacher-notes wording, stated the rounding routes, made RRQ 7 scenario-based and added the multiple-testing and effect-size passage, in English and Urdu), appended the unticked Unit 15 G3 repairs-applied tracker row naming specs/content/gqur-301/reviews/unit-15/G3/20261202T210304Z-g3-desk-5e3e2d33.json, and committed it with its PHR after all 14 content gates passed. Also ran `node scripts/measure-figure-text.mjs` on all 24 unit-15 SVGs (EN, UR and dark variants) with local fonts and again with `--ci-fonts`; both runs exited 0, so the F12 glyph-overflow sub-item is clear.

## Outcome

- Impact: repair_en for GQUR-301 Unit 15 by claude (attempt 1, retry of gqur-301-u15-repair_en).
- Tests: npm run check:content passed (14/14 content gates).
- Files: 2 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Verified the latest G3 findings are already resolved in the current bytes, appended the unticked Unit 15 G3 repairs-applied tracker row naming specs/content/gqur-301/reviews/unit-15/G3/20261202T210304Z-g3-desk-5e3e2d33.json, and committed it with its PHR after all 14 content gates passed.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this commit does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the branch touches a protected path).
- Notes for the next job on this unit:
  - G3 stays unticked; F12 rendered accessibility, F13 source bundle and F14 G1 authority remain for the evaluator/review host. All 24 unit-15 SVGs pass `measure-figure-text` with local and `--ci-fonts`, so the F12 glyph-overflow sub-item is clear; the full narrow-viewport and A4 render inspection still needs an authorised render session.
  - The latest report 20261202T210304Z-g3-desk-5e3e2d33.json repeats the 2026-11-02 findings verbatim; its input manifest mixes current spec files with pre-repair docs files, so a fresh G3 run against current bytes is still required.
  - static/content-status.json is gitignored; regenerate it with `npm run build:content-status` after any content edit or `check:content-status` fails.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
