import React, { useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import AuthFrame from '@site/src/components/AuthFrame';
import { EmailField, NewPasswordField } from '@site/src/components/AuthFields';
import { authCopy, emailLooksValid, passwordLongEnough } from '@site/src/lib/authCopy';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useAuth } from '@site/src/contexts/AuthContext';
import { getSupabase } from '@site/src/lib/supabase';
import { authErrorMessage } from '@site/src/lib/authErrors';

/**
 * Password recovery (Spec 002, T034). Two modes on one page:
 *
 * - Request mode (default): email -> resetPasswordForEmail. ALWAYS reports the
 *   same success message regardless of whether the account exists - this is
 *   deliberate (contracts/auth-operations.md §A: "always reports success - no
 *   account enumeration"). The one exception is a rate-limit error, which is
 *   safe to surface distinctly because it reveals nothing about the account.
 * - Recovery mode: entered when supabase-js fires the `PASSWORD_RECOVERY` auth
 *   event (the user arrived via the emailed link, GoTrue's /verify already
 *   exchanged the token for a session). Shows a new-password form and calls
 *   updateUser({ password }).
 */
export default function ResetPage(): React.ReactElement {
  const { i18n } = useDocusaurusContext();
  const { isConfigured } = useAuth();
  const [recoveryMode, setRecoveryMode] = useState(false);
  const t = authCopy(i18n.currentLocale);
  const [checkedEmail, setCheckedEmail] = useState(false);
  const [checkedPassword, setCheckedPassword] = useState(false);

  const [email, setEmail] = useState('');
  const [requestSubmitting, setRequestSubmitting] = useState(false);
  const [requestError, setRequestError] = useState<string | null>(null);
  const [requestSent, setRequestSent] = useState(false);

  const [password, setPassword] = useState('');
  const [passwordSubmitting, setPasswordSubmitting] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordUpdated, setPasswordUpdated] = useState(false);

  useEffect(() => {
    // Async setup / sync cleanup - see AuthContext.tsx's equivalent comment
    // (T060: getSupabase() is async since it dynamic-imports supabase-js).
    let cancelled = false;
    let unsubscribe = (): void => {};
    (async () => {
      const supabase = await getSupabase();
      if (!supabase || cancelled) return;
      const { data: sub } = supabase.auth.onAuthStateChange((event) => {
        if (event === 'PASSWORD_RECOVERY') setRecoveryMode(true);
      });
      unsubscribe = () => sub.subscription.unsubscribe();
      if (cancelled) unsubscribe();
    })();
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  async function handleRequest(evt: React.FormEvent): Promise<void> {
    evt.preventDefault();
    setCheckedEmail(true);
    if (!emailLooksValid(email)) {
      document.getElementById('reset-email')?.focus();
      return;
    }
    const supabase = await getSupabase();
    if (!supabase) return;
    setRequestError(null);
    setRequestSubmitting(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/app/reset`,
    });
    setRequestSubmitting(false);

    // Only a rate-limit error is shown distinctly - it reveals nothing about
    // whether the account exists. Every other outcome, including a genuine
    // failure for a non-existent account, reports the same uniform success.
    if (error && (error.status === 429 || (error as { code?: string }).code === 'over_request_rate_limit')) {
      setRequestError(authErrorMessage(error, i18n.currentLocale));
      return;
    }
    setRequestSent(true);
  }

  async function handleSetPassword(evt: React.FormEvent): Promise<void> {
    evt.preventDefault();
    setCheckedPassword(true);
    if (!passwordLongEnough(password)) {
      document.getElementById('new-password')?.focus();
      return;
    }
    const supabase = await getSupabase();
    if (!supabase) return;
    setPasswordError(null);
    setPasswordSubmitting(true);
    const { error } = await supabase.auth.updateUser({ password });
    setPasswordSubmitting(false);
    if (error) {
      setPasswordError(authErrorMessage(error, i18n.currentLocale));
      return;
    }
    setPasswordUpdated(true);
  }

  if (recoveryMode) {
    return (
      <Layout title={t.setTitle}>
        <AuthFrame>
          <h1>{t.setTitle}</h1>

          {passwordUpdated ? (
            <div className="alert alert--success" role="status">
              {t.changed}<a href="/">{t.continue}</a>
            </div>
          ) : (
            <form onSubmit={handleSetPassword} noValidate>
              {passwordError && (
                <div className="alert alert--danger" role="alert" aria-live="assertive">
                  {passwordError}
                </div>
              )}
              <NewPasswordField id="new-password" label={t.newPassword} value={password} onChange={setPassword} t={t}
                error={checkedPassword && !passwordLongEnough(password) ? t.passwordError : null} onBlur={() => password && setCheckedPassword(true)} />
              <button
                type="submit"
                className="button button--primary button--block"
                disabled={!isConfigured || passwordSubmitting}
              >
                {passwordSubmitting ? t.saving : t.setPassword}
              </button>
            </form>
          )}
        </AuthFrame>
      </Layout>
    );
  }

  return (
    <Layout title={t.resetTitle}>
      <AuthFrame>
        <h1>{t.resetTitle}</h1>

        {requestSent ? (
          <div className="alert alert--success" role="status">
            {t.resetSent}
          </div>
        ) : (
          <form onSubmit={handleRequest} noValidate>
            {requestError && (
              <div className="alert alert--danger" role="alert" aria-live="assertive">
                {requestError}
              </div>
            )}
            <EmailField id="reset-email" label={t.email} value={email} onChange={setEmail}
              error={checkedEmail && !emailLooksValid(email) ? t.emailError : null} onBlur={() => email && setCheckedEmail(true)} />
            <button
              type="submit"
              className="button button--primary button--block"
              disabled={!isConfigured || requestSubmitting}
            >
              {requestSubmitting ? t.sending : t.sendLink}
            </button>
          </form>
        )}

        <p className="margin-top--md">
          <a href="/app/login">{t.back}</a>
        </p>
      </AuthFrame>
    </Layout>
  );
}
