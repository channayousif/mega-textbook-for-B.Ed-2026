/**
 * Shared fields for the sign-up and password-reset pages (#990).
 * No check on blur: an error appearing as the field loses focus moves the submit
 * button between press and release, and the click is lost.
 */
import React, { useState } from 'react';
import clsx from 'clsx';
import Icon from '@site/src/components/icons/Icon';
import { MIN_PASSWORD, type AuthCopy } from '@site/src/lib/authCopy';
import styles from './AuthFields.module.css';

type FieldProps = { id: string; label: string; value: string; onChange: (v: string) => void; error?: string | null };

function FieldError({ id, text }: { id: string; text?: string | null }): React.ReactElement {
  // Always in the page, so a screen reader hears the message when it appears.
  return <p id={id} className={styles.error} aria-live="polite">{text}</p>;
}

export function EmailField({ id, label, value, onChange, error }: FieldProps): React.ReactElement {
  return (
    <div className="margin-bottom--sm">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="email" dir="ltr" required autoComplete="email" className={clsx('input', error && styles.bad)}
        aria-invalid={Boolean(error)} aria-describedby={`${id}-error`}
        value={value} onChange={(e) => onChange(e.target.value)} />
      <FieldError id={`${id}-error`} text={error} />
    </div>
  );
}

/** A new-password field with a show/hide button and the length rule in view. */
export function NewPasswordField({ id, label, value, onChange, error, t }: FieldProps & { t: AuthCopy }): React.ReactElement {
  const [shown, setShown] = useState(false);
  return (
    <div className="margin-bottom--sm">
      <label htmlFor={id}>{label}</label>
      <div className={styles.passwordRow} dir="ltr">
        <input id={id} type={shown ? 'text' : 'password'} required minLength={MIN_PASSWORD} autoComplete="new-password"
          autoCapitalize="none" spellCheck={false} className={clsx('input', error && styles.bad)}
          aria-invalid={Boolean(error)} aria-describedby={`${id}-hint ${id}-error`}
          value={value} onChange={(e) => onChange(e.target.value)} />
        <button type="button" className={clsx(styles.eye, shown && styles.eyeOff)} aria-label={shown ? t.hide : t.show}
          title={shown ? t.hide : t.show} aria-controls={id} onClick={() => setShown((s) => !s)}>
          <Icon name="eye" size={22} accent={false} />
        </button>
      </div>
      <p id={`${id}-hint`} className={styles.hint}>{t.passwordHint}</p>
      <FieldError id={`${id}-error`} text={error} />
    </div>
  );
}

/** Google's own G mark on a plain button, as its sign-in branding rules ask. */
export function GoogleButton({ label, onClick, disabled }: { label: string; onClick: () => void; disabled?: boolean }): React.ReactElement {
  return (
    <button type="button" className={clsx('button button--block', styles.google)} onClick={onClick} disabled={disabled}>
      <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
      </svg>
      {label}
    </button>
  );
}

/** The line under the submit button: what creating an account agrees to. */
export function Consent({ children }: { children: React.ReactNode }): React.ReactElement {
  return <p className={styles.consent}>{children}</p>;
}

export function OrDivider({ text }: { text: string }): React.ReactElement {
  return <p className={styles.or}><span>{text}</span></p>;
}

export function RoleOption({ value, label, note, checked, onSelect }: { value: string; label: string; note: string; checked: boolean; onSelect: () => void }): React.ReactElement {
  return (
    <div className={styles.role}>
      <label className="auth-tap-target">
        <input type="radio" name="role" value={value} checked={checked} onChange={onSelect} aria-describedby={`role-${value}-note`} />
        {label}
      </label>
      <p id={`role-${value}-note`} className={styles.hint}>{note}</p>
    </div>
  );
}
