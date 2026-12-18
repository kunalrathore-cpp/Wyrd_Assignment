import { Button, Card, EmptyState, StatusTag } from '../../design-system';
import { ArrowRightIcon } from '../../design-system/Icons';
import { IconMedallion, type MedallionTone } from '../../design-system/Illustrations';
import type { NavItemConfig } from '../../shell/navConfig';
import type { AttentionItem, WorkspaceView } from '../../types/studio';
import styles from '../HomePage.module.css';

interface PulseMetric {
  id: WorkspaceView;
  label: string;
  pct: number;
  openCount: number;
}

interface HomeBottomGridProps {
  pulseMetrics: readonly PulseMetric[];
  visibleModules: readonly NavItemConfig[];
  clearedItems: readonly AttentionItem[];
  onSelectView: (view: WorkspaceView) => void;
  onResetCleared: () => void;
}

const MODULE_TONES: Record<string, MedallionTone> = {
  projects: 'ochre',
  clients: 'sky',
  finance: 'sage',
  hiring: 'clay',
  sales: 'amber',
};

/** Bottom bento row showing live module progress bars, quick jumps, and cleared wins. */
export function HomeBottomGrid({
  pulseMetrics,
  visibleModules,
  clearedItems,
  onSelectView,
  onResetCleared,
}: HomeBottomGridProps) {
  return (
    <div className={styles.bottomGrid}>
      <Card
        padding="sm"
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

      <Card padding="sm" title="Quick App Jump" subtitle="Move across tools without losing context">
        <div className={styles.jumpList}>
          {visibleModules.map((mod) => {
            const Icon = mod.icon;
            const tone = MODULE_TONES[mod.id] ?? 'gold';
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
        padding="sm"
        title="Recent Wins"
        subtitle="Cleared tasks from your sprint"
        headerAction={
          clearedItems.length > 0 ? (
            <Button variant="ghost" size="sm" onClick={onResetCleared}>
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
  );
}
