import { DesignSystemPage } from './screens/DesignSystemPage';
import { HomePage } from './screens/HomePage';
import { ModulePage } from './screens/ModulePage';
import { ClientCallPreview } from './screens/StepPreviewScreens';
import { AppShell } from './shell/AppShell';
import { useStudioNavigation } from './state/useStudioNavigation';
import { useTheme } from './state/useTheme';

export function App() {
  const [theme, toggleTheme] = useTheme();
  const { view, role, clientId, setView, setRole, openClientCall } = useStudioNavigation();

  return (
    <AppShell
      view={view}
      role={role}
      theme={theme}
      onSelectView={setView}
      onChangeRole={setRole}
      onToggleTheme={toggleTheme}
    >
      {view === 'home' ? (
        <HomePage role={role} onSelectView={setView} onOpenClientCall={openClientCall} />
      ) : view === 'design-system' ? (
        <DesignSystemPage />
      ) : view === 'client-call' ? (
        <ClientCallPreview role={role} clientId={clientId} onSelectView={setView} />
      ) : (
        <ModulePage module={view} onOpenClientCall={openClientCall} />
      )}
    </AppShell>
  );
}
