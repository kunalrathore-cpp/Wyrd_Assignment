import type { TabItem } from '../../design-system';

export type ShowcaseSection = 'all' | 'foundations' | 'components';
export type DemoAppFilter = 'all' | 'projects' | 'finance' | 'sales';

export const SECTION_TABS: readonly TabItem<ShowcaseSection>[] = [
  { id: 'all', label: 'Overview (All)' },
  { id: 'foundations', label: 'Colours, Type & Spacing' },
  { id: 'components', label: '8 Core Components' },
];

export const DEMO_APP_TABS: readonly TabItem<DemoAppFilter>[] = [
  { id: 'all', label: 'All Apps', count: 4 },
  { id: 'projects', label: 'Projects', count: 2 },
  { id: 'finance', label: 'Finance', count: 1 },
  { id: 'sales', label: 'Sales', count: 1 },
];

export interface DemoRow {
  id: string;
  app: Exclude<DemoAppFilter, 'all'>;
  appLabel: string;
  title: string;
  subtitle: string;
  waitingLabel: string;
  waitingTone: 'danger' | 'warning';
  statusLabel: string;
  statusTone: 'danger' | 'warning' | 'info' | 'success';
  metric: string;
  due: string;
  highlight: 'danger' | 'warning' | 'none';
}

export const DEMO_ROWS: readonly DemoRow[] = [
  {
    id: 'PRJ-104',
    app: 'projects',
    appLabel: 'Projects',
    title: 'Location + props list for Bloom Men shoot',
    subtitle: 'Bloom Skincare · Shoot Prep · Assigned to MK, AK',
    waitingLabel: 'Waiting on us',
    waitingTone: 'danger',
    statusLabel: 'Blocked',
    statusTone: 'danger',
    metric: 'PRJ-104',
    due: '4d overdue',
    highlight: 'danger',
  },
  {
    id: 'FIN-402',
    app: 'finance',
    appLabel: 'Finance',
    title: 'Sunrise Foods — Q4 Reel Retainer Invoice',
    subtitle: 'Finance · Sent Nov 10 · Account Lead: Kunal',
    waitingLabel: 'Waiting on client',
    waitingTone: 'warning',
    statusLabel: 'Overdue',
    statusTone: 'danger',
    metric: '₹1,80,000',
    due: '6d overdue',
    highlight: 'warning',
  },
  {
    id: 'PRJ-109',
    app: 'projects',
    appLabel: 'Projects',
    title: 'Colour grade pass for Kestrel EV hero film',
    subtitle: 'Kestrel Motors · Frame.io v2 link shared',
    waitingLabel: 'Waiting on client',
    waitingTone: 'warning',
    statusLabel: 'Client review',
    statusTone: 'info',
    metric: 'PRJ-109',
    due: 'Call in 10m',
    highlight: 'warning',
  },
  {
    id: 'SLS-208',
    app: 'sales',
    appLabel: 'Sales',
    title: 'Halo Jewellers — Bridal Campaign Renewal Pitch',
    subtitle: 'Sales · Proposal deck updated',
    waitingLabel: 'Waiting on us',
    waitingTone: 'danger',
    statusLabel: 'Proposal due',
    statusTone: 'success',
    metric: '₹3,20,000',
    due: 'Due today',
    highlight: 'none',
  },
];
