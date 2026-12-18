import type { ReactNode } from 'react';
import { cx } from '../cx';
import styles from './TableRow.module.css';

export interface TableRowProps {
  title: string;
  subtitle?: string;
  leading?: ReactNode;
  tags?: ReactNode;
  metric?: string;
  metaRight?: string;
  highlight?: 'none' | 'danger' | 'warning';
  onClick?: () => void;
  rowAction?: ReactNode;
  className?: string;
}

/** Shared horizontal row anatomy across Projects, Clients, Finance, Hiring, and Sales. */
export function TableRow({
  title,
  subtitle,
  leading,
  tags,
  metric,
  metaRight,
  highlight = 'none',
  onClick,
  rowAction,
  className,
}: TableRowProps) {
  const classes = cx(
    styles.row,
    highlight !== 'none' && styles[`highlight_${highlight}`],
    Boolean(onClick) && styles.clickable,
    className,
  );

  const inner = (
    <>
      <span className={styles.main}>
        {leading && <span className={styles.leading}>{leading}</span>}
        <span className={styles.titleGroup}>
          <span className={styles.title}>{title}</span>
          {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
        </span>
      </span>

      <span className={styles.tags}>{tags}</span>

      <span className={styles.trailing}>
        {metric && <span className={styles.metric}>{metric}</span>}
        {metaRight && <span className={styles.due}>{metaRight}</span>}
      </span>
    </>
  );

  return (
    <div className={styles.rowWrap}>
      {onClick ? (
        <button type="button" className={classes} onClick={onClick}>
          {inner}
        </button>
      ) : (
        <div className={classes}>{inner}</div>
      )}
      {rowAction && <div className={styles.rowAction}>{rowAction}</div>}
    </div>
  );
}
