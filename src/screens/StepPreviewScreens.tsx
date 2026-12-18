import { Alert, Button, Card, StatusTag } from '../design-system';
import type { RoleLens, WorkspaceView } from '../types/studio';
import { buildClientCallBrief } from '../utils/selectors';
import styles from './StepPreviewScreens.module.css';

interface ClientCallPreviewProps {
  role: RoleLens;
  clientId: string;
  onSelectView: (view: WorkspaceView) => void;
}

/** Temporary Step 4 preview for Client Call Prep before the full Step 5 ClientCallPage build. */
export function ClientCallPreview({ role, clientId, onSelectView }: ClientCallPreviewProps) {
  const brief = buildClientCallBrief(clientId, role);

  return (
    <div className={styles.stack}>
      <Alert
        tone="quote"
        title={`Last thing ${brief.client.name} said · ${brief.client.lastMessage.senderName} (${brief.client.lastMessage.channel})`}
        description={`"${brief.client.lastMessage.exactQuote}"`}
        action={
          <Button variant="primary" size="sm" onClick={() => onSelectView('home')}>
            Back to Home
          </Button>
        }
      />
      <Card
        tone="sky"
        title={`${brief.client.name} — Client Call Brief (Full Screen Ships in Step 5)`}
        subtitle={`${brief.client.nextCallLabel} · Role: ${
          role === 'all' ? 'All 5 Apps' : 'Editor (Projects & Clients)'
        }`}
      >
        <div className={styles.rowFlex}>
          <StatusTag tone="danger" withDot>
            Waiting on us: {brief.waitingOnUs.length}
          </StatusTag>
          <StatusTag tone="warning" withDot>
            Waiting on client: {brief.waitingOnClient.length}
          </StatusTag>
          <StatusTag tone="gold">Projects: {brief.projects.length}</StatusTag>
          {role === 'all' && <StatusTag tone="info">Invoices: {brief.invoices.length}</StatusTag>}
          {role === 'all' && <StatusTag tone="success">Deals: {brief.deals.length}</StatusTag>}
        </div>
      </Card>
    </div>
  );
}
