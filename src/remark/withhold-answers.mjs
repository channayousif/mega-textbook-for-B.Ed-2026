/**
 * remark-withhold-answers: keeps answer keys and marking guidance out of the public site.
 *
 * Every `unit-assessment.mdx` and `course-review.mdx` ends with a bounded
 * `## Answers and marking guidance` section (Spec 008; Urdu files use a translated heading
 * that starts with "جواب"). Until 2026-12-13 that section shipped on the open site, so anyone
 * could read the full MCQ key, the model answers and the rubrics with no sign-in, while the
 * self-check card on the same page tells learners that the right options stay hidden.
 *
 * This plugin runs on the Markdown tree BEFORE MDX compiles it, so the section never reaches the
 * built HTML, the JavaScript bundle, the table of contents or the search index. It does not edit
 * any content file, so G3/G5 review evidence bound to those files stays valid, and the answers stay
 * in Git for authoring and review. In place of the section it leaves the same heading (so links and
 * the page's own "check yourself against ..." line still land somewhere) with a short note.
 *
 * Teacher access to the withheld answers (for example through the `verified_teacher` capability,
 * Constitution Art. V.2/V.3) is a separate owner decision; nothing here grants or assumes it.
 * Licence pages are out of scope: their rubrics are a separate design (Feature 024).
 */

const FILE_RE = /(?:^|[\\/])(unit-assessment|course-review)\.mdx$/;
const EN_HEADING = 'Answers and marking guidance';
const UR_HEADING_START = 'جواب';

const NOTE = {
  en: {
    common: 'The answers and marking guidance for this page are not published on the open site. Ask your teacher to review your written answers.',
    selfCheck: 'For the multiple-choice questions, use "Check my answers" above: it tells you how many are right and which ones to revisit.',
  },
  ur: {
    common: 'اس صفحے کے جوابات اور نمبر دہی کی رہنمائی کھلی ویب سائٹ پر شائع نہیں کی جاتی۔ اپنے تحریری جوابات اپنے استاد سے جانچوائیں۔',
    selfCheck: 'کثیر الاختیاری سوالات کے لیے اوپر "میرے جواب جانچیں" استعمال کریں: اس سے معلوم ہو گا کہ کتنے جواب درست ہیں اور کن پر دوبارہ غور کرنا ہے۔',
  },
};

function textOf(node) {
  if (!node) return '';
  if (typeof node.value === 'string') return node.value;
  return (node.children || []).map(textOf).join('');
}

/** True for the final answers heading in either locale. */
export function isAnswersHeading(node) {
  if (!node || node.type !== 'heading' || node.depth !== 2) return false;
  const text = textOf(node).trim();
  return text === EN_HEADING || text.startsWith(UR_HEADING_START);
}

const paragraph = (value) => ({ type: 'paragraph', children: [{ type: 'text', value }] });

export default function remarkWithholdAnswers() {
  return (tree, file) => {
    const path = String(file.path || (file.history && file.history[0]) || '');
    const m = FILE_RE.exec(path);
    if (!m) return;
    const kids = tree.children || [];
    let start = -1;
    for (let i = kids.length - 1; i >= 0; i -= 1) {
      if (kids[i].type === 'heading' && kids[i].depth <= 2) {
        if (isAnswersHeading(kids[i])) start = i;
        break; // only the FINAL h1/h2 section can be the bounded answers section
      }
    }
    if (start < 0) return;
    const locale = /[\\/]i18n[\\/]ur[\\/]/.test(path) ? 'ur' : 'en';
    const heading = kids[start];
    // Keep any MDX import/export that happens to sit in the removed range; drop everything else.
    const kept = kids.slice(start + 1).filter((n) => n.type === 'mdxjsEsm');
    const note = [paragraph(NOTE[locale].common)];
    if (m[1] === 'unit-assessment') note.push(paragraph(NOTE[locale].selfCheck));
    tree.children = [...kids.slice(0, start), heading, ...note, ...kept];
  };
}
