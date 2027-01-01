import { describe, it, expect } from 'vitest';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkScript, loadScript } from '../../scripts/notebook-studio/teaser.mjs';
import { buildPrompt, loadRecipe, sceneFindings, CURRENT_TEASER_RECIPE } from '../../scripts/media/recipes.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const LOOK = 'a woman in a teal shalwar kameez with a white dupatta covering her hair';
const PLACE = 'The sunlit courtyard of a Pakistani government school with one old brass water tap on a whitewashed wall';

/** The most watched Short (EFMP-409) in the teaser@6 shape, eight shots. */
function v6() {
  const s = structuredClone(loadScript('efmp-409', ROOT));
  s.recipe = { name: 'teaser', version: 6 };
  s.scene = { place: PLACE, object: 'water tap', cast: { teacher: LOOK } };
  s.shots = Array.from({ length: 8 }, (_, i) => ({
    n: i + 1, beat: i ? 'value' : 'hook', count: 'one teacher, two pupils, one water tap', end: 'one drop hanging from the tap',
    visual: `Slow push-in on the dripping water tap while the teacher points at it, step ${i + 1}`,
  }));
  s.shots[0].visual_hook = 'A brass tap dripping into a small puddle';
  const ur = s.locales.ur; const n = ur.narration;
  ur.narration = [n[0], ...n.slice(1, 6), n[1], 'یہ روز کی ٹیچر ٹپ ہے۔ سبسکرائب کریں۔'];
  ur.narration_roman = ur.narration.map((_, i) => (i === 7 ? 'Roz ek teacher tip. *Subscribe* karein.' : `Pehla *qadam* ${i}`));
  ur.hook_text = 'Ek tap, poora sabaq';
  ur.comment_question = 'Aap tap theek karwate hain ya bachon se poochte hain?';
  delete s.locales.en;
  return s;
}
const found = (fn) => { const s = v6(); fn(s); return checkScript(s, ROOT).join('\n'); };

describe('teaser@6: one object, one place', () => {
  const r = loadRecipe('teaser', 6, ROOT);
  it('accepts a script in this shape and stays a candidate', () => {
    expect(checkScript(v6(), ROOT)).toEqual([]);
    expect(CURRENT_TEASER_RECIPE.version).toBe(5);
  });
  it('repeats the place in every full-frame prompt, with the count and the end frame', () => {
    const s = v6();
    for (const shot of s.shots) {
      const p = buildPrompt(r, s, shot);
      expect(p).toContain(`${PLACE}. Slow push-in`);
      expect(p).toContain('In the frame: one teacher, two pupils, one water tap. The shot ends on one drop hanging from the tap.');
      expect(p).not.toMatch(/9:16|undefined/);
    }
    s.shots[2].layout = 'pip';
    expect(buildPrompt(r, s, s.shots[2])).not.toContain(PLACE);
  });
  it('gives the look of each person in every full-frame shot that names them, once', () => {
    const s = v6(); s.scene.cast.pupil = 'aged about ten, in a plain grey school uniform';
    s.shots[4] = { ...s.shots[4], visual: 'Slow push-in on the dripping water tap', count: 'one water tap' };
    s.shots[5].visual = `Slow push-in on the water tap as ${LOOK} points at it`;
    const p = (n) => buildPrompt(r, s, s.shots[n - 1]);
    expect(p(2)).toContain(`The teacher: ${LOOK}. The pupils: aged about ten, in a plain grey school uniform. In the frame:`);
    expect(p(5)).not.toMatch(/dupatta|uniform/);
    expect(p(6).split(LOOK)).toHaveLength(2);
    expect(found((x) => { delete x.scene.cast; })).toMatch(/scene\.cast\.teacher is required by teaser@6: shots 1, 2, 3/);
    expect(found((x) => { x.scene.cast.teacher = 'a woman in a teal shalwar kameez'; })).toMatch(/must say dupatta/);
  });
  it('needs the object in shot 1 and in half the shots', () => {
    expect(found((s) => { s.shots[0].visual = 'Slow push-in on a teacher in the courtyard'; })).toMatch(/shot 1 must show the water tap/);
    expect(found((s) => { s.shots.slice(1).forEach((x) => { x.visual = 'Tracking shot past the pupils in the courtyard'; }); })).toMatch(/in 1 of 8 full-frame shots/);
    expect(found((s) => { delete s.scene; })).toMatch(/scene\.place and scene\.object are required/);
    expect(found((s) => { delete s.shots[3].count; })).toMatch(/shot 4: count is required/);
  });
  it('refuses props that come back with invented writing, except in a circle shot', () => {
    expect(found((s) => { s.shots[3].visual += ', with sticky notes on the wall'; })).toMatch(/shot 4: "sticky notes"/);
    expect(found((s) => { s.shots[4].end = 'a plain red card in her hand'; })).toMatch(/shot 5: "red card"/);
    expect(found((s) => { s.scene.place += ', cinematic'; })).toMatch(/scene\.place: "cinematic"/);
    const s = v6(); s.shots[3] = { ...s.shots[3], layout: 'pip', visual: 'Slow push-in on a presenter beside an answer sheet' };
    expect(sceneFindings(r, s)).toEqual([]);
  });
  it('leaves older recipes and their prompts alone', () => {
    const s = loadScript('efmp-409', ROOT); const r4 = loadRecipe('teaser', 4, ROOT);
    expect(sceneFindings(r4, s)).toEqual([]);
    expect(buildPrompt(r4, s, s.shots[0])).toContain(s.shots[0].visual.trim());
  });
});
