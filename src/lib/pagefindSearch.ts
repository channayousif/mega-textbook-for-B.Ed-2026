/**
 * Site search over a Pagefind index (D-2026-0116, spec 039 T017 and T019).
 *
 * `npm run build` runs `pagefind --site build` (postbuild), which writes a static, chunked index to
 * `build/pagefind/`. The browser fetches a small piece of it per query. Pagefind picks the index for
 * the page's `<html lang>`, so English pages search English and Urdu pages search Urdu.
 *
 * Everything here is pure except `loadPagefind`, so it is unit-tested without a browser.
 */

/** Pagefind lives at the site root for both locales (the Urdu build sits under /ur/ but shares the index folder). */
export const PAGEFIND_BASE = '/pagefind/';

/** Letters Urdu text uses in one form and Arabic keyboards type in another. Pagefind matches exact letters. */
const LETTER_VARIANTS: Record<string, string> = {
  'ك': 'ک', // Arabic kaf -> Urdu kaf
  'ي': 'ی', // Arabic yeh -> Urdu yeh
  'ى': 'ی', // alef maksura -> Urdu yeh
};

/** What to send to Pagefind: trimmed, Urdu letter forms, no zero-width marks that break words. */
export function normaliseQuery(raw: string): string {
  return raw
    .replace(/[​-‏‪-‮]/g, '')
    .replace(/[كيى]/g, (c) => LETTER_VARIANTS[c] ?? c)
    .replace(/\s+/g, ' ')
    .trim();
}

export interface ExcerptPart {
  text: string;
  mark: boolean;
}

const ENTITIES: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&#x27;': "'" };

/**
 * Pagefind excerpts are escaped text with `<mark>` around the matched words. Turn one into parts a
 * component renders as plain text nodes, so page text never becomes markup.
 */
export function parseExcerpt(html: string): ExcerptPart[] {
  const decode = (t: string) => t.replace(/&(?:amp|lt|gt|quot|#39|#x27);/g, (e) => ENTITIES[e] ?? e);
  const parts: ExcerptPart[] = [];
  let mark = false;
  for (const piece of html.split(/(<mark>|<\/mark>)/)) {
    if (piece === '<mark>') mark = true;
    else if (piece === '</mark>') mark = false;
    else {
      const text = decode(piece.replace(/<[^>]*>/g, ''));
      if (text) parts.push({ text, mark });
    }
  }
  return parts;
}

export interface SearchHit {
  url: string;
  title: string;
  excerpt: ExcerptPart[];
}

/** Raw shapes from the Pagefind JS API, only the fields used. */
interface PagefindResultData {
  url: string;
  meta?: { title?: string };
  excerpt?: string;
}
export interface PagefindResult {
  data(): Promise<PagefindResultData>;
}
export interface PagefindApi {
  options(opts: Record<string, unknown>): Promise<void>;
  init(): Promise<void>;
  debouncedSearch(term: string, opts?: Record<string, unknown>, wait?: number): Promise<{ results: PagefindResult[] } | null>;
}

/** Turn one Pagefind result into what the UI shows. A page without a title falls back to its address. */
export function toHit(data: PagefindResultData): SearchHit {
  return { url: data.url, title: data.meta?.title?.trim() || data.url, excerpt: parseExcerpt(data.excerpt ?? '') };
}

let loading: Promise<PagefindApi> | null = null;

/**
 * Load Pagefind once, on first use. A failed load is forgotten so the next attempt retries (a
 * reader who was offline for a moment is not stuck until the page reloads).
 */
export function loadPagefind(): Promise<PagefindApi> {
  if (!loading) {
    loading = (async () => {
      // webpackIgnore: the file is written after the build by `pagefind`, so the bundler must leave the import alone.
      const api = (await import(/* webpackIgnore: true */ `${PAGEFIND_BASE}pagefind.js`)) as PagefindApi;
      await api.options({ basePath: PAGEFIND_BASE });
      await api.init();
      return api;
    })().catch((e) => {
      loading = null;
      throw e;
    });
  }
  return loading;
}

/** Run one search and return up to `limit` hits, or null when a newer search replaced this one. */
/**
 * Pagefind matches on a shared prefix, so a nonsense word such as "zzqxjvkw" still returns every page
 * that has a lone "z". A hit counts only when a highlighted word shares at least four leading characters
 * (or the whole word, if the query word is shorter) with a query word. Stems such as teaching/teach pass.
 */
export function isRelevant(query: string, hit: SearchHit): boolean {
  const terms = query.toLowerCase().split(' ').filter(Boolean);
  const marks = hit.excerpt.filter((p) => p.mark).map((p) => p.text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ''));
  if (marks.length === 0) return terms.some((t) => hit.title.toLowerCase().includes(t));
  return marks.some((m) => terms.some((t) => {
    const need = Math.min(4, t.length);
    return m.length >= need && t.slice(0, need) === m.slice(0, need);
  }));
}

export async function runSearch(query: string, limit: number, wait = 150): Promise<SearchHit[] | null> {
  const q = normaliseQuery(query);
  if (!q) return [];
  const api = await loadPagefind();
  const res = await api.debouncedSearch(q, {}, wait);
  if (res === null) return null;
  const top = await Promise.all(res.results.slice(0, limit * 2).map((r) => r.data()));
  return top.map(toHit).filter((h) => isRelevant(q, h)).slice(0, limit);
}
