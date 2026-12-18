import type { ReactNode } from 'react';
import { cx } from './cx';
import styles from './Illustrations.module.css';

export type MedallionTone = 'rose' | 'sage' | 'sky' | 'amber' | 'lavender' | 'plum';

/** Rounded pastel icon medallion used across KPI and action cards. */
export function IconMedallion({
  tone,
  children,
  className,
}: {
  tone: MedallionTone;
  children: ReactNode;
  className?: string;
}) {
  return <span className={cx(styles.medallion, styles[`medallion_${tone}`], className)}>{children}</span>;
}

/** Smooth circular SVG progress ring showing real-time daily sprint readiness. */
export function StudioPulseRing({
  percent,
  caption = 'readiness',
}: {
  percent: number;
  caption?: string;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className={styles.ringWrap} role="img" aria-label={`${clamped}% ${caption}`}>
      <svg className={styles.ringSvg} viewBox="0 0 78 78" aria-hidden="true">
        <defs>
          <linearGradient id="wyrdPulseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-primary)" />
            <stop offset="100%" stopColor="var(--brand-gold)" />
          </linearGradient>
        </defs>
        <circle className={styles.ringTrack} cx="39" cy="39" r={radius} />
        <circle
          className={styles.ringFill}
          cx="39"
          cy="39"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className={styles.ringCenter}>
        <span className={styles.ringPercent}>{clamped}%</span>
        <span className={styles.ringCaption}>{caption}</span>
      </div>
    </div>
  );
}

/** Warm illustrated studio clapper & horizon card inside the Plum sidebar. */
export function SidebarStudioArtwork() {
  return (
    <svg
      className={styles.sidebarArt}
      viewBox="0 0 220 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sbSky" x1="0" y1="0" x2="220" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#722343" />
          <stop offset="100%" stopColor="#3c0f22" />
        </linearGradient>
        <linearGradient id="sbHill" x1="0" y1="70" x2="220" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9b3d60" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#2d0918" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <rect width="220" height="112" rx="10" fill="url(#sbSky)" />
      <circle cx="174" cy="30" r="16" fill="#f5c400" fillOpacity="0.92" />
      <circle cx="174" cy="30" r="24" fill="#f5c400" fillOpacity="0.18" />
      <path d="M18 36c6-6 18-6 24 0h10c4-4 12-4 16 0H18Z" fill="#fff" fillOpacity="0.14" />
      <path d="M0 86c36-18 76-12 114 2 34 12 72 4 106-12v36H0V86Z" fill="url(#sbHill)" />
      <rect x="64" y="42" width="92" height="54" rx="8" fill="#fdf7f4" />
      <rect x="72" y="51" width="44" height="6" rx="3" fill="#5e1935" />
      <rect x="72" y="62" width="74" height="5" rx="2.5" fill="#d3c4ca" />
      <rect x="72" y="72" width="58" height="5" rx="2.5" fill="#e8dfe2" />
      <rect x="130" y="77" width="18" height="11" rx="4" fill="#f5c400" />
      <circle cx="144" cy="52" r="5" fill="#25683f" />
    </svg>
  );
}

/** Friendly desk & studio calendar illustration for the Home greeting banner. */
export function HeroDeskIllustration() {
  return (
    <svg
      className={styles.heroIllus}
      viewBox="0 0 210 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse cx="105" cy="96" rx="84" ry="14" fill="var(--tint-rose-bg)" />
      <path d="M36 92c16-24 38-36 69-36s53 12 69 36H36Z" fill="var(--tint-amber-bg)" />
      <circle cx="164" cy="28" r="14" fill="var(--brand-gold)" fillOpacity="0.88" />
      <rect x="52" y="34" width="96" height="60" rx="10" fill="var(--bg-surface-elevated)" stroke="var(--border-strong)" strokeWidth="2" />
      <rect x="52" y="34" width="96" height="16" rx="10" fill="var(--brand-primary)" />
      <circle cx="64" cy="42" r="2.5" fill="#f5c400" />
      <circle cx="72" cy="42" r="2.5" fill="#fff" fillOpacity="0.6" />
      <circle cx="80" cy="42" r="2.5" fill="#fff" fillOpacity="0.6" />
      <rect x="63" y="58" width="42" height="7" rx="3.5" fill="var(--ink)" fillOpacity="0.8" />
      <rect x="63" y="70" width="60" height="5" rx="2.5" fill="var(--border-strong)" />
      <rect x="63" y="80" width="36" height="5" rx="2.5" fill="var(--status-success-text)" fillOpacity="0.7" />
      <rect x="114" y="69" width="24" height="15" rx="5" fill="var(--tint-sage-bg)" stroke="var(--tint-sage-icon)" strokeWidth="1.5" />
      <path d="m121 76 3.5 3.5 6.5-6.5" stroke="var(--tint-sage-icon)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="44" cy="64" r="11" fill="var(--tint-sky-bg)" stroke="var(--tint-sky-icon)" strokeWidth="1.5" />
      <path d="m41 60 8 4-8 4V60Z" fill="var(--tint-sky-icon)" />
    </svg>
  );
}
