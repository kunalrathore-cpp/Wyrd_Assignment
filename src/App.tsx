import { DesignSystemPage } from './screens/DesignSystemPage';
import { HomePage } from './screens/HomePage';
import { ModulePage } from './screens/ModulePage';
import { ClientCallPreview } from './screens/StepPreviewScreens';
import { AppShell } from './shell/AppShell';
import { useAccentTheme } from './state/useAccentTheme';
import { useStudioNavigation } from './state/useStudioNavigation';
import { useTheme } from './state/useTheme';

export function App() {
  const [theme, toggleTheme] = useTheme();
  const [accent, setAccent] = useAccentTheme();
  const { view, role, clientId, setView, setRole, openClientCall } = useStudioNavigation();

  return (
    <AppShell
      view={view}
      role={role}
      theme={theme}
      accent={accent}
      onSelectView={setView}
      onChangeRole={setRole}
      onToggleTheme={toggleTheme}
      onChangeAccent={setAccent}
    >
      {view === 'home' ? (
        <HomePage role={role} onSelectView={setView} onOpenClientCall={openClientCall} />
      ) : view === 'design-system' ? (
        <DesignSystemPage accent={accent} onChangeAccent={setAccent} />
      ) : view === 'client-call' ? (
        <ClientCallPreview role={role} clientId={clientId} onSelectView={setView} />
      ) : (
        <ModulePage module={view} onOpenClientCall={openClientCall} />
      )}
    </AppShell>
  );
}
