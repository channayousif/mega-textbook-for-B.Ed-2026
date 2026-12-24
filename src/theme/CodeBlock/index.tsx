import React from 'react';

/**
 * Plain preformatted block. The textbook has no programming code, only text layouts, so the theme's
 * highlighter (about 32 KB compressed on every page) is left out: src/plugins/lean-bundles.mjs.
 */
export default function CodeBlock({ children, className }: { children?: React.ReactNode; className?: string }): React.ReactElement {
  return (
    <pre className={className} tabIndex={0}>
      <code>{typeof children === 'string' ? children.replace(/\n$/, '') : children}</code>
    </pre>
  );
}
