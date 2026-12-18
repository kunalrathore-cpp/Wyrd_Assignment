import { useState } from 'react';
import {
  Alert,
  Button,
  Card,
  EmptyState,
  Input,
  StatusTag,
  TableRow,
  Tabs,
} from '../../design-system';
import { ArrowRightIcon, SearchIcon, SparklesIcon } from '../../design-system/Icons';
import styles from '../DesignSystemPage.module.css';
import { DEMO_APP_TABS, DEMO_ROWS, type DemoAppFilter } from './demoData';

/** Live interactive gallery of the 8 core Design System primitives. */
export function ComponentsSection() {
  const [demoQuery, setDemoQuery] = useState('');
  const [demoTab, setDemoTab] = useState<DemoAppFilter>('all');
  const [lastClicked, setLastClicked] = useState(
    'Click any button or table row to test interactive state.',
  );

  const visibleRows = DEMO_ROWS.filter((row) => {
    if (demoTab !== 'all' && row.app !== demoTab) return false;
    const normalized = demoQuery.trim().toLowerCase();
    if (!normalized) return true;
    return (
      row.title.toLowerCase().includes(normalized) ||
      row.subtitle.toLowerCase().includes(normalized) ||
      row.id.toLowerCase().includes(normalized)
    );
  });

  return (
    <section className={styles.section} aria-label="Core 8 UI components">
      <div className={styles.sectionHead}>
        <h2 className={styles.sectionTitle}>4. The 8 Core Components</h2>
        <span className={styles.sectionMeta}>
          Button · Input · StatusTag · Card · Tabs · TableRow · Alert · EmptyState
        </span>
      </div>

      <Alert tone="info" title="Live Interactive State" description={lastClicked} />

      <div className={styles.twoCol}>
        <Card title="Button" subtitle="Primary espresso/gold, accent gold, secondary & ghost">
          <div className={styles.buttonRow}>
            <Button
              variant="primary"
              rightIcon={<ArrowRightIcon />}
              onClick={() => setLastClicked('Clicked Primary button ("Start Client Call").')}
            >
              Start Client Call
            </Button>
            <Button
              variant="accent"
              leftIcon={<SparklesIcon />}
              onClick={() => setLastClicked('Clicked Amber Accent button ("Collect Payment").')}
            >
              Collect Payment
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setLastClicked('Clicked Secondary button ("Secondary SM").')}
            >
              Secondary SM
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLastClicked('Clicked Ghost button ("Ghost").')}
            >
              Ghost
            </Button>
            <Button variant="primary" size="sm" disabled>
              Disabled
            </Button>
          </div>
        </Card>

        <Card title="Input & StatusTag" subtitle="Search field with clear/shortcut + semantic badges">
          <div className={styles.stack}>
            <Input
              label="Quick filter"
              hideLabel
              type="search"
              placeholder="Filter demo rows (e.g. Bloom, Finance, PRJ-104)…"
              value={demoQuery}
              onChange={(event) => setDemoQuery(event.target.value)}
              onClear={() => setDemoQuery('')}
              leadingIcon={<SearchIcon />}
              shortcutHint="/"
            />
            <div className={styles.buttonRow}>
              <StatusTag tone="danger" withDot>
                Waiting on us
              </StatusTag>
              <StatusTag tone="warning" withDot>
                Waiting on client
              </StatusTag>
              <StatusTag tone="info">Client review</StatusTag>
              <StatusTag tone="success">Paid · On track</StatusTag>
              <StatusTag tone="gold">Studio Priority</StatusTag>
              <StatusTag tone="neutral">Draft</StatusTag>
            </div>
          </div>
        </Card>
      </div>

      <div className={styles.cardGallery}>
        <Card tone="hero" padding="md" eyebrow="Hero Espresso KPI" title="Revenue Pending">
          <p className={styles.heroMetric}>₹4,80,000</p>
          <p className={styles.heroHint}>Across 3 active client retainers</p>
        </Card>
        <Card tone="ochre" padding="md" eyebrow="Projects" title="Blocked">
          <p className={styles.cardMetric}>4 jobs</p>
          <p className={styles.cardHint}>Waiting on internal prep</p>
        </Card>
        <Card tone="sage" padding="md" eyebrow="Finance" title="Collected">
          <p className={styles.cardMetric}>₹7,25,000</p>
          <p className={styles.cardHint}>Up 14% this month</p>
        </Card>
        <Card tone="sky" padding="md" eyebrow="Clients" title="Next Call">
          <p className={styles.cardMetric}>In 10m</p>
          <p className={styles.cardHint}>Sunrise Foods sync</p>
        </Card>
        <Card tone="amber" padding="md" eyebrow="Sales" title="Renewals">
          <p className={styles.cardMetric}>₹5.6L</p>
          <p className={styles.cardHint}>2 proposals awaiting sign-off</p>
        </Card>
      </div>

      <Card
        title="Tabs + TableRow"
        subtitle="One consistent row anatomy shared across all five apps"
        headerAction={
          <Tabs
            ariaLabel="Filter demo rows by app"
            items={DEMO_APP_TABS}
            activeId={demoTab}
            onChange={setDemoTab}
          />
        }
      >
        {visibleRows.length > 0 ? (
          <div className={styles.tableContainer}>
            {visibleRows.map((row) => (
              <TableRow
                key={row.id}
                title={row.title}
                subtitle={row.subtitle}
                highlight={row.highlight}
                metric={row.metric}
                metaRight={row.due}
                onClick={() =>
                  setLastClicked(`Selected ${row.id} (${row.appLabel}): "${row.title}"`)
                }
                tags={
                  <>
                    <StatusTag tone="gold">{row.appLabel}</StatusTag>
                    <StatusTag tone={row.waitingTone} withDot>
                      {row.waitingLabel}
                    </StatusTag>
                    <StatusTag tone={row.statusTone}>{row.statusLabel}</StatusTag>
                  </>
                }
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No matching items in this tab"
            description={`Nothing matched "${demoQuery}" in the selected module filter.`}
            action={
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setDemoQuery('');
                  setDemoTab('all');
                }}
              >
                Reset Demo Filter
              </Button>
            }
          />
        )}
      </Card>

      <div className={styles.alertStack}>
        <Alert
          tone="quote"
          title="Last thing Sunrise Foods said · Aarav Mehta (WhatsApp · 9:15 AM)"
          description='"Loved the first 15s cut, please trim the end slate by 2 seconds and confirm if Q4 retainer invoice #402 includes the extra festival reels."'
          action={
            <Button
              variant="primary"
              size="sm"
              onClick={() => setLastClicked('Opened Client Call context from Quote Alert.')}
            >
              Open Call Brief
            </Button>
          }
        />
        <Alert
          tone="danger"
          title="Waiting on Us — 2 critical shoot blockers need sign-off before 11:00 AM"
          description="Projects & Hiring share one alert primitive so blocked work never disappears across apps."
        />
      </div>

      <div className={styles.emptyGrid}>
        <EmptyState
          title="All caught up in Finance"
          description="Every issued retainer invoice for this client has cleared. Zero pending follow-ups."
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setLastClicked('Triggered EmptyState action CTA.')}
            >
              View Paid History
            </Button>
          }
        />
        <EmptyState
          title="Scoped for Video Editor role"
          description="Hiring and Finance modules stay hidden for editors so focus stays strictly on Projects and Clients."
          action={
            <Button
              variant="primary"
              size="sm"
              onClick={() => setLastClicked('Switched back to Projects & Clients view.')}
            >
              Go to Projects
            </Button>
          }
        />
      </div>
    </section>
  );
}
