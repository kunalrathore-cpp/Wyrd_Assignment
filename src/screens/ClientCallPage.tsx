import { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Button, StatusTag } from '../design-system';
import { CheckCircleIcon, PhoneCallIcon } from '../design-system/Icons';
import { cx } from '../design-system/cx';
import { CLIENTS, TEAM_MAP, formatInr } from '../data/studioOsData';
import type { RoleLens, WorkspaceView } from '../types/studio';
import { buildClientCallBrief, isModuleAllowed } from '../utils/selectors';
import styles from './ClientCallPage.module.css';
import { ClientCallCrossAppPanel } from './clientCallSections/ClientCallCrossAppPanel';
import { ClientCallSplitCards } from './clientCallSections/ClientCallSplitCards';

interface ClientCallPageProps {
  role: RoleLens;
  clientId: string;
  onSelectClient: (clientId: string) => void;
  onSelectView: (view: WorkspaceView) => void;
}

/**
 * Screen 2 — "Before the Client Call (In 10 Mins)":
 * Guarantees zero-scroll visibility of the last thing the client said plus
 * Waiting on Us vs Waiting on Client split, followed by cross-app details.
 */
export function ClientCallPage({
  role,
  clientId,
  onSelectClient,
  onSelectView,
}: ClientCallPageProps) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const brief = useMemo(() => buildClientCallBrief(clientId, role), [clientId, role]);
  const { client } = brief;
  const accountLead = TEAM_MAP.get(client.accountLeadInitials)?.name ?? client.accountLeadInitials;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyBrief = () => {
    const lines = [
      `Call Brief: ${client.name} (${client.nextCallLabel})`,
      `Last client message (${client.lastMessage.senderName} via ${client.lastMessage.channel}): "${client.lastMessage.exactQuote}"`,
      `Waiting on us (${brief.waitingOnUs.length}): ${brief.waitingOnUs.map((i) => i.label).join('; ') || 'None'}`,
      `Waiting on client (${brief.waitingOnClient.length}): ${brief.waitingOnClient.map((i) => i.label).join('; ') || 'None'}`,
    ];
    navigator.clipboard?.writeText(lines.join('\n')).catch(() => {
      // Clipboard may be blocked in unsecure origins; still provide visual feedback
    });
    setCopied(true);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className={styles.page}>
      <nav className={styles.clientSwitcher} aria-label="Choose client call brief">
        {CLIENTS.map((item) => {
          const isActive = item.id === client.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              className={cx(styles.clientChip, isActive && styles.clientChipActive)}
              onClick={() => onSelectClient(item.id)}
            >
              <span>{item.name}</span>
              <span className={styles.chipTime}>{item.nextCallStartsIn}</span>
            </button>
          );
        })}
      </nav>

      <header className={styles.heroHeader}>
        <div className={styles.heroMeta}>
          <div className={styles.heroTopLine}>
            <p className={styles.heroEyebrow}>Before the Client Call · {client.nextCallLabel}</p>
            <StatusTag tone={client.nextCallStartsIn === 'In 10 mins' ? 'danger' : 'gold'}>
              {client.nextCallStartsIn}
            </StatusTag>
          </div>
          <div className={styles.heroTitleRow}>
            <h1 className={styles.heroTitle}>{client.name}</h1>
            <span className={styles.heroLeadMeta}>
              {client.industry} · Lead: {accountLead}
              {isModuleAllowed('finance', role)
                ? ` · Retainer ${formatInr(client.retainerMonthlyInr)}/mo`
                : ''}
            </span>
          </div>
          <p className={styles.agendaLine}>
            <strong>Call agenda:</strong> {client.callAgenda}
          </p>
        </div>

        <div className={styles.heroActions}>
          <Button
            variant="accent"
            size="sm"
            leftIcon={copied ? <CheckCircleIcon /> : <PhoneCallIcon />}
            onClick={handleCopyBrief}
          >
            {copied ? 'Copied Brief ✓' : 'Copy 30s Brief'}
          </Button>
          <Button variant="secondary" size="sm" onClick={() => onSelectView('home')}>
            Back to Home
          </Button>
        </div>
      </header>

      <Alert
        tone="quote"
        title={`Last thing ${client.name} said · ${client.lastMessage.senderName} (${client.lastMessage.senderRole} · ${client.lastMessage.channel} · ${client.lastMessage.timestampLabel})`}
        description={`"${client.lastMessage.exactQuote}"`}
      />

      <ClientCallSplitCards brief={brief} />

      <ClientCallCrossAppPanel
        brief={brief}
        role={role}
        onSelectModule={(mod) => onSelectView(mod)}
      />
    </div>
  );
}
