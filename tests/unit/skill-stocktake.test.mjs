import { describe, expect, it } from 'vitest';
import { fileRefs, npmRefs, resolves, usesIn } from '../../scripts/ops/skill-stocktake.mjs';

describe('skill-stocktake', () => {
  it('reads file and npm references, and skips templates', () => {
    const text = 'Run `scripts/a.mjs`, see `figures/unit-NN.md` and `just words`; `npm run check:all`, `npm run -s build`.';
    expect(fileRefs(text)).toEqual(['scripts/a.mjs']);
    expect(npmRefs(text)).toEqual(['check:all', 'build']);
  });

  it('resolves a reference from the root, beside the document, or as a path ending', () => {
    const tracked = new Set(['scripts/a.mjs', '.claude/skills/x/references/b.md', 'video-studio/scripts/c.ts']);
    const doc = '.claude/skills/x/SKILL.md';
    expect(resolves('scripts/a.mjs', doc, tracked)).toBe(true);
    expect(resolves('references/b.md', doc, tracked)).toBe(true);
    expect(resolves('scripts/c.ts', doc, tracked)).toBe(true);
    expect(resolves('scripts/render.ts', doc, tracked)).toBe(false);
  });

  it('counts tool calls, not text that mentions a skill', () => {
    const call = (name, input) => ({ type: 'assistant', message: { content: [{ type: 'tool_use', name, input }] } });
    expect(usesIn(call('Skill', { skill: 'studio-pack' })).skills).toEqual(['studio-pack']);
    expect(usesIn(call('Read', { file_path: '/r/.claude/skills/author-unit/SKILL.md' })).skills).toEqual(['author-unit']);
    expect(usesIn(call('mcp__memory__memory_list', {})).servers).toEqual(['memory']);
    expect(usesIn({ type: 'assistant', message: { content: [{ type: 'text', text: 'skills/author-unit/SKILL.md' }] } }).skills).toEqual([]);
    expect(usesIn({ type: 'user', message: { content: 'skills/author-unit/SKILL.md' } }).skills).toEqual([]);
  });
});
