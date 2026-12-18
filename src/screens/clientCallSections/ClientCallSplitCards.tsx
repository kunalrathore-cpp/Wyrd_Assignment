import { Card, StatusTag } from '../../design-system';
import type { ClientCallBrief } from '../../utils/selectors';
import styles from '../ClientCallPage.module.css';

interface ClientCallSplitCardsProps {
  brief: ClientCallBrief;
}

/** Above-the-fold split making Waiting on Us vs Waiting on Client immediately obvious. */
export function ClientCallSplitCards({ brief }: ClientCallSplitCardsProps) {
  const { waitingOnUs, waitingOnClient } = brief;

  return (
    <section className={styles.splitGrid} aria-label="Waiting on us versus waiting on client">
      <Card
        tone="ochre"
        padding="sm"
        headerAction={
          <StatusTag tone={waitingOnUs.length > 0 ? 'danger' : 'success'} withDot>
            {waitingOnUs.length} {waitingOnUs.length === 1 ? 'item' : 'items'}
          </StatusTag>
        }
        title="Waiting on Us"
        subtitle="What we owe before or during this call"
      >
        {waitingOnUs.length > 0 ? (
          <ul className={styles.splitList}>
            {waitingOnUs.map((item) => (
              <li key={item.id} className={styles.splitItem}>
                <div className={styles.splitItemText}>
                  <strong>{item.label}</strong>
                  <span className={styles.splitItemSource}>{item.source}</span>
                </div>
                <span className={styles.splitItemDue}>{item.meta}</span>
              </li>
            ))}
          </ul>
        ) : (
          <StatusTag tone="success">Zero blockers on our side</StatusTag>
        )}
      </Card>

      <Card
        tone="amber"
        padding="sm"
        headerAction={
          <StatusTag tone={waitingOnClient.length > 0 ? 'warning' : 'success'} withDot>
            {waitingOnClient.length} {waitingOnClient.length === 1 ? 'item' : 'items'}
          </StatusTag>
        }
        title="Waiting on Client"
        subtitle="Approvals, feedback, and payments to ask for"
      >
        {waitingOnClient.length > 0 ? (
          <ul className={styles.splitList}>
            {waitingOnClient.map((item) => (
              <li key={item.id} className={styles.splitItem}>
                <div className={styles.splitItemText}>
                  <strong>{item.label}</strong>
                  <span className={styles.splitItemSource}>{item.source}</span>
                </div>
                <span className={styles.splitItemDue}>{item.meta}</span>
              </li>
            ))}
          </ul>
        ) : (
          <StatusTag tone="success">Nothing pending on client</StatusTag>
        )}
      </Card>
    </section>
  );
}
