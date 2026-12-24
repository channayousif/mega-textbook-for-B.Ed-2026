import React, { useState } from 'react';
import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useAuth } from '@site/src/contexts/AuthContext';
import { sendContactMessage } from '@site/src/lib/contact';
import styles from './ContactForm.module.css';

/** Contact form (#1008). The Urdu awaits the owner's review. */
const T = {
  en: {
    name: 'Your name', email: 'Your email', message: 'Your message',
    nameError: 'Enter your name.', emailError: 'Enter an email address, for example name@example.com.', messageError: 'Write at least 10 characters.',
    send: 'Send message', sending: 'Sending…', sent: 'Thank you. Your message has been sent, and we will reply by email.',
    failed: 'Your message could not be sent. Please try again, or use the email or phone above.',
    privacy: 'We use your name and email only to answer you.',
  },
  ur: {
    name: 'آپ کا نام', email: 'آپ کا ای میل', message: 'آپ کا پیغام',
    nameError: 'اپنا نام لکھیں۔', emailError: 'ای میل پتہ لکھیں، مثلاً name@example.com۔', messageError: 'کم از کم 10 حروف لکھیں۔',
    send: 'پیغام بھیجیں', sending: 'بھیجا جا رہا ہے…', sent: 'شکریہ۔ آپ کا پیغام بھیج دیا گیا ہے، ہم ای میل کے ذریعے جواب دیں گے۔',
    failed: 'آپ کا پیغام نہیں بھیجا جا سکا۔ دوبارہ کوشش کریں، یا اوپر دیا گیا ای میل یا فون استعمال کریں۔',
    privacy: 'ہم آپ کا نام اور ای میل صرف آپ کو جواب دینے کے لیے استعمال کرتے ہیں۔',
  },
};

export default function ContactForm(): React.ReactElement | null {
  const { i18n } = useDocusaurusContext();
  const { isConfigured } = useAuth();
  const locale = i18n.currentLocale === 'ur' ? 'ur' : 'en';
  const t = T[locale];
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });
  const [checked, setChecked] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const errors = {
    name: form.name.trim() ? null : t.nameError,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) ? null : t.emailError,
    message: form.message.trim().length >= 10 ? null : t.messageError,
  };
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent): Promise<void> {
    e.preventDefault();
    // Checked on submit, not on blur: an error that appears on blur moves the button from under the click.
    setChecked(true);
    const bad = (['name', 'email', 'message'] as const).find((k) => errors[k]);
    if (bad) { document.getElementById(`contact-${bad}`)?.focus(); return; }
    setState('sending');
    setState(await sendContactMessage({ ...form, locale }) ? 'sent' : 'failed');
  }

  if (!isConfigured) return null;
  if (state === 'sent') return <p className="alert alert--success" role="status">{t.sent}</p>;
  const props = (k: 'name' | 'email' | 'message', max: number) => ({
    id: `contact-${k}`, value: form[k], onChange: set(k), maxLength: max, required: true,
    'aria-invalid': checked && Boolean(errors[k]), 'aria-describedby': `contact-${k}-error`,
    className: clsx(styles.input, checked && errors[k] && styles.bad),
  });
  const error = (k: 'name' | 'email' | 'message') => <p id={`contact-${k}-error`} className={styles.error} aria-live="polite">{checked && errors[k]}</p>;
  return (
    <form className={styles.form} onSubmit={submit} noValidate data-testid="contact-form">
      <label htmlFor="contact-name">{t.name}</label>
      <input type="text" autoComplete="name" {...props('name', 100)} />
      {error('name')}
      <label htmlFor="contact-email">{t.email}</label>
      <input type="email" dir="ltr" autoComplete="email" {...props('email', 320)} />
      {error('email')}
      <label htmlFor="contact-message">{t.message}</label>
      <textarea rows={6} {...props('message', 4000)} />
      {error('message')}
      {/* Honeypot: out of sight and out of the tab order; people never fill it. */}
      <div className={styles.trap} aria-hidden="true"><label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label></div>
      {state === 'failed' && <p className="alert alert--danger" role="alert">{t.failed}</p>}
      <p className={styles.note}>{t.privacy}</p>
      <button type="submit" className="button button--primary" disabled={state === 'sending'}>{state === 'sending' ? t.sending : t.send}</button>
    </form>
  );
}
