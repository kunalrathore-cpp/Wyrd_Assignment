import { useMemo, useState } from 'react';
import {
  Button,
  Card,
  EmptyState,
  Input,
  StatusTag,
  TableRow,
  Tabs,
  type CardTone,
  type TabItem,
} from '../design-system';
import { ArrowRightIcon, SearchIcon } from '../design-system/Icons';
import {
  CLIENTS,
  CLIENT_MAP,
  FINANCE_INVOICES,
  HIRING_ROLES,
  PROJECT_DELIVERABLES,
  SALES_DEALS,
  formatInr,
} from '../data/studioOsData';
import type { AppModule, SemanticTone, WaitingOwner } from '../types/studio';
import styles from './ModulePage.module.css';

interface ModulePageProps {
  module: AppModule;
  clearedSet: ReadonlySet<string>;
  onOpenClientCall: (clientId: string) => void;
}

type OwnershipFilter = 'all' | WaitingOwner;

interface ModuleRow {
  id: string;
  clientId: string | null;
  title: string;
  subtitle: string;
  waitingOn: WaitingOwner;
  statusLabel: string;
  tone: SemanticTone;
  metric: string;
  due: string;
}

const MODULE_COPY: Record<
  AppModule,
  { eyebrow: string; title: string; subtitle: string; cardTone: CardTone }
> = {
  projects: {
    eyebrow: 'Projects · Deliverables & Shoots',
    title: 'Active Production Deliverables',
    subtitle: 'All active studio shoots, edits, sound mixes, and client reviews in one place.',
    cardTone: 'ochre',
  },
  clients: {
    eyebrow: 'Clients · Accounts & Threads',
    title: 'Studio Client Directory',
    subtitle: 'Every retainer, last client message, and upcoming call link — zero hunting.',
    cardTone: 'sky',
  },
  finance: {
    eyebrow: 'Finance · Invoices & Retainers',
    title: 'Studio Cashflow & Billing',
    subtitle: 'Track overdue client invoices, upcoming retainers, and production advances.',
    cardTone: 'sage',
  },
  hiring: {
    eyebrow: 'Hiring · Crew & Bench',
    title: 'Crew & Freelance Pipeline',
    subtitle: 'Spot staffing bottlenecks tied directly to active client shoots and edits.',
    cardTone: 'clay',
  },
  sales: {
    eyebrow: 'Sales · Renewals & Upsells',
    title: 'Account Expansion Pipeline',
    subtitle: 'Upcoming Q1 renewals, scope expansions, and pending proposals.',
    cardTone: 'amber',
  },
};

function getModuleRows(module: AppModule): ModuleRow[] {
  switch (module) {
    case 'projects':
      return PROJECT_DELIVERABLES.map((prj) => ({
        id: prj.id,
        clientId: prj.clientId,
        title: prj.title,
        subtitle: `${CLIENT_MAP.get(prj.clientId)?.name ?? 'Client'} · ${prj.stage} · ${prj.ownerInitials.join(', ')}`,
        waitingOn: prj.waitingOn,
        statusLabel: prj.statusLabel,
        tone: prj.tone,
        metric: prj.id,
        due: prj.dueLabel,
      }));
    case 'clients':
      return CLIENTS.map((cl) => ({
        id: cl.id,
        clientId: cl.id,
        title: cl.name,
        subtitle: `${cl.industry} · Last (${cl.lastMessage.channel}): "${cl.lastMessage.exactQuote.slice(0, 72)}…"`,
        waitingOn: cl.nextCallStartsIn === 'In 10 mins' ? 'us' : 'client',
        statusLabel: cl.nextCallStartsIn,
        tone: cl.nextCallStartsIn === 'In 10 mins' ? 'danger' : 'info',
        metric: `${formatInr(cl.retainerMonthlyInr)}/mo`,
        due: cl.nextCallLabel,
      }));
    case 'finance':
      return FINANCE_INVOICES.map((inv) => ({
        id: inv.id,
        clientId: inv.clientId,
        title: `${inv.invoiceNo} · ${inv.description}`,
        subtitle: `${CLIENT_MAP.get(inv.clientId)?.name ?? 'Client'} · Billing status`,
        waitingOn: inv.waitingOn,
        statusLabel: inv.statusLabel,
        tone: inv.tone,
        metric: formatInr(inv.amountInr),
        due: inv.dueLabel,
      }));
    case 'hiring':
      return HIRING_ROLES.map((roleItem) => ({
        id: roleItem.id,
        clientId: roleItem.clientId,
        title: `${roleItem.roleTitle} — ${roleItem.candidateName}`,
        subtitle: roleItem.impactNote,
        waitingOn: roleItem.waitingOn,
        statusLabel: roleItem.stageLabel,
        tone: roleItem.tone,
        metric: roleItem.clientId ? (CLIENT_MAP.get(roleItem.clientId)?.name ?? 'Studio') : 'Studio',
        due: roleItem.dueLabel,
      }));
    case 'sales':
      return SALES_DEALS.map((deal) => ({
        id: deal.id,
        clientId: deal.clientId,
        title: deal.title,
        subtitle: `${CLIENT_MAP.get(deal.clientId)?.name ?? 'Client'} · Expansion deal`,
        waitingOn: deal.waitingOn,
        statusLabel: deal.stageLabel,
        tone: deal.tone,
        metric: formatInr(deal.valueInr),
        due: deal.followUpLabel,
      }));
  }
}

/** Unified, consistent view for any of the 5 modules using strictly Design System primitives. */
export function ModulePage({ module, clearedSet, onOpenClientCall }: ModulePageProps) {
  const [ownerFilter, setOwnerFilter] = useState<OwnershipFilter>('all');
  const [query, setQuery] = useState('');

  const meta = MODULE_COPY[module];
  const rows = useMemo(() => getModuleRows(module), [module]);
  const usCount = rows.filter((r) => r.waitingOn === 'us').length;
  const clientCount = rows.filter((r) => r.waitingOn === 'client').length;

  const tabs: readonly TabItem<OwnershipFilter>[] = [
    { id: 'all', label: 'All Items', count: rows.length },
    { id: 'us', label: 'Waiting on Us', count: usCount },
    { id: 'client', label: 'Waiting on Client', count: clientCount },
  ];

  const visibleRows = rows.filter((row) => {
    if (ownerFilter !== 'all' && row.waitingOn !== ownerFilter) return false;
    const normalized = query.trim().toLowerCase();
    if (!normalized) return true;
    return (
      row.title.toLowerCase().includes(normalized) ||
      row.subtitle.toLowerCase().includes(normalized) ||
      row.metric.toLowerCase().includes(normalized)
    );
  });

  return (
    <div className={styles.page}>
      <div className={styles.summaryGrid}>
        <Card tone="hero" padding="md" eyebrow={meta.eyebrow} title={meta.title}>
          <p className={styles.heroStatValue}>{rows.length} active</p>
          <p className={styles.heroStatHint}>{meta.subtitle}</p>
        </Card>
        <Card tone={meta.cardTone} padding="md" eyebrow="Ownership" title="Waiting on Us">
          <p className={styles.statValue}>{usCount}</p>
          <p className={styles.statHint}>Team action required next</p>
        </Card>
        <Card padding="md" eyebrow="External" title="Waiting on Client">
          <p className={styles.statValue}>{clientCount}</p>
          <p className={styles.statHint}>Pending approvals or payments</p>
        </Card>
      </div>

      <Card title={meta.title} subtitle="Click any item to jump into its Client Call Brief">
        <div className={styles.toolbar}>
          <Tabs
            ariaLabel={`${module} ownership filter`}
            items={tabs}
            activeId={ownerFilter}
            onChange={setOwnerFilter}
          />
          <div className={styles.searchWrap}>
            <Input
              label={`Search ${module}`}
              hideLabel
              type="search"
              placeholder={`Search ${module}…`}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onClear={() => setQuery('')}
              leadingIcon={<SearchIcon />}
            />
          </div>
        </div>

        {visibleRows.length > 0 ? (
          <div className={styles.tableBox}>
            {visibleRows.map((row) => {
              const isCleared = clearedSet.has(row.id);
              return (
                <TableRow
                  key={row.id}
                  title={row.title}
                  subtitle={row.subtitle}
                  metric={row.metric}
                  metaRight={row.due}
                  highlight={
                    !isCleared && row.waitingOn === 'us' && row.tone === 'danger' ? 'danger' : 'none'
                  }
                  onClick={row.clientId ? () => onOpenClientCall(row.clientId as string) : undefined}
                  tags={
                    <>
                      <StatusTag tone={row.waitingOn === 'us' ? 'danger' : 'warning'} withDot>
                        {row.waitingOn === 'us' ? 'Waiting on us' : 'Waiting on client'}
                      </StatusTag>
                      <StatusTag tone={isCleared ? 'success' : row.tone}>
                        {isCleared ? 'Cleared today' : row.statusLabel}
                      </StatusTag>
                    </>
                  }
                  rowAction={
                    row.clientId ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        rightIcon={<ArrowRightIcon />}
                        onClick={() => onOpenClientCall(row.clientId as string)}
                      >
                        Call Brief
                      </Button>
                    ) : undefined
                  }
                />
              );
            })}
          </div>
        ) : (
          <EmptyState
            title={`No ${module} items match this view`}
            description="Adjust the ownership tab or clear your search query to see everything."
            action={
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setQuery('');
                  setOwnerFilter('all');
                }}
              >
                Reset Filters
              </Button>
            }
          />
        )}
      </Card>
    </div>
  );
}
