# Avi's Design System — Spec

## Overview

A unified design system monorepo that serves as the central hub for all of Avi's digital assets across multiple projects. Starting with the Remotion Tutorial Presentation's visual language, it will grow to include components from Learn with Avi (React learning platform) and future projects.

**Goal:** One Storybook to browse all tokens, CSS components, React components, and digital assets. One set of npm packages (`@avilevi/*`) to consume in any project.

## Architecture

Lerna monorepo with npm workspaces. Independent versioning. Published to npmjs.com under the `@avilevi` scope.

### Repository Structure

```
packages/
  tokens/              → @avilevi/tokens
  css-components/      → @avilevi/css-components
  react-components/    → @avilevi/react-components (placeholder)
storybook/             → private, not published (deployed as website)
docs/
CLAUDE.md
lerna.json
package.json
```

### Package Dependency Graph

```
tokens (no dependencies)
  ↑
css-components (depends on tokens)
  ↑
react-components (depends on tokens, future)
  ↑
storybook (depends on all, private)
```

## Design Tokens

Source: `packages/tokens/src/tokens.json` (canonical)
Output: `packages/tokens/src/index.css` (CSS custom properties)

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--ads-color-bg-primary` | `#1b1b1b` | Page background |
| `--ads-color-bg-terminal` | `#0d1117` | Terminal/code blocks |
| `--ads-color-accent` | `#22C55E` | Primary green accent |
| `--ads-color-accent-light` | `#4ade80` | Gradient endpoint |
| `--ads-color-text-heading` | `#dcdad5` | Headings |
| `--ads-color-text-body` | `#c5c1b9` | Body text |
| `--ads-color-text-muted` | `#a09d96` | Secondary text |
| `--ads-color-border-subtle` | `rgba(34, 197, 94, 0.12)` | Card/component borders |
| `--ads-color-border-hover` | `rgba(34, 197, 94, 0.3)` | Hover state borders |
| `--ads-color-glass-bg` | `rgba(27, 27, 27, 0.7)` | Glassmorphism background |
| `--ads-color-accent-bg-subtle` | `rgba(34, 197, 94, 0.04)` | Faint accent tint |
| `--ads-color-accent-bg-hover` | `rgba(34, 197, 94, 0.07)` | Hover accent tint |
| `--ads-color-accent-bg-medium` | `rgba(34, 197, 94, 0.1)` | Icon backgrounds |

### Typography

- **Font family:** `'Heebo', sans-serif`
- **Weights:** 300 (light/body), 400 (regular), 500 (medium), 600 (semibold), 700 (bold), 800 (extra-bold)
- **Scale:**
  - `--ads-font-size-h1`: `clamp(2rem, 4vw, 3rem)`
  - `--ads-font-size-h2`: `clamp(1.5rem, 3.5vw, 2.4rem)`
  - `--ads-font-size-h3`: `clamp(1.1rem, 2.2vw, 1.5rem)`
  - `--ads-font-size-body`: `clamp(1rem, 2vw, 1.25rem)`
  - `--ads-font-size-small`: `0.85rem`
  - `--ads-font-size-xs`: `0.75rem`
- **Line heights:** `--ads-leading-tight: 1.3`, `--ads-leading-normal: 1.6`, `--ads-leading-relaxed: 1.7`, `--ads-leading-loose: 1.8`

### Spacing

4px base unit, 8px primary grid:
`--ads-space-1: 4px`, `--ads-space-2: 8px`, `--ads-space-3: 12px`, `--ads-space-4: 16px`, `--ads-space-5: 20px`, `--ads-space-6: 24px`, `--ads-space-8: 32px`, `--ads-space-10: 40px`, `--ads-space-15: 60px`, `--ads-space-20: 80px`

The naming uses a multiplier of the 4px base unit (space-1 = 1×4px, space-2 = 2×4px, etc.). Most UI spacing aligns to the 8px grid (even numbers).

### Border Radius

`--ads-radius-sm: 6px`, `--ads-radius-md: 10px`, `--ads-radius-lg: 14px`, `--ads-radius-xl: 16px`, `--ads-radius-full: 9999px`

### Shadows (Glow)

- `--ads-glow-sm`: `0 0 8px rgba(34, 197, 94, 0.3)`
- `--ads-glow-md`: `0 0 12px rgba(34, 197, 94, 0.4), 0 0 30px rgba(34, 197, 94, 0.15)`
- `--ads-glow-lg`: `0 0 15px rgba(34, 197, 94, 0.5), 0 0 40px rgba(34, 197, 94, 0.2)`
- `--ads-glow-text`: `0 0 8px rgba(34, 197, 94, 0.6), 0 0 20px rgba(34, 197, 94, 0.3)`

### Transitions

- `--ads-ease`: `cubic-bezier(0.4, 0, 0.2, 1)`
- `--ads-duration-fast`: `0.25s`
- `--ads-duration-normal`: `0.3s`
- `--ads-duration-slow`: `0.5s`

### Backdrop

- `--ads-blur`: `12px`

## CSS Components

All components use `ads-` prefix. Source: `packages/css-components/src/`.

### Base Styles

**reset.css** — Universal `box-sizing: border-box`, zero margins/padding, `html[dir="rtl"]` default, smooth scrolling.

**typography.css** — Heebo import, heading styles (h1-h3), body/muted text, `.ads-text-accent` utility, text-shadow utilities.

**grid-background.css** — `.ads-grid-bg` class applies animated grid overlay. Uses `::before` pseudo-element with `gridDrift` keyframe animation (40px grid, 8s linear infinite).

### Components

**card.css** — `.ads-card` with optional `.ads-card-icon`, `.ads-card-title`, `.ads-card-desc`. Glass border, hover glow effect. Uses `var(--ads-space-6)` padding, `var(--ads-radius-xl)` border-radius.

**tag.css** — `.ads-tag` with optional `.ads-tag-icon`. Pill shape with green tint bg, subtle border, hover lift. Used for labels, categories, skill badges.

**button.css** — Two variants:
- `.ads-btn` — pill CTA button (inline-flex, `var(--ads-radius-full)`, green border/text)
- `.ads-btn-icon` — circular icon button (3.25rem/52px — not tokenized as it's a specific component size), glassmorphism, hover glow
- States: hover, active (scale 0.95), disabled
- Focus: `outline: 2px solid var(--ads-color-accent)` on `:focus-visible`

**glass-panel.css** — `.ads-glass` container with `backdrop-filter: blur(12px)`, semi-transparent background, subtle border. Used for navigation bars, overlays, floating UI.

**dots-nav.css** — `.ads-dots` container with `.ads-dot` children. Active dot stretches to 28px pill with green glow. Glass panel container.

**progress-bar.css** — `.ads-progress` fixed top bar. 3px height, green gradient, glow shadow. Width controlled via inline style or CSS variable.

**blockquote.css** — `.ads-blockquote` with `.ads-blockquote-text` and `.ads-blockquote-source`. Decorative quotation mark, `<mark>` highlights in green, source as pill badge.

**terminal-frame.css** — `.ads-terminal` with `.ads-terminal-bar` and `.ads-terminal-body`. Dark background (#0d1117), traffic-light dots, green prompt styling. Forces LTR text direction.

**browser-frame.css** — `.ads-browser` with `.ads-browser-bar` and `.ads-browser-content`. Green border frame, traffic-light dots (red/yellow/green), URL bar, rounded corners.

## Storybook

- **Framework:** `@storybook/html-vite` (HTML stories, not React — supports pure CSS/HTML components)
- **Theme:** Custom dark theme matching the design system colors
- **Categories:**
  1. **Tokens** — Colors (swatches), Typography (scale preview), Spacing (visual grid)
  2. **Base** — Reset demo, Grid Background demo
  3. **Components** — One story per component with variants and interactive controls
  4. **Showcase** — Full visual reference page combining all components

## Lerna + npm Configuration

- **Lerna 8+** with npm workspaces
- **Independent versioning** (each package versioned separately)
- **Scope:** `@avilevi`
- **Storybook workspace:** `private: true` (not published)
- **Build script:** Node script (`scripts/build-tokens.mjs`) converts `tokens.json` → `index.css`. CSS components use `cat` concatenation via npm `build` script, output to `dist/index.css`. Order: reset → typography → grid-background → components (alphabetical).

## Build & Publishing

- **Token build:** Custom Node script reads `tokens.json`, outputs CSS custom properties to `index.css`. No external dependency (Style Dictionary is overkill for this).
- **CSS build:** `cat` concatenation of source files in defined order → `dist/index.css`
- **Package entry points:**
  - `@avilevi/tokens`: `main: "src/index.css"`, also exports `src/tokens.json` for programmatic use
  - `@avilevi/css-components`: `main: "dist/index.css"`, also exports individual component files via `exports` field
- **Publishing:** Manual via `npx lerna publish` from local. No CI/CD initially.
- **Storybook deployment:** Vercel (static export via `storybook build`)

## Browser Support & Accessibility

- **Target browsers:** Modern evergreen (Chrome, Firefox, Safari, Edge — last 2 versions)
- **`backdrop-filter` fallback:** Components with glassmorphism fall back to solid `rgba(27,27,27,0.9)` background via `@supports` query
- **Color contrast:** `#a09d96` on `#1b1b1b` = 4.67:1 ratio (passes WCAG AA for normal text). All interactive elements meet AA.
- **Focus states:** All interactive components (`.ads-btn`, `.ads-btn-icon`, `.ads-dot`) get `outline: 2px solid var(--ads-color-accent)` with `outline-offset: 2px` on `:focus-visible`
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` disables `gridDrift` animation and sets `transition-duration: 0.01s`
- **Dark mode only:** This is intentionally a dark-only design system. Token architecture uses flat tokens (no semantic light/dark layer). Light mode is a non-goal.

## react-components Placeholder

The `packages/react-components/` package ships with a valid `package.json` (`@avilevi/react-components`, `private: true`), an empty `src/index.ts`, and no build setup. It is included in workspaces but marked private so Lerna skips it during publish. Build tooling will be added when Learn with Avi components are migrated in.

## CLAUDE.md Conventions

- **RTL-first:** All components default to `dir="rtl"`, Hebrew sample text in stories
- **Token-driven:** Never hardcode colors/spacing — use `var(--ads-*)` custom properties
- **Prefix:** All CSS classes use `ads-` prefix (Avi's Design System)
- **One file per component:** Each component in its own CSS file
- **Heebo font:** Loaded via `@import url(...)` in `typography.css`. All text in Hebrew unless explicitly LTR content (code blocks, URLs)
- **Glassmorphism:** Use `backdrop-filter: blur(var(--ads-blur))` with glass-bg color
- **Glow effects:** Use token-defined glow shadows, never hardcode rgba values

## Visual Reference Page

Standalone HTML page (`docs/visual-reference.html`) that displays all tokens and components in a single scrollable dark-themed page. Useful for quick visual review without running Storybook.

## Future Expansion

- **Learn with Avi:** React components will be added to `packages/react-components/` with their own Storybook stories
- **Additional projects:** New component packages can be added under `packages/`
- **All assets visible in one Storybook:** The `storybook/` workspace imports from all packages
