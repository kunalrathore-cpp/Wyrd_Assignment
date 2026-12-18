# Wyrd Studio OS — Five Apps, One Home (Part 2)

> **Part 2 Assignment:** Unifying **Projects, Clients, Finance, Hiring, and Sales** into a single cohesive studio workspace, powered by one dedicated **Design System** (`8` core primitives + `5` switchable Light/Dark accent themes) and built from scratch with **Vite + React + strict TypeScript (`pnpm`)**.

- **Repository:** [github.com/kunalrathore-cpp/Wyrd_Assignment](https://github.com/kunalrathore-cpp/Wyrd_Assignment)
- **Live App (Netlify):** *Deploy `dist/` via `pnpm build` — ready for immediate hosting*
- **Companion Part 1 Repo:** [github.com/kunalrathore-cpp/wyrd-all-work](https://github.com/kunalrathore-cpp/wyrd-all-work)

---

## Visual Walkthrough (Desktop & Mobile)

### Desktop — Home (`1280×800`, Light & Brownish Espresso Dark)
| Home · Warm Cream Light (`Wyrd Gold`) | Home · Roasted Espresso Dark (`Wyrd Gold`) |
| :---: | :---: |
| ![Home Light](public/screenshots/home-light.png) | ![Home Dark](public/screenshots/home-dark.png) |

### Desktop — Before Client Call & Dedicated Design System
| Before Client Call (Zero-Scroll Hero & Waiting Split) | Design System Showcase (Tokens, 5 Accents & 8 Primitives) |
| :---: | :---: |
| ![Before Client Call](public/screenshots/client-call-light.png) | ![Design System](public/screenshots/design-system.png) |

### Mobile (`375×812`) — Zero-Scroll Quote & Responsive Shell
| Before Client Call · Mobile Light | Home · Mobile Dark |
| :---: | :---: |
| ![Mobile Client Call Light](public/screenshots/mobile-light.png) | ![Mobile Home Dark](public/screenshots/mobile-dark.png) |

---

## 1. How Five Separate Apps Fit Into One Home

Instead of building five siloed tools with duplicate data or disconnected navigation, **Wyrd Studio OS** links all five domains on a relational TypeScript dataset (`src/data/studioOsData.ts`) keyed by `clientId` and explicit ownership (`waitingOn: 'us' | 'client'`):

- **Projects (`PRJ-*`)** — Shoots, edits, sound/colour passes, blockers, and owners (`MK`, `PS`, `AK`, `SD`, `KR`).
- **Clients** — Accounts (*Sunrise Foods, Kestrel Motors, Bloom Skincare, Halo Jewellers, Northwind Telecom*), upcoming call times, agendas, and each client's **`lastMessage`** (*exact quote + channel + timestamp*).
- **Finance (`INV-*`)** — Retainer invoices, overdue balances, and production advances tied back to each client.
- **Hiring (`hir-*`)** — Freelance & crew pipeline showing staffing bottlenecks impacting client shoots.
- **Sales (`sls-*`)** — Active renewals and upsell proposals linked to upcoming client syncs.

### Role Lens Switcher: `All 5 Apps` vs `Editor · 2 Apps`
To prove how clean the workspace looks for someone who only uses two modules (such as a **Video Editor** who only works inside **Projects** and **Clients**):

| Surface | `All 5 Apps` (Founder / Ops Lead — Kunal) | `Editor · 2 Apps` (Video Editor — Pranav) |
| --- | --- | --- |
| **Sidebar Navigation** | Shows all `5/5` apps with live open badge counts | Scopes strictly to `2/5` (`Projects` & `Clients`) |
| **Home Triage Feed** | Surfaces blockers across all 5 modules | Filters out Finance, Hiring, and Sales clutter |
| **Before Client Call** | Shows Projects, Finance, Sales, Hiring & Retainer | Shows Projects + Last Client Quote (hides billing/sales) |
| **Direct Restricted Route** | Full access to `?view=finance` / `hiring` / `sales` | Renders an `Alert` + `EmptyState` guardrail with `Open Projects` CTA |

---

## 2. Design System Architecture (Dedicated Page + 8 Core Primitives)

Every single screen — **Home**, **Before the Client Call**, and all **5 Module Views** — is composed strictly from the primitives documented live on the **Design System** view (`?view=design-system`):

1. **Foundations (`src/design-system/tokens.css` & `tokenRegistry.ts`):**
   - **Colours:** Default warm yellowish cream Light mode (`#f6f1df` canvas, `#231c13` espresso rail, `#f5c400` Wyrd gold) + roasted brownish-espresso Dark mode (`#17130d` / `#211b13`) — **plus 5 switchable full-layout Light/Dark Accent Themes** (`Wyrd Gold`, `Studio Jade`, `Frame Cobalt`, `Warm Clay`, `Velvet Wine`) that shift the entire sidebar gradient, canvas surfaces, borders, SVG illustrations, buttons, and focus rings harmoniously.
   - **Type Scale:** `Newsreader` (editorial headings), `Inter` (UI & tables), `JetBrains Mono` (tabular metrics, IDs & INR figures) across 7 scale steps (`--text-xs` to `--text-2xl`).
   - **Spacing Scale:** `4px` base progression (`--space-1` through `--space-12`).
2. **Exact 8 Core Components (`src/design-system/`):**
   - `Button` (`primary`, `accent`, `secondary`, `ghost`, icon slots)
   - `Input` (leading search icon, `/` shortcut indicator, clear button, inline error state)
   - `StatusTag` (`danger`, `warning`, `info`, `success`, `gold`, `neutral` pills with status dots)
   - `Card` (`default`, espresso/accent `hero` gradient KPI card, and warm `ochre` / `sage` / `sky` / `amber` / `clay` tint variants)
   - `Tabs` (`pill` & `underline` variants with `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard support)
   - `TableRow` (uniform horizontal grid on desktop/tablet, 2-row stack on mobile, danger/warning highlight stripes, sibling `rowAction` slot)
   - `Alert` (`danger`, `warning`, `info`, `success`, and `quote` highlight for *Last thing the client said*)
   - `EmptyState` (medallion icon, editorial title, description, recovery CTA)

---

## 3. Two Core Screens Built Strictly From the System

1. **Screen 1 — `Home` ("What needs my attention today"):**
   - **Greeting & Studio Pulse Ring:** Interactive SVG circular readiness ring (`StudioPulseRing`) + `Waiting on Us` vs `Waiting on Client` KPIs + `Upcoming Call` Hero card.
   - **Recommended 10 AM Sprint Cards:** 3 tinted action cards surfacing the highest-leverage next moves (`Prep Sunrise Foods call`, `Unblock Bloom shoot props`, `Follow up ₹2.55L overdue` — adapting automatically for Editors).
   - **Interactive Cross-App Queue:** Tabs (`Needs Attention`, `Waiting on Us`, `Waiting on Client`, `Cleared Today`), live search, and persisted `Done` check-off (`useClearedItems`) that dynamically raises the Studio Pulse percentage and updates Sidebar badge counts across page reloads.
2. **Screen 2 — `Before the Client Call` ("Call in 10 minutes"):**
   - **Zero-Scroll Above-the-Fold Guarantee:** Tested on both `1280×800` desktop and `375×812` mobile so **`Last thing the client said`** (`Alert tone="quote"`) and the **`Waiting on Us` vs `Waiting on Client`** side-by-side split render cleanly without scrolling.
   - **Cross-App Client Pull:** Role-aware tabs pulling every deliverable, unpaid invoice, open sales deal, and crew bottleneck for the selected client, plus one-click **`Copy 30s Brief`**.

---

## 4. State Management, Performance & Accessibility

- **Cohesive State Sync:**
  - `useStudioNavigation` syncs `?view=`, `?role=`, and `?client=` with `history.pushState` + `popstate` so browser **Back / Forward** and page reloads preserve exact context.
  - `useClearedItems`, `useTheme`, and `useAccentTheme` persist cleanly in `localStorage` with cross-tab `storage` synchronization and zero-flash `<head>` initialization in `index.html`.
- **Lighthouse Audit (`pnpm build && pnpm preview` @ `http://127.0.0.1:4190/`):**
  - **Performance:** `100` (`CLS: 0`, `LCP: 1.8 s`)
  - **Accessibility:** `100` (WCAG AA contrast across Light, Dark, and all 5 Accents; full keyboard navigation; `prefers-reduced-motion`)
  - **Best Practices:** `100` (`0` console errors)
  - **SEO:** `100` (`meta description` + `public/robots.txt`)

---

## 5. Why Vite + React, TypeScript & `pnpm`?

- **Why Vite + React instead of plain HTML/CSS/JS?** Maintaining synchronized state across a global shell, role lens (`5/5` vs `2/5`), 5 switchable Light/Dark accent themes, persistent triage completion, and a cross-app Client Call view requires declarative state-to-UI composition and scoped CSS Modules without runtime overhead.
- **Why TypeScript instead of JavaScript?** Strict compiler checks (`strict: true`, `noUncheckedIndexedAccess: true`, `erasableSyntaxOnly: true`) catch nullable lookups, invalid `SemanticTone` / `WaitingOwner` unions, and selector contract mismatches at build time (`tsc -b`).
- **Why `pnpm` instead of `npm`?** Faster hard-linked installs from a content-addressable store plus strict `node_modules` isolation that prevents accidental phantom imports.

---

## 6. How I Used Antigravity AI Agents (Human-Guided Workflow)

I treated **Antigravity** as a structured engineering pair while acting as **system architect, UX reviewer, and quality controller** across every milestone:

1. **System Design Before Code:** Mapped the 4-layer architecture, role visibility matrix, cross-app entity graph, and zero-scroll Client Call layout using separate Mermaid workflow diagrams before touching components.
2. **Atomic Step-by-Step Build & Reviews:** Enforced gated progression across Foundation tokens (`4c6eafe`), the 8-component Design System (`0eea675`), Unified Shell + Creative Home Dashboard + 5-Accent Theme Engine, and Before Client Call Prep — reviewing code modularity, refactoring monolithic files into small section components, removing inline styles, and replacing initial pink/plum palettes with authentic yellowish-cream Light & brownish-espresso Dark defaults (`Kunal` studio identity).
3. **Browser Subagent & Lighthouse QA:** Used `.agents/skills` checklists (`oxlint` 0 warnings, `tsc -b` strict, GPU-composited motion) and live Chromium verification across `320px`, `375px`, `768px`, and `1280px` viewports to verify zero horizontal overflow, browser history sync, zero-scroll quote bounds, and `100 / 100 / 100 / 100` Lighthouse scores.

---

## 7. Project Structure & Running Locally

```text
src/
├── App.tsx                             # Top-level route & shared state wiring
├── data/studioOsData.ts                # Connected data across Clients, Projects, Finance, Hiring, Sales
├── design-system/
│   ├── tokens.css & tokenRegistry.ts   # Light/Dark + 5 switchable Accent Themes, Type & Spacing scales
│   ├── global.css, cx.ts, Icons.tsx    # Base resets, class helper, inline SVGs & Illustrations
│   ├── AccentPicker/                   # 5-colour Light/Dark accent swatch switcher
│   └── Alert, Button, Card, EmptyState, Input, StatusTag, TableRow, Tabs/
├── shell/
│   ├── AppShell.tsx & .module.css      # Unified responsive Sidebar/Drawer, TopBar & Role Guardrail
│   └── navConfig.ts                    # Workspace + 5-app role visibility rules
├── state/
│   ├── useStudioNavigation.ts          # pushState/popstate URL navigation (?view, ?role, ?client)
│   ├── useClearedItems.ts              # Persisted cross-view task completion state
│   ├── useTheme.ts                     # Light/Dark persistence & radial View Transition
│   └── useAccentTheme.ts               # Persisted 5-accent theme engine
├── utils/selectors.ts                  # Pure cross-app triage, Wait-split & Client Call brief builders
└── screens/
    ├── DesignSystemPage.tsx            # Dedicated Design System docs & interactive playground
    ├── HomePage.tsx (+ homeSections/)  # Screen 1: Daily 10 AM Studio Triage
    ├── ClientCallPage.tsx (+ sections) # Screen 2: Before the Client Call (zero-scroll brief)
    └── ModulePage.tsx                  # Consistent module views for Projects, Clients, Finance, Hiring, Sales
```

### Commands (`pnpm`)

```bash
pnpm install      # Install dependencies
pnpm dev          # Start local dev server (http://localhost:5173)
pnpm lint         # Run oxlint (0 warnings, 0 errors)
pnpm build        # Type-check with tsc -b and build production dist/
pnpm preview      # Preview production build locally (run Lighthouse audits here)
```
