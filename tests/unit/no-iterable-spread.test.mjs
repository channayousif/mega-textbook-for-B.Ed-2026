import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// 2026-12-13 review: the licence heading pages lost their objective list after hydration.
// The browser build transpiles `[...iterable]` to `[].concat(iterable)`, which keeps a Set or Map
// iterator as ONE element instead of spreading it (see src/lib/assignments.ts). Node spreads it
// correctly, so the server HTML was right and only the browser emptied the list. Reader-facing
// components must use `Array.from(...)` instead.
const SPREAD_ITERABLE = /\[\s*\.\.\.\s*(?:new\s+(?:Set|Map)\b|[\w.$]+\.(?:keys|values|entries)\(\))/;

function files(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) files(p, out);
    else if (/\.(tsx?|jsx?|mjs)$/.test(name)) out.push(p);
  }
  return out;
}

describe('no array spread of a Set, Map or iterator in reader components', () => {
  it('src/components uses Array.from instead', () => {
    const offenders = files('src/components').filter((p) =>
      readFileSync(p, 'utf8').split('\n').some((line) => !line.trim().startsWith('//') && SPREAD_ITERABLE.test(line)),
    );
    expect(offenders).toEqual([]);
  });
});
