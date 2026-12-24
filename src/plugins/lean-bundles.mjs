/**
 * Keeps out of every page what no page needs (#995).
 *
 * - Prism, the code highlighter: the theme loads it in the main bundle on every page, and the textbook
 *   has no programming code. src/theme/CodeBlock draws the few plain-text blocks.
 * - Chunk names in file names: the browser gets a table of every chunk's name and hash. The hash alone
 *   identifies a file.
 *
 * It also makes a persistent build cache depend on glossary.json, because the glossary is written into
 * pages by a remark plugin (src/remark/glossary-definitions.mjs) that the bundler cannot see.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

export default function leanBundlesPlugin(context) {
  const empty = join(context.siteDir, 'src/plugins/empty.js');
  return {
    name: 'lean-bundles',
    /** A theme update that moves the file would quietly bring the highlighter back. */
    postBuild({ outDir }) {
      const dir = join(outDir, 'assets/js');
      const main = readdirSync(dir).find((f) => /^main\..*\.js$/.test(f));
      if (main && readFileSync(join(dir, main), 'utf8').includes('insertBefore("javascript"')) throw new Error('lean-bundles: the code highlighter is back in the main bundle');
    },
    configureWebpack(config, isServer) {
      // The theme asks for this file by its full path without the extension.
      const prism = require.resolve('@docusaurus/theme-classic/lib/prism-include-languages.js');
      return {
        resolve: { alias: { [`${prism}$`]: empty, [`${prism.replace(/\.js$/, '')}$`]: empty } },
        ...(process.env.NODE_ENV === 'production' && !isServer ? { output: { chunkFilename: 'assets/js/[contenthash:12].js' } } : {}),
        ...(config.cache?.type === 'filesystem' ? { cache: { buildDependencies: { glossary: [join(context.siteDir, 'glossary.json')] } } } : {}),
      };
    },
  };
}
