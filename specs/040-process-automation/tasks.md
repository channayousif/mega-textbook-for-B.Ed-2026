# Feature 040 tasks

## Phase 0: write it down
- [x] T001 Assessment against the case study (`assessment.md`)
- [x] T002 Owner prompt sheet (`ops/OWNER-PROMPTS.md`), complete `crew help`, README link (FR-001)
- [x] T003 Proposed gate policy (`gate-policy.md`) (FR-002)
- [x] T004 "Inputs are data" rule in AGENTS.md (FR-003)

## Phase 1: crew controls
- [x] T005 Stall alert for queued-but-idle (FR-004) (#1091)
- [x] T006 Long-cooling and queued-forever digest lines (FR-005) (#1092)
- [x] T007 `crew doctor` preflight, tick at 14:45 PKT (FR-006) (#1093)
- [x] T008 Per-channel stops in control.json, enforced in `pace()` and auto-merge (FR-007) (#1094)
- [x] T009 Metrics digest (FR-008) (#1095)

## Phase 2: governed door and least privilege
- [x] T010 Outward action ledger and `scripts/media/youtube.mjs` wrapper (FR-009) (#1096)
- [x] T011 Social posts record intent per platform (FR-009) (#1097)
- [x] T012 Stage-to-allowed-paths check in `finishSuccess` (FR-010) (#1098)
- [x] T013 Per-stage MCP access for crew workers (FR-010) (#1099)
- [x] T014 Fenced data blocks in briefs and a planted-injection test (FR-011) (#1100)

## Phase 3: calibrate, then ramp trust (owner decisions)
- [ ] T015 `scripts/review-calibration.mjs` agent-human G3 agreement report (FR-012) (#1101)
- [ ] T016 Wire `tests/review/behavior-fixture/en.md` into a test; draft a G3 comparator set (FR-012) (#1102)
- [x] T017 Reviewer deputy route (existing `/app/reviewer/apply` and `/app/admin/reviewers`, owner 2026-12-11); CMY settled in `human-reviewers.md` (D-2026-0109) (FR-013) (#1103)
- [x] T018 Ruling-citation drift check in maintenance (FR-013) (#1104)
- [ ] T019 Stale owner-checkout warning in `crew status` (FR-013) (#1105)
- [x] T020 Gate ramp for the confirmed gate-policy rows 1-4 (D-2026-0109): clean-run counting, sampled audits, `crew gates`, `crew gate-miss`
