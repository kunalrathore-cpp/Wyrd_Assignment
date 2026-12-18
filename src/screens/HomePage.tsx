import { useMemo, useState } from 'react';
import {
  Alert,
  Button,
  Card,
  EmptyState,
  Input,
  StatusTag,
  TableRow,
  Tabs,
  type TabItem,
} from '../design-system';
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  MessageQuoteIcon,
  PhoneCallIcon,
  SearchIcon,
  SparklesIcon,
} from '../design-system/Icons';
import {
  HeroDeskIllustration,
  IconMedallion,
  StudioPulseRing,
} from '../design-system/Illustrations';
import { CLIENTS } from '../data/studioOsData';
import { getVisibleModuleNavItems } from '../shell/navConfig';
import type { RoleLens, WorkspaceView } from '../types/studio';
import { buildAttentionQueue, splitByWaitingOwner } from '../utils/selectors';
import styles from './HomePage.module.css';
import { HomeBottomGrid } from './homeSections/HomeBottomGrid';
import { HomeSprintSection } from './homeSections/HomeSprintSection';

interface HomePageProps {
  role: RoleLens;
  onSelectView: (view: WorkspaceView) => void;
  onOpenClientCall: (clientId: string) => void;
}

type HomeQueueTab = 'all' | 'us' | 'client' | 'cleared';

/** Screen 1 — Daily 10 AM Studio Triage across active apps with interactive progress pulse. */
export function HomePage({ role, onSelectView, onOpenClientCall }: HomePageProps) {
  const [queueTab, setQueueTab] = useState<HomeQueueTab>('all');
  const [query, setQuery] = useState('');
  const [clearedIds, setClearedIds] = useState<string[]>([]);
  const [celebrationNote, setCelebrationNote] = useState<{ id: string; title: string } | null>(
    null,
  );

  const allItems = useMemo(() => buildAttentionQueue(role), [role]);
  const clearedSet = useMemo(() => new Set(clearedIds), [clearedIds]);
  const activeItems = useMemo(
    () => allItems.filter((item) => !clearedSet.has(item.id)),
    [allItems, clearedSet],
  );
  const clearedItems = useMemo(
    () => allItems.filter((item) => clearedSet.has(item.id)),
    [allItems, clearedSet],
  );

  const { waitingOnUs, waitingOnClient } = useMemo(
    () => splitByWaitingOwner(activeItems),
    [activeItems],
  );

  const readinessPct = useMemo(() => {
    const total = Math.max(allItems.length, 1);
    return Math.min(100, Math.round(((total - activeItems.length + 7) / (total + 7)) * 100));
  }, [allItems.length, activeItems.length]);

  const queueTabs: readonly TabItem<HomeQueueTab>[] = [
    { id: 'all', label: 'Needs Attention', count: activeItems.length },
    { id: 'us', label: 'Waiting on Us', count: waitingOnUs.length },
    { id: 'client', label: 'Waiting on Client', count: waitingOnClient.length },
    { id: 'cleared', label: 'Cleared Today', count: clearedItems.length },
  ];

  const displayedRows = useMemo(() => {
    const base =
      queueTab === 'us'
        ? waitingOnUs
        : queueTab === 'client'
          ? waitingOnClient
          : queueTab === 'cleared'
            ? clearedItems
            : activeItems;
    const normalized = query.trim().toLowerCase();
    if (!normalized) return base;
    return base.filter(
      (item) =>
        item.title.toLowerCase().includes(normalized) ||
        item.contextLine.toLowerCase().includes(normalized) ||
        item.sourceApp.toLowerCase().includes(normalized),
    );
  }, [queueTab, waitingOnUs, waitingOnClient, clearedItems, activeItems, query]);

  const nextCallClient = CLIENTS[0]!;
  const visibleModules = useMemo(() => getVisibleModuleNavItems(role), [role]);

  const handleMarkDone = (id: string, title: string) => {
    setClearedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setCelebrationNote({ id, title });
  };

  const handleUndoClear = (id: string) => {
    setClearedIds((prev) => prev.filter((entry) => entry !== id));
    setCelebrationNote(null);
  };

  const handleResetAllCleared = () => {
    setClearedIds([]);
    setCelebrationNote(null);
    setQueueTab('all');
  };

  const pulseMetrics = useMemo(
    () =>
      visibleModules.map((mod) => {
        const modTotal = allItems.filter((item) => item.sourceApp === mod.module).length;
        const modOpen = activeItems.filter((item) => item.sourceApp === mod.module).length;
        const pct =
          modTotal === 0 ? 100 : Math.round(((modTotal - modOpen + 3) / (modTotal + 3)) * 100);
        return { id: mod.id, label: mod.label, pct, openCount: modOpen };
      }),
    [visibleModules, allItems, activeItems],
  );

  return (
    <div className={styles.page}>
      <section className={styles.greetingBanner} aria-label="Morning studio greeting">
        <div className={styles.greetingCopy}>
          <div className={styles.eyebrowRow}>
            <p className={styles.eyebrow}>Wyrd Studio OS · 10:00 AM Standup</p>
            <StatusTag tone="gold" icon={<SparklesIcon width={11} height={11} />}>
              {role === 'all' ? 'All 5 Apps Unified' : 'Video Editor · 2-App Focus'}
            </StatusTag>
          </div>
          <h1 className={styles.greetingTitle}>
            {role === 'all' ? 'Good morning, Kunal 👋' : 'Good morning, Pranav 👋'}
          </h1>
          <p className={styles.greetingSub}>
            {role === 'all'
              ? 'Everything needing your attention today across Projects, Clients, Finance, Hiring, and Sales — zero tab-hopping.'
              : 'Focused daily workspace showing only your active edits, shoot preps, and client review feedback.'}
          </p>
        </div>

        <HeroDeskIllustration />
      </section>

      <section className={styles.kpiGrid} aria-label="Daily pulse overview">
        <Card padding="sm">
          <div className={styles.kpiCardInner}>
            <div className={styles.kpiTextBlock}>
              <h2 className="sr-only">Daily Sprint Readiness</h2>
              <StatusTag tone="success">Studio Pulse</StatusTag>
              <p className={styles.kpiHint}>
                {activeItems.length} open across {visibleModules.length} apps
              </p>
              <Button variant="ghost" size="sm" onClick={() => setQueueTab('all')}>
                View queue →
              </Button>
            </div>
            <StudioPulseRing percent={readinessPct} />
          </div>
        </Card>

        <Card padding="sm" onClick={() => setQueueTab('us')} eyebrow="Waiting on Us">
          <div className={styles.kpiStatRow}>
            <IconMedallion tone="ochre">
              <AlertTriangleIcon />
            </IconMedallion>
            <div className={styles.kpiTextBlock}>
              <p className={styles.kpiNumber}>{waitingOnUs.length}</p>
              <p className={styles.kpiHint}>Needs team action</p>
              <span className={styles.kpiActionLink}>Filter blockers →</span>
            </div>
          </div>
        </Card>

        <Card padding="sm" onClick={() => setQueueTab('client')} eyebrow="Waiting on Client">
          <div className={styles.kpiStatRow}>
            <IconMedallion tone="amber">
              <MessageQuoteIcon />
            </IconMedallion>
            <div className={styles.kpiTextBlock}>
              <p className={styles.kpiNumber}>{waitingOnClient.length}</p>
              <p className={styles.kpiHint}>Approvals & payments</p>
              <span className={styles.kpiActionLink}>View pending →</span>
            </div>
          </div>
        </Card>

        <Card tone="hero" padding="sm" eyebrow="Upcoming Call" headerAction={<PhoneCallIcon />}>
          <div className={styles.kpiCardInner}>
            <div className={styles.kpiTextBlock}>
              <p className={styles.kpiHeroNumber}>{nextCallClient.nextCallStartsIn}</p>
              <p className={styles.kpiHeroHint}>{nextCallClient.name}</p>
            </div>
            <Button
              variant="accent"
              size="sm"
              rightIcon={<ArrowRightIcon />}
              onClick={() => onOpenClientCall(nextCallClient.id)}
            >
              Prep Call
            </Button>
          </div>
        </Card>
      </section>

      <HomeSprintSection
        role={role}
        onSelectView={onSelectView}
        onOpenClientCall={onOpenClientCall}
      />

      {celebrationNote && (
        <Alert
          tone="success"
          title={`Nice momentum! Cleared "${celebrationNote.title}"`}
          description={`Studio readiness rose to ${readinessPct}% — keep rolling or undo anytime.`}
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleUndoClear(celebrationNote.id)}
            >
              Undo
            </Button>
          }
        />
      )}

      <Card
        padding="sm"
        title="Today’s Cross-App Attention Queue"
        subtitle="Clear team blockers or jump directly to any client’s call brief"
      >
        <div className={styles.toolbarRow}>
          <Tabs
            ariaLabel="Filter today attention queue"
            items={queueTabs}
            activeId={queueTab}
            onChange={setQueueTab}
          />
          <div className={styles.searchWrap}>
            <Input
              label="Search today queue"
              hideLabel
              type="search"
              placeholder="Search tasks, clients, or apps…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onClear={() => setQuery('')}
              leadingIcon={<SearchIcon />}
            />
          </div>
        </div>

        {displayedRows.length > 0 ? (
          <div className={styles.tableBox}>
            {displayedRows.map((item) => {
              const isCleared = clearedSet.has(item.id);
              return (
                <TableRow
                  key={item.id}
                  title={item.title}
                  subtitle={item.contextLine}
                  metric={item.sourceApp.toUpperCase()}
                  metaRight={item.dueLabel}
                  highlight={
                    !isCleared && item.waitingOn === 'us' && item.tone === 'danger'
                      ? 'danger'
                      : !isCleared && item.tone === 'warning'
                        ? 'warning'
                        : 'none'
                  }
                  onClick={
                    item.clientId
                      ? () => onOpenClientCall(item.clientId as string)
                      : () => onSelectView(item.sourceApp)
                  }
                  tags={
                    <>
                      <StatusTag tone="gold">{item.sourceApp}</StatusTag>
                      <StatusTag tone={item.waitingOn === 'us' ? 'danger' : 'warning'} withDot>
                        {item.waitingOn === 'us' ? 'Waiting on us' : 'Waiting on client'}
                      </StatusTag>
                      <StatusTag tone={item.tone}>{item.statusLabel}</StatusTag>
                    </>
                  }
                  rowAction={
                    isCleared ? (
                      <Button variant="ghost" size="sm" onClick={() => handleUndoClear(item.id)}>
                        Restore
                      </Button>
                    ) : (
                      <Button
                        variant="secondary"
                        size="sm"
                        leftIcon={<CheckCircleIcon width={14} height={14} />}
                        onClick={() => handleMarkDone(item.id, item.title)}
                      >
                        Done
                      </Button>
                    )
                  }
                />
              );
            })}
          </div>
        ) : (
          <EmptyState
            title={
              queueTab === 'cleared'
                ? 'Nothing cleared yet today'
                : 'You are caught up in this queue'
            }
            description={
              queueTab === 'cleared'
                ? 'Click "Done" on any item above to log progress and watch your Studio Pulse climb.'
                : 'No pending items match your current tab or search query.'
            }
            action={
              clearedIds.length > 0 ? (
                <Button variant="secondary" size="sm" onClick={handleResetAllCleared}>
                  Restore Demo Items
                </Button>
              ) : (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setQuery('');
                    setQueueTab('all');
                  }}
                >
                  Show All Attention
                </Button>
              )
            }
          />
        )}
      </Card>

      <HomeBottomGrid
        pulseMetrics={pulseMetrics}
        visibleModules={visibleModules}
        clearedItems={clearedItems}
        onSelectView={onSelectView}
        onResetCleared={handleResetAllCleared}
      />
    </div>
  );
}
