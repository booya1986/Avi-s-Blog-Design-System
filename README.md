# Avi's Design System

Unified design system monorepo for all of Avi's digital assets — presentation decks, learning platforms, landing pages, and more.

## Packages

| Package | Description | npm |
|---------|-------------|-----|
| `@avilevi/tokens` | Design tokens (JSON + CSS custom properties) | `packages/tokens/` |
| `@avilevi/css-components` | Pure CSS/HTML components | `packages/css-components/` |
| `@avilevi/react-components` | React components (placeholder) | `packages/react-components/` |

## Quick Start

```bash
npm install
npm run build
npm run storybook
```

Then open http://localhost:6006 to browse all components.

## Design Principles

- **Dark-only theme** — `#1b1b1b` background, no light mode
- **Green accent** — `#22C55E`
- **RTL-first** — Hebrew text with Heebo font, `dir="rtl"` by default
- **Token-driven** — All values via `var(--ads-*)` custom properties
- **Glassmorphism** — `backdrop-filter: blur(12px)` with glass backgrounds
- **Accessible** — `:focus-visible` outlines, `prefers-reduced-motion` support

## Components

Cards, Tags, Buttons, Glass Panels, Dots Navigation, Progress Bar, Blockquotes, Terminal Frame, Browser Frame — plus base styles (reset, typography, animated grid background).

## Project Structure

```
packages/
  tokens/           # Design tokens (JSON → CSS)
  css-components/   # Pure CSS components
  react-components/ # React components (placeholder)
stories/            # Storybook stories
.storybook/         # Storybook config
docs/               # Specs, plans, visual reference
```

## License

Private
