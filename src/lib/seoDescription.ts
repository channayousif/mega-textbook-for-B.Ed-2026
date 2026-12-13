/**
 * Search-result descriptions (SEO audit 2026-12-12: every audited page carried a description over
 * 160 characters). The long text stays in each page's front matter, where G2 evidence hashes it, and
 * still feeds doc cards and the JSON-LD; only the `<meta name="description">` and `og:description`
 * tags get this shortened form, at render time (src/theme/DocItem/Metadata).
 *
 * Deterministic and conservative: it never adds a word, never cuts inside a word, and never leaves
 * an open bracket. English is cut at the last sentence end, then at the last strong clause break
 * (`;` `:` ` - ` `(` ", and" ...), then at a comma. Urdu is verb-final, so a clause cut leaves a
 * broken sentence: Urdu is cut only at a sentence end, otherwise at a word with an ellipsis.
 */

export const SEO_DESCRIPTION_MAX = 158;
const MIN = 90;
/** A strong break may end the text sooner: a clean shorter description beats a broken list. */
const MIN_STRONG = 70;
const URDU = /[؀-ۿ]/;
const STRONG = /(?:[;:](?=\s)|\s[-–]\s|\s\(|,\s(?:and|with|including|while|which|so|but|or|plus)\s)/g;
const WEAK = /(?:,(?=\s)|\s(?:and|with|while|or)\s)/g;
const DANGLING = /\s+(?:and|or|with|the|a|an|of|to|for|in|on|by|from|as|its|their|اور|یا|کے|کی|کا|میں|سے|پر|کو|نے)$/i;
const TRIM = /[\s,;:،]+$/;

const balanced = (s: string): boolean => (s.match(/\(/g)?.length ?? 0) === (s.match(/\)/g)?.length ?? 0);

function lastMatch(t: string, re: RegExp, from: number, to: number, ok: (i: number) => boolean = () => true): number {
  let best = -1;
  for (const m of t.slice(0, to + 1).matchAll(re)) if (m.index! >= from && m.index! <= to && ok(m.index!)) best = m.index!;
  return best;
}

function dropDangling(s: string): string {
  let out = s.replace(TRIM, '');
  while (DANGLING.test(out)) out = out.replace(DANGLING, '').replace(TRIM, '');
  return out;
}

export function seoDescription(text: string | null | undefined, max: number = SEO_DESCRIPTION_MAX): string {
  const t = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const urdu = URDU.test(t);

  // 1. The last whole sentence that fits.
  const end = lastMatch(t, /[.?!۔](?=\s|$)/g, MIN - 1, max - 1, (i) => balanced(t.slice(0, i + 1)));
  if (end >= 0) return t.slice(0, end + 1);

  // 2. English only: the last clause break that fits, strong breaks first.
  if (!urdu) {
    for (const [re, min] of [[STRONG, MIN_STRONG], [WEAK, MIN]] as const) {
      const i = lastMatch(t, re, min, max - 1, (k) => balanced(t.slice(0, k)));
      if (i < 0) continue;
      const s = dropDangling(t.slice(0, i));
      if (s.length >= min) return `${s}.`;
    }
  }

  // 3. A whole word, then an ellipsis.
  let s = t.slice(0, max - 1);
  const sp = s.lastIndexOf(' ');
  if (sp > MIN) s = s.slice(0, sp);
  const open = s.lastIndexOf('(');
  if (!balanced(s) && open > MIN) s = s.slice(0, open);
  return `${dropDangling(s)}…`;
}
