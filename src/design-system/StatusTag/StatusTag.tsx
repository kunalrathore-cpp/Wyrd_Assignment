import type { ReactNode } from 'react';
import { cx } from '../cx';
import styles from './StatusTag.module.css';

export type StatusTagTone = 'danger' | 'warning' | 'info' | 'success' | 'plum' | 'neutral';

export interface StatusTagProps {
  tone?: StatusTagTone;
  withDot?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Semantic pill badge for ownership (Waiting on Us/Client) and workflow statuses. */
export function StatusTag({
  tone = 'neutral',
  withDot = false,
  icon,
  children,
  className,
}: StatusTagProps) {
  return (
    <span className={cx(styles.tag, styles[tone], className)}>
      {icon ?? (withDot ? <span className={styles.dot} aria-hidden="true" /> : null)}
      <span>{children}</span>
    </span>
  );
}
