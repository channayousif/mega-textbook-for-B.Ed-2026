// The checks and the email text of a contact message. No Deno or network code, so the unit tests can load it.
export type ContactBody = {
  name?: unknown; email?: unknown; message?: unknown; locale?: unknown;
  /** Honeypot: hidden from people, so a filled value means a bot. */
  website?: unknown;
};
export type ContactMessage = { name: string; email: string; message: string; locale: 'en' | 'ur' };

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const oneLine = (v: unknown): string => (typeof v === 'string' ? v.replace(/[\s\u0000-\u001f\u007f]+/g, ' ').trim() : '');

export function readMessage(body: ContactBody): { value: ContactMessage } | { error: string } {
  const name = oneLine(body.name);
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!name || name.length > 100) return { error: 'a name of up to 100 characters is required' };
  if (!EMAIL_RE.test(email) || email.length > 320) return { error: 'a valid email is required' };
  if (message.length < 10 || message.length > 4000) return { error: 'a message of 10 to 4000 characters is required' };
  if (body.locale !== 'en' && body.locale !== 'ur') return { error: 'invalid locale' };
  return { value: { name, email, message, locale: body.locale } };
}

/** Plain text only, with the sender as reply-to, so nothing they typed is ever rendered as HTML. */
export function emailFor(m: ContactMessage, from: string, to: string) {
  return {
    from: `textbook.com.pk <${from}>`,
    to: [to],
    reply_to: m.email,
    subject: `Contact form: ${m.name}`,
    text: `${m.name} <${m.email}> wrote on the ${m.locale === 'ur' ? 'Urdu' : 'English'} contact page:\n\n${m.message}\n\nReply to this email to answer them. The message is also on https://textbook.com.pk/app/admin/messages/`,
  };
}
