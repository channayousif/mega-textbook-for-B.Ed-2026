import { describe, expect, it } from 'vitest';
import { authCopy, emailLooksValid, passwordLongEnough } from '../../src/lib/authCopy.ts';

describe('sign-up and reset wording and checks (#990)', () => {
  it('has every string in Urdu, none left in English', () => {
    const en = authCopy('en'); const ur = authCopy('ur');
    expect(Object.keys(ur)).toEqual(Object.keys(en));
    for (const [k, v] of Object.entries(ur)) if (!/^[.۔]$/.test(v)) expect(v, k).toMatch(/[\u0600-\u06FF]/);
  });
  it('accepts ordinary addresses and 8 characters, and nothing less', () => {
    for (const v of ['a@b.pk', ' name@example.com ']) expect(emailLooksValid(v)).toBe(true);
    for (const v of ['', 'a', 'a@b', 'a b@c.pk']) expect(emailLooksValid(v)).toBe(false);
    expect(passwordLongEnough('1234567')).toBe(false);
    expect(passwordLongEnough('12345678')).toBe(true);
  });
});
