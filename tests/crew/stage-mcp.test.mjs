import test from 'node:test';
import assert from 'node:assert/strict';
import { WORKERS, STAGES, MEDIA_MCP, mcpDeny } from '../../scripts/crew/workers.mjs';
import { MEDIA_STAGES } from '../../scripts/crew/media.mjs';

test('only media stages keep the YouTube, Flow and NotebookLM MCP servers', () => {
  for (const stage of Object.keys(STAGES)) {
    const media = MEDIA_STAGES.includes(stage);
    assert.deepEqual(mcpDeny(stage), media ? [] : MEDIA_MCP, stage);
  }
  assert.deepEqual(MEDIA_MCP, ['mcp__youtube-uploader', 'mcp__gflow', 'mcp__gemini-notebook-studio', 'mcp__gemini-notebook-api']);
});

test('both Claude workers pass the deny list, after the prompt', () => {
  for (const w of ['claude', 'claude_crew']) {
    const [, review] = WORKERS[w].cmd('do it', 'review_en');
    const at = review.indexOf('--disallowedTools');
    assert.ok(at > review.indexOf('do it'), w);
    assert.deepEqual(review.slice(at + 1), MEDIA_MCP, w);
    const [, studio] = WORKERS[w].cmd('do it', 'studio_media');
    assert.equal(studio.includes('--disallowedTools'), false, w);
  }
});
