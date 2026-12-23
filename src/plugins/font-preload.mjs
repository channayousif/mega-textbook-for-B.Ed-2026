/**
 * Preload the English heading font, Nunito, on English pages (#991). Urdu pages preload nothing: they
 * do not use Nunito, and preloading the two Urdu fonts (248 KB) was measured to delay the first text
 * by about 0.35 s at 200 KB/s, because the fonts then compete with the stylesheet. Webpack renames each font to include a content hash, so the name is worked out the
 * same way webpack does, and the build fails if a preload would point at a file that is not there.
 */
import { existsSync, readFileSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
// The copy of loader-utils that file-loader itself uses: it decides the hash.
const { interpolateName } = createRequire(realpathSync(require.resolve('file-loader/package.json')))('loader-utils');

const LATIN = ['Nunito-latin-variable.woff2'];

/** Built path of each font to preload for a locale, relative to the site's base URL. */
export function preloadPaths(siteDir, locale) {
  return (locale === 'ur' ? [] : LATIN).map((name) => interpolateName(
    { resourcePath: join(siteDir, 'static/fonts', name) },
    'assets/fonts/[name]-[contenthash].[ext]',
    { content: readFileSync(join(siteDir, 'static/fonts', name)) },
  ));
}

export default function fontPreloadPlugin(context) {
  const paths = preloadPaths(context.siteDir, context.i18n.currentLocale);
  return {
    name: 'font-preload',
    injectHtmlTags() {
      // The dev server does not emit hashed fonts, so there is nothing to preload.
      if (process.env.NODE_ENV !== 'production') return {};
      return {
        headTags: paths.map((p) => ({
          tagName: 'link',
          attributes: { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: 'anonymous', href: `${context.baseUrl}${p}` },
        })),
      };
    },
    postBuild({ outDir }) {
      const missing = paths.filter((p) => !existsSync(join(outDir, p)));
      if (missing.length) throw new Error(`font-preload: these fonts were not built: ${missing.join(', ')}`);
    },
  };
}
