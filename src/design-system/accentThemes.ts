export type AccentThemeId = 'gold' | 'emerald' | 'cobalt' | 'terracotta' | 'plum';

export interface AccentThemeMeta {
  id: AccentThemeId;
  label: string;
  lightSwatch: string;
  darkSwatch: string;
  tagline: string;
}

export const ACCENT_THEMES: readonly AccentThemeMeta[] = [
  {
    id: 'gold',
    label: 'Wyrd Gold',
    lightSwatch: '#f5c400',
    darkSwatch: '#f5c400',
    tagline: 'Signature sunlit gold & warm espresso',
  },
  {
    id: 'emerald',
    label: 'Studio Jade',
    lightSwatch: '#207447',
    darkSwatch: '#60d692',
    tagline: 'Crisp emerald sage & forest highlights',
  },
  {
    id: 'cobalt',
    label: 'Frame Cobalt',
    lightSwatch: '#2560b5',
    darkSwatch: '#7ab6ff',
    tagline: 'Editorial ocean blue & bright azure',
  },
  {
    id: 'terracotta',
    label: 'Warm Clay',
    lightSwatch: '#c24b24',
    darkSwatch: '#ff9470',
    tagline: 'Sunbaked terracotta & warm copper',
  },
  {
    id: 'plum',
    label: 'Velvet Wine',
    lightSwatch: '#7d2448',
    darkSwatch: '#f08cb4',
    tagline: 'Deep editorial wine & rose quartz',
  },
];

const VALID_ACCENT_IDS = new Set<AccentThemeId>(ACCENT_THEMES.map((item) => item.id));

export function isValidAccentTheme(value: string | null): value is AccentThemeId {
  return Boolean(value && VALID_ACCENT_IDS.has(value as AccentThemeId));
}
