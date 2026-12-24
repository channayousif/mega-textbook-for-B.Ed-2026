#!/usr/bin/env node
/**
 * Give Urdu figure labels the right reading direction (#811).
 *
 *   node scripts/fix-urdu-label-direction.mjs [--write] [file.ur.svg ...]     default: every .ur.svg
 *
 * An SVG label is laid out left to right unless told otherwise. A label that is only Urdu words looks
 * right anyway, but a number, a colon or an English word at its edge lands on the wrong side: "1." at
 * the left end, a colon before the word it follows. `direction="rtl"` is not the answer, because it
 * flips what `text-anchor` means (.claude/skills/generate-figures/references/bilingual-figures.md), so
 * the label is wrapped in Unicode isolates instead: RLI ... PDI around the label, and LRI ... PDI around
 * a sum or a range inside it, which reads left to right in Urdu too (149 ÷ 10 = 14.9, 5-8).
 *
 * Labels that already carry a direction or an isolate are left alone, so a second run changes nothing.
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RTL = /[\u0590-\u08FF\uFB50-\uFEFC]/;
const CONTROL = /[\u200E\u200F\u202A-\u202E\u2066-\u2069]|&#(?:x20(?:0[ef]|2[a-e]|6[6-9])|8(?:206|207|23[4-8]|29[4-7]));/i;
const [RLI, LRI, PDI] = ['&#x2067;', '&#x2066;', '&#x2069;'];
const OPERAND = String.raw`[\p{Script=Latin}\p{Script=Greek}\d)%√²³]`;
const SUM = new RegExp(String.raw`${OPERAND}\s*(?:&lt;|&gt;|[=+×÷*/<>≤≥−^])\s*[-−+(√]?[\p{Script=Latin}\p{Script=Greek}\d(√]|\d\s*[-–−]\s*\d|\d:\d`, 'u');
/** A signed number or a suffix: -15.7, +3, -hu. */
const SIGNED = /(?:^|[\s(])[-−+][\p{Script=Latin}\d]/u;
/** English that carries its own marks: "Is it...?", "Can you...?" */
const QUOTED = /\p{Script=Latin}[^]*(?:["”?!]|\.\.\.|…)/u;
const leftToRight = (run) => SUM.test(run) || SIGNED.test(run) || (QUOTED.test(run) && (run.match(/["“”]/g) ?? []).length % 2 === 0);

/**
 * Drop what belongs to the sentence and not to the sum: punctuation, an operator beside the Urdu word
 * (`اوسط = 149 ÷ 10`), and brackets that wrap the run or whose partner lies outside it.
 */
function trimRun(run) {
  let [a, b] = [0, run.length];
  if (!SUM.test(run) && QUOTED.test(run)) { // English keeps its own marks
    while (a < b && /[\s،؛:.,)]/.test(run[a])) a += 1;
    while (a < b && /[\s،؛:,(]/.test(run[b - 1])) b -= 1;
    return [a, b];
  }
  for (;;) {
    while (a < b && (/[\s،؛:.,"“”)=×÷*/]/.test(run[a]) || /^[-–−+]\s/.test(run.slice(a, b)))) a += 1;
    while (a < b && /[\s،؛:.,"“”(=+×÷*/–−-]/.test(run[b - 1])) b -= 1;
    const body = run.slice(a, b);
    let depth = 0; let low = 0; let closesEarly = false;
    [...body].forEach((c, i) => {
      if (c === '(') depth += 1;
      if (c === ')') { depth -= 1; if (depth === 0 && i < body.length - 1) closesEarly = true; }
      low = Math.min(low, depth);
    });
    if (body.startsWith('(') && (depth > 0 || (body.endsWith(')') && !closesEarly))) { a += 1; continue; }
    if (body.endsWith(')') && low < 0) { b -= 1; continue; }
    return [a, b];
  }
}

export function directLabel(text) {
  if (!RTL.test(text) || CONTROL.test(text)) return text;
  const plain = text.replace(/&(?:amp|quot|#34|#39|apos);/g, '"');
  // Urdu words only: already right. The Urdu comma is the one Urdu mark that has no direction of its own.
  if (!/[^\u0590-\u08FF\uFB50-\uFEFC\s]|^\s*،|،\s*$/.test(plain)) return text;
  // `2023: 57` is a label and its value, not one sum, so a colon with a space ends the run.
  const inner = text.replace(/(?:(?!:\s)[^\u0590-\u08FF\uFB50-\uFEFC])+/g, (run) => {
    if (!leftToRight(run)) return run;
    const [a, b] = trimRun(run);
    // `درست / 30 = p`: the Urdu word is part of the sum, so the whole line reads from the right.
    if (/[+×÷*/–−-]\s*$/.test(run.slice(0, a)) && /\s/.test(run.slice(a, b))) return run;
    return leftToRight(run.slice(a, b)) ? `${run.slice(0, a)}${LRI}${run.slice(a, b)}${PDI}${run.slice(b)}` : run;
  });
  return `${RLI}${inner}${PDI}`;
}

export function directSvg(svg) {
  if (/<svg[^>]*\bdirection\s*[:=]\s*"?\s*rtl/.test(svg) || /(?:^|[}\s,>])(?:text|svg)[^{}<]*\{[^}]*direction:\s*rtl/.test(svg)) return svg;
  const rtlClasses = [...svg.matchAll(/\.([\w-]+)[^{}<]*\{[^}]*direction:\s*rtl/g)].map((m) => m[1]);
  const directed = (attrs) => /rtl|plaintext/.test(attrs) || rtlClasses.some((c) => new RegExp(`class="[^"]*\\b${c}\\b`).test(attrs));
  return svg.replace(/(<text\b([^>]*)>)([\s\S]*?)(<\/text>)/g, (whole, open, attrs, body, close) => {
    if (directed(attrs)) return whole;
    if (!body.includes('<')) return open + directLabel(body) + close;
    // One line per <tspan>: each is its own label.
    return open + body.replace(/(<tspan\b([^>]*)>)([^<]*)(<\/tspan>)/g,
      (t, o, a, b, c) => (directed(a) ? t : o + directLabel(b) + c)) + close;
  });
}

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : join(dir, e.name)));

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const files = args.filter((a) => !a.startsWith('--'));
  let [changed, labels] = [0, 0];
  for (const file of files.length ? files : walk('static/img/figures').filter((f) => f.endsWith('.ur.svg')).sort()) {
    const before = readFileSync(file, 'utf8');
    const after = directSvg(before);
    if (after === before) continue;
    changed += 1;
    labels += after.split(RLI).length - before.split(RLI).length;
    if (args.includes('--write')) writeFileSync(file, after);
    console.log(file);
  }
  console.error(`${labels} label(s) in ${changed} figure(s)${args.includes('--write') ? ' fixed' : ' to fix; add --write'}`);
}
