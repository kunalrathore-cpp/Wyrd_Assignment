import { useCallback, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'wyrd-os-cleared';

function readClearedFromStorage(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((entry): entry is string => typeof entry === 'string');
    }
  } catch {
    // Ignore storage read/parse errors
  }
  return [];
}

function writeClearedToStorage(ids: readonly string[]): void {
  try {
    if (ids.length === 0) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    }
  } catch {
    // Ignore restricted storage write errors
  }
}

/**
 * Shared persisted completion state across Home, Sidebar badge counts, and Module views,
 * keeping sprint momentum consistent across view switches, page reloads, and browser tabs.
 */
export function useClearedItems() {
  const [clearedIds, setClearedIds] = useState<string[]>(readClearedFromStorage);
  const [celebrationNote, setCelebrationNote] = useState<{ id: string; title: string } | null>(
    null,
  );

  useEffect(() => {
    writeClearedToStorage(clearedIds);
  }, [clearedIds]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      setClearedIds(readClearedFromStorage());
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const clearedSet = useMemo(() => new Set(clearedIds), [clearedIds]);

  const markCleared = useCallback((id: string, title: string) => {
    setClearedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setCelebrationNote({ id, title });
  }, []);

  const restoreItem = useCallback((id: string) => {
    setClearedIds((prev) => prev.filter((entry) => entry !== id));
    setCelebrationNote((prev) => (prev?.id === id ? null : prev));
  }, []);

  const resetCleared = useCallback(() => {
    setClearedIds([]);
    setCelebrationNote(null);
  }, []);

  return {
    clearedIds,
    clearedSet,
    celebrationNote,
    markCleared,
    restoreItem,
    resetCleared,
  };
}
