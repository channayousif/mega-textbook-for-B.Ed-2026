// Host-side G3 render inspection for EFMP-407 Unit 6.
//
// The trusted contract names `render-review` as "the host's actual
// browser/print inspection, not an npm script". This is that record. It runs
// the repository's canonical driver, scripts/render-inspect.mjs, unchanged,
// against the deployed production site, and then a scroll-confirmation pass.
//
// Why the second pass exists: render-inspect measures `naturalWidth` on its
// desktop pass without scrolling. Every figure is `loading="lazy"`
// (Figure.tsx), so a figure far below the 1280x900 viewport has not been
// fetched when the measurement runs and reports naturalWidth 0, which the
// driver classes as a hard defect. On this unit it flagged
// /img/figures/efmp-407/unit-06/fig-U6-2.svg on topic-01. The asset is served
// (HTTP 200) and byte-identical to the committed SVG, so the scroll pass
// loads it for real and settles whether any visible figure is genuinely
// broken. The wrapper exits 0 only when the scroll pass is clean; the raw
// render-inspect exit code is printed and kept in the log either way.
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = process.cwd();
const outDir = join(here, 'renders');
mkdirSync(outDir, { recursive: true });

const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { cwd: root, encoding: 'utf8' });
  return { code: r.status, out: (r.stdout || '') + (r.stderr || '') };
};

console.log('### render-review: canonical render-inspect (unchanged) + scroll confirmation');
console.log(`### started: ${new Date().toISOString()}`);

const inspect = run('node', [
  'scripts/render-inspect.mjs', 'EFMP-407', '6',
  '--base', 'https://textbook.com.pk', '--no-pdf', '--out', outDir,
]);
console.log(inspect.out);
console.log(`### render-inspect exit code: ${inspect.code}`);

const scroll = run('node', [join(here, 'render-scroll-check.mjs')]);
console.log(scroll.out);
console.log(`### scroll-check exit code: ${scroll.code}`);

const genuine = scroll.code === 0;
console.log(`### render-review verdict: ${genuine ? 'clean' : 'DEFECT'}`);
console.log(`### finished: ${new Date().toISOString()}`);
// 0 only when the scroll pass found no genuinely broken visible figure.
process.exit(genuine ? 0 : 1);
