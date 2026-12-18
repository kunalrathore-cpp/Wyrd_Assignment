import { COLOR_TOKENS, SPACING_TOKENS, TYPE_SCALE_TOKENS } from './design-system/tokenRegistry';
import { useTheme } from './state/useTheme';

export function App() {
  const [theme, toggleTheme] = useTheme();

  return (
    <main
      style={{
        minHeight: '100vh',
        padding: 'var(--space-8) var(--space-6)',
        maxWidth: 960,
        margin: '0 auto',
      }}
    >
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--space-4)',
          paddingBottom: 'var(--space-5)',
          borderBottom: '1px solid var(--border)',
          marginBottom: 'var(--space-6)',
        }}
      >
        <div>
          <p
            style={{
              margin: 0,
              fontSize: 'var(--text-xs)',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--muted)',
            }}
          >
            Wyrd Studio OS · Step 1 Foundation
          </p>
          <h1
            style={{
              margin: '4px 0 0',
              fontFamily: 'var(--font-serif)',
              fontWeight: 400,
              fontSize: 'var(--text-2xl)',
              lineHeight: 'var(--leading-tight)',
            }}
          >
            Tokens, Theme Engine & Domain Types
          </h1>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          style={{
            padding: '8px 14px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-surface)',
            color: 'var(--ink)',
            fontSize: 'var(--text-sm)',
            fontWeight: 500,
          }}
        >
          Switch to {theme === 'light' ? 'Dark' : 'Light'}
        </button>
      </header>

      <section
        style={{
          padding: 'var(--space-5)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)',
          background: 'var(--bg-surface)',
        }}
      >
        <p style={{ margin: '0 0 var(--space-3)', color: 'var(--ink-soft)' }}>
          Step 1 foundation verified: {COLOR_TOKENS.length} semantic colour tokens,{' '}
          {TYPE_SCALE_TOKENS.length} type scale levels, and {SPACING_TOKENS.length} spacing steps
          configured for Light & Dark modes.
        </p>
        <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--muted)' }}>
          Next step: build the 8 core Design System components and dedicated Design System page.
        </p>
      </section>
    </main>
  );
}
