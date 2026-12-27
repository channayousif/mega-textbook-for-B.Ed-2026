// Versioned prompt and pacing recipes (Feature 030, FR-009, T017).
//
// A recipe lives at specs/studio/recipes/<name>@<version>.json and is never edited once used; a
// change is a new version. A teaser script names its recipe in `recipe: { name, version }`; a script
// without one is treated as teaser@1 (batches 1 and 2).
// Do not import this file from any content gate (FR-018).
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import { clean } from './brand.mjs';
import { showProblems } from './screenshot-policy.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
export const DEFAULT_TEASER_RECIPE = { name: 'teaser', version: 1 };
/** The recipe new teasers get (owner, 2026-12-18: hook-first teaser@5, D-2026-0113 and D-2026-0115; before that teaser@4, D-2026-0107). */
export const CURRENT_TEASER_RECIPE = { name: 'teaser', version: 5 };

/** A named camera move, as recipe v2 requires in its action shots. */
export const CAMERA_MOVE_RE = /\b(push(ing|es)?[- ]?(in|through|forward|past)|pull[- ]?(back|out)|crane|dolly|tracking|track(s|ing)? (along|past|with)|whip[- ]?pan|pans?\b|panning|tilts?\b|tilting|handheld|orbit(s|ing)?|zoom(s|ing)?( in| out)?|aerial|drone|steadicam|truck(s|ing)?\b|arc shot|rack focus|fly[- ]?(over|through))/i;

let validator;
function validate(recipe, where) {
  validator ??= new Ajv2020({ allErrors: true, strict: false })
    .compile(JSON.parse(readFileSync(join(ROOT, 'specs/studio/recipe.schema.json'), 'utf8')));
  if (!validator(recipe)) {
    throw new Error(`${where}: ${validator.errors.map((e) => `${e.instancePath || '/'} ${e.message}`).join('; ')}`);
  }
}

export const recipePath = (name, version, root = ROOT) => join(root, 'specs/studio/recipes', `${name}@${version}.json`);

export function loadRecipe(name, version, root = ROOT) {
  const p = recipePath(name, version, root);
  if (!existsSync(p)) throw new Error(`no recipe ${name}@${version} (${p})`);
  const recipe = JSON.parse(readFileSync(p, 'utf8'));
  validate(recipe, `${name}@${version}`);
  if (recipe.name !== name || recipe.version !== version) throw new Error(`${p} declares ${recipe.name}@${recipe.version}`);
  return recipe;
}

/** The recipe reference a teaser script uses (teaser@1 when it names none). */
export const recipeRef = (script) => script?.recipe ?? DEFAULT_TEASER_RECIPE;
export const recipeFor = (script, root = ROOT) => {
  const { name, version } = recipeRef(script);
  return loadRecipe(name, version, root);
};

/** Whether a shot is spoken to camera. `final_shot_presenter` lets a variable-length recipe close on
 *  the presenter whatever depth its script picked, so `total` is needed for the last shot. */
export const isPresenterShot = (recipe, n, total) =>
  recipe.presenter_shots.includes(n) || (recipe.final_shot_presenter === true && n === total);

/** The shot counts a script on this recipe may carry: a fixed integer, or the [min, max] pair of a
 *  variable-length recipe (teaser@4 runs 5 to 7, reviewer 2026-12-02). One shot is one paid Veo clip,
 *  so this is also the credit range of a Short. */
export function shotRange(recipe) {
  const s = recipe.shots;
  const [lo, hi] = Array.isArray(s) ? [Math.min(...s), Math.max(...s)] : [s, s];
  if (!Number.isInteger(lo) || !Number.isInteger(hi) || lo > hi || lo < 1 || hi > 10) {
    throw new Error(`${recipe.name}@${recipe.version}: shots must be an integer or a [min, max] pair within 1-10 (got ${JSON.stringify(s)})`);
  }
  return [lo, hi];
}

/** The beat a recipe requires in shot n, or null when the recipe predates the beats field (v1-@3). */
export const beatFor = (recipe, n) => (recipe.beats ?? []).find((b) => b.shot === n)?.beat ?? null;

/** How the render brands a Short: the end-card length and the shoutout pill (teaser@4 default). */
export function brandingOf(recipe) {
  const b = recipe.branding ?? {};
  return {
    end_card_seconds: b.end_card_seconds ?? END_CARD_SECONDS_DEFAULT,
    pill: { style: 'text', windows: [0.15, 0.5, 0.8], show_seconds: 2.2, ...(b.pill ?? {}) },
  };
}
const END_CARD_SECONDS_DEFAULT = 3;

/** Brand speech found in a spoken line, as the matched text (empty when the line is clean). */
export function brandSpeechIn(recipe, line, { last = false } = {}) {
  if (recipe.brand_in_narration !== false) return '';
  // teaser@5 (D-2026-0113): the subscribe words are allowed in the last shot only.
  const exempt = last ? new Set(recipe.ask?.allowed_brand_words ?? []) : new Set();
  for (const src of recipe.brand_words ?? []) {
    if (exempt.has(src)) continue;
    const m = new RegExp(src, 'i').exec(line);
    if (m) return m[0];
  }
  return '';
}

/**
 * The Veo prompt for one shot: head + the shot's visual + who speaks the line + tail.
 * `shot` is the script's shot object ({ n, visual }). The aspect ratio goes to the generator as an
 * argument, never into the prompt.
 */
export function buildPrompt(recipe, script, shot, locale = 'ur') {
  const line = script.locales?.[locale]?.narration?.[shot.n - 1];
  if (!line) throw new Error(`${script.id}: no ${locale} narration for shot ${shot.n}`);
  const total = script.shots?.length ?? shotRange(recipe)[1];
  const tpl = shot.layout === 'pip' && recipe.prompt.pip ? recipe.prompt.pip
    : isPresenterShot(recipe, shot.n, total) ? recipe.prompt.presenter : recipe.prompt.voice_over;
  const speech = tpl.replace('{line}', line);
  // teaser@6: one place, repeated word for word, then the count and the end frame. A circle shot has its own wall.
  const placed = recipe.scene?.required && shot.layout !== 'pip';
  const place = placed && script.scene ? `${stop(script.scene.place)} ` : '';
  const spec = placed ? [shot.count && ` In the frame: ${stop(shot.count)}`, shot.end && ` The shot ends on ${stop(shot.end)}`].filter(Boolean).join('') : '';
  const cast = placed ? castIn(script, shot).filter(([, look]) => !shot.visual.includes(look)).map(([who, look]) => ` The ${who}: ${stop(look)}`).join('') : '';
  return recipe.prompt.head + place + (placed ? stop(shot.visual) : shot.visual.trim()) + cast + spec + speech + recipe.prompt.tail;
}

/** The people of `scene.cast` that a shot names, as [who, look]: the model sees one prompt at a time, so each needs the look again. */
const namedIn = (who, shot) => new RegExp(`\\b${who}s?\\b`, 'i').exec([shot.visual, shot.count, shot.end].join(' '))?.[0].toLowerCase();
const castIn = (script, shot) => Object.entries(script.scene?.cast ?? {}).flatMap(([who, look]) => (namedIn(who, shot) ? [[namedIn(who, shot), look]] : []));

const stop = (t) => `${t.trim().replace(/[.\s]+$/, '')}.`;

/** teaser@6 rules: one place, one object, a count and an end frame in every shot, and no prop that invites writing. */
export function sceneFindings(recipe, script) {
  const f = [];
  const tag = `${recipe.name}@${recipe.version}`;
  const shots = (script.shots ?? []).filter((s) => s.layout !== 'pip');
  const { place, object } = script.scene ?? {};
  if (recipe.scene?.required) {
    if (!place || !object) f.push(`scene.place and scene.object are required by ${tag} (one place, one everyday object)`);
    else {
      const has = (s) => s.visual.toLowerCase().includes(object.toLowerCase());
      if (shots[0] && !has(shots[0])) f.push(`shot 1 must show the ${object}: ${tag} opens on the object`);
      const need = Math.ceil(shots.length * (recipe.scene.object_min_share ?? 0));
      const seen = shots.filter(has).length;
      if (seen < need) f.push(`the ${object} is in ${seen} of ${shots.length} full-frame shots, ${tag} needs ${need}`);
    }
  }
  for (const s of shots) {
    if (recipe.shot_spec?.required) for (const k of ['count', 'end']) if (!s[k]) f.push(`shot ${s.n}: ${k} is required by ${tag}`);
  }
  for (const [who, must] of Object.entries(recipe.scene?.cast_must_say ?? {})) {
    const look = script.scene?.cast?.[who];
    const named = shots.filter((s) => namedIn(who, s));
    if (named.length && !look) f.push(`scene.cast.${who} is required by ${tag}: shots ${named.map((s) => s.n).join(', ')} show the ${who}, and the video model sees each prompt alone`);
    else if (look && !new RegExp(must, 'i').test(look)) f.push(`scene.cast.${who} must say ${must}`);
  }
  const texts = [['scene.place', place], ...Object.entries(script.scene?.cast ?? {}).map(([who, look]) => [`scene.cast.${who}`, look]), ...shots.map((s) => [`shot ${s.n}`, [s.visual, s.count, s.end].filter(Boolean).join(' ')])];
  for (const { words, why } of recipe.refuse_in_visual ?? []) {
    for (const [at, text] of texts) {
      const m = text && new RegExp(words, 'i').exec(text);
      if (m) f.push(`${at}: "${m[0]}" - ${why}`);
    }
  }
  return f;
}

/** QG0 findings a recipe adds to a script: the shot count it allows, word budget per locale, camera
 *  moves in the action shots, and from teaser@4 the beat order plus the 90/10 rule that keeps brand
 *  speech out of the narration. */
export function recipeFindings(recipe, script) {
  const f = [];
  const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;
  const [lo, hi] = shotRange(recipe);
  const total = script.shots?.length ?? 0;
  if (total < lo || total > hi) {
    f.push(`${total} shots, but ${recipe.name}@${recipe.version} allows ${lo === hi ? lo : `${lo} to ${hi}`} (one shot is one paid Veo clip)`);
  }
  for (const loc of ['en', 'ur'].filter((l) => script.locales?.[l])) {
    const budget = recipe.word_budget[loc];
    const lines = script.locales[loc].narration ?? [];
    if (total && lines.length !== total) f.push(`${loc} narration has ${lines.length} lines for ${total} shots`);
    if (!budget) continue;
    lines.forEach((line, i) => {
      const n = words(line);
      if (n > budget) f.push(`${loc} shot ${i + 1}: ${n} words, over the ${budget}-word budget of ${recipe.name}@${recipe.version}`);
      const brand = brandSpeechIn(recipe, clean(line), { last: i === lines.length - 1 });
      if (brand) f.push(`${loc} shot ${i + 1}: says "${brand}" - ${recipe.name}@${recipe.version} teaches in the spoken lines and keeps the site, the price and the subscription to the end card and the pills (about 90% value, 10% brand, D-2026-0107)`);
    });
  }
  for (const n of recipe.camera_move_shots) {
    const shot = script.shots?.find((s) => s.n === n);
    if (!shot || isPresenterShot(recipe, n, total)) continue;
    if (!CAMERA_MOVE_RE.test(shot.visual)) f.push(`shot ${n}: name a camera move (push-in, crane, dolly, tracking, whip-pan...) as ${recipe.name}@${recipe.version} requires`);
  }
  for (const b of recipe.beats ?? []) {
    const shot = script.shots?.find((s) => s.n === b.shot);
    if (shot && shot.beat !== b.beat) f.push(`shot ${b.shot} must be the ${b.beat} beat for ${recipe.name}@${recipe.version} (has ${shot.beat})`);
  }
  f.push(...sceneFindings(recipe, script));
  if (recipe.hook || recipe.pip || recipe.captions || recipe.ask || recipe.comment_question) f.push(...hookFirstFindings(recipe, script, total));
  return f;
}

const URDU_SCRIPT = /[\u0600-\u06FF]/;
const firstSentence = (line) => line.split(/[.!?؟۔]/)[0];

/** teaser@5 (D-2026-0113) rules: the 8-word hook and its on-screen text, Roman Urdu captions, the
 *  spoken ask in the last shot only, the circle layout limits and the end-card question. */
export function hookFirstFindings(recipe, script, total) {
  const f = [];
  const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;
  const tag = `${recipe.name}@${recipe.version}`;
  for (const loc of ['en', 'ur'].filter((l) => script.locales?.[l])) {
    const L = script.locales[loc];
    const lines = L.narration ?? [];
    if (recipe.hook?.max_words && lines[0]) {
      const n = words(firstSentence(clean(lines[0])));
      if (n > recipe.hook.max_words) f.push(`${loc} shot 1: the hook sentence is ${n} words, over the ${recipe.hook.max_words}-word limit of ${tag} (open on the scene, no build-up)`);
    }
    if (recipe.hook?.text_words) {
      const [lo, hi] = recipe.hook.text_words;
      const n = L.hook_text ? words(L.hook_text) : 0;
      if (n < lo || n > hi) f.push(`${loc} hook_text must be ${lo} to ${hi} words (has ${n}) for ${tag}`);
    }
    if (recipe.captions?.script === 'roman') {
      const r = L.narration_roman;
      if (!r) f.push(`${loc} narration_roman is required by ${tag} (Roman Urdu word-by-word captions)`);
      else {
        if (r.length !== lines.length) f.push(`${loc} narration_roman has ${r.length} lines for ${lines.length} narration lines`);
        r.forEach((line, i) => { if (URDU_SCRIPT.test(line)) f.push(`${loc} narration_roman line ${i + 1} contains Urdu script (write Roman Urdu)`); });
      }
    }
    if (recipe.comment_question && !L.comment_question) f.push(`${loc} comment_question is required by ${tag}`);
    if (recipe.ask?.require_in_last_shot && lines.length) {
      const last = clean(lines.at(-1));
      if (!(recipe.ask.words ?? []).some((w) => new RegExp(w, 'i').test(last))) f.push(`${loc} shot ${lines.length}: the last line must ask the viewer to subscribe (${tag})`);
    }
  }
  if (recipe.hook && !script.shots?.[0]?.visual_hook) f.push(`shot 1 needs visual_hook (what shows in frame 1 with the sound off) for ${tag}`);
  const pips = (script.shots ?? []).filter((s) => s.layout === 'pip');
  if (recipe.pip) {
    if (pips.length > recipe.pip.max_shots) f.push(`${pips.length} pip shots, ${tag} allows at most ${recipe.pip.max_shots}`);
    for (const s of pips) {
      if (s.n === 1 || s.n === total) f.push(`shot ${s.n}: the first and last shots stay full frame`);
      for (const p of showProblems(s.show)) f.push(`shot ${s.n}: ${p}`);
    }
  } else if (pips.length) f.push(`${tag} has no pip layout`);
  return f;
}
