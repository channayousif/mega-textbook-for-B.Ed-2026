import { describe, it, expect } from 'vitest';
import { directLabel, directSvg } from '../../scripts/fix-urdu-label-direction.mjs';

const show = (s) => s.replace(/&#x2067;/g, '[').replace(/&#x2066;/g, '{').replace(/&#x2069;/g, '|');
describe('Urdu label direction', () => {
  it.each([
    ['1. تعلیمی مقاصد', '[1. تعلیمی مقاصد|'],
    ['غیر تصادفی:', '[غیر تصادفی:|'],
    ['سرسری مطالعہ (Gist)', '[سرسری مطالعہ (Gist)|'],
    ['حسابی اوسط = 149 ÷ 10 = 14.9', '[حسابی اوسط = {149 ÷ 10 = 14.9||'],
    ['وسطانیہ = (16 + 17) ÷ 2 = 16.5', '[وسطانیہ = {(16 + 17) ÷ 2 = 16.5||'],
    ['عمر (5-8 سال)', '[عمر ({5-8| سال)|'],
    ['اوسط (n = 10)', '[اوسط ({n = 10|)|'],
    ['سورۃ 2:256 دیکھیں', '[سورۃ {2:256| دیکھیں|'],
    ['گروہ 0-9: 3 بچے', '[گروہ {0-9|: 3 بچے|'],
    ['درست جواب / 30 = p', '[درست جواب / 30 = p|'],
    ['گھر، اسکول،', '[گھر، اسکول،|'],
    ['گھر، اسکول', 'گھر، اسکول'],
    ['انحراف: −15.7', '[انحراف: {−15.7||'],
    ['انحراف: +15.7', '[انحراف: {+15.7||'],
    ['-hu / ہُ', '[{-hu| / ہُ|'],
    ['سوالات: "Is it...?", "Can it...?"', '[سوالات: {"Is it...?", "Can it...?"||'],
    ['"SMC ارکان"', '["SMC ارکان"|'],
    ['صرف اردو الفاظ', 'صرف اردو الفاظ'],
    ['English only: 5', 'English only: 5'],
  ])('%s', (from, to) => expect(show(directLabel(from))).toBe(to));

  it('leaves a directed label alone and changes nothing on a second run', () => {
    const svg = '<svg><text x="1">1. ایک</text><text direction="rtl">2. دو</text><text><tspan x="1">3. تین</tspan></text></svg>';
    const once = directSvg(svg);
    expect(once.split('&#x2067;').length - 1).toBe(2);
    expect(directSvg(once)).toBe(once);
  });
});
