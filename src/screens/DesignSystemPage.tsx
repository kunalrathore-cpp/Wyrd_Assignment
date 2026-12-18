import { useState } from 'react';
import { Tabs } from '../design-system';
import type { AccentThemeId } from '../design-system/accentThemes';
import styles from './DesignSystemPage.module.css';
import { ComponentsSection } from './designSystemSections/ComponentsSection';
import { SECTION_TABS, type ShowcaseSection } from './designSystemSections/demoData';
import { FoundationsSection } from './designSystemSections/FoundationsSection';

interface DesignSystemPageProps {
  accent: AccentThemeId;
  onChangeAccent: (accent: AccentThemeId) => void;
}

/** Dedicated Design System page documenting colours, accent themes, typography, spacing, and 8 primitives. */
export function DesignSystemPage({ accent, onChangeAccent }: DesignSystemPageProps) {
  const [section, setSection] = useState<ShowcaseSection>('all');

  const showFoundations = section === 'all' || section === 'foundations';
  const showComponents = section === 'all' || section === 'components';

  return (
    <div className={styles.page}>
      <header className={styles.heroHeader}>
        <div>
          <p className={styles.eyebrow}>Wyrd Studio OS · Design System</p>
          <h1 className={styles.title}>One Visual Language Across Five Apps</h1>
          <p className={styles.subtitle}>
            Warm buttery cream canvas (Light) & roasted espresso-brown dark mode, 5 switchable
            accent themes, sunlit tints, and strictly 8 reusable primitives powering all five apps.
          </p>
        </div>

        <Tabs
          ariaLabel="Design system sections"
          items={SECTION_TABS}
          activeId={section}
          onChange={setSection}
        />
      </header>

      {showFoundations && <FoundationsSection accent={accent} onChangeAccent={onChangeAccent} />}
      {showComponents && <ComponentsSection />}
    </div>
  );
}
