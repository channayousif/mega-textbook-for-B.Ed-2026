import { describe, it, expect } from 'vitest';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkScript, loadScript, shortMeta } from '../../scripts/notebook-studio/teaser.mjs';
import { loadRecipe, brandSpeechIn, shotRange, buildPrompt, CURRENT_TEASER_RECIPE } from '../../scripts/media/recipes.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/** An 8-shot teaser@5 script built from the EFMP-409 script (valid under v4 rules for its parts). */
function v5() {
  const s = structuredClone(loadScript('efmp-409', ROOT));
  s.recipe = { name: 'teaser', version: 5 };
  const mid = s.shots.slice(1, 5);
  const extra = structuredClone(mid.slice(0, 2)).map((x, i) => ({ ...x }));
  s.shots = [s.shots[0], ...mid, ...extra, s.shots.at(-1)].map((x, i) => ({ ...x, n: i + 1, beat: i === 0 ? 'hook' : 'value' }));
  s.shots[0].visual_hook = 'A dripping brass tap in a school courtyard, drops falling in slow motion';
  const ur = s.locales.ur;
  const lines = [ur.narration[0], ...ur.narration.slice(1, 5), ur.narration[1], ur.narration[2], 'یہ روز کی ٹیچر ٹپ ہے۔ سبسکرائب کریں۔'];
  ur.narration = lines;
  ur.narration_roman = lines.map((_, i) => (i === 7 ? 'Roz ek teacher tip. *Subscribe* karein.' : `Pehla *qadam* ${i} tap ka masla`));
  ur.hook_text = 'Ek tap, poora sabaq';
  ur.comment_question = 'Aap tap theek karwate hain ya bachon se poochte hain?';
  delete s.locales.en;
  return s;
}

describe('teaser@5 recipe', () => {
  const r = loadRecipe('teaser', 5, ROOT);
  it('loads and allows 8 to 10 shots, 40 to 60 s', () => {
    expect(shotRange(r)).toEqual([8, 10]);
    expect(r.min_seconds).toBe(40);
    expect(r.max_seconds).toBe(60);
    expect(r.beats).toHaveLength(10);
  });
  it('is not yet the default for new scripts (the assembler lands in step 2)', () => {
    expect(CURRENT_TEASER_RECIPE.version).toBe(4);
  });
  it('asks Veo for a head-and-shoulders presenter on a pip shot', () => {
    const s = v5();
    s.shots[2].layout = 'pip';
    expect(buildPrompt(r, s, s.shots[2])).toMatch(/head and shoulders up, centred/);
    expect(buildPrompt(r, s, s.shots[3])).toMatch(/voice-over only/);
  });
  it('allows the subscribe words in the last shot only', () => {
    expect(brandSpeechIn(r, 'سبسکرائب کریں', { last: true })).toBe('');
    expect(brandSpeechIn(r, 'سبسکرائب کریں')).toMatch(/سبسکرائب/);
    expect(brandSpeechIn(r, 'visit textbook dot com', { last: true })).not.toBe('');
  });
});

describe('QG0 for teaser@5', () => {
  it('passes a well-formed script', () => {
    expect(checkScript(v5(), ROOT)).toEqual([]);
  });
  it('rejects the ask in a middle shot and requires it in the last', () => {
    const s = v5();
    s.locales.ur.narration[3] = 'سبسکرائب کریں اور سیکھیں۔';
    s.locales.ur.narration[7] = 'یہ روز کی ٹیچر ٹپ ہے۔';
    const f = checkScript(s, ROOT).join('\n');
    expect(f).toMatch(/shot 4: says "سبسکرائب"/);
    expect(f).toMatch(/last line must ask the viewer to subscribe/);
  });
  it('limits the hook sentence to 8 words and needs hook_text of 3 to 6 words', () => {
    const s = v5();
    s.locales.ur.narration[0] = 'ایک دو تین چار پانچ چھ سات آٹھ نو دس۔ باقی بات۔';
    s.locales.ur.hook_text = 'Ek tap';
    const f = checkScript(s, ROOT).join('\n');
    expect(f).toMatch(/hook sentence is 10 words/);
    expect(f).toMatch(/hook_text must be 3 to 6 words/);
  });
  it('needs Roman Urdu captions with no Urdu script and a comment question', () => {
    const s = v5();
    s.locales.ur.narration_roman[2] = 'نل ٹپکتا ہے';
    delete s.locales.ur.comment_question;
    const f = checkScript(s, ROOT).join('\n');
    expect(f).toMatch(/narration_roman line 3 contains Urdu script/);
    expect(f).toMatch(/comment_question is required/);
    delete s.locales.ur.narration_roman;
    expect(checkScript(s, ROOT).join('\n')).toMatch(/narration_roman is required/);
  });
  it('limits pip shots: at most four, never first or last, each with a page to show', () => {
    const s = v5();
    s.shots.forEach((x) => { x.layout = 'pip'; x.show = { url: 'https://textbook.com.pk/ur/' }; });
    delete s.shots[3].show;
    const f = checkScript(s, ROOT).join('\n');
    expect(f).toMatch(/8 pip shots, teaser@5 allows at most 4/);
    expect(f).toMatch(/shot 1: the first and last shots stay full frame/);
    expect(f).toMatch(/shot 8: the first and last shots stay full frame/);
    expect(f).toMatch(/shot 4: show.url is missing/);
  });
  it('only lets a pip shot show textbook.com.pk, or a named source', () => {
    const s = v5();
    s.shots[2].layout = 'pip'; s.shots[2].show = { url: 'https://example.com/a' };
    s.shots[3].layout = 'pip'; s.shots[3].show = { url: 'https://textbook.com.pk/ur/admin/users' };
    s.shots[4].layout = 'pip'; s.shots[4].show = { url: 'https://moe.gov.pk/x', source_note: 'Source: MoE' };
    const f = checkScript(s, ROOT).join('\n');
    expect(f).toMatch(/shot 3: example.com is not textbook.com.pk/);
    expect(f).toMatch(/shot 4: .*admin/);
    expect(f).not.toMatch(/shot 5/);
  });
  it('needs 8 to 10 shots', () => {
    const s = v5();
    s.shots.splice(3, 1); s.shots.forEach((x, i) => { x.n = i + 1; });
    s.locales.ur.narration.splice(3, 1); s.locales.ur.narration_roman.splice(3, 1);
    expect(checkScript(s, ROOT).join('\n')).toMatch(/7 shots, but teaser@5 allows 8 to 10/);
  });
  it('leads the pinned comment with the question', () => {
    const m = shortMeta(v5(), 'ur', ROOT);
    expect(m.pinned_comment.startsWith('Aap tap theek')).toBe(true);
  });
  it('leaves teaser@4 scripts unchanged', () => {
    expect(checkScript(structuredClone(loadScript('efmp-409', ROOT)), ROOT)).toEqual([]);
  });
});
