import { describe, it, expect } from 'vitest';
import { normaliseQuery, parseExcerpt, toHit, isRelevant } from '../../src/lib/pagefindSearch.ts';
import { isNoindex, pageUrl } from '../../scripts/build-search-index.mjs';

// D-2026-0116: Pagefind search. Fixtures only, no browser and no network.
describe('query normalisation', () => {
  it('maps the Arabic kaf and yeh to the Urdu letters, which is what the pages use', () => {
    expect(normaliseQuery('كلاس روم')).toBe('کلاس روم');
    expect(normaliseQuery('ماحوليات')).toBe('ماحولیات');
  });
  it('trims, collapses spaces and drops invisible direction marks', () => {
    expect(normaliseQuery('  zone   of‏ proximal  ')).toBe('zone of proximal');
    expect(normaliseQuery('   ')).toBe('');
  });
  it('leaves English and already-correct Urdu alone', () => {
    expect(normaliseQuery('Piaget')).toBe('Piaget');
    expect(normaliseQuery('پیاژے')).toBe('پیاژے');
  });
});

describe('excerpt parsing', () => {
  it('marks the matched words and keeps the rest as plain text', () => {
    expect(parseExcerpt('The <mark>zone</mark> of proximal development')).toEqual([
      { text: 'The ', mark: false },
      { text: 'zone', mark: true },
      { text: ' of proximal development', mark: false },
    ]);
  });
  it('decodes entities and never lets page text become markup', () => {
    const parts = parseExcerpt('a &lt;script&gt;x&lt;/script&gt; &amp; <mark>b</mark><img src=x onerror=1>');
    expect(parts.map((p) => p.text).join('')).toBe('a <script>x</script> & b');
    expect(parts.find((p) => p.mark)?.text).toBe('b');
  });
  it('returns nothing for an empty excerpt', () => {
    expect(parseExcerpt('')).toEqual([]);
  });
});

describe('result mapping', () => {
  it('uses the page title, and the address when a page has none', () => {
    expect(toHit({ url: '/a/', meta: { title: ' Topic 3.2 ' }, excerpt: 'x' }).title).toBe('Topic 3.2');
    expect(toHit({ url: '/a/' }).title).toBe('/a/');
  });
});

describe('index builder rules', () => {
  it('skips pages marked noindex, as the old plugin did for placeholder units', () => {
    expect(isNoindex('<html><head><meta name="robots" content="noindex"></head><body></body></html>')).toBe(true);
    expect(isNoindex('<html><head><meta content="noindex, nofollow" name="robots"/></head></html>')).toBe(true);
    expect(isNoindex('<html><head><meta name="robots" content="index,follow"></head></html>')).toBe(false);
    expect(isNoindex('<html><head><title>x</title></head><body><p>noindex in prose</p></body></html>')).toBe(false);
  });
  it('turns a built file path into the page address', () => {
    expect(pageUrl('/b', '/b/semester-1/efmp-301/index.html')).toBe('/semester-1/efmp-301/');
    expect(pageUrl('/b', '/b/ur/index.html')).toBe('/ur/');
    expect(pageUrl('/b', '/b/index.html')).toBe('/');
    expect(pageUrl('/b', '/b/ur/404.html')).toBe('/ur/404.html');
  });
});

describe('relevance filter', () => {
  const hit = (excerpt, title = 'T') => toHit({ url: '/a/', meta: { title }, excerpt });
  it('drops a hit that only matched a lone letter of a nonsense word', () => {
    expect(isRelevant('zzqxjvkw', hit('p-value = P(<mark>Z</mark> > <mark>z).</mark>'))).toBe(false);
  });
  it('keeps stems, longer words and short exact words', () => {
    expect(isRelevant('teaching', hit('good <mark>teach</mark>ers'))).toBe(true);
    expect(isRelevant('psycholog', hit('<mark>psychology</mark> of play'))).toBe(true);
    expect(isRelevant('ict', hit('use of <mark>ICT</mark>'))).toBe(true);
    expect(isRelevant('\u067E\u06CC\u0627\u0698\u06D2', hit('<mark>\u067E\u06CC\u0627\u0698\u06D2</mark> \u06A9\u06CC'))).toBe(true);
  });
  it('keeps a title-only match and drops an unmarked, unrelated hit', () => {
    expect(isRelevant('piaget', hit('', 'Piaget and stages'))).toBe(true);
    expect(isRelevant('zzqxjvkw', hit('', 'Piaget'))).toBe(false);
  });
});
