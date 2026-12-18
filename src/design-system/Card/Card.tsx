import type { ReactNode } from 'react';
import { cx } from '../cx';
import styles from './Card.module.css';

export type CardTone = 'default' | 'hero' | 'ochre' | 'sage' | 'sky' | 'amber' | 'clay';
export type CardPadding = 'sm' | 'md' | 'lg';

export interface CardProps {
  tone?: CardTone;
  padding?: CardPadding;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  headerAction?: ReactNode;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
}

/** Surface container with hero espresso gradient and warm sunlit tint variants. */
export function Card({
  tone = 'default',
  padding = 'md',
  eyebrow,
  title,
  subtitle,
  headerAction,
  onClick,
  className,
  children,
}: CardProps) {
  const toneClass =
    tone === 'hero' ? styles.hero : tone !== 'default' ? styles[`tint_${tone}`] : undefined;

  const classes = cx(
    styles.card,
    styles[`pad_${padding}`],
    toneClass,
    Boolean(onClick) && styles.interactive,
    className,
  );

  const content = (
    <>
      {(eyebrow || title || subtitle || headerAction) && (
        <div className={styles.header}>
          <div className={styles.titleBlock}>
            {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
            {title && <h3 className={styles.title}>{title}</h3>}
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          {headerAction && <div className={styles.headerRight}>{headerAction}</div>}
        </div>
      )}
      <div className={styles.body}>{children}</div>
    </>
  );

  if (onClick) {
    return (
      <button type="button" className={classes} onClick={onClick}>
        {content}
      </button>
    );
  }

  return <section className={classes}>{content}</section>;
}
