import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkWithholdAnswers, { isAnswersHeading } from '../../src/remark/withhold-answers.mjs';

// 2026-12-13 review: answer keys on unit assessment pages were public with no sign-in.
const md = `## Summative assessment

Check yourself against the answers section at the end of this page.

### Multiple-choice questions (MCQs)

1. Which is a profession? *(Remember)*
   - A) a shop
   - B) teaching

## Answers and marking guidance

### MCQ answer key

1. **B** - the four features are the test.

### Model answers

A secret model answer.
`;

const textOf = (n) => (typeof n.value === 'string' ? n.value : (n.children ?? []).map(textOf).join(' '));
/** The page's text after the plugin, with each h2 written back as a `## ` line. */
function run(src, path) {
  const proc = unified().use(remarkParse).use(remarkWithholdAnswers);
  const tree = proc.runSync(proc.parse(src), { path });
  return tree.children.map((n) => (n.type === 'heading' && n.depth === 2 ? `## ${textOf(n)}` : textOf(n))).join('\n');
}

describe('remark-withhold-answers', () => {
  it('drops the answers section of a unit assessment and keeps the questions', () => {
    const out = run(md, '/repo/docs/semester-1/efmp-302/unit-01/unit-assessment.mdx');
    expect(out).toContain('Which is a profession?');
    expect(out).toContain('## Answers and marking guidance');
    expect(out).not.toContain('MCQ answer key');
    expect(out).not.toContain('four features are the test');
    expect(out).not.toContain('secret model answer');
    expect(out).toContain('not published on the open site');
    expect(out).toContain('Check my answers');
  });

  it('drops the answers section of a course review, without the self-check line', () => {
    const out = run(md, '/repo/docs/semester-1/gnas-301/course-review.mdx');
    expect(out).not.toContain('four features are the test');
    expect(out).toContain('not published on the open site');
    expect(out).not.toContain('Check my answers');
  });

  it('handles an Urdu assessment page and writes the note in Urdu', () => {
    const ur = md.replace('## Answers and marking guidance', '## جوابات اور نمبر دینے کی رہنمائی');
    const out = run(ur, '/repo/i18n/ur/docusaurus-plugin-content-docs/current/semester-1/efmp-302/unit-01/unit-assessment.mdx');
    expect(out).toContain('## جوابات اور نمبر دینے کی رہنمائی');
    expect(out).not.toContain('four features are the test');
    expect(out).toContain('کھلی ویب سائٹ پر شائع نہیں');
  });

  it('leaves topic pages and licence pages untouched', () => {
    expect(run(md, '/repo/docs/semester-1/efmp-302/unit-01/topic-01.mdx')).toContain('four features are the test');
    expect(run(md, '/repo/licence/pedagogy/a-methods-and-foundations/practice.mdx')).toContain('four features are the test');
  });

  it('only acts on the final h2 section', () => {
    const notLast = md + '\n## Further reading\n\nA book.\n';
    expect(run(notLast, '/x/unit-assessment.mdx')).toContain('four features are the test');
  });

  it('recognises the final answers heading in every assessment and course review in the repo', () => {
    const files = [];
    const walk = (d) => {
      for (const name of readdirSync(d)) {
        const p = join(d, name);
        if (statSync(p).isDirectory()) walk(p);
        else if (name === 'unit-assessment.mdx' || name === 'course-review.mdx') files.push(p);
      }
    };
    walk('docs');
    walk('i18n');
    expect(files.length).toBeGreaterThan(100);
    const missed = files.filter((p) => {
      const tree = unified().use(remarkParse).parse(readFileSync(p, 'utf8'));
      const h2 = tree.children.filter((n) => n.type === 'heading' && n.depth <= 2);
      return !isAnswersHeading(h2[h2.length - 1]);
    });
    expect(missed).toEqual([]);
  });
});
