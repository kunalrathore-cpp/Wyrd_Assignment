export interface ColorTokenMeta {
  name: string;
  cssVar: string;
  lightHex: string;
  darkHex: string;
  usage: string;
}

export interface TypeTokenMeta {
  name: string;
  cssVar: string;
  sizePx: string;
  fontRole: 'serif' | 'sans' | 'mono';
  sample: string;
}

export interface SpacingTokenMeta {
  name: string;
  cssVar: string;
  pixels: number;
  usage: string;
}

export const COLOR_TOKENS: readonly ColorTokenMeta[] = [
  {
    name: 'Warm Ivory Canvas',
    cssVar: '--bg-page',
    lightHex: '#f8f5f1',
    darkHex: '#130e11',
    usage: 'Main workspace backdrop across all 5 modules',
  },
  {
    name: 'Plum Rail',
    cssVar: '--bg-sidebar',
    lightHex: '#3d1122',
    darkHex: '#1b0e14',
    usage: 'Unified navigation sidebar & hero gradients',
  },
  {
    name: 'Primary Plum',
    cssVar: '--brand-primary',
    lightHex: '#5e1935',
    darkHex: '#c95882',
    usage: 'Primary CTAs, active indicators & brand emphasis',
  },
  {
    name: 'Amber Gold',
    cssVar: '--brand-gold',
    lightHex: '#d99014',
    darkHex: '#ebb038',
    usage: 'Secondary action accent & high-visibility focus',
  },
  {
    name: 'Elevated Surface',
    cssVar: '--bg-surface',
    lightHex: '#ffffff',
    darkHex: '#1d1519',
    usage: 'Cards, table rows, inputs & tab containers',
  },
  {
    name: 'Primary Ink',
    cssVar: '--ink',
    lightHex: '#24191e',
    darkHex: '#f6eff2',
    usage: 'Display headlines, KPI metrics & table titles',
  },
  {
    name: 'Waiting on Us (Danger)',
    cssVar: '--status-danger-text',
    lightHex: '#a32020',
    darkHex: '#ff9c9c',
    usage: 'Overdue deliverables, blocked shoots, team blockers',
  },
  {
    name: 'Waiting on Client (Amber)',
    cssVar: '--status-warning-text',
    lightHex: '#944e06',
    darkHex: '#f5bd6e',
    usage: 'Awaiting client approvals, unpaid invoices, sign-offs',
  },
  {
    name: 'In Review (Sky)',
    cssVar: '--status-info-text',
    lightHex: '#22518a',
    darkHex: '#9ec3fa',
    usage: 'Scheduled calls, active hiring rounds, proposals',
  },
  {
    name: 'On Track (Sage)',
    cssVar: '--status-success-text',
    lightHex: '#20623a',
    darkHex: '#8cd9a7',
    usage: 'Paid invoices, approved cuts, closed deals',
  },
];

export const PASTEL_SURFACE_TOKENS: readonly {
  name: string;
  tone: 'rose' | 'sage' | 'sky' | 'amber' | 'lavender';
  bgVar: string;
  iconVar: string;
  appMapping: string;
}[] = [
  {
    name: 'Rose Tint',
    tone: 'rose',
    bgVar: '--tint-rose-bg',
    iconVar: '--tint-rose-icon',
    appMapping: 'Projects & Urgent Cuts',
  },
  {
    name: 'Sage Tint',
    tone: 'sage',
    bgVar: '--tint-sage-bg',
    iconVar: '--tint-sage-icon',
    appMapping: 'Finance & Paid Retainers',
  },
  {
    name: 'Sky Tint',
    tone: 'sky',
    bgVar: '--tint-sky-bg',
    iconVar: '--tint-sky-icon',
    appMapping: 'Clients & Call Briefs',
  },
  {
    name: 'Amber Tint',
    tone: 'amber',
    bgVar: '--tint-amber-bg',
    iconVar: '--tint-amber-icon',
    appMapping: 'Sales Pipeline & Renewals',
  },
  {
    name: 'Lavender Tint',
    tone: 'lavender',
    bgVar: '--tint-lavender-bg',
    iconVar: '--tint-lavender-icon',
    appMapping: 'Hiring & Crew Bench',
  },
];

export const TYPE_SCALE_TOKENS: readonly TypeTokenMeta[] = [
  {
    name: 'Display 2XL',
    cssVar: '--text-2xl',
    sizePx: '32px / 2rem',
    fontRole: 'serif',
    sample: 'Before the Client Call',
  },
  {
    name: 'Metric XL',
    cssVar: '--text-xl',
    sizePx: '24px / 1.5rem',
    fontRole: 'mono',
    sample: '₹4,80,000 · 14 items',
  },
  {
    name: 'Heading LG',
    cssVar: '--text-lg',
    sizePx: '18px / 1.125rem',
    fontRole: 'serif',
    sample: 'What needs my attention today',
  },
  {
    name: 'Lead MD',
    cssVar: '--text-md',
    sizePx: '16px / 1rem',
    fontRole: 'sans',
    sample: 'Cross-app brief across Projects, Finance & Sales',
  },
  {
    name: 'Body Base',
    cssVar: '--text-base',
    sizePx: '14px / 0.875rem',
    fontRole: 'sans',
    sample: 'Location + props list for Bloom Men shoot awaits review.',
  },
  {
    name: 'Meta SM',
    cssVar: '--text-sm',
    sizePx: '12.5px / 0.78rem',
    fontRole: 'sans',
    sample: 'Sunrise Foods · Due in 2 hours',
  },
  {
    name: 'Micro XS',
    cssVar: '--text-xs',
    sizePx: '11px / 0.69rem',
    fontRole: 'mono',
    sample: 'PRJ-104 · INV-402 · DEAL-19',
  },
];

export const SPACING_TOKENS: readonly SpacingTokenMeta[] = [
  { name: 'space-1', cssVar: '--space-1', pixels: 4, usage: 'Tight badge/icon gap' },
  { name: 'space-2', cssVar: '--space-2', pixels: 8, usage: 'Inline pill & row element gap' },
  { name: 'space-3', cssVar: '--space-3', pixels: 12, usage: 'Compact card padding & table gap' },
  { name: 'space-4', cssVar: '--space-4', pixels: 16, usage: 'Standard card & grid gap' },
  { name: 'space-5', cssVar: '--space-5', pixels: 20, usage: 'Section spacing' },
  { name: 'space-6', cssVar: '--space-6', pixels: 24, usage: 'Page header & panel spacing' },
  { name: 'space-8', cssVar: '--space-8', pixels: 32, usage: 'Desktop canvas gutter' },
  { name: 'space-12', cssVar: '--space-12', pixels: 48, usage: 'Major vertical breathing room' },
];
