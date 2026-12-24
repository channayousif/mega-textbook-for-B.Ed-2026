import { describe, expect, it } from 'vitest';
import { emailFor, readMessage } from '../../supabase/functions/contact-submit/message.ts';

const good = { name: ' Ayesha  Khan ', email: 'a@example.com', message: 'A question about Unit 1.', locale: 'en' };

describe('contact message checks (#1008)', () => {
  it('accepts an ordinary message and tidies the name', () => {
    expect(readMessage(good)).toEqual({ value: { ...good, name: 'Ayesha Khan' } });
  });
  it('refuses missing, oversized or malformed fields', () => {
    for (const bad of [{ name: '' }, { name: 'x'.repeat(101) }, { name: 5 }, { email: 'a' }, { email: 'a@b.c\nBcc: x@y.z' }, { message: 'short' }, { message: 'x'.repeat(4001) }, { locale: 'fr' }]) {
      expect(readMessage({ ...good, ...bad }), JSON.stringify(bad).slice(0, 60)).toHaveProperty('error');
    }
  });
  it('cannot be used to forge mail headers, and sends plain text the owner can reply to', () => {
    const { value } = readMessage({ ...good, name: 'A\r\nBcc: victim@example.com' });
    const mail = emailFor(value, 'no-reply@textbook.com.pk', 'owner@example.com');
    expect(mail.subject).not.toMatch(/[\r\n]/);
    expect(mail.to).toEqual(['owner@example.com']);
    expect(mail.reply_to).toBe('a@example.com');
    expect(mail).not.toHaveProperty('html');
  });
});
