/**
 * Filesystem facts the planner's illustration and stale-report rules need (scripts/crew/planner.mjs:
 * needsIllustrationPlan, illustrationsPending, unitInputsChanged, unitScopedChanges). Shared by
 * crew.mjs (what the crew plans) and build-g3-desk.mjs (what the desk offers), so both see the
 * same unit state.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { readManifest } from '../lib/figure-manifest.mjs';
import { inputManifest } from '../lib/review-evidence.mjs';
import { figureBacklog, unitScopedChanges } from './planner.mjs';

const pad = (n) => String(n).padStart(2, '0');

/**
 * `{ file, json }` for every `.json` file directly in a gate directory (`reviews/unit-NN/G3`
 * or `G5`) and in its immediate subdirectories, never deeper; `json` is null when a file does
 * not parse. `file` is joined onto `prefix` (default: the directory itself), so callers can
 * keep absolute or repository-relative paths. Feed the result to `pickLatestReport`, which
 * drops manifest.json and other evidence files that carry no `disposition`.
 *
 * 2026-W46 M5: reviewers wrote reports one folder down (`G3/<run-id>/<run-id>.json`), which a
 * flat listing never saw. For EFMP-407 Units 5 and 8 the planner found no report, queued a
 * second review before any repair, and the reviewer escalated on unchanged inputs, spending the
 * unit's last ADR-0019 cycle. Two levels down (`<run>/logs/...`) is evidence, not a report.
 */
export function gateJsonEntries(dir, { prefix = dir } = {}) {
  if (!existsSync(dir)) return [];
  const read = (abs, file) => {
    try { return { file, json: JSON.parse(readFileSync(abs, 'utf8')) }; } catch { return { file, json: null }; }
  };
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (e.isFile() && e.name.endsWith('.json')) out.push(read(join(dir, e.name), join(prefix, e.name)));
    else if (e.isDirectory()) {
      for (const f of readdirSync(join(dir, e.name), { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
        if (f.isFile() && f.name.endsWith('.json')) out.push(read(join(dir, e.name, f.name), join(prefix, e.name, f.name)));
      }
    }
  }
  return out;
}

/** `hasBanner` (the ADR-0029 `unit-NN.banner.md` sidecar exists) and the figure backlog. */
export function illustrationFacts(root, course, unit) {
  const dir = join(root, 'specs', 'content', course.toLowerCase(), 'figures');
  const banner = join(dir, `unit-${pad(unit)}.banner.md`);
  const rows = ['', '.banner'].flatMap((s) => readManifest(join(dir, `unit-${pad(unit)}${s}.md`)) ?? []);
  return { hasBanner: existsSync(banner), figureBacklog: figureBacklog(rows) };
}

/**
 * The unit's own bound inputs that changed since a report was written: the `unitScopedChanges`
 * diff between the report's `input_manifest` and the current one, for ANY disposition that binds
 * inputs. A unit whose inputs cannot be bound is reported as unchanged here; the desk flags it
 * separately.
 *
 * 2026-W50 M1 (dailies 2026-12-08 C3, 2026-11-24 C4 and 2026-11-29 C2): the guard used to admit
 * only a `pass`, because only a pass was re-reviewed on change. So a `revise` whose unit files
 * changed after the report was written still queued `repair_en`, and the repair job re-verified
 * findings a later commit had already fixed (eleven handoffs across eight courses: GENG-301 U4,
 * GQUR-301 U15, EFPC-411 U3, EFPG-402 U7, GCCE-400 U5, GENT-401 U7 and others). The diff is now
 * disposition-independent; `stagesFor` decides what to do with it.
 */
export function g3UnitChanges(root, course, unit, report) {
  if (!report?.input_manifest) return [];
  try {
    return unitScopedChanges(report.input_manifest, inputManifest(root, course, unit, 'G3'), unit);
  } catch {
    return [];
  }
}

/** Placed English SVG schematics of a unit that lack the layered structure (Feature 032 phase D). */
export function unstructuredSchematics(root, course, unit) {
  const dir = join(root, 'static', 'img', 'figures', course.toLowerCase(), `unit-${String(unit).padStart(2, '0')}`);
  if (!existsSync(dir)) return 0;
  return readdirSync(dir).filter((n) => /^fig-U\d+-\d+\.svg$/.test(n))
    .filter((n) => !readFileSync(join(dir, n), 'utf8').includes('id="layer-nodes"')).length;
}

