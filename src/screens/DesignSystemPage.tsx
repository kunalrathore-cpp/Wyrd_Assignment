import { useState } from 'react';
import { Tabs } from '../design-system';
import styles from './DesignSystemPage.module.css';
import { ComponentsSection } from './designSystemSections/ComponentsSection';
import { SECTION_TABS, type ShowcaseSection } from './designSystemSections/demoData';
import { FoundationsSection } from './designSystemSections/FoundationsSection';

/** Dedicated Design System page documenting colours, typography, spacing, and all 8 UI primitives. */
export function DesignSystemPage() {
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
            Warm ivory canvas, deep plum leadership accents, amber highlights, pastel module cards,
            and strictly 8 reusable primitives powering Home, Client Call, Projects, Clients,
            Finance, Hiring, and Sales.
          </p>
        </div>

        <Tabs
          ariaLabel="Design system sections"
          items={SECTION_TABS}
          activeId={section}
          onChange={setSection}
        />
      </header>

      {showFoundations && <FoundationsSection />}
      {showComponents && <ComponentsSection />}
    </div>
  );
}
