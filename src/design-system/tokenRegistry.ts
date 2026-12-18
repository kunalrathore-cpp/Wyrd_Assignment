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
    name: 'Buttery Cream Canvas',
    cssVar: '--bg-page',
    lightHex: '#f6f1df',
    darkHex: '#17130d',
    usage: 'Warm yellowish backdrop (Light) / Espresso brown (Dark)',
  },
  {
    name: 'Espresso Sidebar Rail',
    cssVar: '--bg-sidebar',
    lightHex: '#231c13',
    darkHex: '#1b150e',
    usage: 'Unified navigation sidebar & hero coffee-brown panels',
  },
  {
    name: 'Primary Espresso / Gold',
    cssVar: '--brand-primary',
    lightHex: '#2d2417',
    darkHex: '#f5c400',
    usage: 'Primary CTAs, active tabs & editorial contrast',
  },
  {
    name: 'Wyrd Sunlit Gold',
    cssVar: '--brand-gold-bright',
    lightHex: '#f5c400',
    darkHex: '#f5c400',
    usage: 'Signature Wyrd highlight, focus rings & sprint badges',
  },
  {
    name: 'Warm Surface Card',
    cssVar: '--bg-surface',
    lightHex: '#fffdf6',
    darkHex: '#211b13',
    usage: 'Cards, table rows, inputs & elevated containers',
  },
  {
    name: 'Primary Ink',
    cssVar: '--ink',
    lightHex: '#231d13',
    darkHex: '#f5eedc',
    usage: 'Headlines, KPI metrics & table row titles',
  },
  {
    name: 'Waiting on Us (Danger)',
    cssVar: '--status-danger-text',
    lightHex: '#a1261a',
    darkHex: '#ff9c8f',
    usage: 'Overdue deliverables, blocked shoots, team blockers',
  },
  {
    name: 'Waiting on Client (Amber)',
    cssVar: '--status-warning-text',
    lightHex: '#8c4d06',
    darkHex: '#f5bd72',
    usage: 'Awaiting client approvals, unpaid invoices, sign-offs',
  },
  {
    name: 'In Review (Sky)',
    cssVar: '--status-info-text',
    lightHex: '#22507d',
    darkHex: '#9ec8ed',
    usage: 'Scheduled calls, hiring stages & active proposals',
  },
  {
    name: 'On Track (Sage)',
    cssVar: '--status-success-text',
    lightHex: '#275a24',
    darkHex: '#9ad98a',
    usage: 'Paid invoices, approved cuts & cleared items',
  },
];

export const PASTEL_SURFACE_TOKENS: readonly {
  name: string;
  tone: 'ochre' | 'sage' | 'sky' | 'amber' | 'clay';
  bgVar: string;
  iconVar: string;
  appMapping: string;
}[] = [
  {
    name: 'Ochre Tint',
    tone: 'ochre',
    bgVar: '--tint-ochre-bg',
    iconVar: '--tint-ochre-icon',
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
    name: 'Honey Amber Tint',
    tone: 'amber',
    bgVar: '--tint-amber-bg',
    iconVar: '--tint-amber-icon',
    appMapping: 'Sales Pipeline & Renewals',
  },
  {
    name: 'Warm Clay Tint',
    tone: 'clay',
    bgVar: '--tint-clay-bg',
    iconVar: '--tint-clay-icon',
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
