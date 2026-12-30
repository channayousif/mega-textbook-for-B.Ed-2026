import { describe, expect, it } from 'vitest';
import {
  answerKey,
  buildRubric,
  clampScore,
  itemLabel,
  marksColumn,
  maxTotal,
  parseMarks,
  parseScores,
  rowIds,
  scoreKey,
  scoreTotal,
  splitMarkedLine,
  firstSentence,
  wordCount,
} from '../../src/lib/crqRubric.ts';

// Licence CRQ workspace (2026-12-29): the parts of the rubric reader that need no DOM.
describe('crqRubric', () => {
  it('reads the CRQ/ERQ gate markers in both locales and nothing else', () => {
    expect(itemLabel('CRQ 3')).toBe('CRQ 3');
    expect(itemLabel('CRQ 12 - تعمیری جوابی سوال')).toBe('CRQ 12');
    expect(itemLabel('ERQ 1 - طویل جوابی سوال')).toBe('ERQ 1');
    expect(itemLabel('Practice questions')).toBeNull();
    expect(itemLabel('CRQs in the test')).toBeNull();
  });

  it('parses whole-number marks, including Urdu digits, and rejects text', () => {
    expect(parseMarks('4')).toBe(4);
    expect(parseMarks(' 12 ')).toBe(12);
    expect(parseMarks('۴')).toBe(4);
    expect(parseMarks('3 marks each')).toBeNull();
    expect(parseMarks('0')).toBeNull();
    expect(parseMarks('')).toBeNull();
  });

  it('builds a rubric from table rows, keeping ERQ part labels and dropping unmarked rows', () => {
    const items = buildRubric([
      { criterion: 'Only one of three chapters sampled', marks: '4', part: '(a) Weaknesses (20 marks)' },
      { criterion: '  Vague   directions ', marks: '3', part: '(a) Weaknesses (20 marks)' },
      { criterion: 'Note row', marks: '', part: null },
      { criterion: '', marks: '5' },
    ]);
    expect(items).toEqual([
      { criterion: 'Only one of three chapters sampled', max: 4, part: '(a) Weaknesses (20 marks)' },
      { criterion: 'Vague directions', max: 3, part: '(a) Weaknesses (20 marks)' },
    ]);
    expect(maxTotal(items)).toBe(7);
  });

  it('splits bold "(N marks)" rubric lines used by heading E', () => {
    expect(splitMarkedLine('1. Definition of society (4 marks)')).toEqual({ criterion: '1. Definition of society', marks: '4' });
    expect(splitMarkedLine('(الف) کمزوریاں (20 نمبر)')).toEqual({ criterion: '(الف) کمزوریاں', marks: '20' });
    expect(splitMarkedLine('(a) 15 marks.')).toEqual({ criterion: '(a)', marks: '15' });
    expect(splitMarkedLine('(الف) 15 نمبر۔')).toEqual({ criterion: '(الف)', marks: '15' });
    expect(splitMarkedLine('Criteria: 4 marks for a complete definition.')).toBeNull();
    expect(splitMarkedLine('معیار:')).toBeNull();
  });

  it('keeps the first sentence of a rubric note, cut to a readable length', () => {
    expect(firstSentence('Schedule (8): whole-class opening. Two routines (6 each).')).toBe('Schedule (8): whole-class opening.');
    expect(firstSentence('ایک مقصد بیان کریں۔ پھر توسیع۔')).toBe('ایک مقصد بیان کریں۔');
    expect(firstSentence('x'.repeat(200)).length).toBe(160);
  });

  it('finds the marks column by header, defaulting to the second column', () => {
    expect(marksColumn(['Criterion', 'Marks', 'What earns full marks'])).toBe(1);
    expect(marksColumn(['معیار', 'نمبر'])).toBe(1);
    expect(marksColumn(['Marks', 'Criterion'])).toBe(0);
    expect(marksColumn(['A', 'B'])).toBe(1);
  });

  it('clamps typed scores to whole marks within each row and totals them', () => {
    const items = [
      { criterion: 'a', max: 3, part: null },
      { criterion: 'b', max: 4, part: null },
      { criterion: 'c', max: 8, part: null },
    ];
    expect(clampScore('2.7', 3)).toBe(2);
    expect(clampScore(9, 3)).toBe(3);
    expect(clampScore('-1', 3)).toBe(0);
    expect(clampScore('abc', 3)).toBe(0);
    const [a, b] = rowIds(items);
    expect(scoreTotal(items, { [a]: 3, [b]: 9 })).toBe(7);
    expect(scoreTotal(items, {})).toBe(0);
  });

  it('keeps marks with their criterion when rows move, and numbers repeated rows', () => {
    const items = [
      { criterion: 'a', max: 3, part: null },
      { criterion: 'b', max: 4, part: '(a)' },
    ];
    const saved = { [rowIds(items)[1]]: 4 };
    expect(scoreTotal([...items].reverse(), saved)).toBe(4);
    expect(scoreTotal([{ criterion: 'new', max: 5, part: null }, ...items], saved)).toBe(4);
    expect(new Set(rowIds([items[0], items[0]])).size).toBe(2);
    expect(parseScores('{"a":2,"b":"x"}')).toEqual({ a: 2 });
    expect(parseScores('[1,2]')).toEqual({});
    expect(parseScores(null)).toEqual({});
  });

  it('keys storage by page and item, and counts words', () => {
    expect(answerKey('/licence/pedagogy/d-assessment-and-test-dev/practice/', 'CRQ 1')).toBe('crq-answer:/licence/pedagogy/d-assessment-and-test-dev/practice:CRQ 1');
    expect(answerKey('/ur/licence/x/', 'ERQ 1')).toBe(answerKey('/licence/x', 'ERQ 1'));
    expect(scoreKey('/ur/licence/x/', 'ERQ 1')).toBe('crq-score:/ur/licence/x:ERQ 1');
    expect(wordCount('  A rubric   is a guide. ')).toBe(5);
    expect(wordCount('   ')).toBe(0);
  });
});
