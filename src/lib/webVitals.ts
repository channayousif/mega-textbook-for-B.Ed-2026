/**
 * How fast pages are for real readers (#1007): the three Core Web Vitals, sent to the site's existing
 * Google Analytics. The library (about 3 KB) loads after the page has finished, and the readings it
 * missed are still in the browser's buffer.
 */
import { trackEvent } from './analytics';

type Metric = { name: string; value: number; delta: number; id: string; rating: string };

/** The kind of page, so slow templates show up without a report line for every topic. */
export function pageType(pathname: string): string {
  const p = pathname.replace(/^\/ur(?=\/|$)/, '') || '/';
  if (p === '/') return 'home';
  if (p.startsWith('/app')) return 'app';
  if (/\/topic-\d+\/?$/.test(p)) return 'topic';
  if (/\/unit-assessment\/?$/.test(p)) return 'assessment';
  if (/\/unit-\d+\/?$/.test(p)) return 'unit';
  if (p.startsWith('/licence')) return 'licence';
  return 'other';
}

/** The page address is the one the visit started on: a reading can arrive after the reader has moved on. */
export function vitalParams(m: Metric, start: { href: string; pathname: string }): Record<string, unknown> {
  // Google Analytics adds up whole numbers best, and a layout shift is a fraction, so it is sent in thousandths.
  const whole = (n: number) => Math.round(m.name === 'CLS' ? n * 1000 : n);
  return {
    value: whole(m.delta), metric_id: m.id, metric_value: whole(m.value), metric_rating: m.rating,
    page_type: pageType(start.pathname), page_location: start.href,
  };
}

export function reportWebVitals(): void {
  const start = { href: window.location.href, pathname: window.location.pathname };
  const send = (m: Metric): void => trackEvent(m.name, vitalParams(m, start));
  const load = (): void => {
    void import('web-vitals').then(({ onCLS, onINP, onLCP }) => { onCLS(send); onINP(send); onLCP(send); }).catch(() => undefined);
  };
  if (document.readyState === 'complete') load();
  else window.addEventListener('load', () => setTimeout(load, 0), { once: true });
}
