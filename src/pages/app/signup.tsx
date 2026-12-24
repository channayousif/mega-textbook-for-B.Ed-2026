import React, { useState } from 'react';
import Layout from '@theme/Layout';
import AuthFrame from '@site/src/components/AuthFrame';
import { Consent, EmailField, GoogleButton, NewPasswordField, OrDivider, RoleOption } from '@site/src/components/AuthFields';
import { authCopy, emailLooksValid, passwordLongEnough } from '@site/src/lib/authCopy';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useLocation } from '@docusaurus/router';
import { useAuth } from '@site/src/contexts/AuthContext';
import { getSupabase } from '@site/src/lib/supabase';
import { authErrorMessage } from '@site/src/lib/authErrors';
import { getReturnTo, oauthRedirectTo, loginUrlWithReturnTo } from '@site/src/lib/authRedirect';

type RoleChoice = 'student' | 'teacher';

/**
 * Sign-up page (Spec 002, T026). Google + email/password, optional role choice
 * defaulting to student (FR-001, FR-003). `role` here is a REQUEST - the
 * handle_new_user trigger is the actual control (FR-009, research.md R3).
 */
export default function SignupPage(): React.ReactElement {
  const { i18n, siteConfig } = useDocusaurusContext();
  const location = useLocation();
  const { session, isConfigured } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<RoleChoice>('student');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [awaitingConfirmation, setAwaitingConfirmation] = useState(false);
  const [checked, setChecked] = useState(false);
  const t = authCopy(i18n.currentLocale);
  const stats = siteConfig.customFields?.siteStats as { courses: number; units: number };
  const localePath = (path: string): string => (i18n.currentLocale === 'ur' ? `/ur${path}` : path);
  const emailError = checked && !emailLooksValid(email) ? t.emailError : null;
  const passwordError = checked && !passwordLongEnough(password) ? t.passwordError : null;

  const returnTo = getReturnTo(location.search);

  if (session) {
    if (typeof window !== 'undefined') window.location.assign(returnTo);
    return <Layout title={t.signupTitle}><p>{t.redirecting}</p></Layout>;
  }

  async function handleGoogle(): Promise<void> {
    const supabase = await getSupabase();
    if (!supabase) return;
    setError(null);
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: oauthRedirectTo(location.search) },
    });
    if (oauthError) setError(authErrorMessage(oauthError, i18n.currentLocale));
  }

  async function handleSubmit(evt: React.FormEvent): Promise<void> {
    evt.preventDefault();
    // Say what is wrong beside the field, before anything is sent.
    setChecked(true);
    const firstBad = !emailLooksValid(email) ? 'signup-email' : !passwordLongEnough(password) ? 'signup-password' : null;
    if (firstBad) {
      document.getElementById(firstBad)?.focus();
      return;
    }
    const supabase = await getSupabase();
    if (!supabase) return;
    setError(null);
    setSubmitting(true);
    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { role } },
    });
    setSubmitting(false);
    if (signUpError) {
      setError(authErrorMessage(signUpError, i18n.currentLocale));
      return;
    }
    setAwaitingConfirmation(true);
  }

  if (awaitingConfirmation) {
    return (
      <Layout title={t.checkTitle}>
        <AuthFrame>
          <h1>{t.checkTitle}</h1>
          <p>
            {t.checkBefore}<strong><bdi>{email}</bdi></strong>{t.checkMiddle}
            <a href={loginUrlWithReturnTo(returnTo, 'login')}>{t.checkLink}</a>{t.checkAfter}
          </p>
        </AuthFrame>
      </Layout>
    );
  }

  return (
    <Layout title={t.signupTitle} description={t.signupMeta}>
      <AuthFrame>
        <h1>{t.signupTitle}</h1>
        {/* Counted at build time (#999), so it is never out of date or invented. */}
        <p>{t.proof.replace('{courses}', String(stats.courses)).replace('{units}', String(stats.units))}</p>

        {!isConfigured && (
          <div className="alert alert--warning" role="status">
            {t.signupUnavailable}
          </div>
        )}

        {error && (
          <div className="alert alert--danger" role="alert" aria-live="assertive">
            {error}
          </div>
        )}

        <GoogleButton label={t.google} onClick={handleGoogle} disabled={!isConfigured} />
        <OrDivider text={t.or} />

        <form onSubmit={handleSubmit} noValidate>
          <EmailField id="signup-email" label={t.email} value={email} onChange={setEmail} error={emailError} />
          <NewPasswordField id="signup-password" label={t.password} value={password} onChange={setPassword} error={passwordError} t={t} />

          <fieldset className="margin-bottom--md">
            <legend>{t.roleLegend}</legend>
            <RoleOption value="student" label={t.student} note={t.studentNote} checked={role === 'student'} onSelect={() => setRole('student')} />
            <RoleOption value="teacher" label={t.teacher} note={t.teacherNote} checked={role === 'teacher'} onSelect={() => setRole('teacher')} />
          </fieldset>

          <button
            type="submit"
            className="button button--primary button--block"
            disabled={!isConfigured || submitting}
          >
            {submitting ? t.creating : t.create}
          </button>
          <Consent>
            {t.consentBefore}<a href={localePath('/terms')}>{t.terms}</a>{t.consentMiddle}<a href={localePath('/privacy')}>{t.privacy}</a>{t.consentAfter}
          </Consent>
        </form>

        <p className="margin-top--md">
          <a href={loginUrlWithReturnTo(returnTo, 'login')}>{t.haveAccount}</a>
        </p>
      </AuthFrame>
    </Layout>
  );
}
