# Plan: Feature 039 - UI/UX audit remediation

Approved by the owner on 2026-11-30 (session plan: new feature, Worker + sharded index, all three
phases as issues, keep the CTA label and fix the CSS). Numbered 039 because 035-038 exist on main.

## Stages (each stage is an existing GitHub milestone)

| Stage | Milestone | Content |
|---|---|---|
| 2 | Stage 2 - Quick fixes | CTA overflow, measured banner reservation, search interim, signup and reset affordances, font preloads, tap targets and small text |
| 3 | Stage 3 - Landing and navbar | CTA hierarchy, benefit-led headline and ticker placement, homepage weight budget, RTL completion, mobile drawer, partner strip |
| 4 | Stage 4 - Learning features | Self-check affordance split, structured-data gaps, signup meta and scope claim |
| 5 | Stage 5 - Carried-over engineering | Search ADR and design, shard build, Worker, client wiring and fallback, monitoring, contact page |
| 6 | Stage 6 - Owner and infrastructure | Behavioural research programme and assistive-tech pass (owner-blocked) |

Stage 0/1 (this PR): spec, plan, tasks, the seven new labels, and the issues created from `tasks.md`
with numbers written back.

## Labels

Reused: `area:landing`, `area:navbar`, `area:i18n`, `area:assessment`, `area:platform`, `area:ops`,
`priority:p1|p2|p3`, `blocked:owner`, `type:new`, `type:carryover`, `type:backlog`.

Created for this feature (matching the existing colours, area `1D76DB`, type `5319E7`):
`area:search`, `area:seo`, `area:a11y`, `area:performance`, `area:research`, `area:auth`, `type:fix`.

## Search: interim then permanent

**Interim (Stage 2, T003).** `static/content-index.json` already carries `title`, `permalink`,
`course_code`, `unit_no`, `topic_no` and `kind` per record, built by `scripts/build-content-index.mjs`
as a prestart hook. Minify it (it is written with `JSON.stringify(records, null, 2)`), serve it as the
instant-suggestion source, and fetch the plugin's full index only when the reader asks for all
results. There is no swizzled search component today (`src/theme/` has none), so this needs a
`@easyops-cn/docusaurus-search-local` SearchBar swizzle or a suggestions layer beside it. The waiting
state must say what is happening, in English and Urdu.

**Permanent (Stage 5, T016-T019).** Owner direction: a Cloudflare Worker over a sharded index.

1. **ADR first (T016, owner-blocked).** ADR-0002 decides local search and Spec 001 FR-006/SC-004
   promise offline bilingual search. The amendment records the Worker route, the offline fallback,
   the free-plan caps and the Urdu tokenizer requirement. No ADR is written without the owner's
   consent, so the task waits on that ruling.
2. **Shard build (T017).** A `scripts/build-search-shards.mjs` step produces per-course (or
   per-locale) shards plus a small manifest, following the existing `static/*.json` convention used
   by `build-content-index.mjs` and `build-studio-index.mjs`. Shards are static assets on the current
   origin, cached by Cloudflare, so no new hosting and no OCI resource.
3. **Worker (T018).** A query endpoint fetches only the shards a query needs, ranks and returns
   top-N JSON. The script cannot contain the index (free-plan script size is far below 12.5MB).
   Record the free-plan request and CPU caps before deploying; the Workers Paid plan stays forbidden
   (Feature 037 FR-001). Deployment credentials stay host-local, never in git. Feature 037 only calls
   Workers AI by REST from the host, so there is no wrangler pipeline to reuse: this is new
   infrastructure and needs its own deploy step and rollback.
4. **Client (T019).** Query the Worker, keep the local index as the offline and failure fallback, and
   measure p95 time-to-first-result on 3G. Urdu queries must work; today `language: ['en']`.

## Dependencies

- T003 (interim) is independent and ships first; it is not undone by T019, it becomes the fallback.
- T017, T018 and T019 are blocked by T016 (the ADR ruling).
- T007 and T008 (CTA hierarchy, headline) should land before the A/B in T023.
- T022 (moderated baseline) should run before T003/T019 ship, so the search failure is captured.
- T020 (monitoring) is what makes the FR-007 and metric claims observable; land it early enough to
  record before/after for T005, T009 and T019.

## Tracking loop

Same as Feature 034: `node scripts/issue-sync.mjs --create specs/039-ux-audit-2026-11/tasks.md`
creates the issues and writes `(#N)` back onto the task lines; a PR that finishes a task says
`Closes #N` and ticks the box; `node scripts/issue-sync.mjs` reports drift. `--dry-run` first.

The `sp.taskstoissues` command names a GitHub MCP tool this session does not have; AGENTS.md names
`scripts/issue-sync.mjs --create` as that flow via `gh`, and it checks the remote before creating
anything, which satisfies the command's "only the remote's repository" caution.

## Task line format (parsed by `scripts/issue-sync.mjs`)

```
- [ ] T001 Short imperative title (#123)
  - Stage: 2 | Area: landing | Type: fix | Priority: p1 | Owner: no
  - Source: where the task came from
  - Done when: acceptance criteria
```

## Verification

- `node scripts/issue-sync.mjs --create specs/039-ux-audit-2026-11/tasks.md --dry-run` prints every
  task with its labels and milestone; review before the real run.
- After the real run: every unticked task carries `(#N)`, `gh issue list` shows the same count, and
  each issue body carries the `<!-- task:039-ux-audit-2026-11/Txxx -->` marker.
- `node scripts/issue-sync.mjs` reports no drift for this feature.
- `npm test -- tests/unit/issue-sync.test.mjs` still passes (the parser is unchanged).
- `npm run check:no-em-dash` plus a manual U+2014/2015/2E3A/2E3B scan of the new files, since `specs/`
  outside `specs/content/` is not in that gate's scan list.
- Every correction in spec.md cites `file:line` so a later reader can re-verify it against main.
- No code fix ships in this PR: the deliverable is the spec, the plan, the task list and the issues.
