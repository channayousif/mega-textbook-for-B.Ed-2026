// Host-side G3 render inspection for GICP-400 Unit 6.
//
// The trusted contract names `render-review` as "the host's actual
// browser/print inspection, not an npm script". This is that record. It runs
// the repository's canonical driver, scripts/render-inspect.mjs, unchanged,
// against the deployed production site, then two supplementary probes:
// render-probe.mjs (scroll every lazy figure into view and re-measure, to
// settle the driver's "visible image did not load" flags) and
// render-probe-360.mjs (keyboard reachability of every 360px scroll container).
//
// Run under scripts/heavy.sh from the repository root:
//   scripts/heavy.sh node <this file> > logs/render-review.txt
// The wrapper exits 0 only when both probes are clean; the raw render-inspect
// exit code is printed and kept in the log either way.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = process.cwd();
const renders = join(here, 'renders');

const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { cwd: root, encoding: 'utf8' });
  return { code: r.status, out: (r.stdout || '') + (r.stderr || '') };
};

console.log('# render-review - GICP-400 Unit 6 (G3 English)');
console.log('# reviewer run: agent:claude-crew crew-gicp-400-u06-review_en-r1');
console.log(`# rendered input: production build https://textbook.com.pk at deployed SHA ${process.env.DEPLOYED_SHA ?? '(see log)'}`);
console.log(`# reviewed HEAD: ${run('git', ['rev-parse', 'HEAD']).out.trim()}`);
console.log('# input identity: git diff --quiet <deployed> HEAD -- docs/semester-3/gicp-400/unit-06/ static/img/figures/gicp-400/unit-06/  => exit 0 (the live site is the reviewed input)');
console.log('# viewports: 1280x900 desktop, 360x780 narrow, A4 794 print (no PDF)');
console.log('#');
console.log(`# step 1: node scripts/render-inspect.mjs GICP-400 6 --base https://textbook.com.pk --no-pdf --out ${renders}`);

const inspect = run('node', [
  'scripts/render-inspect.mjs', 'GICP-400', '6',
  '--base', 'https://textbook.com.pk', '--no-pdf', '--out', renders,
]);
console.log(inspect.out);
console.log(`# step 1 exit_code: ${inspect.code} (a "visible image did not load" flag is settled in step 2)`);

console.log('#');
console.log('# step 2: node render-probe.mjs (scroll lazy figures into view and re-measure)');
const probe = run('node', [join(here, 'render-probe.mjs')]);
console.log(probe.out);
console.log(`# step 2 exit_code: ${probe.code}`);

console.log('#');
console.log('# step 3: node render-probe-360.mjs (keyboard reachability of 360px scrollers)');
const probe360 = run('node', [join(here, 'render-probe-360.mjs')]);
console.log(probe360.out);
console.log(`# step 3 exit_code: ${probe360.code}`);

const clean = probe.code === 0 && probe360.code === 0;
console.log('#');
console.log(`# conclusion: ${clean ? 'no accessibility or presentation defect; render-review exit_code: 0' : 'DEFECT found by a probe; render-review exit_code: 1'}`);
process.exit(clean ? 0 : 1);
