import styles from './App.module.css';
import { Button } from './design-system';
import { MoonIcon, SunIcon } from './design-system/Icons';
import { DesignSystemPage } from './screens/DesignSystemPage';
import { useTheme } from './state/useTheme';

export function App() {
  const [theme, toggleTheme] = useTheme();

  return (
    <div className={styles.shell}>
      <header className={styles.topBar}>
        <div className={styles.brand}>
          <span className={styles.brandMark} aria-hidden="true" />
          <strong className={styles.brandTitle}>Wyrd Studio OS</strong>
          <span className={styles.brandContext}>· Step 2: Design System</span>
        </div>

        <Button
          variant="secondary"
          size="sm"
          leftIcon={theme === 'light' ? <MoonIcon /> : <SunIcon />}
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? 'Dark' : 'Light'}
        </Button>
      </header>

      <main className={styles.main}>
        <DesignSystemPage />
      </main>
    </div>
  );
}
