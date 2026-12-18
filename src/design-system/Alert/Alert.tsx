import type { ReactNode } from 'react';
import { cx } from '../cx';
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  InfoIcon,
  MessageQuoteIcon,
} from '../Icons';
import styles from './Alert.module.css';

export type AlertTone = 'danger' | 'warning' | 'info' | 'success' | 'quote';

export interface AlertProps {
  tone?: AlertTone;
  title: string;
  description?: string;
  action?: ReactNode;
  children?: ReactNode;
  className?: string;
}

function getDefaultIcon(tone: AlertTone) {
  switch (tone) {
    case 'danger':
    case 'warning':
      return <AlertTriangleIcon />;
    case 'success':
      return <CheckCircleIcon />;
    case 'quote':
      return <MessageQuoteIcon />;
    case 'info':
      return <InfoIcon />;
  }
}

/** Callout banner for critical blockers, status updates, and highlighted client quotes. */
export function Alert({
  tone = 'info',
  title,
  description,
  action,
  children,
  className,
}: AlertProps) {
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      className={cx(styles.alert, styles[tone], className)}
    >
      <div className={styles.left}>
        <span className={styles.icon}>{getDefaultIcon(tone)}</span>
        <div className={styles.content}>
          <p className={styles.title}>{title}</p>
          {description && <p className={styles.description}>{description}</p>}
          {children}
        </div>
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
