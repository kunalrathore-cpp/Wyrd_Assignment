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
  FolderKanbanIcon,
  MessageQuoteIcon,
  PhoneCallIcon,
  SearchIcon,
  SparklesIcon,
  WalletIcon,
} from '../design-system/Icons';
import {
  HeroDeskIllustration,
  IconMedallion,
  StudioPulseRing,
  type MedallionTone,
} from '../design-system/Illustrations';
import { CLIENTS } from '../data/studioOsData';
import { MODULE_NAV_ITEMS } from '../shell/navConfig';
import type { RoleLens, WorkspaceView } from '../types/studio';
import { buildAttentionQueue, splitByWaitingOwner } from '../utils/selectors';
import styles from './HomePage.module.css';

interface HomePageProps {
  role: RoleLens;
  onSelectView: (view: WorkspaceView) => void;
  onOpenClientCall: (clientId: string) => void;
}

type HomeQueueTab = 'all' | 'us' | 'client' | 'cleared';

const MODULE_TONES: Record<string, MedallionTone> = {
  projects: 'rose',
  clients: 'sky',
  finance: 'sage',
  hiring: 'lavender',
  sales: 'amber',
};

/** Screen 1 — Daily 10 AM Studio Triage across all active apps with interactive progress pulse. */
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

  // Baseline completed studio momentum + interactive boosts as items are cleared
  const readinessPct = useMemo(() => {
    const total = Math.max(allItems.length, 1);
    const baseDone = Math.round(((total - activeItems.length + 7) / (total + 7)) * 100);
    return Math.min(100, baseDone);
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
  const visibleNavModules = MODULE_NAV_ITEMS.filter(
    (item) => role === 'all' || item.module === 'projects' || item.module === 'clients',
  );

  const handleMarkDone = (id: string, title: string) => {
    setClearedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setCelebrationNote({ id, title });
  };

  const handleUndoClear = (id: string) => {
    setClearedIds((prev) => prev.filter((entry) => entry !== id));
    setCelebrationNote(null);
  };

  const pulseMetrics = useMemo(
    () =>
      visibleNavModules.map((mod) => {
        const modTotal = allItems.filter((item) => item.sourceApp === mod.module).length;
        const modOpen = activeItems.filter((item) => item.sourceApp === mod.module).length;
        const pct = modTotal === 0 ? 100 : Math.round(((modTotal - modOpen + 3) / (modTotal + 3)) * 100);
        return {
          id: mod.id,
          label: mod.label,
          pct,
          openCount: modOpen,
        };
      }),
    [visibleNavModules, allItems, activeItems],
  );

  return (
    <div className={styles.page}>
      <section className={styles.greetingBanner} aria-label="Morning studio greeting">
        <div className={styles.greetingCopy}>
          <div className={styles.eyebrowRow}>
            <p className={styles.eyebrow}>Wyrd Studio OS · 10:00 AM Standup</p>
            <StatusTag tone="plum" icon={<SparklesIcon width={11} height={11} />}>
              {role === 'all' ? 'All 5 Apps Unified' : 'Video Editor · 2-App Focus'}
            </StatusTag>
          </div>
          <h1 className={styles.greetingTitle}>
            {role === 'all' ? 'Good morning, Riya 👋' : 'Good morning, Pranav 👋'}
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
        <Card padding="md">
          <div className={styles.ringCardInner}>
            <div className={styles.ringCopy}>
              <h2 className="sr-only">Daily Sprint Readiness</h2>
              <StatusTag tone="success">Studio Pulse</StatusTag>
              <p className={styles.kpiHint}>
                {activeItems.length} open items across {visibleNavModules.length} apps
              </p>
              <Button variant="ghost" size="sm" onClick={() => setQueueTab('all')}>
                View queue →
              </Button>
            </div>
            <StudioPulseRing percent={readinessPct} />
          </div>
        </Card>

        <Card
          padding="md"
          onClick={() => setQueueTab('us')}
          eyebrow="Waiting on Us"
        >
          <div className={styles.kpiStatRow}>
            <IconMedallion tone="rose">
              <AlertTriangleIcon />
            </IconMedallion>
            <div>
              <p className={styles.kpiNumber}>{waitingOnUs.length}</p>
              <p className={styles.kpiHint}>Needs team action</p>
            </div>
          </div>
        </Card>

        <Card
          padding="md"
          onClick={() => setQueueTab('client')}
          eyebrow="Waiting on Client"
        >
          <div className={styles.kpiStatRow}>
            <IconMedallion tone="amber">
              <MessageQuoteIcon />
            </IconMedallion>
            <div>
              <p className={styles.kpiNumber}>{waitingOnClient.length}</p>
              <p className={styles.kpiHint}>Approvals & payments</p>
            </div>
          </div>
        </Card>

        <Card
          tone="hero"
          padding="md"
          eyebrow="Upcoming Call"
          headerAction={<PhoneCallIcon />}
        >
          <p className={styles.kpiHeroNumber}>{nextCallClient.nextCallStartsIn}</p>
          <p className={styles.kpiHeroHint}>{nextCallClient.name} · Weekly Sync</p>
          <Button
            variant="accent"
            size="sm"
            rightIcon={<ArrowRightIcon />}
            onClick={() => onOpenClientCall(nextCallClient.id)}
          >
            Prep Call Now
          </Button>
        </Card>
      </section>

      <Card
        title="Recommended for your 10 AM sprint"
        subtitle="High-impact actions selected across your active modules"
        headerAction={
          <Button variant="ghost" size="sm" onClick={() => onSelectView('design-system')}>
            Design System →
          </Button>
        }
      >
        <div className={styles.sprintGrid}>
          <Card tone="rose" padding="md">
            <div className={styles.sprintCardBody}>
              <IconMedallion tone="rose">
                <PhoneCallIcon />
              </IconMedallion>
              <div>
                <h3 className={styles.sprintTitle}>Prep Sunrise Foods call</h3>
                <p className={styles.sprintDesc}>
                  Call starts in 10 mins — review Aarav’s 9:15 AM trim note before joining.
                </p>
              </div>
              <Button
                variant="primary"
                size="sm"
                rightIcon={<ArrowRightIcon />}
                onClick={() => onOpenClientCall('sunrise-foods')}
              >
                Open Call Brief
              </Button>
            </div>
          </Card>

          <Card tone="sky" padding="md">
            <div className={styles.sprintCardBody}>
              <IconMedallion tone="sky">
                <FolderKanbanIcon />
              </IconMedallion>
              <div>
                <h3 className={styles.sprintTitle}>Unblock Bloom shoot props</h3>
                <p className={styles.sprintDesc}>
                  4d overdue in Projects — Bloom warehouse is waiting on our final SKU sheet.
                </p>
              </div>
              <Button
                variant="primary"
                size="sm"
                rightIcon={<ArrowRightIcon />}
                onClick={() => onSelectView('projects')}
              >
                Open Projects
              </Button>
            </div>
          </Card>

          {role === 'all' ? (
            <Card tone="sage" padding="md">
              <div className={styles.sprintCardBody}>
                <IconMedallion tone="sage">
                  <WalletIcon />
                </IconMedallion>
                <div>
                  <h3 className={styles.sprintTitle}>Follow up ₹2.55L overdue</h3>
                  <p className={styles.sprintDesc}>
                    Sunrise Foods (#402) and Northwind (#415) invoices awaiting client payment.
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  rightIcon={<ArrowRightIcon />}
                  onClick={() => onSelectView('finance')}
                >
                  Open Finance
                </Button>
              </div>
            </Card>
          ) : (
            <Card tone="sage" padding="md">
              <div className={styles.sprintCardBody}>
                <IconMedallion tone="sage">
                  <CheckCircleIcon />
                </IconMedallion>
                <div>
                  <h3 className={styles.sprintTitle}>Trim Sunrise 15s end slate</h3>
                  <p className={styles.sprintDesc}>
                    2-second end-slate edit requested today before the 1:00 PM final export.
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  rightIcon={<ArrowRightIcon />}
                  onClick={() => onOpenClientCall('sunrise-foods')}
                >
                  View Client Note
                </Button>
              </div>
            </Card>
          )}
        </div>
      </Card>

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
                      <StatusTag tone="plum">{item.sourceApp}</StatusTag>
                      <StatusTag tone={item.waitingOn === 'us' ? 'danger' : 'warning'} withDot>
                        {item.waitingOn === 'us' ? 'Waiting on us' : 'Waiting on client'}
                      </StatusTag>
                      <StatusTag tone={item.tone}>{item.statusLabel}</StatusTag>
                    </>
                  }
                  rowAction={
                    isCleared ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleUndoClear(item.id)}
                      >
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
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setClearedIds([]);
                    setCelebrationNote(null);
                    setQueueTab('all');
                  }}
                >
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

      <div className={styles.bottomGrid}>
        <Card
          title="Module Health"
          subtitle="Live sprint progress by app"
          headerAction={
            <Button variant="ghost" size="sm" onClick={() => onSelectView('projects')}>
              Explore →
            </Button>
          }
        >
          <div className={styles.progressList}>
            {pulseMetrics.map((metric) => (
              <div key={metric.id} className={styles.progressItem}>
                <div className={styles.progressMeta}>
                  <span>
                    {metric.label} ({metric.openCount} open)
                  </span>
                  <span className={styles.progressPct}>{metric.pct}%</span>
                </div>
                <div className={styles.progressTrack} aria-hidden="true">
                  <div className={styles.progressFill} style={{ width: `${metric.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Quick App Jump" subtitle="Move across tools without losing context">
          <div className={styles.jumpList}>
            {visibleNavModules.map((mod) => {
              const Icon = mod.icon;
              const tone = MODULE_TONES[mod.id] ?? 'plum';
              return (
                <button
                  key={mod.id}
                  type="button"
                  className={styles.jumpButton}
                  onClick={() => onSelectView(mod.id)}
                >
                  <span className={styles.jumpLeft}>
                    <IconMedallion tone={tone}>
                      <Icon />
                    </IconMedallion>
                    <span>{mod.label}</span>
                  </span>
                  <ArrowRightIcon />
                </button>
              );
            })}
          </div>
        </Card>

        <Card
          title="Recent Wins"
          subtitle="Cleared tasks from your sprint"
          headerAction={
            clearedItems.length > 0 ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setClearedIds([]);
                  setCelebrationNote(null);
                }}
              >
                Reset
              </Button>
            ) : undefined
          }
        >
          {clearedItems.length > 0 ? (
            <div className={styles.clearedList}>
              {clearedItems.map((win) => (
                <div key={win.id} className={styles.clearedItem}>
                  <span>✓ {win.title}</span>
                  <StatusTag tone="success">Done</StatusTag>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Ready for your first win"
              description="Check off any item in Today’s Attention Queue to build momentum."
            />
          )}
        </Card>
      </div>
    </div>
  );
}
