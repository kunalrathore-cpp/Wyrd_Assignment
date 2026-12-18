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
    name: 'Page Canvas',
    cssVar: '--bg-page',
    lightHex: '#f4f1e6',
    darkHex: '#151411',
    usage: 'Primary workspace backdrop',
  },
  {
    name: 'Sidebar Rail',
    cssVar: '--bg-sidebar',
    lightHex: '#ebe7d9',
    darkHex: '#1b1915',
    usage: 'Unified 5-app navigation shell',
  },
  {
    name: 'Card Surface',
    cssVar: '--bg-surface',
    lightHex: '#faf8f1',
    darkHex: '#1f1d18',
    usage: 'Cards, table panels, inputs',
  },
  {
    name: 'Primary Ink',
    cssVar: '--ink',
    lightHex: '#23211c',
    darkHex: '#f1ede3',
    usage: 'Headlines, primary values, strong CTAs',
  },
  {
    name: 'Muted Ink',
    cssVar: '--muted',
    lightHex: '#5e594d',
    darkHex: '#b1aa9c',
    usage: 'Labels, timestamps, secondary metadata',
  },
  {
    name: 'Wyrd Gold',
    cssVar: '--brand-gold',
    lightHex: '#f5c400',
    darkHex: '#f5c400',
    usage: 'Brand mark, active focus & highlights',
  },
  {
    name: 'Danger / Waiting on Us',
    cssVar: '--status-danger-text',
    lightHex: '#9c1f14',
    darkHex: '#ff9c90',
    usage: 'Blocked work, overdue items, urgent action',
  },
  {
    name: 'Warning / Waiting on Client',
    cssVar: '--status-warning-text',
    lightHex: '#8a4b0b',
    darkHex: '#f3b568',
    usage: 'Client approvals, pending sign-offs',
  },
  {
    name: 'Info / Client Review',
    cssVar: '--status-info-text',
    lightHex: '#284785',
    darkHex: '#9bbcfb',
    usage: 'Scheduled calls, review & pipeline stages',
  },
  {
    name: 'Success / On Track',
    cssVar: '--status-success-text',
    lightHex: '#365226',
    darkHex: '#9cc981',
    usage: 'Paid invoices, approved cuts, closed deals',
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
