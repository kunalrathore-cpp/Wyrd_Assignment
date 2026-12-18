import {
  CLIENTS,
  CLIENT_MAP,
  FINANCE_INVOICES,
  HIRING_ROLES,
  PROJECT_DELIVERABLES,
  SALES_DEALS,
  formatInr,
} from '../data/studioOsData';
import type {
  AppModule,
  AttentionItem,
  ClientAccount,
  FinanceInvoice,
  HiringRole,
  ProjectDeliverable,
  RoleLens,
  SalesDeal,
  WaitingOwner,
  WorkspaceView,
} from '../types/studio';

export const ALL_APP_MODULES: readonly AppModule[] = [
  'projects',
  'clients',
  'finance',
  'hiring',
  'sales',
];

export const ROLE_ALLOWED_MODULES: Record<RoleLens, readonly AppModule[]> = {
  all: ALL_APP_MODULES,
  editor: ['projects', 'clients'],
};

export function isModuleAllowed(module: AppModule, role: RoleLens): boolean {
  return ROLE_ALLOWED_MODULES[role].includes(module);
}

export function isViewAllowedForRole(view: WorkspaceView, role: RoleLens): boolean {
  if (view === 'home' || view === 'client-call' || view === 'design-system') {
    return true;
  }
  return isModuleAllowed(view, role);
}

export function splitByWaitingOwner<T extends { waitingOn: WaitingOwner }>(
  items: readonly T[],
): { waitingOnUs: T[]; waitingOnClient: T[] } {
  const waitingOnUs: T[] = [];
  const waitingOnClient: T[] = [];
  for (const item of items) {
    if (item.waitingOn === 'us') {
      waitingOnUs.push(item);
    } else {
      waitingOnClient.push(item);
    }
  }
  return { waitingOnUs, waitingOnClient };
}

/** Projects urgent & actionable items across all 5 apps into one role-scoped daily feed. */
export function buildAttentionQueue(role: RoleLens): AttentionItem[] {
  const items: AttentionItem[] = [];

  for (const prj of PROJECT_DELIVERABLES) {
    if (!prj.isUrgentToday && prj.tone === 'success') continue;
    const clientName = CLIENT_MAP.get(prj.clientId)?.name ?? 'Studio';
    items.push({
      id: prj.id,
      sourceApp: 'projects',
      clientId: prj.clientId,
      clientName,
      title: prj.title,
      contextLine: `${clientName} · ${prj.stage} · ${prj.ownerInitials.join(', ')}`,
      statusLabel: prj.statusLabel,
      tone: prj.tone,
      waitingOn: prj.waitingOn,
      dueLabel: prj.dueLabel,
      urgencyScore: prj.tone === 'danger' ? 100 : prj.isUrgentToday ? 80 : 40,
    });
  }

  for (const client of CLIENTS) {
    if (client.nextCallStartsIn === 'In 10 mins' || client.nextCallStartsIn.startsWith('In 4h')) {
      items.push({
        id: `call-${client.id}`,
        sourceApp: 'clients',
        clientId: client.id,
        clientName: client.name,
        title: `Prepare for ${client.name} call (${client.nextCallStartsIn})`,
        contextLine: `${client.lastMessage.senderName} (${client.lastMessage.channel}): "${client.lastMessage.exactQuote.slice(0, 68)}…"`,
        statusLabel: client.nextCallStartsIn === 'In 10 mins' ? 'Call in 10m' : 'Call today',
        tone: client.nextCallStartsIn === 'In 10 mins' ? 'danger' : 'info',
        waitingOn: 'us',
        dueLabel: client.nextCallLabel,
        urgencyScore: client.nextCallStartsIn === 'In 10 mins' ? 110 : 75,
      });
    }
  }

  if (isModuleAllowed('finance', role)) {
    for (const inv of FINANCE_INVOICES) {
      if (inv.statusLabel === 'Paid') continue;
      const clientName = CLIENT_MAP.get(inv.clientId)?.name ?? 'Studio';
      items.push({
        id: inv.id,
        sourceApp: 'finance',
        clientId: inv.clientId,
        clientName,
        title: `${inv.invoiceNo} — ${inv.description}`,
        contextLine: `${clientName} · ${formatInr(inv.amountInr)}`,
        statusLabel: inv.statusLabel,
        tone: inv.tone,
        waitingOn: inv.waitingOn,
        dueLabel: inv.dueLabel,
        urgencyScore: inv.statusLabel === 'Overdue' ? 95 : 65,
      });
    }
  }

  if (isModuleAllowed('hiring', role)) {
    for (const hir of HIRING_ROLES) {
      if (!hir.isUrgentToday) continue;
      const clientName = hir.clientId ? (CLIENT_MAP.get(hir.clientId)?.name ?? 'Studio') : 'Studio';
      items.push({
        id: hir.id,
        sourceApp: 'hiring',
        clientId: hir.clientId,
        clientName,
        title: `${hir.roleTitle} — ${hir.candidateName}`,
        contextLine: `${clientName} · ${hir.impactNote}`,
        statusLabel: hir.stageLabel,
        tone: hir.tone,
        waitingOn: hir.waitingOn,
        dueLabel: hir.dueLabel,
        urgencyScore: 70,
      });
    }
  }

  if (isModuleAllowed('sales', role)) {
    for (const deal of SALES_DEALS) {
      if (!deal.isUrgentToday) continue;
      const clientName = CLIENT_MAP.get(deal.clientId)?.name ?? 'Studio';
      items.push({
        id: deal.id,
        sourceApp: 'sales',
        clientId: deal.clientId,
        clientName,
        title: deal.title,
        contextLine: `${clientName} · Deal value ${formatInr(deal.valueInr)}`,
        statusLabel: deal.stageLabel,
        tone: deal.tone,
        waitingOn: deal.waitingOn,
        dueLabel: deal.followUpLabel,
        urgencyScore: 78,
      });
    }
  }

  return items.sort((a, b) => b.urgencyScore - a.urgencyScore);
}

export interface ClientCallBrief {
  client: ClientAccount;
  projects: ProjectDeliverable[];
  invoices: FinanceInvoice[];
  hiring: HiringRole[];
  deals: SalesDeal[];
  waitingOnUs: Array<{ id: string; source: string; label: string; meta: string }>;
  waitingOnClient: Array<{ id: string; source: string; label: string; meta: string }>;
}

/** Pulls everything needed 10 minutes before a client call across all permitted modules. */
export function buildClientCallBrief(clientId: string, role: RoleLens): ClientCallBrief {
  const fallbackClient = CLIENTS[0]!;
  const client = CLIENT_MAP.get(clientId) ?? fallbackClient;

  const projects = PROJECT_DELIVERABLES.filter((item) => item.clientId === client.id);
  const invoices = isModuleAllowed('finance', role)
    ? FINANCE_INVOICES.filter((item) => item.clientId === client.id)
    : [];
  const hiring = isModuleAllowed('hiring', role)
    ? HIRING_ROLES.filter((item) => item.clientId === client.id)
    : [];
  const deals = isModuleAllowed('sales', role)
    ? SALES_DEALS.filter((item) => item.clientId === client.id)
    : [];

  const waitingOnUs: ClientCallBrief['waitingOnUs'] = [];
  const waitingOnClient: ClientCallBrief['waitingOnClient'] = [];

  for (const prj of projects) {
    const entry = { id: prj.id, source: 'Projects', label: prj.title, meta: prj.dueLabel };
    if (prj.waitingOn === 'us') waitingOnUs.push(entry);
    else if (prj.statusLabel !== 'Approved') waitingOnClient.push(entry);
  }

  for (const inv of invoices) {
    if (inv.statusLabel === 'Paid') continue;
    const entry = {
      id: inv.id,
      source: 'Finance',
      label: `${inv.invoiceNo} (${formatInr(inv.amountInr)})`,
      meta: inv.dueLabel,
    };
    if (inv.waitingOn === 'us') waitingOnUs.push(entry);
    else waitingOnClient.push(entry);
  }

  for (const hir of hiring) {
    if (hir.tone === 'success') continue;
    const entry = {
      id: hir.id,
      source: 'Hiring',
      label: `${hir.roleTitle} (${hir.candidateName})`,
      meta: hir.dueLabel,
    };
    if (hir.waitingOn === 'us') waitingOnUs.push(entry);
    else waitingOnClient.push(entry);
  }

  for (const deal of deals) {
    const entry = {
      id: deal.id,
      source: 'Sales',
      label: `${deal.title} (${formatInr(deal.valueInr)})`,
      meta: deal.followUpLabel,
    };
    if (deal.waitingOn === 'us') waitingOnUs.push(entry);
    else waitingOnClient.push(entry);
  }

  return { client, projects, invoices, hiring, deals, waitingOnUs, waitingOnClient };
}

/** Computes sidebar attention badge count per module, excluding items cleared today. */
export function getModuleBadgeCounts(
  role: RoleLens,
  clearedSet?: ReadonlySet<string>,
): Record<AppModule, number> {
  const queue = buildAttentionQueue(role).filter((item) => !clearedSet?.has(item.id));
  return {
    projects: queue.filter((i) => i.sourceApp === 'projects').length,
    clients: CLIENTS.length,
    finance: isModuleAllowed('finance', role)
      ? queue.filter((i) => i.sourceApp === 'finance').length
      : 0,
    hiring: isModuleAllowed('hiring', role)
      ? queue.filter((i) => i.sourceApp === 'hiring').length
      : 0,
    sales: isModuleAllowed('sales', role)
      ? queue.filter((i) => i.sourceApp === 'sales').length
      : 0,
  };
}
