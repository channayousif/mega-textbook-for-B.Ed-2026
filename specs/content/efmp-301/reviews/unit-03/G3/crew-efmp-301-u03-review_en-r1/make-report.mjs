import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const root = process.cwd();
const dir = 'specs/content/efmp-301/reviews/unit-03/G3/crew-efmp-301-u03-review_en-r1';
const manifest = JSON.parse(readFileSync(`${dir}/manifest.json`, 'utf8'));
const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');

// Every saved evidence file under the unit review directory, hashed as saved.
const evidenceFiles = [];
const walk = (rel) => {
  for (const e of readdirSync(join(root, rel), { withFileTypes: true })) {
    const p = `${rel}/${e.name}`;
    if (e.isDirectory()) walk(p);
    else evidenceFiles.push(p);
  }
};
walk(dir);
evidenceFiles.sort();
const evidence_manifest = Object.fromEntries(evidenceFiles.map((p) => [p, sha(join(root, p))]));

const commands = [
  { name: 'validate:content', exit_code: 0, log_path: `${dir}/logs/validate_content.log` },
  { name: 'check:depth-gate', exit_code: 0, log_path: `${dir}/logs/check_depth-gate.log` },
  { name: 'check:figures', exit_code: 0, log_path: `${dir}/logs/check_figures.log` },
  { name: 'check:no-em-dash', exit_code: 0, log_path: `${dir}/logs/check_no-em-dash.log` },
  { name: 'check:no-answer-keys', exit_code: 0, log_path: `${dir}/logs/check_no-answer-keys.log` },
  { name: 'check:docs-sync', exit_code: 0, log_path: `${dir}/logs/check_docs-sync.log` },
  { name: 'render-review', exit_code: 0, log_path: `${dir}/logs/render-verify.txt` },
  { name: 'render-inspect', exit_code: 1, log_path: `${dir}/render/render-inspect.log` },
  { name: 'measure-figure-text', exit_code: 0, log_path: `${dir}/logs/measure-figure-text.txt` },
  { name: 'measure-figure-text --ci-fonts', exit_code: 0, log_path: `${dir}/logs/measure-figure-text-ci-fonts.txt` },
  { name: 'check:concept-graph', exit_code: 0, log_path: `${dir}/logs/check_concept-graph.log` },
  { name: 'check:bloom-bands', exit_code: 0, log_path: `${dir}/logs/check_bloom-bands.log` },
  { name: 'check:svg-style', exit_code: 0, log_path: `${dir}/logs/check_svg-style.log` },
  { name: 'check:content', exit_code: 0, log_path: `${dir}/logs/check-content.log` },
];

const criteria = [
  {
    id: 'authority',
    status: 'pass',
    evidence: [
      'Scheme-and-Course-guides/extracted-text/1st 2026.txt:1078-1098 allots Week 5 (behaviorist theories: Ivan Pavlov, B. F. Skinner), Week 6 (cognitive theories: Jean Piaget, Jerome Bruner; social learning theory: Albert Bandura) and Week 7 (constructivist approaches; application activities & review) to EFMP-301 Chapter 3; the CLOs at :1036-1042 (CLO 1 theories of learning, CLO 3 apply psychological principles) match the content-spec SLO traces at specs/content/efmp-301/content-spec.md:422-425.',
      'specs/content/efmp-301/content-spec.md frontmatter status: approved; D-2026-0044 records G0/G1 intake. The Unit 3 sub-topic checklist (content-spec.md:445-458) decomposes the guide leaves into U3-1..U3-12.',
      'specs/content/efmp-301/coverage/unit-03.md:7-23 maps every sub-topic to a real heading that exists and teaches it: topic-01.mdx:47,61,93,109; topic-02.mdx:46,60,95; topic-03.mdx:44,92; topic-04.mdx:42,65,90.',
    ],
  },
  {
    id: 'sources',
    status: 'pass',
    evidence: [
      'topic-01.mdx:49-54 behaviourism definition VERIFIED at sources/texts/seifert2009.md:85-86; Pavlov at :325-335; extinction at :337-343; Skinner/operant at :88-96,345-350; the four consequence types at sources/texts/spielman2020.md:105-123 (Table 6.2).',
      'topic-02.mdx:48-53 cognitive view VERIFIED at seifert2009.md:79-83; schemas/assimilation/accommodation at :352-363; Bruner enactive-iconic-symbolic at sources/texts/antonides2022.md:18-30; the "any subject" hypothesis at seifert2009.md:111-113,370-373.',
      'topic-03.mdx:46-53,71-78,96-100 VERIFIED at seifert2009.md:119-130; the four modeling steps, Bobo-doll account and prosocial/antisocial conclusion at spielman2020.md:127-149.',
      'topic-04.mdx:44-56,77-88 VERIFIED at seifert2009.md:98-103,105-111,352-354,365-369.',
      'sources/unit-03.md:16-23 registers seifert2009, spielman2020 and antonides2022 with URL/DOI, support and kind; Vosniadou (2001) is categorised as further-reading background only (:30-36), resolving the prior round\'s unsupported coverage bindings. No source is declared under ## Unverifiable sources and none is needed.',
      'ADVISORY: the preamble (sources/unit-03.md:7-12) still says the prose rests on the IAE/UNESCO-IBE booklet and asserts a seifert-hk Chapter 2 equivalence; the spiral curriculum (topic-02.mdx:118-122) and the ZPD definition (topic-04.mdx:69-75) have no inline citation or bound passage. See source-verification.md.',
    ],
  },
  {
    id: 'coverage',
    status: 'pass',
    evidence: [
      'specs/content/efmp-301/coverage/unit-03.md:7-23 maps U3-1..U3-12; the content-spec Topic list (content-spec.md:465-470) partitions the same IDs across the four topic files with none assigned twice and none unmapped.',
      'Reading minutes: index 4 + topic-01 20 + topic-02 19 + topic-03 17 + topic-04 19 + assessment 26 + notes 8 = 113, inside the approved 100-125 band (check:depth-gate exit 0, logs/check_depth-gate.log).',
      'Assessment spread verified against the approved blueprint: MCQ 3/3/2/2 (3.1: Q1,Q3,Q4; 3.2: Q5,Q6,Q7; 3.3: Q2,Q8; 3.4: Q9,Q10); RRQ 3/2/3/2 (3.1: R1,R2,R4; 3.2: R5,R6; 3.3: R3,R7,R8; 3.4: R9,R10); ERQ 1/1/1/2 with ERQ 5 integrative.',
      'specs/content/efmp-301/concepts/unit-03.md maps 12 concepts to item IDs with no orphan or cycle; check:concept-graph exit 0.',
    ],
  },
  {
    id: 'assessment',
    status: 'fail',
    evidence: [
      'All 10 MCQs solved independently before the supplied key was read; the derived key matches on every letter (1 b, 2 d, 3 b, 4 b, 5 b, 6 c, 7 b, 8 c, 9 a, 10 b) - assessment-solutions.md.',
      'RRQ 1-9 model answers and point-by-point schemes match my independent answers; the five ERQ rubrics sum to 20 marks each (5+7+4+4, 6+6+4+4, 6+6+4+4, 5+7+4+4, 6+6+4+4) and each carries an Analyze-or-higher criterion; no conflicting keys; check:no-answer-keys exit 0.',
      'FAIL: unit-assessment.mdx:226-228 closes the RRQ 10 model answer with "copying and failed attempts are not stated facts in Amjad\'s description", but topic-04.mdx:132 states "His written answers, when he produces any, are copied from a neighbour" (mirrored at i18n/ur/.../topic-04.mdx:78). The clause is a factual misstatement about the unit\'s own vignette in the marking guidance for the capstone integrative item, and a marker could refuse credit for the one described detail the case supplies. Introduced by repair commit c50d9c1b7.',
    ],
  },
  {
    id: 'accessibility',
    status: 'pass',
    evidence: [
      'render-review on the production build at https://textbook.com.pk (deployed SHA e67f75df8fcf227d8ba9eb164d724a2d711bc28c; git diff over the unit English directory and figure folder exits 0): desktop 1280x900 shows no heading-level skip, no missing alt and no document overflow on all 7 pages; narrow 360x780 shows document overflow 0 and no unreachable table; A4 print 794 shows clippedElems=0 on all 7 pages (render/render-inspect.log, render/render-inspect.json).',
      'render-inspect exited 1 on one defect, "topic-01: visible image did not load: fig-U3-3.svg". A scroll follow-up (logs/render-verify.txt) loads every visible image (fig-U3-3 natural 195x150 in an 860x662 box; all pages visibleUnloaded=0), and all 40 assets fetched from production are byte-identical to the repository (logs/asset-identity.txt), so this is the tool\'s lazy-load timing false positive, not a content defect.',
      'measure-figure-text exits 0 on all 36 bound SVGs in both the default and --ci-fonts modes (logs/measure-figure-text.txt, logs/measure-figure-text-ci-fonts.txt); render-inspect section D reports clean glyph geometry and a clear wordmark for every schematic.',
      'All 36 SVGs carry role="img", <title>, <desc> and an aria-hidden wordmark (logs/svg-accessibility.txt).',
      'ADVISORY: bare-URL link text on the four topic Further reading lists (render-inspect reports bareUrlLinks 2/2/1/2); a screen-reader host text, course convention elsewhere.',
    ],
  },
  {
    id: 'readability',
    status: 'pass',
    evidence: [
      'All seven English files read in full. The register holds for a fresh HSC/intermediate graduate: short single-idea paragraphs, a Tando Allahyar/Sukkur/Sindh classroom vignette before each abstraction, and technical terms defined at first use (behaviourism topic-01.mdx:49, classical conditioning :63, operant conditioning :95, schema topic-02.mdx:62, enactive/iconic/symbolic :99, vicarious reinforcement topic-03.mdx:71, zone of proximal development topic-04.mdx:69, scaffolding :77).',
      'check:no-em-dash exit 0 (logs/check_no-em-dash.log); validate:content exit 0 (logs/validate_content.log).',
      'Worked comparisons are shown in figures rather than asserted: the conditioning chain (fig-U3-1), the consequence quadrants (fig-U3-2), classroom consequences (fig-U3-3), the behaviourist/cognitive contrast (fig-U3-5), the four theory families (fig-U3-9).',
    ],
  },
  {
    id: 'pedagogy',
    status: 'pass',
    evidence: [
      'The nine-part learning cycle is intact and ordered in all four topic files (check:depth-gate exit 0); each carries a classroom situation, a named activity with grouping, time and materials, five retrieval items, a summary, four self-checks, a practicum task, a summative task with a rubric and a further-reading list.',
      'Five of the six approved misconceptions (content-spec.md:479-482) are named and corrected: "negative reinforcement is punishment" (topic-01.mdx:125-128), "Piaget\'s stages mean a pupil cannot be taught a concept early" (topic-02.mdx:89-93), "observing violence on a screen teaches nothing" (topic-03.mdx:80-90), "constructivism means the teacher stops teaching" (topic-04.mdx:58-63), "one theory is right" (topic-04.mdx:92-94).',
      'ADVISORY: the approved misconception "reinforcement is bribes and should be avoided" (content-spec.md:479-482) is not named or corrected in any topic or in the teacher notes.',
      'Activities are feasible in the stated Pakistani/Sindhi context (pairs or small groups, 20-25 minutes, no specialised materials), and the practicum tasks are realistic for a trainee with no authority. Progression runs classroom situation to explanation, activity, retrieval, reflection and assessment; the vignettes return in the summative tasks and the unit bank.',
    ],
  },
];

const findings = [
  {
    severity: 'blocking',
    resolved: false,
    message: 'RRQ 10 marking guidance contradicts the vignette (docs/semester-1/efmp-301/unit-03/unit-assessment.mdx:226-228). The model answer closes: "copying and failed attempts are not stated facts in Amjad\'s description." topic-04.mdx:132 states the opposite: "His written answers, when he produces any, are copied from a neighbour." A marker following the clause could refuse credit for the one described detail the case supplies. REPAIR: reword to "reward for copying" or "copying as a maintained behaviour"; mirror in Urdu (i18n/ur/.../unit-assessment.mdx:150). Introduced by repair commit c50d9c1b7; the prior round\'s blocking finding on this item is otherwise resolved.',
  },
  {
    severity: 'advisory',
    resolved: false,
    message: 'Sources-list metadata (specs/content/efmp-301/sources/unit-03.md:7-12). The preamble says the teaching prose "rests on ... the already-verified IAE/UNESCO-IBE booklet", while :30-36 says that title is further-reading background only and no prose cites it; :11-12 also asserts that seifert-hk\'s Chapter 2 "is the same text as seifert2009\'s", which the bound development-only seifert-hk excerpt does not establish. REPAIR: correct the preamble or bind the passages.',
  },
  {
    severity: 'advisory',
    resolved: false,
    message: 'Thin source support for two standard claims: the spiral curriculum (topic-02.mdx:118-122) carries no inline citation and no bound passage mentions a spiral, and the zone of proximal development definition (topic-04.mdx:69-75) carries no inline citation while the bound excerpt has only the Vygotsky exhibit formula (seifert2009.md:114-115) and a thin mention at :214-215. The claims are accurate; the bindings are thin. REPAIR: cite or bind a passage for each.',
  },
  {
    severity: 'advisory',
    resolved: false,
    message: 'Approved misconception not covered: content-spec.md:479-482 lists "reinforcement is bribes and should be avoided", but no topic file or the teacher notes names or corrects it. REPAIR: add a sentence in topic-01 (the reinforcement section) or a teacher-note misconception.',
  },
  {
    severity: 'advisory',
    resolved: false,
    message: 'Bare-URL link text in the Further reading lists of all four topic files (render-inspect reports bareUrlLinks 2/2/1/2; topic-01.mdx:225-228, topic-02.mdx:206-209, topic-03.mdx:179-181, topic-04.mdx:194-197). Screen-reader users hear the URL as the link name. Course convention elsewhere; a descriptive link text would be better.',
  },
  {
    severity: 'blocking',
    resolved: true,
    message: 'Carry-forward prior finding 5 (unsupported Vosniadou coverage bindings for U3-5/U3-6/U3-10): RESOLVED. coverage/unit-03.md:7-23 contains no Vosniadou row; sources/unit-03.md:30-36 categorises Vosniadou (2001) as further-reading background only and states that U3-5/U3-6/U3-10 rely on the bound seifert2009 Chapter 2 passages. The residual preamble wording is recorded separately as advisory.',
  },
  {
    severity: 'blocking',
    resolved: true,
    message: 'Carry-forward prior finding 9 (RRQ 10 model answer): RESOLVED IN SUBSTANCE. unit-assessment.mdx:216-228 now uses conditional hypotheses ("if avoiding writing brings relief or attention..."), explicit evidence checks and credit for defensible alternatives, and states that oral competence alone does not prove performance with help. The closing clause is a new inaccuracy, recorded separately as the blocking finding above.',
  },
  {
    severity: 'blocking',
    resolved: true,
    message: 'Carry-forward prior finding (ERQ rubrics award four marks for writing within an unstated word count): RESOLVED. All five ERQ rubrics (unit-assessment.mdx:234-278) now read "Plain, accurate, organised writing" with no length condition, and no ERQ prompt states a count.',
  },
  {
    severity: 'blocking',
    resolved: true,
    message: 'Carry-forward prior finding (observational learning collapsed into performance; corridor silence treated as necessarily involuntary): RESOLVED. topic-03.mdx:134-142 and the fig-U3-6 note distinguish attention/retention (learning) from reproduction/motivation (performance), and topic-01.mdx:73-79 presents conditioned fear and consequence-maintained silence as competing hypotheses with an evidence check.',
  },
  {
    severity: 'uncertain',
    resolved: true,
    message: 'Carry-forward prior finding (rendered desktop/narrow/print evidence and glyph geometry unavailable): RESOLVED. render-inspect ran against the production build at 1280x900, 360x780 and A4 print 794 (render/render-inspect.log); the single defect was the lazy-load false positive cleared by logs/render-verify.txt; measure-figure-text exits 0 on all 36 SVGs in both font modes.',
  },
  {
    severity: 'uncertain',
    resolved: true,
    message: 'Carry-forward prior finding (author-run identity, parent frozen handoff and exact model build not supplied): RESOLVED as far as this session can. The authoring commit 5807ffe0d and its PHR (022-author-efmp-301/0049, model LongCat-2.0) are identified; the reviewer is a fresh session that did not author the bytes; the exact author model build is not exposed beyond the PHR. The reviewer prepared its own clean-tree manifest (116 inputs).',
  },
  {
    severity: 'advisory',
    resolved: true,
    message: 'Carry-forward prior finding (coverage reinforcement mislabels Bandura under Pavlov U3-2 and Bruner under ZPD U3-11; index introduction mislocates the refusal case): RESOLVED. coverage/unit-03.md:29-37 maps U3-4 to the Bandura sections and U3-6 to constructivism and Bruner; index.mdx:68-70 opens Topic 3.1 with footsteps and a star chart and places Amjad in Topic 3.4.',
  },
];

const report = {
  schema_version: 1,
  course_code: 'EFMP-301',
  unit_no: 3,
  stage: 'G3',
  disposition: 'escalate',
  reviewer_id: 'agent:claude-crew',
  author_run_id: 'commit:5807ffe0d6da5f111e63a9f6afff95876171bca4',
  reviewer_run_id: 'crew-efmp-301-u03-review_en-r1',
  model: 'Claude Code (model identity LongCat-2.5; exact deployment version unavailable)',
  started_at: '2026-12-13T07:05:00Z',
  completed_at: new Date().toISOString(),
  skill_digest: manifest.skill_digest,
  input_manifest: manifest.input_manifest,
  criteria,
  findings,
  commands,
  evidence_manifest,
  reviewed_commit: 'f0b5147c88ea4bd4340735fbcab402ae4830e4c0',
  limitations: [
    'No dispatcher-prepared frozen handoff or runtime identities were supplied; the reviewer prepared its own clean-tree manifest with scripts/review-evidence.mjs prepare EFMP-301 3 G3 (116 bound inputs) and verified it against a fresh inputManifest() computation. The preparer and reviewer are the same session, which is the crew job\'s normal shape; independence rests on the reviewer not having authored or translated the reviewed bytes.',
    'Author identity is recorded as the authoring commit 5807ffe0d (PHR 022-author-efmp-301/0049, model LongCat-2.0); repair commits c50d9c1b7 and 9cbc5362b also touched the unit. The exact author model build is not exposed beyond the PHR.',
    'Rendered input is the production build at https://textbook.com.pk (deployed SHA e67f75df8fcf227d8ba9eb164d724a2d711bc28c); the unit English directory and figure folder are identical between that SHA and HEAD, and all 40 image assets fetched from production are byte-identical to the repository.',
    'render-inspect exited 1 on one defect, the documented lazy-load timing false positive (fig-U3-3.svg below the fold); a scroll follow-up loaded every visible image and is recorded as render-review with exit 0, while the raw render-inspect run is recorded separately with exit 1.',
    'Urdu mirror and .ur.svg variants are G5 scope and were not evaluated against the G3 English rubric; one UR sentence is quoted only where it mirrors an English finding.',
    'No new external retrieval was attempted; source checks are against the bound excerpts in the bundle, and claims not in a bound passage are recorded as advisory rather than refuted.',
    'Advisory only: this report does not certify the unit, sign anything, append a tracker row, change translation_status, alter the registry, merge, or publish.',
  ],
};

const out = join(root, 'specs/content/efmp-301/reviews/unit-03/G3/crew-efmp-301-u03-review_en-r1.json');
writeFileSync(out, JSON.stringify(report, null, 2) + '\n');
console.log(`wrote ${out}`);
console.log(`evidence files: ${evidenceFiles.length}; inputs: ${Object.keys(manifest.input_manifest).length}`);
