import { useRef, type KeyboardEvent } from 'react';
import { cx } from '../cx';
import styles from './Tabs.module.css';

export interface TabItem<T extends string = string> {
  id: T;
  label: string;
  count?: number;
}

export interface TabsProps<T extends string = string> {
  ariaLabel: string;
  items: readonly TabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
  variant?: 'pill' | 'underline';
  className?: string;
}

/** Keyboard-accessible tab bar supporting pill and underline variants. */
export function Tabs<T extends string = string>({
  ariaLabel,
  items,
  activeId,
  onChange,
  variant = 'pill',
  className,
}: TabsProps<T>) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (items.length === 0) return;
    let nextIndex = index;

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % items.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = items.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const target = items[nextIndex];
    if (target) {
      onChange(target.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cx(
        styles.tabList,
        variant === 'pill' ? styles.pillList : styles.underlineList,
        className,
      )}
    >
      {items.map((item, index) => {
        const isActive = item.id === activeId;
        return (
          <button
            key={item.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            className={cx(
              styles.tab,
              variant === 'pill' ? styles.pillTab : styles.underlineTab,
              isActive && (variant === 'pill' ? styles.pillTabActive : styles.underlineTabActive),
            )}
            onClick={() => onChange(item.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            <span>{item.label}</span>
            {item.count !== undefined && <span className={styles.count}>{item.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
