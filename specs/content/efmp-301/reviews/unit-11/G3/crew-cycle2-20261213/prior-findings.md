# Prior findings verification - EFMP-301 Unit 11 G3 cycle 2

Prior report: `../20261122T175629Z-g3-desk-6dad3d4a.json` (disposition `revise`).
It was produced by the owner sign-off desk batch (ADR-0032, commit `ac16ab515`),
not by an independent reviewer session. It is **invalid under the review-evidence
contract**: `node scripts/review-evidence.mjs validate` rejects it with
`missing author_run_id`; it also carries no `reviewer_run_id`, `model`,
`skill_digest` or `evidence_manifest`.

Its `input_manifest` binds the same unit bytes this review binds (topic-01
`6d2ebe86…`, topic-02 `eb8a3eee…`, unit-assessment `f4be7ddf…`, teacher notes
`22053c68…`, sources/unit-11 `b117d6e4…`, who2000 `156e0412…`). Its findings are
therefore verifiable directly against the current files, and most are stale
re-reports of the 2026-11-08 desk findings.

| # | Prior finding (20261122) | Verdict on current bytes |
|---|---|---|
| 1 | Seifert declared background-only in `sources/unit-11.md` | **Resolved.** `sources/unit-11.md:18` says "background only … no Unit 11 prose claim rests on it"; `sources/texts/seifert2009.md` has no Unit 11 / mental-health content. |
| 2 | MCQ topic spread and keys | **Resolved.** 11.1 = MCQ 1,3,4,5,7; 11.2 = MCQ 2,6,8,9,10 (5/5). Keys 1b,2c,3b,4b,5c,6d,7b,8c,9c,10b all match the taught content. |
| 3 | ERQ per-topic distribution | **Resolved.** ERQ 1-2 assess 11.1, ERQ 3-4 assess 11.2, ERQ 5 is the integrative audit; matches `content-spec.md:1300-1302`. |
| 4 | Further reading bare URLs | **Resolved in the bytes the prior report bound.** `topic-01.mdx:196-204` and `topic-02.mdx:178-186` already use descriptive linked titles (`[*Mental health: Strengthening our response* (fact sheet)](…)`). `render-review` reports `bareUrlLinks=0` on every page. The prior finding is stale. |
| 5 | Talking-plants-the-idea misconception not corrected | **Resolved in the bytes the prior report bound.** `topic-01.mdx:113-122` carries the explicit sourced correction and `unit-teacher-notes.mdx:89-97` repeats it. The prior finding is stale. |
| 6 | Historical manifest drift | **Resolved** (process note; the original report and manifest are preserved). |
| 7 | Teacher-notes Language and access does not separate banked from authored terms | **Resolved in the bytes the prior report bound.** `unit-teacher-notes.mdx:103-110` names banked Anxiety (اضطراب) and Stress (دباؤ) and separates authored Mental Health (ذہنی صحت) and Well-being (فلاح و بہبود). The prior finding is stale. |
| 8 | **Blocking:** source-support gap for U11-2 signs and U11-4 referral | **Resolved.** `sources/unit-11.md:17` binds U11-2 and U11-4 to `who2000`; `sources/texts/who2000.md:14-43` binds the observable-signs passage and the lasting/worsening rule, `:39-43` binds the rapid-change passage, `:45-58` binds the talking misconception, `:60-73` binds alerting the school team and active/personal/prompt referral. The unsupported claims named in the prior report (local frequency, clustered Monday absences, sudden calm implying a decision) are gone from `topic-01.mdx:88-101` and `topic-02.mdx:81-92`. The prior report's own manifest already bound this `who2000.md` (`156e0412…`), so the finding was stale against its own inputs. |
| 9 | Render / print inspection unavailable | **Resolved.** `render-review` exit 0 against the production build (deployed SHA `f0b5147c…`, diff empty): desktop 1280x900, narrow 360x780, A4 print emulation, 0 defects, 10 PNGs. |
| 10 | Provenance (author session identity, model) | **Partly resolved / advisory.** No author session ID exists for crew-authored content; the authoring and repair commits are documented (`c0b4e5b2b` author, `9b2e6c5dd` content repair, `4df389414` figure redraw). This report cites `commit:4df389414…` as `author_run_id`. Exact model revision of the authoring run is unavailable. |
| 11 | Blind solve sequence unverified | **Resolved.** All 25 items solved independently from the topic text before the key was consulted; see `assessment-solutions.md`. (The key shares a file with the questions, so the reading order is recorded as a limitation, not a defect.) |
| 12 | ERQ word count not stated in the bank | **Resolved.** `unit-assessment.mdx:129` states "Answer each in 300-400 words"; the rubric criterion matches. |
| 13 | Coverage matrix duplicates and Seifert mapping | **Resolved.** `coverage/unit-11.md` has one row per sub-topic/source (U11-4 has two sources by design); `seifert2009` appears only in the Reinforcement table at `:23`, matching the background-only declaration. |
| 14 | Second and final cycle; owner escalation | **Carried as process.** This is the second ADR-0019 cycle. No third cycle is permitted; anything left is an owner/qualification handoff, not an author repair. |

## New observations (not in the prior report)

- `sources/texts/who2026.md:25` still says who2026 is used for "the signs material's
  public-health grounding (U11-2)", while `sources/unit-11.md:17` and
  `coverage/unit-11.md:9` bind U11-2 to `who2000` alone. Minor declaration drift.
- `topic-01.mdx:109-111` calls a pupil's hopeless sentence "the most reliable
  evidence available", an uncited superlative.
- `topic-02.mdx:55` says "the one-demand rule" where `fig-U11-3` and its manifest
  say "the one demand that matters". Same idea, two wordings.
- The content-specs's misconception "a pupil who looks fine is fine"
  (`content-spec.md:1263-1265`) is answered by the opening two-pupils case rather
  than named in the teacher-notes misconception list.
