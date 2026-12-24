import { describe, expect, it } from 'vitest';
import rehypeTopicEnhance from '../../src/rehype/topic-enhance.mjs';
import { GUIDE, LEVELS, guidanceFor, levelOf } from '../../src/lib/selfCheckGuide.ts';

const text = (value) => ({ type: 'text', value });
const el = (tagName, children, properties = {}) => ({ type: 'element', tagName, properties, children });
const h2 = (t, id) => el('h2', [text(t)], { id });
const page = (names) => ({ type: 'root', children: [
  h2(names[0], 'check'), el('ol', [el('li', [text('Q '), el('em', [text(names[3])])])]),
  h2(names[1], 'self'), el('ul', [el('li', [text('I can')])]),
  h2(names[2], 'sum'), el('p', [text('Do it')]),
] });
const EN = ['Check your understanding', 'Self-assessment checklist', 'Summative task', '(Apply)'];
const UR = ['اپنی سمجھ جانچیں', 'خود جائزہ فہرست', 'مجموعی کام', '(لاگو کرنا)'];
const run = (names, path) => { const tree = page(names); rehypeTopicEnhance()(tree, { path }); return tree.children; };

describe('self-check guidance (#1000)', () => {
  it('has guidance for every level in both languages, none of it naming an answer', () => {
    for (const level of LEVELS) {
      expect(guidanceFor(level, 'en')).not.toMatch(/correct answer|answer key|model answer/i);
      expect(guidanceFor(level, 'ur')).toMatch(/[\u0600-\u06FF]/);
    }
    expect(guidanceFor(null, 'en')).toBe(GUIDE.any.en);
    expect(levelOf(['bloom-chip', 'bloom-chip--apply'])).toBe('apply');
    expect(levelOf(['bloom-chip'])).toBeNull();
  });

  it('links the three steps in order, marks the current one and keeps the checklist reachable', () => {
    for (const [names, path] of [[EN, '/x/docs/unit-01/topic-01.mdx'], [UR, '/x/i18n/ur/docs/unit-01/topic-01.mdx']]) {
      const sections = run(names, path);
      sections.forEach((s, here) => {
        const nav = s.children[1];
        expect(nav.tagName).toBe('nav');
        const steps = nav.children[0].children.map((li) => li.children[0]);
        expect(steps.map((x) => x.properties.href)).toEqual(['#check', '#self', '#sum'].map((h, i) => (i === here ? undefined : h)));
        expect(steps[here].properties.ariaCurrent).toBe('step');
      });
      expect(sections[0].children[2].properties.className).toEqual(['bloom-key']);
      expect(sections[1].children.filter((n) => n.tagName === 'ul')).toHaveLength(1);
    }
  });

  it('leaves out the signpost when a step is missing', () => {
    const tree = page(EN); tree.children.splice(4);
    rehypeTopicEnhance()(tree, { path: '/x/docs/topic-01.mdx' });
    expect(tree.children[0].children.some((n) => n.tagName === 'nav')).toBe(false);
  });
});
