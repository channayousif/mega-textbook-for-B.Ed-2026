/**
 * remark-glossary-definitions: writes each glossary term's own definitions into the page at build time.
 *
 * `<Glossary term="...">` used to look its term up in the browser, so every reading page downloaded all
 * 603 definitions in both languages, twice (about 180 KB compressed). This adds `en` and `ur` to the
 * element before MDX compiles it. No content file is edited, so review evidence stays valid.
 */
import { readFileSync } from 'node:fs';

export function loadGlossary(path) {
  return new Map(JSON.parse(readFileSync(path, 'utf8')).map((e) => [e.term, e]));
}

export default function remarkGlossaryDefinitions({ path }) {
  const glossary = loadGlossary(path);
  const visit = (node) => {
    if ((node.type === 'mdxJsxTextElement' || node.type === 'mdxJsxFlowElement') && node.name === 'Glossary') {
      const term = node.attributes.find((a) => a.type === 'mdxJsxAttribute' && a.name === 'term')?.value;
      const entry = typeof term === 'string' ? glossary.get(term) : undefined;
      if (entry) {
        node.attributes.push(
          { type: 'mdxJsxAttribute', name: 'en', value: entry.definition_en },
          { type: 'mdxJsxAttribute', name: 'ur', value: entry.definition_ur },
        );
      }
    }
    for (const child of node.children ?? []) visit(child);
  };
  return visit;
}
