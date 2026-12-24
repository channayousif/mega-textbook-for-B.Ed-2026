import React, { useState } from 'react';
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl';
import { translate } from '@docusaurus/Translate';
import styles from './styles.module.css';


// Paths, not imports: the bundler writes an imported image under 10 KB into the main script, which every page loads.
const LOGOS = [
  { src: '/img/logos/hec.webp', w: 130, h: 144, name: 'HEC', alt: 'Higher Education Commission (HEC)' },
  { src: '/img/logos/university-of-sindh.webp', w: 129, h: 144, name: 'University of Sindh', alt: 'University of Sindh' },
  { src: '/img/logos/sindh-govt.webp', w: 117, h: 144, name: 'Government of Sindh', alt: 'Government of Sindh' },
  { src: '/img/logos/steda.webp', w: 474, h: 111, name: 'STEDA', alt: 'STEDA' },
  { src: '/img/logos/gec.webp', w: 143, h: 144, name: 'GEC Sindh', alt: 'Government Elementary Colleges, Sindh' },
  { src: '/img/logos/adtti.webp', w: 138, h: 144, name: 'ADTTI', alt: 'Additional Director, TTIs' },
  { src: '/img/logos/detrc.webp', w: 144, h: 144, name: 'DETRC', alt: 'DETRC' },
  { src: '/img/logos/pite.webp', w: 189, h: 144, name: 'PITE Sindh', alt: 'PITE Sindh' },
];

/**
 * Owner request, 2026-11-04: partner logos revolve automatically at the end of the
 * landing page. REEC is left out until the owner supplies a cleaner logo. WCAG 2.2.2 requires a way to stop content that moves for more than five
 * seconds, so it pauses on hover and focus and has a button, and it stands still for
 * readers who ask for reduced motion. The track moves by half its width, so each half
 * must be wider than the band or a gap shows at the end of the cycle: one set, with a
 * name under each logo because most seals cannot be read at this size (#998), is wider than the band,
 * hence two. Only the first is exposed to assistive technology. Fixed image dimensions
 * keep the width steady while lazy images load, or the loop would jump.
 */
export default function LogoCarousel(): React.ReactElement {
  const { withBaseUrl } = useBaseUrlUtils();
  const [paused, setPaused] = useState(false);
  const label = translate({ id: 'partners.label', message: 'Supporting:' });
  const set = (hidden: boolean) => (
    <ul className={styles.set} aria-hidden={hidden || undefined}>
      {LOGOS.map((logo) => (
        <li key={logo.alt}><img src={withBaseUrl(logo.src)} width={logo.w} height={logo.h} alt={hidden ? '' : logo.alt} title={logo.alt} loading="lazy" /><span className={styles.name} aria-hidden="true" lang="en">{logo.name}</span></li>
      ))}
    </ul>
  );
  return (
    <section className={`${styles.band} print-hidden`} aria-label={label}>
      <div className={styles.head}>
        <h2 className={styles.label}>{label}</h2>
        <button type="button" className={styles.pause} aria-pressed={paused} onClick={() => setPaused(!paused)}>
          {paused
            ? translate({ id: 'partners.play', message: 'Play logos' })
            : translate({ id: 'partners.pause', message: 'Pause logos' })}
        </button>
      </div>
      <div className={paused ? `${styles.marquee} ${styles.paused}` : styles.marquee} dir="ltr">
        <div className={styles.track} data-testid="logo-track">{set(false)}{set(true)}</div>
      </div>
    </section>
  );
}
