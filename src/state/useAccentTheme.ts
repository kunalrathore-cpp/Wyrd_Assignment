import { useCallback, useEffect, useState } from 'react';
import { isValidAccentTheme, type AccentThemeId } from '../design-system/accentThemes';

const STORAGE_KEY = 'wyrd-os-accent';
const DEFAULT_ACCENT: AccentThemeId = 'gold';

function getInitialAccent(): AccentThemeId {
  if (typeof window === 'undefined') return DEFAULT_ACCENT;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidAccentTheme(saved)) return saved;
  } catch {
    // Ignore restricted storage errors
  }
  return DEFAULT_ACCENT;
}

/**
 * Manages persisted 5-colour Accent Theme switching across both Light and Dark modes,
 * with cross-tab synchronization.
 */
export function useAccentTheme(): [AccentThemeId, (nextAccent: AccentThemeId) => void] {
  const [accent, setAccentState] = useState<AccentThemeId>(getInitialAccent);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
    try {
      window.localStorage.setItem(STORAGE_KEY, accent);
    } catch {
      // Ignore storage write errors
    }
  }, [accent]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      if (isValidAccentTheme(event.newValue)) {
        setAccentState(event.newValue);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const setAccent = useCallback((nextAccent: AccentThemeId) => {
    document.documentElement.setAttribute('data-accent', nextAccent);
    setAccentState(nextAccent);
  }, []);

  return [accent, setAccent];
}
