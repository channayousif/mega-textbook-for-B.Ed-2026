import React, { useState } from 'react';
import { translate } from '@docusaurus/Translate';
import styles from './styles.module.css';

import hec from '@site/static/img/logos/hec.webp';
import sindhUniversity from '@site/static/img/logos/university-of-sindh.webp';
import sindhGovt from '@site/static/img/logos/sindh-govt.webp';
import steda from '@site/static/img/logos/steda.webp';
import gec from '@site/static/img/logos/gec.webp';
import adtti from '@site/static/img/logos/adtti.webp';
import detrc from '@site/static/img/logos/detrc.webp';
import pite from '@site/static/img/logos/pite.webp';

const LOGOS = [
  { src: hec, w: 130, h: 144, name: 'HEC', alt: 'Higher Education Commission (HEC)' },
  { src: sindhUniversity, w: 129, h: 144, name: 'University of Sindh', alt: 'University of Sindh' },
  { src: sindhGovt, w: 117, h: 144, name: 'Government of Sindh', alt: 'Government of Sindh' },
  { src: steda, w: 474, h: 111, name: 'STEDA', alt: 'STEDA' },
  { src: gec, w: 143, h: 144, name: 'GEC Sindh', alt: 'Government Elementary Colleges, Sindh' },
  { src: adtti, w: 138, h: 144, name: 'ADTTI', alt: 'Additional Director, TTIs' },
  { src: detrc, w: 144, h: 144, name: 'DETRC', alt: 'DETRC' },
  { src: pite, w: 189, h: 144, name: 'PITE Sindh', alt: 'PITE Sindh' },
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
  const [paused, setPaused] = useState(false);
  const label = translate({ id: 'partners.label', message: 'Supporting:' });
  const set = (hidden: boolean) => (
    <ul className={styles.set} aria-hidden={hidden || undefined}>
      {LOGOS.map((logo) => (
        <li key={logo.alt}><img src={logo.src} width={logo.w} height={logo.h} alt={hidden ? '' : logo.alt} title={logo.alt} loading="lazy" /><span className={styles.name} aria-hidden="true" lang="en">{logo.name}</span></li>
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
