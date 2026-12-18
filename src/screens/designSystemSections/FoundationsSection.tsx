import { Card } from '../../design-system';
import {
  COLOR_TOKENS,
  PASTEL_SURFACE_TOKENS,
  SPACING_TOKENS,
  TYPE_SCALE_TOKENS,
} from '../../design-system/tokenRegistry';
import styles from '../DesignSystemPage.module.css';

/** Displays live semantic colour swatches, pastel module tints, type scale, and spacing tokens. */
export function FoundationsSection() {
  return (
    <>
      <section className={styles.section} aria-label="Colour tokens">
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>1. Colour Palette & Pastel Tints</h2>
          <span className={styles.sectionMeta}>
            Light & Dark WCAG AA tokens defined in <code>tokens.css</code>
          </span>
        </div>

        <div className={styles.swatchGrid}>
          {COLOR_TOKENS.map((token) => (
            <div key={token.cssVar} className={styles.swatchCard}>
              <span
                className={styles.swatchChip}
                style={{ background: `var(${token.cssVar})` }}
                aria-hidden="true"
              />
              <div className={styles.swatchMeta}>
                <p className={styles.swatchName}>{token.name}</p>
                <code className={styles.monoCode}>
                  {token.cssVar} · {token.lightHex} / {token.darkHex}
                </code>
                <p className={styles.swatchUsage}>{token.usage}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.pastelStrip}>
          {PASTEL_SURFACE_TOKENS.map((pastel) => (
            <div
              key={pastel.tone}
              className={styles.pastelTile}
              style={{
                background: `var(${pastel.bgVar})`,
                borderColor: `var(--tint-${pastel.tone}-border)`,
              }}
            >
              <span
                className={styles.pastelDot}
                style={{ background: `var(${pastel.iconVar})` }}
                aria-hidden="true"
              />
              <div>
                <p className={styles.swatchName}>{pastel.name}</p>
                <p className={styles.swatchUsage}>{pastel.appMapping}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.twoCol} aria-label="Typography and spacing scales">
        <Card title="2. Type Scale" subtitle="Newsreader serif, Inter UI & JetBrains Mono">
          <div className={styles.typeList}>
            {TYPE_SCALE_TOKENS.map((typeToken) => (
              <div key={typeToken.cssVar} className={styles.typeRow}>
                <div>
                  <span className={styles.typeMetaLabel}>{typeToken.name}</span>
                  <code className={styles.monoCode}>
                    {typeToken.cssVar} · {typeToken.sizePx}
                  </code>
                </div>
                <span
                  style={{
                    fontFamily: `var(--font-${typeToken.fontRole})`,
                    fontSize: `var(${typeToken.cssVar})`,
                    lineHeight: 1.25,
                  }}
                >
                  {typeToken.sample}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="3. Spacing Scale" subtitle="4px base progression across cards & rows">
          <div className={styles.spacingList}>
            {SPACING_TOKENS.map((space) => (
              <div key={space.cssVar} className={styles.spacingRow}>
                <div>
                  <span className={styles.typeMetaLabel}>{space.name}</span>
                  <code className={styles.monoCode}>{space.pixels}px</code>
                </div>
                <div className={styles.spacingTrack} aria-hidden="true">
                  <div
                    className={styles.spacingBar}
                    style={{ width: `${Math.min(100, (space.pixels / 48) * 100)}%` }}
                  />
                </div>
                <span className={`${styles.sectionMeta} ${styles.spacingUsage}`}>
                  {space.usage}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </>
  );
}
