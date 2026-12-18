import { Button, Card } from '../../design-system';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  FolderKanbanIcon,
  PhoneCallIcon,
  WalletIcon,
} from '../../design-system/Icons';
import { IconMedallion } from '../../design-system/Illustrations';
import type { RoleLens, WorkspaceView } from '../../types/studio';
import styles from '../HomePage.module.css';

interface HomeSprintSectionProps {
  role: RoleLens;
  onSelectView: (view: WorkspaceView) => void;
  onOpenClientCall: (clientId: string) => void;
}

/** Three compact spotlight action cards tailored to the active role lens. */
export function HomeSprintSection({
  role,
  onSelectView,
  onOpenClientCall,
}: HomeSprintSectionProps) {
  return (
    <Card
      padding="sm"
      title="Recommended for your 10 AM sprint"
      subtitle="High-impact actions selected across your active modules"
      headerAction={
        <Button variant="ghost" size="sm" onClick={() => onSelectView('design-system')}>
          Design System →
        </Button>
      }
    >
      <div className={styles.sprintGrid}>
        <Card tone="ochre" padding="sm">
          <div className={styles.sprintCardBody}>
            <div className={styles.sprintHead}>
              <IconMedallion tone="ochre">
                <PhoneCallIcon />
              </IconMedallion>
              <h3 className={styles.sprintTitle}>Prep Sunrise Foods call</h3>
            </div>
            <p className={styles.sprintDesc}>
              Starts in 10 mins — review Aarav’s 9:15 AM trim note before joining.
            </p>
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

        <Card tone="sky" padding="sm">
          <div className={styles.sprintCardBody}>
            <div className={styles.sprintHead}>
              <IconMedallion tone="sky">
                <FolderKanbanIcon />
              </IconMedallion>
              <h3 className={styles.sprintTitle}>Unblock Bloom shoot props</h3>
            </div>
            <p className={styles.sprintDesc}>
              4d overdue in Projects — Bloom warehouse needs final SKU prop count.
            </p>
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
          <Card tone="sage" padding="sm">
            <div className={styles.sprintCardBody}>
              <div className={styles.sprintHead}>
                <IconMedallion tone="sage">
                  <WalletIcon />
                </IconMedallion>
                <h3 className={styles.sprintTitle}>Follow up ₹2.55L overdue</h3>
              </div>
              <p className={styles.sprintDesc}>
                Sunrise Foods (#402) and Northwind (#415) invoices awaiting payment.
              </p>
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
          <Card tone="sage" padding="sm">
            <div className={styles.sprintCardBody}>
              <div className={styles.sprintHead}>
                <IconMedallion tone="sage">
                  <CheckCircleIcon />
                </IconMedallion>
                <h3 className={styles.sprintTitle}>Trim Sunrise 15s end slate</h3>
              </div>
              <p className={styles.sprintDesc}>
                2-second end-slate edit due today before the 1:00 PM final export.
              </p>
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
  );
}
