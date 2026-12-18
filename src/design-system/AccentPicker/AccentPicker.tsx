import { useRef, type KeyboardEvent } from 'react';
import { ACCENT_THEMES, type AccentThemeId } from '../accentThemes';
import { cx } from '../cx';
import styles from './AccentPicker.module.css';

export interface AccentPickerProps {
  value: AccentThemeId;
  onChange: (accent: AccentThemeId) => void;
  className?: string;
}

/**
 * Interactive 5-colour accent switcher functioning seamlessly across both Light and Dark modes.
 */
export function AccentPicker({ value, onChange, className }: AccentPickerProps) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % ACCENT_THEMES.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + ACCENT_THEMES.length) % ACCENT_THEMES.length;
    } else {
      return;
    }

    event.preventDefault();
    const target = ACCENT_THEMES[nextIndex];
    if (target) {
      onChange(target.id);
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="Accent colour theme"
      className={cx(styles.picker, className)}
    >
      {ACCENT_THEMES.map((preset, index) => {
        const isActive = value === preset.id;
        return (
          <button
            key={preset.id}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isActive}
            tabIndex={isActive ? 0 : -1}
            aria-label={`${preset.label} accent theme`}
            title={`${preset.label} — ${preset.tagline}`}
            className={cx(
              styles.swatchButton,
              styles[`swatch_${preset.id}`],
              isActive && styles.swatchActive,
            )}
            onClick={() => onChange(preset.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          />
        );
      })}
    </div>
  );
}
