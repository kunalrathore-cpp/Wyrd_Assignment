import type { ComponentType, SVGProps } from 'react';
import {
  BriefcaseIcon,
  FolderKanbanIcon,
  HomeIcon,
  PaletteIcon,
  PhoneCallIcon,
  TrendingUpIcon,
  UsersIcon,
  WalletIcon,
} from '../design-system/Icons';
import type { AppModule, WorkspaceView } from '../types/studio';

export interface NavItemConfig {
  id: WorkspaceView;
  label: string;
  shortNote: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  module?: AppModule;
}

export const WORKSPACE_NAV_ITEMS: readonly NavItemConfig[] = [
  {
    id: 'home',
    label: 'Home',
    shortNote: 'Today across apps',
    icon: HomeIcon,
  },
  {
    id: 'client-call',
    label: 'Before Client Call',
    shortNote: 'Sync prep in 10s',
    icon: PhoneCallIcon,
  },
  {
    id: 'design-system',
    label: 'Design System',
    shortNote: 'Tokens & 8 primitives',
    icon: PaletteIcon,
  },
];

export const MODULE_NAV_ITEMS: readonly NavItemConfig[] = [
  {
    id: 'projects',
    module: 'projects',
    label: 'Projects',
    shortNote: 'Shoots & deliverables',
    icon: FolderKanbanIcon,
  },
  {
    id: 'clients',
    module: 'clients',
    label: 'Clients',
    shortNote: 'Accounts & threads',
    icon: UsersIcon,
  },
  {
    id: 'finance',
    module: 'finance',
    label: 'Finance',
    shortNote: 'Invoices & retainers',
    icon: WalletIcon,
  },
  {
    id: 'hiring',
    module: 'hiring',
    label: 'Hiring',
    shortNote: 'Crew & candidates',
    icon: BriefcaseIcon,
  },
  {
    id: 'sales',
    module: 'sales',
    label: 'Sales',
    shortNote: 'Renewals & upsells',
    icon: TrendingUpIcon,
  },
];

export const VIEW_TITLES: Record<WorkspaceView, string> = {
  home: 'Home · Daily Attention',
  'client-call': 'Before the Client Call',
  'design-system': 'Design System',
  projects: 'Projects',
  clients: 'Clients',
  finance: 'Finance',
  hiring: 'Hiring',
  sales: 'Sales',
};
