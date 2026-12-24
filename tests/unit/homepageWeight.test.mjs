import { describe, expect, it, vi } from 'vitest';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { stopLinkPrefetch } from '../../src/lib/linkPrefetch.ts';
import { preloadPaths } from '../../src/plugins/font-preload.mjs';
import remarkGlossaryDefinitions, { loadGlossary } from '../../src/remark/glossary-definitions.mjs';
import { DELAY_MS, snippet } from '../../src/plugins/deferred-gtag.mjs';

describe('homepage weight (#995, #991)', () => {
  it('turns off the on-screen prefetch but keeps the hover and touch preload', () => {
    const prefetch = vi.fn(); const preload = vi.fn();
    const win = { docusaurus: Object.freeze({ prefetch, preload }) };
    stopLinkPrefetch(win);
    win.docusaurus.prefetch('/x'); win.docusaurus.preload('/x');
    expect(prefetch).not.toHaveBeenCalled();
    expect(preload).toHaveBeenCalledWith('/x');
    expect(() => stopLinkPrefetch({})).not.toThrow();
  });

  it('preloads the heading font on English pages and nothing on Urdu ones', () => {
    const names = (l) => preloadPaths(process.cwd(), l).map((p) => p.replace(/^assets\/fonts\/(.*)-[0-9a-f]{16,}\.woff2$/, '$1'));
    expect(names('en')).toEqual(['Nunito-latin-variable']);
    expect(names('ur')).toEqual([]);
  });

  it('keeps the English-page Urdu fonts tiny and lists every word set in them', () => {
    for (const [f, max] of [['NotoNastaliqUrdu-mark', 20], ['NotoNaskhArabic-mark', 5]]) {
      const file = `static/fonts/${f}.woff2`;
      expect(existsSync(file)).toBe(true);
      expect(statSync(file).size).toBeLessThan(max * 1024);
    }
    const script = readFileSync('scripts/fonts/subset-marks.py', 'utf8');
    for (const file of ['src/pages/index.tsx', 'src/components/AuthFrame.tsx']) {
      const tagline = /agline[^>]*lang="ur"[^>]*>([^<]+)</.exec(readFileSync(file, 'utf8'))[1];
      expect(script).toContain(tagline);
    }
  });

  it('queues the page view at once and downloads analytics once, on the first interaction or the timer', () => {
    vi.useFakeTimers();
    const run = (readyState) => {
      const added = []; const on = {};
      const win = {};
      const doc = { readyState, title: 'T', createElement: () => ({}), head: { appendChild: (s) => added.push(s.src) } };
      new Function('window', 'document', 'location', 'addEventListener', 'removeEventListener', 'setTimeout',
        `with(window){${snippet('G-X')}}`)(win, doc, { href: 'https://t/x' }, (e, f) => { on[e] = f; }, () => {}, setTimeout);
      return { added, on, win };
    };
    const a = run('loading');
    expect(a.win.dataLayer.map((x) => x[0])).toEqual(['js', 'config', 'event']);
    expect(a.win.dataLayer[2][2].page_location).toBe('https://t/x');
    expect(a.added).toEqual([]);
    a.on.scroll(); a.on.pointerdown();
    expect(a.added).toEqual(['https://www.googletagmanager.com/gtag/js?id=G-X']);
    const b = run('complete');
    vi.advanceTimersByTime(DELAY_MS - 1); expect(b.added).toHaveLength(0);
    vi.advanceTimersByTime(1); expect(b.added).toHaveLength(1);
    vi.useRealTimers();
  });

  it('gives each glossary term its own definitions and leaves the rest alone', () => {
    const [term, entry] = Array.from(loadGlossary('./glossary.json'))[0];
    const el = (type, name, value) => ({ type, name, attributes: [{ type: 'mdxJsxAttribute', name: 'term', value }], children: [] });
    const known = el('mdxJsxTextElement', 'Glossary', term);
    const unknown = el('mdxJsxFlowElement', 'Glossary', 'no such term');
    const other = el('mdxJsxTextElement', 'Figure', term);
    remarkGlossaryDefinitions({ path: './glossary.json' })({ type: 'root', children: [{ type: 'paragraph', children: [known, other] }, unknown] });
    expect(known.attributes.slice(1).map((a) => [a.name, a.value])).toEqual([['en', entry.definition_en], ['ur', entry.definition_ur]]);
    expect(unknown.attributes).toHaveLength(1);
    expect(other.attributes).toHaveLength(1);
  });

  it('imports no image into a component that every page loads', () => {
    // The bundler embeds an imported image under 10 KB in the script itself (four partner logos, 22 KB, 2026-12-24).
    for (const f of ['src/components/LogoCarousel/index.tsx', 'src/theme/Footer/index.tsx', 'src/theme/Navbar/Logo/index.tsx', 'src/theme/Root.tsx']) {
      expect(readFileSync(f, 'utf8'), f).not.toMatch(/import .*\.(png|webp|jpe?g|svg|gif)'/);
    }
  });
});
