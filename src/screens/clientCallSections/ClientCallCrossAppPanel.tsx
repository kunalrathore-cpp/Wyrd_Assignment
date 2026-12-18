import { useMemo, useState } from 'react';
import {
  Button,
  Card,
  EmptyState,
  Input,
  StatusTag,
  TableRow,
  Tabs,
  type TabItem,
} from '../../design-system';
import { ArrowRightIcon, SearchIcon } from '../../design-system/Icons';
import { formatInr } from '../../data/studioOsData';
import type { AppModule, RoleLens, SemanticTone, WaitingOwner } from '../../types/studio';
import { isModuleAllowed, type ClientCallBrief } from '../../utils/selectors';
import styles from '../ClientCallPage.module.css';

interface ClientCallCrossAppPanelProps {
  brief: ClientCallBrief;
  role: RoleLens;
  onSelectModule: (module: AppModule) => void;
}

type BriefTabId = 'all' | 'projects' | 'finance' | 'sales' | 'hiring';

interface BriefDetailRow {
  id: string;
  tab: Exclude<BriefTabId, 'all'>;
  appLabel: string;
  title: string;
  subtitle: string;
  waitingOn: WaitingOwner;
  statusLabel: string;
  tone: SemanticTone;
  metric: string;
  due: string;
}

function buildCrossAppRows(brief: ClientCallBrief): BriefDetailRow[] {
  const rows: BriefDetailRow[] = [];

  for (const prj of brief.projects) {
    rows.push({
      id: prj.id,
      tab: 'projects',
      appLabel: 'Projects',
      title: prj.title,
      subtitle: `${prj.stage} · Owners: ${prj.ownerInitials.join(', ')}${prj.blockerNote ? ` · ${prj.blockerNote}` : ''}`,
      waitingOn: prj.waitingOn,
      statusLabel: prj.statusLabel,
      tone: prj.tone,
      metric: prj.id,
      due: prj.dueLabel,
    });
  }

  for (const inv of brief.invoices) {
    rows.push({
      id: inv.id,
      tab: 'finance',
      appLabel: 'Finance',
      title: `${inv.invoiceNo} — ${inv.description}`,
      subtitle: 'Client billing & retainer status',
      waitingOn: inv.waitingOn,
      statusLabel: inv.statusLabel,
      tone: inv.tone,
      metric: formatInr(inv.amountInr),
      due: inv.dueLabel,
    });
  }

  for (const deal of brief.deals) {
    rows.push({
      id: deal.id,
      tab: 'sales',
      appLabel: 'Sales',
      title: deal.title,
      subtitle: 'Expansion & renewal opportunity',
      waitingOn: deal.waitingOn,
      statusLabel: deal.stageLabel,
      tone: deal.tone,
      metric: formatInr(deal.valueInr),
      due: deal.followUpLabel,
    });
  }

  for (const hir of brief.hiring) {
    rows.push({
      id: hir.id,
      tab: 'hiring',
      appLabel: 'Hiring',
      title: `${hir.roleTitle} — ${hir.candidateName}`,
      subtitle: hir.impactNote,
      waitingOn: hir.waitingOn,
      statusLabel: hir.stageLabel,
      tone: hir.tone,
      metric: 'Crew',
      due: hir.dueLabel,
    });
  }

  return rows;
}

/** Tabbed cross-app context pulled from Projects, Finance, Sales & Hiring for the active client. */
export function ClientCallCrossAppPanel({
  brief,
  role,
  onSelectModule,
}: ClientCallCrossAppPanelProps) {
  const [activeTab, setActiveTab] = useState<BriefTabId>('all');
  const [query, setQuery] = useState('');

  const allRows = useMemo(() => buildCrossAppRows(brief), [brief]);

  const tabs = useMemo<readonly TabItem<BriefTabId>[]>(() => {
    const items: TabItem<BriefTabId>[] = [
      { id: 'all', label: 'All Brief Context', count: allRows.length },
      { id: 'projects', label: 'Projects', count: brief.projects.length },
    ];
    if (isModuleAllowed('finance', role)) {
      items.push({ id: 'finance', label: 'Finance', count: brief.invoices.length });
    }
    if (isModuleAllowed('sales', role)) {
      items.push({ id: 'sales', label: 'Sales', count: brief.deals.length });
    }
    if (isModuleAllowed('hiring', role)) {
      items.push({ id: 'hiring', label: 'Hiring & Crew', count: brief.hiring.length });
    }
    return items;
  }, [allRows.length, brief.projects.length, brief.invoices.length, brief.deals.length, brief.hiring.length, role]);

  const safeActiveTab: BriefTabId = tabs.some((t) => t.id === activeTab) ? activeTab : 'all';

  const visibleRows = allRows.filter((row) => {
    if (safeActiveTab !== 'all' && row.tab !== safeActiveTab) return false;
    const normalized = query.trim().toLowerCase();
    if (!normalized) return true;
    return (
      row.title.toLowerCase().includes(normalized) ||
      row.subtitle.toLowerCase().includes(normalized) ||
      row.appLabel.toLowerCase().includes(normalized)
    );
  });

  return (
    <Card
      padding="sm"
      title={`Everything for ${brief.client.name} across ${role === 'all' ? 'all 5 apps' : 'Projects & Clients'}`}
      subtitle="Unified cross-app pull — click any row to jump straight into its module"
    >
      <div className={styles.crossAppToolbar}>
        <Tabs
          ariaLabel="Client cross-app brief sections"
          items={tabs}
          activeId={safeActiveTab}
          onChange={setActiveTab}
        />
        <div className={styles.searchWrap}>
          <Input
            label="Search client brief"
            hideLabel
            type="search"
            placeholder="Filter client projects, invoices, deals…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onClear={() => setQuery('')}
            leadingIcon={<SearchIcon />}
          />
        </div>
      </div>

      {visibleRows.length > 0 ? (
        <div className={styles.tableBox}>
          {visibleRows.map((row) => (
            <TableRow
              key={row.id}
              title={row.title}
              subtitle={row.subtitle}
              metric={row.metric}
              metaRight={row.due}
              highlight={row.waitingOn === 'us' && row.tone === 'danger' ? 'danger' : 'none'}
              onClick={() => onSelectModule(row.tab)}
              tags={
                <>
                  <StatusTag tone="gold">{row.appLabel}</StatusTag>
                  <StatusTag tone={row.waitingOn === 'us' ? 'danger' : 'warning'} withDot>
                    {row.waitingOn === 'us' ? 'Waiting on us' : 'Waiting on client'}
                  </StatusTag>
                  <StatusTag tone={row.tone}>{row.statusLabel}</StatusTag>
                </>
              }
              rowAction={
                <Button
                  variant="ghost"
                  size="sm"
                  rightIcon={<ArrowRightIcon />}
                  onClick={() => onSelectModule(row.tab)}
                >
                  Open {row.appLabel}
                </Button>
              }
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No items in this section"
          description={
            query
              ? `Nothing matched "${query}" for ${brief.client.name}.`
              : `No active records in this module for ${brief.client.name}.`
          }
          action={
            query ? (
              <Button variant="secondary" size="sm" onClick={() => setQuery('')}>
                Clear Search
              </Button>
            ) : undefined
          }
        />
      )}
    </Card>
  );
}
