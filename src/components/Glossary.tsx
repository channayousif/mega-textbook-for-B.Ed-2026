import React from 'react';

/**
 * Inline bilingual glossary term (FR-016). Renders the child text with an accessible tooltip.
 * Authors write only `term`; `en` and `ur` are added at build time from glossary.json by
 * src/remark/glossary-definitions.mjs, so a page carries only its own terms. The validator
 * guarantees every `term` used resolves to a bilingual entry (T018).
 */
export default function Glossary({
  term,
  en,
  ur,
  children,
}: {
  term: string;
  en?: string;
  ur?: string;
  children?: React.ReactNode;
}): React.ReactElement {
  const title = en ? `EN: ${en}\nUR: ${ur}` : term;
  return (
    <abbr className="glossary-term" title={title} aria-label={title} tabIndex={0}>
      {children ?? term}
    </abbr>
  );
}
