/**
 * Homepage sign-up invitation (owner, 2026-11-23). Once the reader has scrolled past the hero, a
 * slim fixed bottom banner asks a
 * signed-out visitor to create a free account or sign in. It is not a dialog: no backdrop,
 * no focus trap, and it never blocks the reading. The close button remembers the choice in
 * localStorage on this device; the banner reappears for the next visitor, and for this one
 * after the versioned key is bumped.
 *
 * Rendered client-side only. `show` starts false so the server and the first client render
 * agree, and localStorage is read in an effect. Signed-in visitors (a Supabase session)
 * never see it; they get the returning-visitor strip instead.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from '@docusaurus/router';
import clsx from 'clsx';
import { useAuth } from '@site/src/contexts/AuthContext';
import { trackEvent } from '@site/src/lib/analytics';
import { loginUrlWithReturnTo } from '@site/src/lib/authRedirect';
import { readHomeCtaDismissed, saveHomeCtaDismissed } from '@site/src/lib/homeCta';
import Icon from '@site/src/components/icons/Icon';
import { COPY } from './copy';
import styles from './HomeCtaBanner.module.css';

/** Screens scrolled before the invitation rises: the hero has been read and left behind (#993). */
const AFTER_SCREENS = 0.9;

type Props = {
  c: (typeof COPY)['en'] | (typeof COPY)['ur'];
  locale: 'en' | 'ur';
};

export default function HomeCtaBanner({ c, locale }: Props): React.ReactElement | null {
  const { session, loading } = useAuth();
  const { pathname } = useLocation();
  const [show, setShow] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  const visible = show && !loading && !session;

  useEffect(() => {
    if (loading || session) return undefined;
    if (readHomeCtaDismissed()) return undefined;
    const check = () => {
      if (window.scrollY < window.innerHeight * AFTER_SCREENS) return;
      window.removeEventListener('scroll', check);
      setShow(true);
      trackEvent('home_cta_show', { locale });
    };
    window.addEventListener('scroll', check, { passive: true });
    check(); // the browser may have restored an earlier scroll position
    return () => window.removeEventListener('scroll', check);
  }, [loading, session, locale]);

  // Reserve the strip the fixed banner covers so the footer is not left under it. The strip is the
  // banner's measured height (it wraps to more lines on a narrow screen or in Urdu), kept current
  // by a ResizeObserver, not a guess per breakpoint.
  useEffect(() => {
    if (!visible) return undefined;
    const root = document.documentElement;
    root.setAttribute('data-cta', '1');
    const el = bannerRef.current;
    const measure = () => {
      if (el) root.style.setProperty('--cta-banner-h', `${Math.ceil(el.getBoundingClientRect().height)}px`);
    };
    measure();
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    if (el && ro) ro.observe(el);
    return () => {
      ro?.disconnect();
      root.removeAttribute('data-cta');
      root.style.removeProperty('--cta-banner-h');
    };
  }, [visible]);

  const dismiss = useCallback((source: 'close' | 'escape') => {
    saveHomeCtaDismissed();
    setShow(false);
    trackEvent('home_cta_dismiss', { source, locale });
    // Keep a keyboard user from landing on <body> once the banner is gone.
    const main = document.querySelector('main');
    if (main) {
      main.setAttribute('tabindex', '-1');
      main.focus({ preventScroll: true });
    }
  }, [locale]);

  useEffect(() => {
    if (!visible) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !e.defaultPrevented) dismiss('escape');
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [visible, dismiss]);

  if (!visible) return null;

  return (
    <div
      ref={bannerRef}
      className={styles.banner}
      role="region"
      aria-label={c.cta_banner_label}
      dir={locale === 'ur' ? 'rtl' : 'ltr'}
    >
      <p className={styles.text}>
        <strong className={styles.lead}>{c.cta_banner_lead}</strong>
        {c.cta_banner_text}
      </p>
      <div className={styles.actions}>
        {/* Plain anchors, like the navbar auth widget: Docusaurus <Link> would prefix
            the locale baseUrl and add a trailing slash to these auth URLs. */}
        <a
          className={clsx('button', styles.signup)}
          href={loginUrlWithReturnTo(pathname, 'signup')}
          onClick={() => trackEvent('home_cta_click', { cta: 'signup', locale })}
        >
          {c.cta_banner_signup}
        </a>
        <a
          className={clsx('button', styles.signin)}
          href={loginUrlWithReturnTo(pathname, 'login')}
          onClick={() => trackEvent('home_cta_click', { cta: 'signin', locale })}
        >
          {c.cta_banner_signin}
        </a>
      </div>
      <button
        type="button"
        className={styles.close}
        aria-label={c.cta_banner_close}
        onClick={() => dismiss('close')}
      >
        <Icon name="close" size={18} accent={false} />
      </button>
    </div>
  );
}
