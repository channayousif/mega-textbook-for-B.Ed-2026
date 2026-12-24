import { afterEach, describe, expect, it, vi } from 'vitest';
import { isSessionKey, mayHaveSession } from '../../src/lib/supabase.ts';

const visit = (pathname, { search = '', hash = '', storage = {} } = {}) => vi.stubGlobal('window', { document: {}, location: { pathname, search, hash }, localStorage: storage });

// #995: a signed-out reader never downloads the sign-in library; everyone who might be signed in does.
describe('mayHaveSession', () => {
  afterEach(() => vi.unstubAllGlobals());
  it('is false for a signed-out reader on a public page', () => {
    visit('/semester-1/efmp-302/', { storage: { theme: 'dark' } });
    expect(mayHaveSession()).toBe(false);
    visit('/ur/');
    expect(mayHaveSession()).toBe(false);
    visit('/application-guide/');
    expect(mayHaveSession()).toBe(false);
  });
  it('is true with a stored session, on app pages and on return from sign-in', () => {
    visit('/', { storage: { 'sb-db-auth-token': '{}' } });
    expect(mayHaveSession()).toBe(true);
    for (const p of ['/app/login/', '/ur/app/dashboard/', '/app']) { visit(p); expect(mayHaveSession()).toBe(true); }
    visit('/', { search: '?code=abc' });
    expect(mayHaveSession()).toBe(true);
    visit('/', { hash: '#access_token=abc' });
    expect(mayHaveSession()).toBe(true);
  });
  it('is true when storage cannot be read', () => {
    visit('/');
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } });
    expect(mayHaveSession()).toBe(true);
  });
  it('knows which storage change is a sign-in', () => {
    expect(isSessionKey('sb-db-auth-token')).toBe(true);
    expect(isSessionKey('theme')).toBe(false);
    expect(isSessionKey(null)).toBe(false);
  });
});
