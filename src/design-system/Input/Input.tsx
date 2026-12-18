import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../cx';
import { CloseIcon } from '../Icons';
import styles from './Input.module.css';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  hideLabel?: boolean;
  hint?: string;
  error?: string;
  leadingIcon?: ReactNode;
  shortcutHint?: string;
  onClear?: () => void;
}

/** Accessible text & search field supporting leading icons, clear button, and key hints. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    label,
    hideLabel = false,
    hint,
    error,
    leadingIcon,
    shortcutHint,
    onClear,
    value,
    className,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hasValue = typeof value === 'string' ? value.length > 0 : Boolean(value);
  const showClear = Boolean(onClear && hasValue);
  const hasTrailingSlot = showClear || Boolean(shortcutHint);

  return (
    <div className={cx(styles.field, className)}>
      {label && (
        <label htmlFor={inputId} className={hideLabel ? 'sr-only' : styles.label}>
          {label}
        </label>
      )}

      <div className={styles.controlWrap}>
        {leadingIcon && <span className={styles.leadingIcon}>{leadingIcon}</span>}

        <input
          ref={ref}
          id={inputId}
          value={value}
          aria-invalid={error ? true : undefined}
          className={cx(
            styles.input,
            Boolean(leadingIcon) && styles.hasLeadingIcon,
            hasTrailingSlot && styles.hasTrailingSlot,
            Boolean(error) && styles.inputInvalid,
          )}
          {...rest}
        />

        {showClear ? (
          <button
            type="button"
            className={styles.clearButton}
            onClick={onClear}
            aria-label={label ? `Clear ${label}` : 'Clear input'}
          >
            <CloseIcon width={13} height={13} />
          </button>
        ) : shortcutHint ? (
          <span className={styles.shortcut} aria-hidden="true">
            {shortcutHint}
          </span>
        ) : null}
      </div>

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className={styles.hint}>{hint}</p>
      ) : null}
    </div>
  );
});
