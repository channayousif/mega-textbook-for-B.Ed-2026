import test from 'node:test';
import assert from 'node:assert/strict';
import { normalise, feedbackHead, boardSignals, logSignals, cronSignals, phrSignals, reviewSignals, findingClause, foldSignals, newlyHot, distillDigest, effect, parseRegistry, historyEntry } from '../../scripts/crew/intel.mjs';

const MISSING = 'npm run check:content has 1 finding(s) that main does not have:\n✗ static/content-status.json is missing. Run: npm run build:content-status';

test('normalise masks particulars so repeats share a signature', () => {
  assert.equal(normalise('EFMP-305 Unit 3 failed after 2 tries at docs/semester-2/efmp-305/unit-03/topic-01.mdx'),
    normalise('GICT-300 Unit 4 failed after 3 tries at docs/semester-2/gict-300/unit-04/topic-02.mdx'));
  assert.match(normalise('see `npm run x` at https://example.org/a and commit 3859f166'), /<code>.*<url>.*<sha>/);
});

test('feedbackHead finds the line that names the problem', () => {
  assert.equal(feedbackHead(MISSING), '✗ static/content-status.json is missing. Run: npm run build:content-status');
  assert.equal(feedbackHead('the worker exited without committing any change'), 'the worker exited without committing any change');
});

test('the 25 content-status failures of 2026-10-19 collapse into one hot cluster', () => {
  const jobs = Array.from({ length: 25 }, (_, i) => ({ id: `u${i}-repair_en-conflict1`, feedback: MISSING,
    history: [`2026-10-19T13:${String(i).padStart(2, '0')}:00.000Z attempt 1 failed; retrying with feedback`] }));
  const clusters = foldSignals({}, boardSignals(jobs, '2026-10-19T00:00:00.000Z'), '2026-10-19-12');
  const keys = Object.keys(clusters);
  assert.equal(keys.length, 1);
  const c = clusters[keys[0]];
  assert.equal(c.count, 25);
  assert.equal(c.evidence.length, 5);
  assert.deepEqual(newlyHot(clusters, '2026-10-19-12').map((x) => x.sig), [c.sig]);
  // Only events after the cursor count.
  assert.equal(boardSignals(jobs, '2026-10-19T23:00:00.000Z').length, 0);
});

test('handoff notes, log errors, cron errors, PHR lessons and review findings become signals', () => {
  const jobs = [{ id: 'a', history: [], handoffAt: '2026-10-19T10:00:00Z', handoff: ['fresh checkouts need `npm run build:content-status` before gates'] }];
  assert.equal(boardSignals(jobs, '2026-10-19T00:00:00Z')[0].kind, 'handoff');
  const esc = String.fromCharCode(27);
  const log = `ok\n${esc}[91mError: ${esc}[0mThe user rejected permission to use this specific tool call.\nError: The user rejected permission to use this specific tool call.\n    at foo (x.js:1)`;
  assert.equal(logSignals(log, 'log:a', 't').length, 1);
  assert.equal(cronSignals('reap: Error: git add failed\n    at sh (crew.mjs:50)\nplanned 0 job(s)', 't').length, 1);
  const phr = '- Reflection: the Write tool turned escapes into literal em dashes; caught by grep\n- Failure modes observed: none\n- Next experiment (smallest change to try): none';
  assert.deepEqual(phrSignals(phr, 'phr:x', 't').map((s) => s.kind), ['phr']);
  assert.equal(reviewSignals({ findings: [{ message: 'Bare-URL link text: Further Reading uses raw URLs', resolved: false }, { message: 'done', resolved: true }] }, 'g3:x', 't').length, 1);
});

test('reviewSignals keeps the defect clause behind a rubric or carry-forward label (2026-11-04 C5)', () => {
  const sigs = (...messages) => reviewSignals({ findings: messages.map((message) => ({ message })) }, 'g3:x', 't').map((s) => s.text);
  assert.deepEqual(sigs(
    'F02 sources: Topic 3 cites a 2012 constitution PDF that the 27th Amendment superseded. Replace it.',
    'Previous finding 1: Partially repaired. The MCQ key still names option B.',
  ), ['Topic 3 cites a 2012 constitution PDF that the 27th Amendment superseded', 'Partially repaired']);
  assert.deepEqual(sigs(
    'R3, blocking, accuracy: The timeline places 1973 before 1962. Fix it.',
    'Prior finding 2 remains: Further Reading uses raw URLs. See topic 4.',
    'P4 carried: Urdu headings break the line. Raise line-height.',
    'A-7 uncertain sources: The quotation has no page number. Add it.',
  ), ['The timeline places 1973 before 1962', 'Further Reading uses raw URLs', 'Urdu headings break the line', 'The quotation has no page number']);
  // An unlabelled message and a message that is only a label keep the old behaviour.
  assert.equal(findingClause('Bare-URL link text: Further Reading uses raw URLs'), 'Bare-URL link text');
  assert.equal(findingClause('F02 sources: '), 'F02 sources');
  assert.equal(findingClause('Previous finding 1:'), 'Previous finding 1:');
  assert.deepEqual(sigs('Bare-URL link text: Further Reading uses raw URLs'), ['Bare-URL link text']);
});

test('reviewSignals strips unnumbered rubric areas and status carry-forwards, in any case (2026-11-10 C2)', () => {
  const sigs = (...messages) => reviewSignals({ findings: messages.map((message) => ({ message })) }, 'g3:x', 't').map((s) => s.text);
  assert.deepEqual(sigs(
    'Assessment: The MCQ key names option B for every item. Rebalance it.',
    'Prior finding 2 partly unresolved: Topic 3 still cites the 2012 PDF. Replace it.',
    'Carry-forward prior finding 1: Further Reading uses raw URLs. See topic 4.',
  ), ['The MCQ key names option B for every item', 'Topic 3 still cites the 2012 PDF', 'Further Reading uses raw URLs']);
  assert.deepEqual(sigs(
    'Prior finding 4 unresolved: The quotation has no page number. Add it.',
    'sources/citations: Two sources are undated. Date them.',
    'PEDAGOGY: The activity has no success criteria. Add them.',
    'f02 sources: Topic 3 cites a superseded PDF. Replace it.',
  ), ['The quotation has no page number', 'Two sources are undated', 'The activity has no success criteria', 'Topic 3 cites a superseded PDF']);
  // A message that is only a label keeps the old behaviour; only one leading label is stripped.
  assert.equal(findingClause('Assessment: '), 'Assessment');
  assert.equal(findingClause('Carry-forward prior finding 1:'), 'Carry-forward prior finding 1:');
  assert.equal(findingClause('Assessment: Pedagogy: the bank is short'), 'Pedagogy');
});

test('reviewSignals reads a label closed by a period, a parenthetical or a file locator (2026-12-11 C5, 2026-W50 M3)', () => {
  const sigs = (...messages) => reviewSignals({ findings: messages.map((message) => ({ message })) }, 'g3:x', 't').map((s) => s.text);
  assert.deepEqual(sigs(
    'ASSESSMENT. The MCQ key names option B for every item. Rebalance it.',
    'SOURCES. The waw of the oath is taught as "and". Fix it.',
    'ASSESSMENT (production data, not MDX). The live quiz still serves the old bank. Re-import it.',
    'topic-02.mdx: yawm is described as masculine. Fix it.',
  ), ['The MCQ key names option B for every item', 'The waw of the oath is taught as "and"',
    'The live quiz still serves the old bank', 'yawm is described as masculine']);
  // A label-only message under the 8-character minimum is still dropped by `signal`.
  assert.deepEqual(reviewSignals({ findings: [{ message: 'SOURCES. ' }] }, 'g3:x', 't'), []);
  assert.deepEqual(sigs('ASSESSMENT. '), ['ASSESSMENT']);
});

test('reviewSignals strips a cycle-2 number, a category after a parenthetical and a carried report status (2026-W52 M2)', () => {
  const messages = [
    'N1 sources: topic-02 says the December 2014 plan listed NACTA, which dates from 2008. Correct it.',
    'N08 accessibility: the second SVG on each topic page has no alt text. Add it.',
    'N05 assessment/readability: RRQ 6 requires the economic concept of opportunity cost. Add it.',
    'N7 accessibility tooling: render-inspect reported two visible image defects because the figures are lazy-loaded. Check them.',
    'F04 (carried, now confirmed against the originals) sources: the Khan (2015) excerpt attributes a claim it does not make. Repair it.',
    'LATEST REPORT (b150e2a1), NOT FULLY REPAIRED: fig-U2-2 still prints "MAO College (1875)". Date it to 1877.',
  ];
  const signals = reviewSignals({ findings: messages.map((message) => ({ message })) }, 'g3:x', 't');
  assert.deepEqual(signals.map((s) => s.text), [
    'topic-02 says the December 2014 plan listed NACTA, which dates from 2008',
    'the second SVG on each topic page has no alt text',
    'RRQ 6 requires the economic concept of opportunity cost',
    'render-inspect reported two visible image defects because the figures are lazy-loaded',
    'the Khan (2015) excerpt attributes a claim it does not make',
    'fig-U2-2 still prints "MAO College (1875)"',
  ]);
  // Six unrelated defects must fold into six clusters, not one cluster per label.
  assert.equal(Object.keys(foldSignals({}, signals, 'slot')).length, 6);
  // A label-only message keeps the old fallback behaviour.
  assert.equal(findingClause('N08 accessibility: '), 'N08 accessibility');
});

test('boardSignals drops the handoff notes of intel_distill jobs but keeps their failures (2026-11-13 C2)', () => {
  const jobs = [
    { id: 'intel-2026-11-14', stage: 'intel_distill', feedback: 'the worker exited without committing any change',
      history: ['2026-11-14T03:00:00.000Z attempt 1 failed; retrying with feedback'],
      handoffAt: '2026-11-14T04:00:00Z', handoff: ['C2 harvester echo: digest handoffs come back as new signals'] },
    { id: 'u1-author', stage: 'author', history: [], handoffAt: '2026-11-14T04:00:00Z', handoff: ['parallel authors conflict on the tracker status line'] },
  ];
  assert.deepEqual(boardSignals(jobs, '2026-11-14T00:00:00Z').map((s) => [s.kind, s.source]),
    [['failure', 'job:intel-2026-11-14'], ['handoff', 'job:u1-author']]);
});

test('historyEntry keeps a string entry and blanks every non-string one (2026-W49 M2)', () => {
  const entry = '2026-12-05T03:00:00.000Z attempt 1 failed; retrying with feedback';
  assert.equal(historyEntry(entry), entry);
  assert.equal(historyEntry(''), '');
  for (const bad of [42, 0, null, undefined, new Error('boom'), { text: 'x' }, ['x'], true]) assert.equal(historyEntry(bad), '', String(bad));
});

test('boardSignals skips non-string history entries but still harvests the string ones (2026-W49 M2)', () => {
  const since = '2026-12-04T00:00:00.000Z';
  const job = { id: 'u1-author', feedback: 'the worker exited without committing any change',
    history: [42, new Error('boom'), { text: 'x' }, '2026-12-05T03:00:00.000Z attempt 1 failed; retrying with feedback'] };
  const sigs = boardSignals([job], since);
  assert.equal(sigs.length, 1);
  assert.equal(sigs[0].kind, 'failure');
  assert.equal(sigs[0].at, '2026-12-05T03:00:00.000Z');
  // A history of nothing but non-strings yields nothing and does not throw.
  assert.deepEqual(boardSignals([{ id: 'x', history: [42, new Error('boom'), { text: 'x' }] }], since), []);
});

test('foldSignals keeps the five newest distinct sources, dropping the oldest', () => {
  const s = (n) => ({ kind: 'review', sig: 'same defect clause', text: 'x', source: `g3:${n}`, at: `2026-11-0${n}T00:00:00Z` });
  const clusters = foldSignals({}, [1, 2, 3, 4, 5, 6, 7].map(s), 'slot');
  const c = Object.values(clusters)[0];
  assert.equal(c.count, 7);
  assert.deepEqual(c.evidence, ['g3:3', 'g3:4', 'g3:5', 'g3:6', 'g3:7']);
  // A source seen again is not duplicated; it becomes the newest.
  foldSignals(clusters, [s(4)], 'slot');
  assert.deepEqual(c.evidence, ['g3:3', 'g3:5', 'g3:6', 'g3:7', 'g3:4']);
  assert.match(distillDigest(clusters, ['slot']), /evidence: g3:6, g3:7, g3:4$/);
});

test('distillDigest lists clusters that grew, largest first', () => {
  const clusters = {};
  foldSignals(clusters, [{ kind: 'failure', sig: 'aaaaaaaa one', text: 'one', source: 'job:1', at: '2026-10-19T01:00:00Z' }], '2026-10-19-00');
  foldSignals(clusters, Array(3).fill({ kind: 'handoff', sig: 'bbbbbbbb two', text: 'two', source: 'job:2', at: '2026-10-19T13:00:00Z' }), '2026-10-19-12');
  const out = distillDigest(clusters, ['2026-10-19-12']);
  assert.match(out, /^- \[handoff\] x3 recent/);
  assert.doesNotMatch(out, /one/);
  assert.equal(distillDigest(clusters, ['2026-10-18-00']), '');
});

test('parseRegistry reads adopted items with their target signature', () => {
  const md = [
    '| ID | Title | Kind | Home | Signature | Adopted | Evidence |',
    '|---|---|---|---|---|---|---|',
    '| I-0001 | Regenerate content-status in fresh worktrees | gate | scripts/crew/crew.mjs | `✗ <path> is missing. run: npm run build:content-status` | 2026-10-19-12 | #281 |',
    '| draft | not an item | | | | | |',
  ].join('\n');
  assert.deepEqual(parseRegistry(md), [{ id: 'I-0001', title: 'Regenerate content-status in fresh worktrees', kind: 'gate', home: 'scripts/crew/crew.mjs',
    signature: '✗ <path> is missing. run: npm run build:content-status', adopted: '2026-10-19-12', evidence: '#281' }]);
  assert.deepEqual(parseRegistry('nothing'), []);
});

test('a back-filled signal is counted in the slot it happened in', () => {
  const s = (at) => ({ kind: 'cron', sig: 'reap: error: git add', text: 'x', source: 'cron.log', at });
  const clusters = foldSignals({}, [s('2026-10-18T10:00:00Z'), s('2026-10-18T10:15:00Z'), s('2026-10-19T09:00:00Z')], (x) => x.at.slice(0, 10));
  assert.deepEqual(Object.values(clusters)[0].slots, { '2026-10-18': 2, '2026-10-19': 1 });
});

test('effect compares the rate before and after adoption', () => {
  const slots = ['2026-10-17-00', '2026-10-17-12', '2026-10-18-00', '2026-10-18-12'];
  const c = (counts) => ({ slots: Object.fromEntries(slots.map((s, i) => [s, counts[i]])) });
  assert.equal(effect(c([6, 6, 0, 1]), '2026-10-18-00', slots), 'worked');
  assert.equal(effect(c([2, 2, 2, 2]), '2026-10-18-00', slots), 'no change');
  assert.equal(effect(c([1, 1, 4, 4]), '2026-10-18-00', slots), 'worse');
  assert.equal(effect(c([1, 1, 1, 1]), '2026-10-17-00', slots), 'too early');
});

test('logSignals drops reported failures and question lines but keeps real errors', () => {
  const realError = 'Error: git add failed with EACCES';
  for (const noise of [
    'Errors were reported, not failed during the survey',
    '? Should failed jobs be retried?',
    '   ? Why was permission denied?',
  ]) assert.deepEqual(logSignals(noise, 'log:a', 't'), [], noise);
  const signals = logSignals([
    'Errors were reported, not failed during the survey',
    '   ? Why was permission denied?',
    realError,
  ].join('\n'), 'log:a', 't');
  assert.equal(signals.length, 1);
  assert.equal(signals[0].text, realError);
});
