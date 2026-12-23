/**
 * Search-result titles for the licence track (SEO review 2026-12-23).
 *
 * The site writes "licence", the British spelling, but searchers in Pakistan type "teaching
 * license", the spelling STEDA's own policy uses. Page titles and URLs stay as they are (the front
 * matter is bound by G2 evidence); only the English `<title>` and `og:title` of licence-track pages
 * gain a suffix naming the test, at render time (src/theme/DocItem/Metadata).
 *
 * Deterministic and conservative: it never removes a word of the page's own title. It tries the
 * full suffix, then a shorter one, and keeps the default title when neither fits the title limit
 * that scripts/seo/check-descriptions.mjs warns on. Urdu pages and pages outside /licence/ are left
 * alone. A permalink listed in src/data/seo-titles.json takes that hand-written title instead.
 */

export const SEO_TITLE_MAX = 70;
const SUFFIXES = ['Sindh Teaching License', 'Teaching License'];

export function seoTitle(
  title: string,
  permalink: string,
  siteName: string,
  overrides: Record<string, string> = {},
  max: number = SEO_TITLE_MAX,
): string | null {
  const override = overrides[permalink];
  if (override) return `${override} | ${siteName}`;
  if (!permalink.startsWith('/licence/')) return null;
  const base = String(title ?? '').replace(/\s+/g, ' ').trim();
  if (!base) return null;
  for (const suffix of SUFFIXES) {
    const full = `${base} | ${suffix} | ${siteName}`;
    if (full.length <= max) return full;
  }
  return null;
}
