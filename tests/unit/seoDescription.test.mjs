/** Render-time search descriptions (SEO audit 2026-12-12): src/lib/seoDescription.ts. */
import { describe, it, expect } from 'vitest';
import { seoDescription, SEO_DESCRIPTION_MAX } from '../../src/lib/seoDescription.ts';

describe('seoDescription', () => {
  it('returns a description that already fits unchanged, whitespace collapsed', () => {
    expect(seoDescription('Short and clear.')).toBe('Short and clear.');
    expect(seoDescription('  two   spaces ')).toBe('two spaces');
    expect(seoDescription(undefined)).toBe('');
  });

  it('keeps the last whole sentence that fits', () => {
    const t = 'The four dimensions of teacher professionalism - knowledge, practice, ethics and continuing growth - and how each shows up in a real classroom. EFMP-302 Topic 1.3.';
    expect(seoDescription(t)).toBe('The four dimensions of teacher professionalism - knowledge, practice, ethics and continuing growth - and how each shows up in a real classroom.');
  });

  it('prefers a strong clause break over a comma inside a list', () => {
    const t = 'EFMP-301 Unit 1: what educational psychology is, how it connects to education, and what it gives a teacher for reading learners, planning lessons and assessing work.';
    expect(seoDescription(t)).toBe('EFMP-301 Unit 1: what educational psychology is, how it connects to education.');
  });

  it('drops a dangling connector and never leaves an open bracket', () => {
    const t = 'What educational psychology studies, its three-part scope (the learner, the learning process, the learning situation), and why it counts as a scientific study rather than collected experience.';
    const out = seoDescription(t);
    expect(out).toBe('What educational psychology studies, its three-part scope (the learner, the learning process, the learning situation).');
    expect(out.split('(').length).toBe(out.split(')').length);
  });

  it('cuts Urdu only at a sentence end, otherwise at a word with an ellipsis', () => {
    const two = 'گریڈنگ، رپورٹنگ اور نمبروں کی تشریح پر یونٹ 5 کے لیے تدریسی حکمت عملیاں، تدریسی ترتیب، امکانی غلط فہمیاں اور عملی کام۔ اس میں کوئی امتحانی سوالات شامل نہیں ہیں۔';
    expect(seoDescription(two)).toBe('گریڈنگ، رپورٹنگ اور نمبروں کی تشریح پر یونٹ 5 کے لیے تدریسی حکمت عملیاں، تدریسی ترتیب، امکانی غلط فہمیاں اور عملی کام۔');
    const one = 'مقصد سے نظرِ ثانی تک جماعتی ٹیسٹ بنانے کے مراحل، سوالات کا جائزہ اور ترتیب، اور مشکل اور امتیاز کے اشاریوں کا حساب، تاکہ استاد اپنے ٹیسٹ کو بہتر بنا سکے اور نتائج کی درست تشریح کر سکے۔';
    const out = seoDescription(one);
    expect(out.endsWith('…')).toBe(true);
    expect(one.startsWith(out.slice(0, -1))).toBe(true);
  });

  it('never exceeds the limit and never adds a word', () => {
    const long = 'word '.repeat(80) + 'end';
    const out = seoDescription(long);
    expect(out.length).toBeLessThanOrEqual(SEO_DESCRIPTION_MAX);
    for (const w of out.replace(/[.…]$/, '').split(' ')) expect(long.includes(w)).toBe(true);
  });
});
