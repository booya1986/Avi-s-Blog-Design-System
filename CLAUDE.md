# Avi's Design System

Unified design system monorepo for all of Avi's digital assets.

## Project Structure

- `packages/tokens/` — Design tokens (JSON + CSS custom properties) → `@avilevi/tokens`
- `packages/css-components/` — Pure CSS/HTML components → `@avilevi/css-components`
- `packages/react-components/` — React components (placeholder) → `@avilevi/react-components`
- `storybook/` — Unified Storybook (private, not published)
- `docs/` — Specs, plans, visual reference

## Commands

- `npm install` — Install all workspace dependencies
- `npm run build` — Build all packages
- `npm run storybook` — Start Storybook dev server
- `npm run build-storybook` — Build static Storybook

## Conventions

- **RTL-first:** All components default to `dir="rtl"`. Use Hebrew sample text in stories.
- **Token-driven:** Never hardcode colors, spacing, or radii. Always use `var(--ads-*)` custom properties.
- **Prefix:** All CSS classes use `ads-` prefix (Avi's Design System).
- **One file per component:** Each CSS component lives in its own file under `src/components/`.
- **Heebo font:** Loaded via `@import` in `typography.css`. All text in Hebrew unless explicitly LTR (code, URLs).
- **Glassmorphism:** Use `backdrop-filter: blur(var(--ads-blur))` with `var(--ads-color-glass-bg)`.
- **Glow effects:** Use token-defined shadows (`--ads-glow-*`), never hardcode rgba glow values.
- **Accessibility:** All interactive elements need `:focus-visible` outlines. Respect `prefers-reduced-motion`.
- **Dark-only:** This design system is intentionally dark-only. No light mode tokens.

## Design Principles

- Dark theme: `#1b1b1b` background
- Green accent: `#22C55E`
- Glassmorphism with `backdrop-filter: blur(12px)`
- Animated grid background
- Heebo font family (Hebrew-first)
