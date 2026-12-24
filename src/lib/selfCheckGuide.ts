/**
 * "See guidance" under a "Check your understanding" question (#1000): how to go about that KIND of
 * question, by its Bloom's tag, and where on the page to look. It never holds an answer: the text is the
 * same for every question of a level, and marking guidance stays out of the public site
 * (src/remark/withhold-answers.mjs). The Urdu awaits the owner's review.
 */
export type Locale = 'en' | 'ur';
export const LEVELS = ['remember', 'understand', 'apply', 'analyze', 'evaluate', 'create'] as const;
export type Level = (typeof LEVELS)[number];

export const GUIDE = {
  button: { en: 'See guidance', ur: 'رہنمائی دیکھیں' },
  link: { en: 'Read the explanation again', ur: 'وضاحت دوبارہ پڑھیں' },
  any: {
    en: 'Write your own answer first. Then read the explanation again and add anything you left out.',
    ur: 'پہلے اپنا جواب خود لکھیں۔ پھر وضاحت دوبارہ پڑھیں اور جو بات رہ گئی ہو اسے شامل کریں۔',
  },
  levels: {
    remember: {
      en: 'Say it from memory in your own words, then check that every part the question asks for is there.',
      ur: 'یادداشت سے اپنے الفاظ میں لکھیں، پھر دیکھیں کہ سوال کا ہر حصہ آ گیا ہے یا نہیں۔',
    },
    understand: {
      en: 'Explain it as you would to a classmate, and add an example of your own.',
      ur: 'اس طرح سمجھائیں جیسے کسی ہم جماعت کو بتا رہے ہوں، اور اپنی طرف سے ایک مثال دیں۔',
    },
    apply: {
      en: 'Name the idea from this topic that fits the case, then show step by step how it fits.',
      ur: 'اس موضوع کا وہ تصور بتائیں جو اس صورتحال پر پورا اترتا ہے، پھر قدم بہ قدم دکھائیں کہ کیسے۔',
    },
    analyze: {
      en: 'Break the case into its parts, then say how the parts are alike, different or connected.',
      ur: 'صورتحال کو حصوں میں تقسیم کریں، پھر بتائیں کہ یہ حصے کس طرح ملتے جلتے، مختلف یا باہم جڑے ہوئے ہیں۔',
    },
    evaluate: {
      en: 'Take a position, give reasons for it, and answer the strongest point against it.',
      ur: 'اپنا موقف بتائیں، اس کی وجوہات دیں، اور اس کے خلاف سب سے مضبوط دلیل کا جواب دیں۔',
    },
    create: {
      en: 'Plan first: who it is for, what it must do, and which ideas from this topic you will use.',
      ur: 'پہلے منصوبہ بنائیں: یہ کس کے لیے ہے، اسے کیا کرنا ہے، اور آپ اس موضوع کے کون سے تصورات استعمال کریں گے۔',
    },
  } satisfies Record<Level, Record<Locale, string>>,
};

/** The level a question carries, from the class src/rehype/topic-enhance.mjs gives its tag. */
export function levelOf(classes: readonly string[]): Level | null {
  return LEVELS.find((l) => classes.includes(`bloom-chip--${l}`)) ?? null;
}

export function guidanceFor(level: Level | null, locale: Locale): string {
  return level ? GUIDE.levels[level][locale] : GUIDE.any[locale];
}
