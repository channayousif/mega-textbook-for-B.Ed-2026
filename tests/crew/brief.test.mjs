import test from 'node:test';
import assert from 'node:assert/strict';
import { briefRules } from '../../scripts/crew/brief.mjs';

const g2Refresh = "After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.";

for (const self of [false, true]) {
  test(`brief rules preserve host protections and require local gates (self=${self})`, () => {
    const rules = briefRules({ stage: self ? 'maint_refactor' : 'author' }, self);
    for (const sentence of [
      'no em dash (U+2014) anywhere',
      'heavy commands only through `scripts/heavy.sh`',
      'never run `npm run build`, a dev server or the Playwright e2e suite',
      'keep all scratch files inside your worktree (for example `.crew/`)',
      'never use `/tmp`',
      'a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server',
      'Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0.',
      '`static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git',
    ]) assert.ok(rules.includes(sentence), sentence);
    assert.ok(!rules.includes('a dev server or Playwright'));
    assert.ok(!rules.includes('\u2014'));
    const extra = self
      ? ', and never touch course content (`docs/`, `licence/`, the Urdu docs trees,\n`specs/content/`, `static/img/figures/`, `glossary.json`): the dispatcher rejects any such change. Never change\nwhat an ADR decided, never self-sign, never mark G3/G5 done. Protected paths (scripts, ADRs, skills, CLAUDE.md,\nAGENTS.md, catalog, CI) may change only inside your task; those PRs go to the owner.'
      : `, never mark G3/G5 done, never self-sign or use\nhuman initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. ${g2Refresh}`;
    assert.ok(rules.endsWith(extra));
    assert.equal(rules.includes(g2Refresh), !self);
  });
}

// 2026-W47 M5 (2026-11-19 C2 digest): plan jobs leave the Urdu topic files to the illustrate job.
test('plan_illustrations tells the worker to leave the Urdu topic files alone; author does not', async () => {
  const { STAGE_TASK } = await import('../../scripts/crew/crew.mjs');
  const sentence = 'The `FIGURE[...]` marker belongs in the English topic file only: do not edit the Urdu topic files, because the illustrate job adds the Urdu <Figure> with Urdu alt text when it places the image.';
  const job = { course: 'EFPG-401', unit: 3, overview: true };
  assert.ok(STAGE_TASK.plan_illustrations(job).includes(sentence));
  assert.ok(!STAGE_TASK.author(job).includes(sentence));
  assert.ok(!STAGE_TASK.plan_illustrations(job).includes('\u2014'));
});

// 2026-W48 M2 (2026-11-28 C6, 2026-11-23 C2 and 2026-11-28 C1 digests).
test('corpus briefs ask for the CI-font SVG check and a G2 refresh after unit-scoped course files', async () => {
  const rules = briefRules({ stage: 'translate' }, false);
  assert.ok(rules.includes('`--ci-fonts`'));
  assert.ok(rules.includes('until both exit 0'));
  assert.ok(rules.includes('`translations/unit-NN/`'));
  const { STAGE_TASK } = await import('../../scripts/crew/crew.mjs');
  const task = STAGE_TASK.refresh_figures({ course: 'EFPG-402', unit: 2 });
  assert.ok(task.includes('`node scripts/measure-figure-text.mjs <every changed svg>` and again with `--ci-fonts` until both exit 0'));
});

test('review briefs ask for no tracker row and carry the unit\'s last commit (2026-W51 M5)', async () => {
  const { STAGE_TASK } = await import('../../scripts/crew/crew.mjs');
  for (const stage of ['review_en', 'review_ur']) {
    const task = STAGE_TASK[stage]({ course: 'EFMP-408', unit: 3 });
    assert.doesNotMatch(task, /tracker row/);
    assert.match(task, /do not edit the tracker/);
    assert.match(task, /provenance: the unit's last commit is commit:[0-9a-f]{40}\./);
    // No unit on disk means git gives none, and the sentence is left out.
    assert.doesNotMatch(STAGE_TASK[stage]({ course: 'ZZZZ-999', unit: 1 }), /provenance/);
  }
});
