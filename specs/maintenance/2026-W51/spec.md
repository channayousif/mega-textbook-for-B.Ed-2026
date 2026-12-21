# Maintenance spec, 2026-W51

Survey window: 2026-12-12 to 2026-12-21 (origin/main at `e99e4ad81`; this branch is cut from
`c0c449193`, and the 8 commits between them touch `scripts/build-search-index.mjs`,
`scripts/crew/owner-queue.mjs` and site search only). The survey was due on Sunday 2026-12-20 and
ran on 2026-12-21, because no worker was available.
Inputs: 457 commits on origin/main since 2026-12-12 (286 non-merge), the 2026-W50 survey,
`specs/intelligence/daily/2026-12-13.md`, `2026-12-14.md` and `2026-12-17.md` to `2026-12-20.md`
(12-15 and 12-16 are missing), `specs/intelligence/registry.md` (I-0001 to I-0056), the crew board
(`~/.crew/mega-book/board.json`, 2554 jobs), `health.json`, `cron.log`, all 39 G3 reports added
since 2026-12-12, and `references/survey-checklist.md`.

Two digest diagnoses did not survive replay and are corrected below (F3 and F5). The tasks follow
the corrected cause, not the digest text.

## Findings

### F1. Five of six W50 tasks merged on 2026-12-13; the registry still lists I-0052 to I-0055 as proposed
- **Evidence:** PRs #1193 (M1), #1194 (M2), #1196 (M3), #1197 (D1) and #1199 (A1) merged between
  10:22 and 10:30 +0500 on 2026-12-13. W50 M4 (I-0056) was closed by the owner the same day: it
  edits `scripts/check-no-answer-keys.mjs`, a bound review input, so it re-opens every unit's G2
  evidence and waits for "the next standard change" (board note on `maint-2026-w50-m4`).
- **Why it matters:** the digest measures effects by registry status; four live fixes read as unbuilt.

### F2. `render-inspect.mjs` reports healthy lazy images as broken
- **Evidence:** `scripts/render-inspect.mjs:192-214` reads `naturalWidth` right after `networkidle`
  at scroll position 0. An image below the fold with `loading="lazy"` has a layout width but no
  bytes yet, so it lands in `broken` and the run exits 1. Digests 2026-12-17 C1, 2026-12-18 C2 and
  2026-12-19 C1. In the 39 reports, thirteen record this false defect: EFMP-301 U2 and U3, EFMP-302 U2
  and U6, EFMP-304 U2, EFMP-408 U4 and U5, EFPG-402 U3, GENG-300 U3, GENT-401 U7, GICP-400 U2 and U5
  and GISS-401 U7. In five of them (EFMP-408 U4, GENG-300 U3, GICP-400 U2 and U5, GISS-401 U7) it is
  an open `uncertain` finding of an `escalate` report.
- **Why it matters:** each reviewer writes a second scroll check by hand, and a tool fault helps
  escalate units under ADR-0019's two-cycle limit.

### F3. A tracker with a shared prose line cannot be merged, even when only one side changed it
- **Evidence:** `inserts` in `mergeTrackerRows` (`scripts/crew/batch.mjs:167`) returns null when
  any plain base line is missing from a side. GUHQ-400's tracker ends in one "Reading estimates"
  paragraph that every author job rewrites. Replaying the merges on main since 2026-12-05 gives 14
  nulls in 42 tracker merges. Leaving out `652d7ebd7` (one old branch, six nulls), eight remain:
  seven GUHQ-400 and one GENT-401 (`41701103c`). **All eight fail on a prose line; none fails on a
  row key.** In six, only one side changed the line. In two (`44c0538f6`, `581acc917`) both did.
  With one-sided prose changes accepted, those six merge cleanly.
- **Correction:** digests 2026-12-13 C1 and 2026-12-14 C8 blame the same-key row guard and propose
  taking "ours". That guard (I-0035) never fired here, and weakening it would lose rows.
- **Cost:** six batch exclusions on 2026-12-12 (GUHQ-400 U2 once, U3 four times, U4 once), each
  with a merge-fix job. `ops/crew/README.md` "batch" also omits `flashcards-needed.json` from the
  files a batch can resolve (`RESOLVABLE_CONFLICT_PATHS`, `batch.mjs:84`).

### F4. Upload and Gemini holds are scored as failed work, because the brief never asks for the line the crew reads
- **Evidence:** `mediaHoldRequeue` (`scripts/crew/crew.mjs:523`) refunds the attempt only on a
  `MEDIA-HOLD:` line. `paceNlm` (`scripts/crew/media.mjs:402`) asks for one; `HOLD_STOP` (`:367`),
  `PACE_UPLOAD` (`:369`) and the "A hold is normal" sentence of `packTask` (`:528`) ask only for a
  CREW-HANDOFF line. `efmp-302-u01-studio_media-r9` lost two attempts and was moved off its worker;
  `geng-300-u01-pack_make-t03-r3` lost one. Digests 2026-12-13 C2 and C7, 2026-12-14 C1.
- **Same file:** the `media_publish` and `studio_publish` briefs still end by telling the worker to
  set the video public with `update_video`, which `PACE_PUBLISH` in the same brief forbids (Feature
  040; digest 2026-12-13 C5). Both publish workers followed the governed door and reported it.
- **Why it matters:** a correct stop costs attempts, and one brief contradicts a publication control.

### F5. The review brief asks for a tracker row the reviewer may not write, and the planner quietly depends on it
- **Evidence:** `STAGE_TASK.review_en` and `review_ur` (`scripts/crew/crew.mjs:719,721`) ask for "the
  advisory tracker row"; `.claude/skills/review-unit/SKILL.md:93-94` and AGENTS.md forbid it. Of the
  39 reports, 19 came with a `tasks.md` edit and 20 did not. Digests 2026-12-19 C3, 2026-12-20 C3.
- **Correction:** deleting the phrase alone, as the digests propose, would break the planner.
  `g3Repaired` (`crew.mjs:190`, and `g3Repaired` in `scripts/lib/g3-desk.mjs:28`) is true whenever
  the newest G3 row says "repairs applied", whichever report that row repaired. With no reviewer
  row, a second-cycle `revise` reads as already repaired and goes to the owner's desk unrepaired.
- **Already wrong today:** of the 29 units whose newest G3 row says "repairs applied", 23 name the
  latest report and six name an older one while the latest is an `escalate`: EFMP-408 U3 and U6,
  EFPG-402 U4, U6 and U7, GCCE-400 U4. Their escalations count as repaired, which would also bypass
  the I-0018 translate hold. All six already have Urdu pages, so nothing was mis-planned yet.
- **Provenance:** the same brief names no author run, so 18 of the 39 reports carry a finding about
  it. Most fall back to `commit:<sha>`; GISS-401 U7 and GNAS-301 U6 recorded it as unavailable.
  Digests 2026-12-19 C5 and 2026-12-20 C4.

### F6. Idle job folders held every launch for 24 hours
- **Evidence:** `cron.log` has 98 "not launching" ticks since 2026-12-13, the last run reading
  "launches held 24h (disk: 7.0 GB free, floor 8 GB)". `dropWaitingWorktrees` (`crew.mjs:1388`)
  drops only `ready` and `batched` folders. A job closed by a person never reaches `cleanup`, and a
  job requeued on a worker limit or stopped by the owner keeps its folder. On 2026-12-21 that was
  `maint-2026-w50-m4` (closed, 1.6 GB), `guhq-400-u00-teaser_script-r2` (blocked, 2.0 GB),
  `gicp-400-u01-refresh_figures` and `giss-401-u05-flashcards` (queued, 2.0 GB each): 7.5 GB, all
  clean, and the last three with no commit of their own.
- **Why it matters:** those folders alone are as large as the free space that was left. No digest
  caught it, because the harvester does not turn the held-launch line into a signal.

### F7. Standing checks
- **Crew tests:** `node --test tests/crew/*.test.mjs`: 356 pass, 0 fail (W50: 343).
  `npm run check:docs-sync` passes.
- **Capacity, not a defect:** 51 of the week's requeues are `claude_crew` hitting its usage limit,
  across 10 jobs. codex cools to 2026-12-25, qwen to 2026-12-30, agy is retired. 0 `gate_red`.
- **Growth:** led by `scripts/notebook-studio/kinetic-captions.mjs` (+202),
  `teaser-analytics.mjs` (+172) and `scripts/seo/lib/searchData.mjs` (+144). `crew.mjs` is 2,313
  lines, up 9.
- **PHR hygiene:** no PHR added since 2026-12-12 lacks a Handoff section. 64 duplicate `2026NNNN`
  prefixes in `history/prompts/general/` (W50: 60).
- **ADR register:** 40 files, no ADR added this week. ADR-0002 still names the old search; its
  Pagefind amendment (D-2026-0116) waits for the owner's consent on #1003.
- **Ruling citations:** the same 4 `amended` findings as W50. `studio-teaser/SKILL.md:47` still
  presents D-2026-0083 (Urdu-only) as binding, although D-2026-0104 reversed it for new work.
- **Agent reference:** "Active Technologies" and "Recent Changes" in
  `.specify/memory/agent-reference.md` still stop at the early features (sixth week), and now name
  the removed `docusaurus-search-local`.
- **CI:** `ci.yml` still does not run `npm run test:crew` (ninth week; owner-only file).
- **Backlog and gaps:** not re-audited this week.

## Goals for this week

- **G1.** The registry records W50's adoptions, the held I-0056 and this week's proposals (F1).
- **G2.** A healthy lazy image no longer fails a render inspection (F2).
- **G3.** A correct media stop costs no attempt, and publish briefs name one door (F4).
- **G4.** A one-sided prose edit in a tracker merges without a fix job (F3).
- **G5.** Idle, clean job folders do not hold launches (F6).
- **G6.** "Repaired" means the latest report was repaired, and reviewers get a brief they can obey (F5).
