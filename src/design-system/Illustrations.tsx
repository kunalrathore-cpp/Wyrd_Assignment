import type { ReactNode } from 'react';
import { cx } from './cx';
import styles from './Illustrations.module.css';

export type MedallionTone = 'ochre' | 'sage' | 'sky' | 'amber' | 'clay' | 'gold';

/** Rounded warm pastel icon medallion used across KPI and action cards. */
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
  caption = 'ready',
}: {
  percent: number;
  caption?: string;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const radius = 29;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className={styles.ringWrap} role="img" aria-label={`${clamped}% ${caption}`}>
      <svg className={styles.ringSvg} width="72" height="72" viewBox="0 0 72 72" aria-hidden="true">
        <defs>
          <linearGradient id="wyrdPulseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-primary)" />
            <stop offset="100%" stopColor="var(--brand-gold-bright)" />
          </linearGradient>
        </defs>
        <circle className={styles.ringTrack} cx="36" cy="36" r={radius} />
        <circle
          className={styles.ringFill}
          cx="36"
          cy="36"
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

/** Accent-adaptive studio horizon artwork inside the sidebar. */
export function SidebarStudioArtwork() {
  return (
    <svg
      className={styles.sidebarArt}
      width="220"
      height="96"
      viewBox="0 0 220 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sbSky" x1="0" y1="0" x2="220" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--art-sky-start)" />
          <stop offset="100%" stopColor="var(--art-sky-end)" />
        </linearGradient>
        <linearGradient id="sbHill" x1="0" y1="60" x2="220" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--art-hill)" stopOpacity="0.65" />
          <stop offset="100%" stopColor="var(--art-sky-end)" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <rect width="220" height="96" rx="8" fill="url(#sbSky)" />
      <circle cx="174" cy="26" r="14" fill="var(--brand-gold-bright)" fillOpacity="0.94" />
      <circle cx="174" cy="26" r="22" fill="var(--brand-gold-bright)" fillOpacity="0.22" />
      <path d="M18 30c6-5 16-5 22 0h9c4-4 11-4 15 0H18Z" fill="#ffffff" fillOpacity="0.16" />
      <path d="M0 74c36-16 76-11 114 2 34 11 72 4 106-10v30H0V74Z" fill="url(#sbHill)" />
      <rect x="64" y="34" width="92" height="48" rx="7" fill="var(--bg-surface-elevated)" />
      <rect x="72" y="42" width="44" height="5" rx="2.5" fill="var(--brand-primary)" />
      <rect x="72" y="52" width="74" height="4.5" rx="2" fill="var(--border-strong)" />
      <rect x="72" y="61" width="58" height="4.5" rx="2" fill="var(--border)" />
      <rect x="130" y="65" width="18" height="10" rx="4" fill="var(--brand-gold-bright)" />
      <circle cx="144" cy="43" r="4.5" fill="var(--status-success-text)" />
    </svg>
  );
}

/** Accent-adaptive desk illustration for the Home greeting banner. */
export function HeroDeskIllustration() {
  return (
    <svg
      className={styles.heroIllus}
      width="210"
      height="112"
      viewBox="0 0 210 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse cx="105" cy="92" rx="82" ry="12" fill="var(--tint-ochre-bg)" />
      <path d="M38 88c16-22 36-33 67-33s51 11 67 33H38Z" fill="var(--bg-gold-soft)" />
      <circle cx="164" cy="24" r="13" fill="var(--brand-gold-bright)" fillOpacity="0.92" />
      <rect
        x="52"
        y="30"
        width="96"
        height="58"
        rx="9"
        fill="var(--bg-surface-elevated)"
        stroke="var(--border-strong)"
        strokeWidth="2"
      />
      <rect x="52" y="30" width="96" height="15" rx="9" fill="var(--bg-sidebar-start)" />
      <circle cx="64" cy="37.5" r="2.5" fill="var(--brand-gold-bright)" />
      <circle cx="72" cy="37.5" r="2.5" fill="#ffffff" fillOpacity="0.6" />
      <circle cx="80" cy="37.5" r="2.5" fill="#ffffff" fillOpacity="0.6" />
      <rect x="63" y="53" width="42" height="6" rx="3" fill="var(--ink)" fillOpacity="0.82" />
      <rect x="63" y="64" width="60" height="5" rx="2.5" fill="var(--border-strong)" />
      <rect x="63" y="74" width="36" height="5" rx="2.5" fill="var(--brand-primary)" fillOpacity="0.8" />
      <rect
        x="114"
        y="64"
        width="24"
        height="14"
        rx="5"
        fill="var(--tint-ochre-bg)"
        stroke="var(--tint-ochre-icon)"
        strokeWidth="1.5"
      />
      <path
        d="m121 71 3.5 3.5 6.5-6.5"
        stroke="var(--tint-ochre-icon)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="44"
        cy="60"
        r="11"
        fill="var(--tint-ochre-bg)"
        stroke="var(--tint-ochre-icon)"
        strokeWidth="1.5"
      />
      <path d="m41 56 8 4-8 4V56Z" fill="var(--tint-ochre-icon)" />
    </svg>
  );
}
