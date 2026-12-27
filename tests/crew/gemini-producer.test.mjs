// Feature 038 (D-2026-0105): pure parts of the Gemini app producer and the shared Chrome lock.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, writeFileSync } from 'node:fs';
import { pageState, imagePrompt, taskDone, modeState, sameImage, ANSWER_IMG, GEMINI_CDP } from '../../scripts/media/producers/gemini-web.mjs';
import { chromeLock } from '../../scripts/media/producers/cdp-lock.mjs';
import { IMAGE_CHANNEL, CHANNELS } from '../../scripts/media/pacing.mjs';

test('page state, image prompt and task completion', () => {
  assert.equal(pageState({ text: 'Ready to roll!', hasComposer: true }), 'ok');
  assert.equal(pageState({ text: 'Sign in to continue', hasComposer: false }), 'signed-out');
  assert.equal(pageState({ text: "You've reached your daily limit for images", hasComposer: true }), 'limited');
  assert.equal(pageState({ text: "I can search for images, but can't create any for you at the moment. You might be signed out", hasComposer: true }), 'signed-out');
  assert.equal(imagePrompt('Noor,\n front view', '3:4 portrait'), 'Create one image, 3:4 portrait. Noor, front view');
  assert.equal(taskDone('You said x\nRendered lesson MP4\nComplete\nGemini said\nDone.\nComplete\nNeon'), true);
  assert.equal(taskDone('You said x\nGemini said\nWorking on it\nStop response'), false);
  assert.equal(taskDone('You said x\nRendering frames 30%'), false);
});

test('each account has its own Chrome and pacing channels', () => {
  assert.notEqual(GEMINI_CDP.gemini, GEMINI_CDP.gemini2);
  assert.equal(IMAGE_CHANNEL.gemini, 'gemini.image');
  assert.equal(IMAGE_CHANNEL.gemini2, 'gemini2.image');
  for (const c of ['gemini.image', 'gemini2.image', 'gemini.task', 'gemini2.task']) assert.ok(CHANNELS.includes(c), c);
});

test('the Chrome lock is exclusive and a dead holder is taken over', () => {
  const url = 'http://127.0.0.1:19999';
  const file = '/tmp/mega-book-cdp-19999.lock';
  const release = chromeLock(url);
  assert.ok(existsSync(file));
  assert.throws(() => chromeLock(url, { waitMs: 0 }), /busy/);
  release();
  assert.equal(existsSync(file), false);
  writeFileSync(file, '999999999'); // no such process
  const again = chromeLock(url, { waitMs: 0 });
  again();
});

test('modeState: a Task run goes on only once the Task switch is pressed', () => {
  assert.equal(modeState({ pressed: 'true' }, true), 'ok');
  assert.equal(modeState({ pressed: 'false' }, true), 'pending');
  assert.equal(modeState(null, true), 'pending');
  assert.equal(modeState({ pressed: 'false' }, true, { final: true }), 'no-task-mode');
  assert.equal(modeState(null, true, { final: true }), 'no-task-mode');
});

test('modeState: Chat runs work with or without a switch on the page', () => {
  assert.equal(modeState({ pressed: 'true' }, false), 'ok');
  assert.equal(modeState(null, false), 'ok');
  assert.equal(modeState({ pressed: 'false' }, false), 'pending');
  assert.equal(modeState({ pressed: 'false' }, false, { final: true }), 'ok');
});

test('an uploaded reference is never taken for the new picture', async () => {
  // C06-1 dashboard.png, 2026-12-27: the reference in the chat was saved as the result.
  assert.match(ANSWER_IMG(new Set(['a.png'])), /closest\('user-query, rich-textarea'\).*\["a\.png"\]/);
  const { default: sharp } = await import('sharp');
  const pic = (left, w) => sharp({ create: { width: 640, height: 360, channels: 3, background: '#f4d9c0' } })
    .composite([{ input: { create: { width: 200, height: 200, channels: 3, background: '#d2601a' } }, left, top: 80 }]).png().toBuffer().then((b) => sharp(b).resize(w).png().toBuffer());
  assert.equal(await sameImage(await pic(40, 640), await pic(40, 480)), true);
  assert.equal(await sameImage(await pic(40, 640), await pic(400, 640)), false);
});
