import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
  AccentPicker,
  Alert,
  Button,
  EmptyState,
  Tabs,
  type TabItem,
} from '../design-system';
import type { AccentThemeId } from '../design-system/accentThemes';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from '../design-system/Icons';
import { SidebarStudioArtwork } from '../design-system/Illustrations';
import { cx } from '../design-system/cx';
import type { ThemeMode } from '../state/useTheme';
import type { RoleLens, WorkspaceView } from '../types/studio';
import { getModuleBadgeCounts, isViewAllowedForRole } from '../utils/selectors';
import styles from './AppShell.module.css';
import {
  getVisibleModuleNavItems,
  VIEW_TITLES,
  WORKSPACE_NAV_ITEMS,
} from './navConfig';

interface AppShellProps {
  view: WorkspaceView;
  role: RoleLens;
  theme: ThemeMode;
  accent: AccentThemeId;
  clearedSet: ReadonlySet<string>;
  onSelectView: (view: WorkspaceView) => void;
  onChangeRole: (role: RoleLens) => void;
  onToggleTheme: (event?: MouseEvent<HTMLButtonElement>) => void;
  onChangeAccent: (accent: AccentThemeId) => void;
  children: ReactNode;
}

const ROLE_TABS: readonly TabItem<RoleLens>[] = [
  { id: 'all', label: 'All 5 Apps' },
  { id: 'editor', label: 'Editor · 2 Apps' },
];

/** Unified Espresso-Gold sidebar & role-scoped shell wrapping all five Wyrd tools. */
export function AppShell({
  view,
  role,
  theme,
  accent,
  clearedSet,
  onSelectView,
  onChangeRole,
  onToggleTheme,
  onChangeAccent,
  children,
}: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const badgeCounts = getModuleBadgeCounts(role, clearedSet);
  const visibleModules = getVisibleModuleNavItems(role);
  const isAllowedView = isViewAllowedForRole(view, role);

  const closeSidebar = () => {
    setSidebarOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  };

  useEffect(() => {
    if (!sidebarOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setSidebarOpen(false);
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sidebarOpen]);

  const handleNavClick = (nextView: WorkspaceView) => {
    onSelectView(nextView);
    setSidebarOpen(false);
  };

  return (
    <div className={styles.shell}>
      {sidebarOpen && (
        <div className={styles.backdrop} aria-hidden="true" onClick={closeSidebar} />
      )}

      <aside
        id="wyrd-os-sidebar"
        aria-label="Unified workspace navigation"
        className={cx(styles.sidebar, sidebarOpen && styles.sidebarOpen)}
      >
        <div className={styles.brandRow}>
          <div className={styles.brand}>
            <span className={styles.brandMark} aria-hidden="true">
              W
            </span>
            <div>
              <strong className={styles.brandTitle}>Wyrd Studio OS</strong>
              <span className={styles.brandSub}>Five apps, one home</span>
            </div>
          </div>

          <button
            type="button"
            className={styles.mobileClose}
            onClick={closeSidebar}
            aria-label="Close navigation menu"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className={styles.navGroup} aria-label="Primary screens">
          <div className={styles.groupHeader}>
            <span>Workspace</span>
          </div>
          {WORKSPACE_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                className={cx(styles.navButton, isActive && styles.navButtonActive)}
                onClick={() => handleNavClick(item.id)}
              >
                <span className={styles.navButtonLeft}>
                  <Icon />
                  <span className={styles.navLabel}>{item.label}</span>
                </span>
              </button>
            );
          })}
        </nav>

        <nav className={styles.navGroup} aria-label="Studio modules">
          <div className={styles.groupHeader}>
            <span>Apps</span>
            <span className={styles.scopePill}>{visibleModules.length}/5</span>
          </div>
          {visibleModules.map((item) => {
            const Icon = item.icon;
            const isActive = view === item.id;
            const count = item.module ? badgeCounts[item.module] : 0;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                className={cx(styles.navButton, isActive && styles.navButtonActive)}
                onClick={() => handleNavClick(item.id)}
              >
                <span className={styles.navButtonLeft}>
                  <Icon />
                  <span className={styles.navLabel}>{item.label}</span>
                </span>
                {count > 0 && <span className={styles.navCount}>{count}</span>}
              </button>
            );
          })}
        </nav>

        <div className={styles.sidebarCard}>
          <SidebarStudioArtwork />
          <div className={styles.sidebarCardCaption}>
            <strong className={styles.sidebarCardTitle}>
              {role === 'all' ? 'Plan Today. Ship Tomorrow.' : 'Focused Edit Flow.'}
            </strong>
            <span>
              {role === 'all'
                ? '5/5 apps synced · 0 context switching'
                : '2/5 apps enabled · Projects & Clients'}
            </span>
          </div>
        </div>
      </aside>

      <div className={styles.contentColumn}>
        <header className={styles.topBar}>
          <div className={styles.topLeft}>
            <button
              ref={menuButtonRef}
              type="button"
              className={styles.menuButton}
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={sidebarOpen}
              aria-controls="wyrd-os-sidebar"
            >
              <MenuIcon />
            </button>
            <div className={styles.topContext}>
              <span className={styles.liveDot} aria-hidden="true" />
              <p className={styles.viewTitle}>{VIEW_TITLES[view]}</p>
            </div>
          </div>

          <div className={styles.topRight}>
            <div className={styles.controlsPair}>
              <Tabs
                ariaLabel="Role workspace lens"
                items={ROLE_TABS}
                activeId={role}
                onChange={onChangeRole}
                className={styles.roleTabs}
              />

              <AccentPicker value={accent} onChange={onChangeAccent} />
            </div>

            <Button
              variant="secondary"
              size="sm"
              className={styles.themeButton}
              leftIcon={theme === 'light' ? <MoonIcon /> : <SunIcon />}
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            >
              {theme === 'light' ? 'Dark' : 'Light'}
            </Button>
          </div>
        </header>

        <main className={styles.main}>
          {isAllowedView ? (
            children
          ) : (
            <div className={styles.guardWrap}>
              <Alert
                tone="warning"
                title={`${VIEW_TITLES[view]} is outside the Video Editor scope`}
                description="Editors only use Projects and Clients, keeping daily workflow clutter-free."
              />
              <EmptyState
                title={`${VIEW_TITLES[view]} is hidden for Editors`}
                description="Jump back to Projects or Home, or switch back to the All 5 Apps lens above to inspect Finance, Hiring, and Sales."
                action={
                  <div className={styles.guardActions}>
                    <Button variant="primary" size="sm" onClick={() => onSelectView('projects')}>
                      Open Projects
                    </Button>
                    <Button variant="secondary" size="sm" onClick={() => onChangeRole('all')}>
                      Switch to All 5 Apps
                    </Button>
                  </div>
                }
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
