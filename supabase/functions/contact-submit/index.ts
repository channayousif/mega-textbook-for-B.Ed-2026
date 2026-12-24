// contact-submit: the contact form (#1008). Anyone may call it, so every field is checked here and the
// table (0064_contact_messages.sql) carries the flood brake. The message is saved first and then emailed:
// if the email fails it is still on the admin page, marked as not emailed.
import { serviceClient } from '../_shared/adminAuth.ts';
import { emailFor, readMessage, type ContactBody } from './message.ts';

// The address already published on the contact page; CONTACT_TO_EMAIL replaces it without a code change.
const TO = Deno.env.get('CONTACT_TO_EMAIL') ?? 'channayousif@yahoo.com';
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return json({ error: 'method not allowed' }, 405);
  let body: ContactBody;
  try {
    body = await req.json();
  } catch {
    return json({ error: 'invalid JSON body' }, 400);
  }
  if (!body || typeof body !== 'object') return json({ error: 'invalid JSON body' }, 400);
  if (body.website) return json({ ok: true }); // a bot; never say so

  const read = readMessage(body);
  if ('error' in read) return json({ error: read.error }, 400);

  const service = serviceClient();
  const { data, error } = await service.from('contact_messages').insert(read.value).select('id').single();
  if (error || !data) return json({ error: 'could not save the message' }, error?.code === '54000' ? 429 : 500);

  const key = Deno.env.get('RESEND_API_KEY');
  const from = Deno.env.get('RESEND_FROM_EMAIL');
  if (key && from) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(emailFor(read.value, from, TO)),
      });
      if (res.ok) await service.from('contact_messages').update({ emailed: true }).eq('id', data.id);
    } catch {
      // Saved, not emailed: the admin page shows it.
    }
  }
  return json({ ok: true });
});
