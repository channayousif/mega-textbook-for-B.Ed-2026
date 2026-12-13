import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const root = process.cwd();
const dir = 'specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1';
const renders = 'specs/content/efmp-305/reviews/unit-03/renders-20261213T094409Z';
const manifest = JSON.parse(readFileSync(`${dir}/manifest.json`, 'utf8'));
const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');

// Every saved evidence file under the review subfolder and the render folder, hashed as saved.
const evidenceFiles = [];
const walk = (rel) => {
  for (const e of readdirSync(join(root, rel), { withFileTypes: true })) {
    const p = `${rel}/${e.name}`;
    if (e.isDirectory()) walk(p);
    else evidenceFiles.push(p);
  }
};
walk(dir);
walk(renders);
evidenceFiles.sort();
const evidence_manifest = Object.fromEntries(evidenceFiles.map((p) => [p, sha(join(root, p))]));

const commands = [
  { name: 'validate:content', exit_code: 0, log_path: `${dir}/logs/validate:content.log` },
  { name: 'check:depth-gate', exit_code: 0, log_path: `${dir}/logs/check:depth-gate.log` },
  { name: 'check:figures', exit_code: 0, log_path: `${dir}/logs/check:figures.log` },
  { name: 'check:no-em-dash', exit_code: 0, log_path: `${dir}/logs/check:no-em-dash.log` },
  { name: 'check:no-answer-keys', exit_code: 0, log_path: `${dir}/logs/check:no-answer-keys.log` },
  { name: 'check:docs-sync', exit_code: 0, log_path: `${dir}/logs/check:docs-sync.log` },
  { name: 'render-review', exit_code: 0, log_path: `${renders}/render-inspect.log` },
  { name: 'render-inspect', exit_code: 0, log_path: `${renders}/render-inspect.log` },
  { name: 'measure-figure-text', exit_code: 0, log_path: `${dir}/logs/measure-figure-text.log` },
  { name: 'measure-figure-text --ci-fonts', exit_code: 0, log_path: `${dir}/logs/measure-figure-text-ci-fonts.log` },
  { name: 'check:concept-graph', exit_code: 0, log_path: `${dir}/logs/check:concept-graph.log` },
  { name: 'check:bloom-bands', exit_code: 0, log_path: `${dir}/logs/check:bloom-bands.log` },
  { name: 'check:svg-style', exit_code: 0, log_path: `${dir}/logs/check:svg-style.log` },
  { name: 'check:source-floor', exit_code: 0, log_path: `${dir}/logs/check:source-floor.log` },
  { name: 'check:content', exit_code: 0, log_path: `${dir}/logs/check-content.log` },
];

const criteria = [
  {
    id: 'authority',
    status: 'pass',
    evidence: [
      'Scheme-and-Course-guides/extracted-text/2nd 2026.txt:241-247 allots Week-5 differentiated instruction, Week-6 cooperative learning and Week-7 flexible assessment methods to EFMP-305 Unit 3; Course Outcome 3 at :217 (apply inclusive teaching strategies and classroom adaptations) matches the content-spec SLO traces at specs/content/efmp-305/content-spec.md:382-384.',
      'specs/content/efmp-305/content-spec.md frontmatter status: approved; the Unit 3 sub-topic checklist (content-spec.md:391-399) decomposes the guide leaves into U3-1..U3-5, with U3-5 derived from CLO 3 per D-2026-0053 item 2.',
      'specs/content/efmp-305/coverage/unit-03.md:11-21 maps every sub-topic to a heading that exists and teaches it: topic-01.mdx:57,122,211,229; topic-02.mdx:55,159; topic-03.mdx:41,145.',
    ],
  },
  {
    id: 'sources',
    status: 'pass',
    evidence: [
      'subandiyah2025 at topic-01.mdx:233-246 VERIFIED against sources/texts/subandiyah2025.md: DI in Indonesian language lessons at three junior high schools, gains in learning behaviour and achievement, no attendance effect; the prose scope cautions match.',
      'serman2026 at topic-02.mdx:88-93 VERIFIED against sources/texts/serman2026.md: STAD in an inclusive Grade 6 classroom, 26 pupils including six slow learners, fraction-addition mastery rising, peer tutoring the weakest observed behaviour; the prose reflects that caution.',
      'cast2024 at topic-01.mdx:106-120 VERIFIED against sources/texts/cast2024.md: version 3.0 names multiple means of engagement, representation, and action and expression; the per-principle glosses are the author\'s paraphrase.',
      'vernon2020 at topic-02.mdx:75-78 and florian2014 at topic-01.mdx:82-86 remain declared under specs/content/efmp-305/sources/unit-03.md:64-74 per D-2026-0001; the declaration states title-and-bibliographic support only, and the prose does not state more than it. See source-verification.md.',
      'ADVISORY: the declaration does not record the retrieval attempts or their date per key, and sources/texts/serman2026.md:39-41 describes the unit\'s author form as it was before repair 9fc813113. See findings.',
    ],
  },
  {
    id: 'coverage',
    status: 'pass',
    evidence: [
      'specs/content/efmp-305/coverage/unit-03.md:11-21 maps U3-1..U3-5; the content-spec Topic list (content-spec.md:405-409) partitions the same IDs across the three topic files with none assigned twice and none unmapped.',
      'Reading minutes: index 5 + topic-01 50 + topic-02 50 + topic-03 45 = 150 across the required files, 176 including the assessment (18) and teacher notes (8), inside the approved 150-180 band (check:depth-gate exit 0, logs/check:depth-gate.log).',
      'Assessment spread verified against the approved 10/10/5 blueprint: MCQ 1-10, RRQ 1-10, ERQ 1-5, every item Bloom-tagged (check:bloom-bands exit 0).',
      'specs/content/efmp-305/concepts/unit-03.md maps 18 concepts to item IDs with no orphan or cycle (check:concept-graph exit 0).',
      'ADVISORY: content-spec.md:422 maps florian2014 to U3-1 and U3-3, while coverage/unit-03.md:19 and sources/unit-03.md:34 map it to U3-1 and U3-4. See findings.',
    ],
  },
  {
    id: 'assessment',
    status: 'pass',
    evidence: [
      'All 10 MCQs solved independently before the supplied key was read; the derived key matches on every letter (1 B, 2 C, 3 A, 4 B, 5 C, 6 B, 7 C, 8 C, 9 B, 10 B) - assessment-solutions.md.',
      'RRQ 1-10 model answers and mark schemes match my independent answers; every scheme sums to its stated marks (4,4,4,4,6,5,5,5,5,5) and no item carries a conflicting key.',
      'ERQ 1-5 rubrics each sum to 10 marks across four bands (9-10/7-8/4-6/1-3), each carries an Analyze-or-higher criterion, and none awards marks for an unstated word count (unit-assessment.mdx:288-376).',
      'The answer key is bounded under the final ## Answers and marking guidance section; check:no-answer-keys exit 0.',
      'ADVISORY: unit-assessment.mdx:33-34 repeats the Topic 3.2 vignette sum "four boys did the work of twenty-nine", which does not reconcile with the vignette. See findings.',
    ],
  },
  {
    id: 'accessibility',
    status: 'pass',
    evidence: [
      'render-review on the production build at https://textbook.com.pk (deployed SHA 029228026eff3f492d4f12032ec6a2fa2aa0dc6b; git diff over the unit English directory and figure folder exits 0): desktop 1280x900 shows no heading-level skip, no missing alt, no broken image and no document overflow on all 6 pages; narrow 360x780 shows document overflow 0 and the wide tables and figures report themselves as their own scroll containers with tabindex and an aria-label; A4 print 794 shows clippedElems=0 on all 6 pages (renders-20261213T094409Z/render-inspect.log, render-inspect.json).',
      'render-inspect exited 0 with 0 defects; 12 PNGs recorded (desktop and narrow360 for index, topic-01, topic-02, topic-03, unit-assessment, unit-teacher-notes).',
      'measure-figure-text exits 0 on all 24 unit SVGs in both the default and --ci-fonts modes (logs/measure-figure-text.log, logs/measure-figure-text-ci-fonts.log).',
      'All six English schematic SVGs carry role="img", aria-labelledby, <title> and <desc>; the wordmark is aria-hidden.',
      'ADVISORY: bare-URL link text on the three topic Further reading lists (render-inspect reports bareUrlLinks 3/3/2); a screen-reader host text, course convention elsewhere.',
    ],
  },
  {
    id: 'readability',
    status: 'pass',
    evidence: [
      'All six English files read in full. The register holds for a fresh HSC/intermediate graduate: short single-idea paragraphs, a Hyderabad/Larkana/Sindh classroom vignette before each abstraction, and technical terms defined at first use (differentiated instruction topic-01.mdx:59, content/process/product :129/:158/:186, accommodation and modification :216-221, positive interdependence and individual accountability topic-02.mdx:59-60).',
      'check:no-em-dash exit 0 (logs/check:no-em-dash.log); validate:content exit 0 (logs/validate:content.log).',
      'Worked comparisons are shown in figures rather than asserted: the differentiation decision path (fig-U3-1), the four-profile differentiation table (fig-U3-2), the cooperative-learning map (fig-U3-3), the accommodation table (fig-U3-4), the six-decision cycle (fig-U3-5) and the completed plan (fig-U3-6).',
      'ADVISORY: three numeric inconsistencies (50 vs 51 class size; 25/3 vs 20/5 planning cost; the 4-of-29 vignette sum). See findings.',
    ],
  },
  {
    id: 'pedagogy',
    status: 'pass',
    evidence: [
      'The nine-part learning cycle is intact and ordered in all three topic files (check:depth-gate exit 0); each carries a classroom situation, a named activity with grouping, time and materials, retrieval items, a summary, self-checks, a practicum task, a summative task with a rubric and a further-reading list.',
      'All five approved misconceptions (content-spec.md:418-420) are named and corrected: a separate lesson for every child (topic-01.mdx:93-95), easier work (topic-01.mdx:96-97), extra work at the point of teaching (:98-100), needs resources we do not have (:101-102), group work equals cooperative learning (topic-02.mdx:46-51), accommodations are unfair (topic-02.mdx:181-189), flexible assessment is easier assessment (topic-02.mdx:247-254), and UDL is only about technology (topic-01.mdx:118-120).',
      'Activities are feasible in the stated Pakistani/Sindh context (pairs or benches, 20-60 minutes, no specialised materials), and the practicum tasks are realistic for a trainee with no authority. Progression runs classroom situation to explanation, activity, retrieval, reflection and assessment; the vignettes return in the summative tasks and the unit bank.',
    ],
  },
];

const findings = [
  {
    severity: 'blocking',
    resolved: true,
    message: 'Carry-forward prior finding (repository-wide gate exit codes): RESOLVED. check:depth-gate and check:figures now exit 0 on the reviewed commit, and the full 14-gate npm run check:content passes (logs/check:depth-gate.log, logs/check:figures.log, logs/check-content.log). The EFMP-305 Unit 6 depth overrun and the EFMP-304 alt-text mismatch reported in 20261122T175629Z-g3-desk-ced68686.json no longer reproduce.',
  },
  {
    severity: 'uncertain',
    resolved: true,
    message: 'Carry-forward prior finding (unverifiable source full text): RESOLVED AS REPORTED. sources/unit-03.md:42-62 now binds retrieved excerpts for subandiyah2025, serman2026 and cast2024 (retrieved 2026-11-03), and each excerpt supports the prose as worded. vernon2020 and florian2014 remain declared under ## Unverifiable sources (:64-74) per D-2026-0001; the prose stays inside the declaration, so under the G3 rubric the residual is not a failure. The reported condition (no full text retrieved, no excerpts bound) no longer holds. Residual declaration-detail and stale-note items are recorded as advisories below.',
  },
  {
    severity: 'advisory',
    resolved: true,
    message: 'Carry-forward prior finding (terminology banking proposal): RESOLVED. The nine EFMP-305 pairs are banked in specs/content/terminology.csv:133-141 with the TEX-80 note, and concepts/unit-03.md:24-37 reaffirms that G4 translators must use the banked labels and the four unit-level phrases. Four unit-level phrases remain unbanked by owner decision (D-2026-0067 precedent), which the note states.',
  },
  {
    severity: 'advisory',
    resolved: false,
    message: 'Numeric consistency, three sites. (a) Class size: topic-03.mdx:147,149 and unit-assessment.mdx:45,175 say fifty-one / all 51, while fig-U3-6.svg (title "Grade 6 photosynthesis: fifty pupils", caption "Objective for all 50"), its alt text at topic-03.mdx:37 and its manifest row at figures/unit-03.md:15 say fifty / all 50; index.mdx:76 also says fifty. (b) Planning cost: topic-01.mdx:255-259 says about 25 minutes first time and about 3 minutes next year, while topic-03.mdx:175-176 and unit-assessment.mdx:47-48,197-199 say 20 minutes first time and about 5 minutes thereafter. (c) Vignette arithmetic: topic-02.mdx:22,27,36 describes 58 pupils in groups of six and five observed benches (30 boys) but concludes "Four boys did the work of twenty-nine", repeated at unit-assessment.mdx:33-34; 4 + 29 does not reconcile with either 30 or 58. REPAIR: pick one class size, one costing pair and one worker/rest split, and align the prose, the figure, the manifest and the assessment summary.',
  },
  {
    severity: 'advisory',
    resolved: false,
    message: 'Spec metadata drift: specs/content/efmp-305/content-spec.md:422 maps florian2014 to U3-1 and U3-3, while coverage/unit-03.md:19 and sources/unit-03.md:34 map it to U3-1 and U3-4. The taught content is unaffected; the approved spec line and the derived governance tables disagree. REPAIR: correct the Mapped readings line (or the coverage row) so the three agree.',
  },
  {
    severity: 'advisory',
    resolved: false,
    message: 'Stale excerpt note: sources/texts/serman2026.md:39-41 says the unit\'s reference list prints "Serman, & Ningrum." without initials, but topic-02.mdx:88 and :415 now print "Serman, S., & Ningrum, E. S. C." after repair 9fc813113. The note describes a state that no longer holds. REPAIR: update the citation note.',
  },
  {
    severity: 'advisory',
    resolved: false,
    message: 'Bare-URL link text in the Further reading lists of topic-01.mdx:410-425, topic-02.mdx:408-422 and topic-03.mdx:356-366 (render-inspect reports bareUrlLinks 3/3/2). Screen-reader users hear the URL as the link name. Course convention elsewhere; descriptive link text would be better.',
  },
];

const report = {
  schema_version: 1,
  course_code: 'EFMP-305',
  unit_no: 3,
  stage: 'G3',
  disposition: 'pass',
  reviewer_id: 'agent:claude-crew',
  author_run_id: 'commit:e7597d2975d1a93d72589bb91fa38394eb85b4af',
  reviewer_run_id: 'crew-efmp-305-u03-review_en-r1',
  model: 'Claude Code (model identity LongCat-2.5; exact deployment version unavailable)',
  started_at: '2026-12-13T09:35:00Z',
  completed_at: new Date().toISOString(),
  skill_digest: manifest.skill_digest,
  input_manifest: manifest.input_manifest,
  rulings: {
    'D-2026-0001': 'bfd5624024eb20bb942f84aa16e29fdb18bb0afd93455f00a066a8c3878f379d',
    'D-2026-0053': '0184a477ffbebc5d943a38129d2db9c59f656e468abc89b608aff1d2e93c108c',
  },
  criteria,
  findings,
  commands,
  evidence_manifest,
  reviewed_commit: '245ed1349b4010c06f2fabf575be43a924e50537',
  limitations: [
    'No dispatcher-prepared frozen handoff or runtime identities were supplied; the reviewer prepared its own clean-tree manifest with scripts/review-evidence.mjs prepare EFMP-305 3 G3 (107 bound inputs) and verified it against a fresh inputManifest() computation. The preparer and reviewer are the same session, which is the crew job\'s normal shape; independence rests on the reviewer not having authored or translated the reviewed bytes.',
    'Author identity is recorded as the authoring commit e7597d297 (PHR 0137-efmp305-unit3-and-stale-worktree, model claude-opus-5); repair 9fc813113 (agy) and figure placement 2ae068146 / 2c71b262f also touched the unit. The exact author model build is not exposed beyond the PHR.',
    'Rendered input is the production build at https://textbook.com.pk (deployed SHA 029228026eff3f492d4f12032ec6a2fa2aa0dc6b); the unit English directory and figure folder are identical between that SHA and HEAD (git diff exits 0).',
    'render-inspect exited 0 with 0 defects on this run; the raw render-inspect.json and log are cited as render-review.',
    'Urdu mirror and .ur.svg variants are G5 scope and were not evaluated against the G3 English rubric.',
    'No new external retrieval was attempted; source checks are against the bound excerpts in the bundle, and claims not in a bound passage are recorded as advisory rather than refuted.',
    'Advisory only: this report does not certify the unit, sign anything, append a tracker row, change translation_status, alter the registry, merge, or publish.',
  ],
};

const out = join(root, 'specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1.json');
writeFileSync(out, JSON.stringify(report, null, 2) + '\n');
console.log(`wrote ${out}`);
console.log(`evidence files: ${evidenceFiles.length}; inputs: ${Object.keys(manifest.input_manifest).length}`);
