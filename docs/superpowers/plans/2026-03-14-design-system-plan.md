# Avi's Design System Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Lerna monorepo design system with tokens, CSS components, Storybook, and visual reference page — extracted from the Remotion Tutorial Presentation.

**Architecture:** Lerna 8+ with npm workspaces. Three packages (`@avilevi/tokens`, `@avilevi/css-components`, `@avilevi/react-components` placeholder) plus a private Storybook workspace. CSS-only components with `ads-` prefix, dark theme, RTL-first.

**Tech Stack:** Lerna 8, npm workspaces, Storybook 8 (HTML/Vite), CSS custom properties, Node.js (build scripts)

**Spec:** `docs/superpowers/specs/2026-03-14-design-system-design.md`

---

## File Map

```
Root:
  package.json              — npm workspaces config, root scripts
  lerna.json                — Lerna config (independent versioning)
  .gitignore                — node_modules, storybook-static
  CLAUDE.md                 — project conventions

packages/tokens/:
  package.json              — @avilevi/tokens package config
  src/tokens.json           — canonical design tokens (JSON)
  src/index.css             — CSS custom properties (built from JSON)

packages/tokens/scripts/:
  build-tokens.mjs          — Node script: tokens.json → index.css

packages/css-components/:
  package.json              — @avilevi/css-components package config
  src/base/reset.css        — box-sizing, margins, RTL
  src/base/typography.css   — Heebo, heading/body scales
  src/base/grid-background.css — animated grid overlay
  src/components/card.css
  src/components/tag.css
  src/components/button.css
  src/components/glass-panel.css
  src/components/dots-nav.css
  src/components/progress-bar.css
  src/components/blockquote.css
  src/components/terminal-frame.css
  src/components/browser-frame.css
  src/index.css             — imports all base + components
  dist/index.css            — concatenated build output

packages/react-components/:
  package.json              — @avilevi/react-components placeholder (private)
  src/index.ts              — empty placeholder

storybook/:
  package.json              — private workspace
  .storybook/main.ts        — Storybook config
  .storybook/preview.ts     — global decorators, dark bg
  .storybook/theme.ts       — custom dark theme
  stories/tokens/Colors.stories.ts
  stories/tokens/Typography.stories.ts
  stories/tokens/Spacing.stories.ts
  stories/base/Reset.stories.ts
  stories/base/GridBackground.stories.ts
  stories/css-components/Card.stories.ts
  stories/css-components/Tag.stories.ts
  stories/css-components/Button.stories.ts
  stories/css-components/GlassPanel.stories.ts
  stories/css-components/DotsNav.stories.ts
  stories/css-components/ProgressBar.stories.ts
  stories/css-components/Blockquote.stories.ts
  stories/css-components/TerminalFrame.stories.ts
  stories/css-components/BrowserFrame.stories.ts
  stories/showcase/VisualReference.stories.ts

docs/:
  visual-reference.html     — standalone HTML reference page
```

---

## Chunk 1: Repository Foundation

### Task 1: Root Configuration

**Files:**
- Create: `package.json`
- Create: `lerna.json`
- Create: `.gitignore`

- [ ] **Step 0: Initialize git repo**

```bash
git init
git remote add origin https://github.com/booya1986/Avi-s-Blog-Design-System.git
git branch -M main
```

- [ ] **Step 1: Create root package.json**

```json
{
  "name": "avis-design-system",
  "private": true,
  "workspaces": [
    "packages/*",
    "storybook"
  ],
  "scripts": {
    "build": "npm run build --workspaces --if-present",
    "storybook": "npm run storybook --workspace=storybook",
    "build-storybook": "npm run build-storybook --workspace=storybook"
  },
  "devDependencies": {
    "lerna": "^8.0.0"
  }
}
```

- [ ] **Step 2: Create lerna.json**

```json
{
  "$schema": "node_modules/lerna/schemas/lerna-schema.json",
  "version": "independent",
  "npmClient": "npm"
}
```

- [ ] **Step 3: Create .gitignore**

```
node_modules/
storybook-static/
*.log
.DS_Store
```

- [ ] **Step 4: Commit**

```bash
git add package.json lerna.json .gitignore
git commit -m "chore: initialize Lerna monorepo with npm workspaces"
```

---

### Task 2: CLAUDE.md

**Files:**
- Create: `CLAUDE.md`

- [ ] **Step 1: Create CLAUDE.md**

```markdown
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
```

- [ ] **Step 2: Commit**

```bash
git add CLAUDE.md
git commit -m "docs: add CLAUDE.md with project conventions"
```

---

## Chunk 2: Tokens Package

### Task 3: Tokens Package Setup

**Files:**
- Create: `packages/tokens/package.json`
- Create: `packages/tokens/src/tokens.json`
- Create: `packages/tokens/scripts/build-tokens.mjs`
- Create: `packages/tokens/src/index.css`

- [ ] **Step 1: Create packages/tokens/package.json**

```json
{
  "name": "@avilevi/tokens",
  "version": "0.1.0",
  "description": "Design tokens for Avi's Design System",
  "main": "src/index.css",
  "exports": {
    ".": "./src/index.css",
    "./tokens.json": "./src/tokens.json",
    "./css": "./src/index.css"
  },
  "files": [
    "src/"
  ],
  "scripts": {
    "build": "node scripts/build-tokens.mjs"
  },
  "keywords": ["design-tokens", "css-variables", "dark-theme"],
  "license": "MIT"
}
```

- [ ] **Step 2: Create packages/tokens/src/tokens.json**

```json
{
  "color": {
    "bg": {
      "primary": "#1b1b1b",
      "terminal": "#0d1117"
    },
    "accent": {
      "DEFAULT": "#22C55E",
      "light": "#4ade80"
    },
    "text": {
      "heading": "#dcdad5",
      "body": "#c5c1b9",
      "muted": "#a09d96"
    },
    "border": {
      "subtle": "rgba(34, 197, 94, 0.12)",
      "hover": "rgba(34, 197, 94, 0.3)"
    },
    "glass": {
      "bg": "rgba(27, 27, 27, 0.7)"
    },
    "accent-bg": {
      "subtle": "rgba(34, 197, 94, 0.04)",
      "hover": "rgba(34, 197, 94, 0.07)",
      "medium": "rgba(34, 197, 94, 0.1)"
    }
  },
  "font": {
    "family": "'Heebo', sans-serif",
    "size": {
      "h1": "clamp(2rem, 4vw, 3rem)",
      "h2": "clamp(1.5rem, 3.5vw, 2.4rem)",
      "h3": "clamp(1.1rem, 2.2vw, 1.5rem)",
      "body": "clamp(1rem, 2vw, 1.25rem)",
      "small": "0.85rem",
      "xs": "0.75rem"
    },
    "weight": {
      "light": "300",
      "regular": "400",
      "medium": "500",
      "semibold": "600",
      "bold": "700",
      "extrabold": "800"
    }
  },
  "leading": {
    "tight": "1.3",
    "normal": "1.6",
    "relaxed": "1.7",
    "loose": "1.8"
  },
  "space": {
    "1": "4px",
    "2": "8px",
    "3": "12px",
    "4": "16px",
    "5": "20px",
    "6": "24px",
    "8": "32px",
    "10": "40px",
    "15": "60px",
    "20": "80px"
  },
  "radius": {
    "sm": "6px",
    "md": "10px",
    "lg": "14px",
    "xl": "16px",
    "full": "9999px"
  },
  "glow": {
    "sm": "0 0 8px rgba(34, 197, 94, 0.3)",
    "md": "0 0 12px rgba(34, 197, 94, 0.4), 0 0 30px rgba(34, 197, 94, 0.15)",
    "lg": "0 0 15px rgba(34, 197, 94, 0.5), 0 0 40px rgba(34, 197, 94, 0.2)",
    "text": "0 0 8px rgba(34, 197, 94, 0.6), 0 0 20px rgba(34, 197, 94, 0.3)"
  },
  "transition": {
    "ease": "cubic-bezier(0.4, 0, 0.2, 1)",
    "duration": {
      "fast": "0.25s",
      "normal": "0.3s",
      "slow": "0.5s"
    }
  },
  "blur": "12px"
}
```

- [ ] **Step 3: Create packages/tokens/scripts/build-tokens.mjs**

```javascript
import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const tokens = JSON.parse(readFileSync(join(__dirname, '../src/tokens.json'), 'utf8'));

function flatten(obj, prefix = '--ads') {
  const result = [];
  for (const [key, value] of Object.entries(obj)) {
    const name = key === 'DEFAULT' ? prefix : `${prefix}-${key}`;
    if (typeof value === 'object' && !Array.isArray(value)) {
      result.push(...flatten(value, name));
    } else {
      result.push(`  ${name}: ${value};`);
    }
  }
  return result;
}

const lines = [
  '/* Auto-generated from tokens.json — do not edit manually */',
  '',
  ':root {',
  ...flatten(tokens),
  '}',
  ''
];

writeFileSync(join(__dirname, '../src/index.css'), lines.join('\n'));
console.log('✓ tokens.json → index.css');
```

- [ ] **Step 4: Run the build and verify output**

Run: `cd packages/tokens && node scripts/build-tokens.mjs`
Expected: `✓ tokens.json → index.css` and `src/index.css` contains `:root { --ads-color-bg-primary: #1b1b1b; ... }`

- [ ] **Step 5: Commit**

```bash
git add packages/tokens/
git commit -m "feat(tokens): add design tokens package with JSON source and CSS output"
```

---

## Chunk 3: CSS Components Package — Base Styles

### Task 4: CSS Components Package Setup + Reset

**Files:**
- Create: `packages/css-components/package.json`
- Create: `packages/css-components/src/base/reset.css`

- [ ] **Step 1: Create packages/css-components/package.json**

```json
{
  "name": "@avilevi/css-components",
  "version": "0.1.0",
  "description": "CSS components for Avi's Design System",
  "main": "dist/index.css",
  "exports": {
    ".": "./dist/index.css",
    "./base/*": "./src/base/*",
    "./components/*": "./src/components/*"
  },
  "files": [
    "src/",
    "dist/"
  ],
  "scripts": {
    "build": "mkdir -p dist && cat src/base/reset.css src/base/typography.css src/base/grid-background.css src/components/card.css src/components/tag.css src/components/button.css src/components/glass-panel.css src/components/dots-nav.css src/components/progress-bar.css src/components/blockquote.css src/components/terminal-frame.css src/components/browser-frame.css > dist/index.css"
  },
  "dependencies": {
    "@avilevi/tokens": "^0.1.0"
  },
  "keywords": ["design-system", "css-components", "dark-theme", "rtl"],
  "license": "MIT"
}
```

- [ ] **Step 2: Create packages/css-components/src/base/reset.css**

```css
/* Reset — box-sizing, margins, RTL defaults */

*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  direction: rtl;
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

body {
  font-family: var(--ads-font-family);
  font-weight: var(--ads-font-weight-light);
  background: var(--ads-color-bg-primary);
  color: var(--ads-color-text-body);
  line-height: var(--ads-leading-normal);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

img, svg, video {
  display: block;
  max-width: 100%;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font: inherit;
  cursor: pointer;
  border: none;
  background: none;
  color: inherit;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01s !important;
    transition-duration: 0.01s !important;
  }
}
```

- [ ] **Step 3: Commit**

```bash
git add packages/css-components/
git commit -m "feat(css): add css-components package with reset"
```

---

### Task 5: Typography

**Files:**
- Create: `packages/css-components/src/base/typography.css`

- [ ] **Step 1: Create packages/css-components/src/base/typography.css**

```css
/* Typography — Heebo font, heading/body scales */

@import url('https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;600;700;800&display=swap');

h1, .ads-h1 {
  font-size: var(--ads-font-size-h1);
  font-weight: var(--ads-font-weight-bold);
  color: var(--ads-color-text-heading);
  line-height: var(--ads-leading-tight);
  text-shadow: 0 0 30px rgba(34, 197, 94, 0.1);
}

h2, .ads-h2 {
  font-size: var(--ads-font-size-h2);
  font-weight: var(--ads-font-weight-semibold);
  color: var(--ads-color-text-heading);
  line-height: var(--ads-leading-tight);
}

h3, .ads-h3 {
  font-size: var(--ads-font-size-h3);
  font-weight: var(--ads-font-weight-medium);
  color: var(--ads-color-text-heading);
  line-height: var(--ads-leading-normal);
}

p, .ads-body {
  font-size: var(--ads-font-size-body);
  font-weight: var(--ads-font-weight-light);
  color: var(--ads-color-text-body);
  line-height: var(--ads-leading-relaxed);
}

.ads-text-muted {
  color: var(--ads-color-text-muted);
}

.ads-text-accent {
  color: var(--ads-color-accent);
  text-shadow: var(--ads-glow-text);
}

.ads-text-small {
  font-size: var(--ads-font-size-small);
}

.ads-text-xs {
  font-size: var(--ads-font-size-xs);
}

.ads-text-ltr {
  direction: ltr;
  text-align: left;
}
```

- [ ] **Step 2: Commit**

```bash
git add packages/css-components/src/base/typography.css
git commit -m "feat(css): add typography base styles with Heebo font"
```

---

### Task 6: Grid Background

**Files:**
- Create: `packages/css-components/src/base/grid-background.css`

- [ ] **Step 1: Create packages/css-components/src/base/grid-background.css**

```css
/* Grid Background — animated grid overlay */

@keyframes gridDrift {
  0%   { background-position: 0 0; }
  100% { background-position: 40px 40px; }
}

.ads-grid-bg {
  position: relative;
}

.ads-grid-bg::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
  background-size: 40px 40px;
  animation: gridDrift 8s linear infinite;
  pointer-events: none;
  z-index: 0;
}

.ads-grid-bg > * {
  position: relative;
  z-index: 1;
}

@media (prefers-reduced-motion: reduce) {
  .ads-grid-bg::before {
    animation: none;
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add packages/css-components/src/base/grid-background.css
git commit -m "feat(css): add animated grid background component"
```

---

## Chunk 4: CSS Components — Interactive Components

### Task 7: Card Component

**Files:**
- Create: `packages/css-components/src/components/card.css`

- [ ] **Step 1: Create packages/css-components/src/components/card.css**

```css
/* Card — content container with icon, title, description */

.ads-card {
  padding: var(--ads-space-6);
  border-radius: var(--ads-radius-xl);
  background: var(--ads-color-accent-bg-subtle);
  border: 1px solid var(--ads-color-border-subtle);
  display: flex;
  flex-direction: column;
  gap: var(--ads-space-3);
  transition: all var(--ads-duration-normal) var(--ads-ease);
}

.ads-card:hover {
  border-color: var(--ads-color-border-hover);
  background: var(--ads-color-accent-bg-hover);
  box-shadow: 0 0 20px rgba(34, 197, 94, 0.1);
}

.ads-card-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--ads-radius-md);
  background: var(--ads-color-accent-bg-medium);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ads-card-icon svg {
  width: 20px;
  height: 20px;
  stroke: var(--ads-color-accent);
  fill: none;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ads-card-title {
  font-size: 1rem;
  font-weight: var(--ads-font-weight-semibold);
  color: var(--ads-color-text-heading);
  line-height: 1.4;
}

.ads-card-desc {
  font-size: var(--ads-font-size-small);
  font-weight: var(--ads-font-weight-light);
  color: var(--ads-color-text-muted);
  line-height: var(--ads-leading-normal);
}
```

- [ ] **Step 2: Commit**

```bash
git add packages/css-components/src/components/card.css
git commit -m "feat(css): add card component"
```

---

### Task 8: Tag Component

**Files:**
- Create: `packages/css-components/src/components/tag.css`

- [ ] **Step 1: Create packages/css-components/src/components/tag.css**

```css
/* Tag — pill-shaped label/badge */

.ads-tag {
  display: inline-flex;
  align-items: center;
  gap: var(--ads-space-2);
  padding: var(--ads-space-2) var(--ads-space-4);
  border-radius: var(--ads-radius-lg);
  background: var(--ads-color-accent-bg-subtle);
  border: 1px solid var(--ads-color-border-subtle);
  color: var(--ads-color-text-body);
  font-size: var(--ads-font-size-small);
  font-weight: var(--ads-font-weight-regular);
  line-height: 1.5;
  transition: all var(--ads-duration-normal) var(--ads-ease);
}

.ads-tag:hover {
  border-color: var(--ads-color-border-hover);
  background: var(--ads-color-accent-bg-medium);
  box-shadow: var(--ads-glow-sm);
}

.ads-tag-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--ads-color-accent-bg-medium);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 0.9rem;
  color: var(--ads-color-accent);
}
```

- [ ] **Step 2: Commit**

```bash
git add packages/css-components/src/components/tag.css
git commit -m "feat(css): add tag component"
```

---

### Task 9: Button Component

**Files:**
- Create: `packages/css-components/src/components/button.css`

- [ ] **Step 1: Create packages/css-components/src/components/button.css**

```css
/* Button — pill CTA and circular icon variants */

.ads-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--ads-space-2);
  padding: 14px 28px;
  border-radius: var(--ads-radius-full);
  border: 1.5px solid rgba(34, 197, 94, 0.4);
  background: var(--ads-color-accent-bg-subtle);
  color: var(--ads-color-accent);
  font-size: 0.95rem;
  font-weight: var(--ads-font-weight-medium);
  letter-spacing: 0.5px;
  text-shadow: var(--ads-glow-sm);
  transition: all var(--ads-duration-normal) var(--ads-ease);
  cursor: pointer;
}

.ads-btn:hover {
  background: var(--ads-color-accent-bg-medium);
  border-color: var(--ads-color-accent);
  box-shadow: var(--ads-glow-md);
}

.ads-btn:active {
  transform: scale(0.95);
  transition-duration: 0.1s;
}

.ads-btn:disabled {
  opacity: 0.25;
  cursor: default;
  pointer-events: none;
}

.ads-btn:focus-visible {
  outline: 2px solid var(--ads-color-accent);
  outline-offset: 2px;
}

/* Icon button variant */
.ads-btn-icon {
  width: 3.25rem;
  height: 3.25rem;
  border-radius: 50%;
  border: 1.5px solid rgba(197, 193, 185, 0.2);
  background: var(--ads-color-glass-bg);
  backdrop-filter: blur(var(--ads-blur));
  -webkit-backdrop-filter: blur(var(--ads-blur));
  color: var(--ads-color-text-body);
  font-size: 1.2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--ads-duration-fast) var(--ads-ease);
}

@supports not (backdrop-filter: blur(1px)) {
  .ads-btn-icon {
    background: rgba(27, 27, 27, 0.9);
  }
}

.ads-btn-icon:hover {
  background: var(--ads-color-accent-bg-medium);
  border-color: var(--ads-color-accent);
  color: var(--ads-color-accent);
  transform: scale(1.08);
  box-shadow: var(--ads-glow-md);
}

.ads-btn-icon:active {
  transform: scale(0.95);
  transition-duration: 0.1s;
}

.ads-btn-icon:disabled {
  opacity: 0.25;
  cursor: default;
  pointer-events: none;
}

.ads-btn-icon:focus-visible {
  outline: 2px solid var(--ads-color-accent);
  outline-offset: 2px;
}

.ads-btn-icon svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
```

- [ ] **Step 2: Commit**

```bash
git add packages/css-components/src/components/button.css
git commit -m "feat(css): add button component with CTA and icon variants"
```

---

### Task 10: Glass Panel Component

**Files:**
- Create: `packages/css-components/src/components/glass-panel.css`

- [ ] **Step 1: Create packages/css-components/src/components/glass-panel.css**

```css
/* Glass Panel — transparent container with blur */

.ads-glass {
  background: var(--ads-color-glass-bg);
  backdrop-filter: blur(var(--ads-blur));
  -webkit-backdrop-filter: blur(var(--ads-blur));
  border: 1px solid var(--ads-color-border-subtle);
  border-radius: var(--ads-radius-lg);
  padding: var(--ads-space-4);
}

@supports not (backdrop-filter: blur(1px)) {
  .ads-glass {
    background: rgba(27, 27, 27, 0.9);
  }
}
```

- [ ] **Step 2: Commit**

```bash
git add packages/css-components/src/components/glass-panel.css
git commit -m "feat(css): add glass panel component"
```

---

### Task 11: Dots Navigation Component

**Files:**
- Create: `packages/css-components/src/components/dots-nav.css`

- [ ] **Step 1: Create packages/css-components/src/components/dots-nav.css**

```css
/* Dots Navigation — pagination indicator */

.ads-dots {
  display: flex;
  gap: var(--ads-space-3);
  align-items: center;
  padding: var(--ads-space-2) var(--ads-space-5);
  border-radius: var(--ads-radius-full);
  background: rgba(27, 27, 27, 0.6);
  backdrop-filter: blur(var(--ads-blur));
  -webkit-backdrop-filter: blur(var(--ads-blur));
  border: 1px solid rgba(34, 197, 94, 0.1);
}

@supports not (backdrop-filter: blur(1px)) {
  .ads-dots {
    background: rgba(27, 27, 27, 0.9);
  }
}

.ads-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(197, 193, 185, 0.25);
  cursor: pointer;
  transition: all var(--ads-duration-normal) var(--ads-ease);
  border: none;
  outline: none;
  padding: 0;
}

.ads-dot:hover {
  background: rgba(197, 193, 185, 0.5);
  transform: scale(1.2);
  box-shadow: var(--ads-glow-sm);
}

.ads-dot.active,
.ads-dot[aria-current="true"] {
  background: var(--ads-color-accent);
  width: 28px;
  border-radius: var(--ads-radius-sm);
  box-shadow: 0 0 8px rgba(34, 197, 94, 0.6),
              0 0 20px rgba(34, 197, 94, 0.3),
              0 0 40px rgba(34, 197, 94, 0.15);
}

.ads-dot:focus-visible {
  outline: 2px solid var(--ads-color-accent);
  outline-offset: 2px;
}
```

- [ ] **Step 2: Commit**

```bash
git add packages/css-components/src/components/dots-nav.css
git commit -m "feat(css): add dots navigation component"
```

---

### Task 12: Progress Bar Component

**Files:**
- Create: `packages/css-components/src/components/progress-bar.css`

- [ ] **Step 1: Create packages/css-components/src/components/progress-bar.css**

```css
/* Progress Bar — top-of-page progress indicator */

.ads-progress {
  position: fixed;
  top: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(270deg, var(--ads-color-accent), var(--ads-color-accent-light));
  transition: width 0.4s var(--ads-ease);
  z-index: 200;
  border-radius: 2px 0 0 2px;
  box-shadow: 0 0 8px rgba(34, 197, 94, 0.5), 0 0 20px rgba(34, 197, 94, 0.25);
}
```

- [ ] **Step 2: Commit**

```bash
git add packages/css-components/src/components/progress-bar.css
git commit -m "feat(css): add progress bar component"
```

---

### Task 13: Blockquote Component

**Files:**
- Create: `packages/css-components/src/components/blockquote.css`

- [ ] **Step 1: Create packages/css-components/src/components/blockquote.css**

```css
/* Blockquote — styled quote with source */

.ads-blockquote {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  padding: var(--ads-space-20) var(--ads-space-15);
}

.ads-blockquote-text {
  font-size: var(--ads-font-size-h2);
  font-weight: var(--ads-font-weight-light);
  color: var(--ads-color-text-body);
  text-align: center;
  width: 100%;
  max-width: 1100px;
  line-height: 1.5;
  margin-bottom: var(--ads-space-10);
  position: relative;
}

.ads-blockquote-text::before {
  content: '\201D';
  font-size: 5rem;
  color: rgba(34, 197, 94, 0.3);
  position: absolute;
  top: -40px;
  right: -30px;
  font-family: Georgia, serif;
  line-height: 1;
}

.ads-blockquote-text mark {
  background: none;
  color: var(--ads-color-accent);
  font-weight: var(--ads-font-weight-semibold);
  text-shadow: 0 0 12px rgba(34, 197, 94, 0.5), 0 0 30px rgba(34, 197, 94, 0.2);
}

.ads-blockquote-source {
  display: inline-flex;
  align-items: center;
  gap: var(--ads-space-2);
  padding: var(--ads-space-2) var(--ads-space-5);
  border-radius: 30px;
  background: var(--ads-color-accent-bg-subtle);
  border: 1px solid rgba(34, 197, 94, 0.2);
  color: var(--ads-color-text-muted);
  font-size: var(--ads-font-size-small);
  text-decoration: none;
  transition: all var(--ads-duration-normal) var(--ads-ease);
}

.ads-blockquote-source:hover {
  border-color: var(--ads-color-accent);
  color: var(--ads-color-accent);
  background: var(--ads-color-accent-bg-medium);
  box-shadow: var(--ads-glow-sm);
}
```

- [ ] **Step 2: Commit**

```bash
git add packages/css-components/src/components/blockquote.css
git commit -m "feat(css): add blockquote component"
```

---

### Task 14: Terminal Frame Component

**Files:**
- Create: `packages/css-components/src/components/terminal-frame.css`

- [ ] **Step 1: Create packages/css-components/src/components/terminal-frame.css**

```css
/* Terminal Frame — code/terminal display */

.ads-terminal {
  background: var(--ads-color-bg-terminal);
  border: 1.5px solid rgba(34, 197, 94, 0.35);
  border-radius: var(--ads-radius-lg);
  overflow: hidden;
  box-shadow: 0 0 20px rgba(34, 197, 94, 0.15), 0 0 40px rgba(34, 197, 94, 0.06);
}

.ads-terminal-bar {
  display: flex;
  align-items: center;
  gap: var(--ads-space-2);
  padding: var(--ads-space-2) 14px;
  background: rgba(34, 197, 94, 0.08);
  border-bottom: 1px solid rgba(34, 197, 94, 0.15);
}

.ads-terminal-dots {
  display: flex;
  gap: var(--ads-space-1);
}

.ads-terminal-dots span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1.5px solid rgba(34, 197, 94, 0.4);
  background: transparent;
}

.ads-terminal-dots span:nth-child(1) { border-color: rgba(255, 95, 87, 0.5); }
.ads-terminal-dots span:nth-child(2) { border-color: rgba(255, 189, 46, 0.5); }
.ads-terminal-dots span:nth-child(3) { border-color: rgba(39, 201, 63, 0.5); }

.ads-terminal-title {
  font-size: 0.7rem;
  color: rgba(34, 197, 94, 0.5);
  font-family: 'Courier New', monospace;
  margin-right: var(--ads-space-2);
}

.ads-terminal-body {
  padding: var(--ads-space-5) var(--ads-space-5);
  font-family: 'Courier New', monospace;
  font-size: 0.82rem;
  line-height: var(--ads-leading-loose);
  direction: ltr;
  text-align: left;
}

.ads-terminal-prompt {
  color: var(--ads-color-accent);
  text-shadow: 0 0 6px rgba(34, 197, 94, 0.5);
}

.ads-terminal-cmd {
  color: #e6edf3;
}

.ads-terminal-output {
  color: rgba(34, 197, 94, 0.45);
  margin-top: var(--ads-space-2);
}
```

- [ ] **Step 2: Commit**

```bash
git add packages/css-components/src/components/terminal-frame.css
git commit -m "feat(css): add terminal frame component"
```

---

### Task 15: Browser Frame Component

**Files:**
- Create: `packages/css-components/src/components/browser-frame.css`

- [ ] **Step 1: Create packages/css-components/src/components/browser-frame.css**

```css
/* Browser Frame — website preview container */

.ads-browser {
  border: 2px solid var(--ads-color-accent);
  border-radius: var(--ads-radius-lg);
  overflow: hidden;
  box-shadow: 0 0 14px rgba(34, 197, 94, 0.35), 0 0 40px rgba(34, 197, 94, 0.12);
}

.ads-browser-bar {
  background: rgba(34, 197, 94, 0.08);
  border-bottom: 1px solid rgba(34, 197, 94, 0.2);
  padding: var(--ads-space-2) 14px;
  display: flex;
  align-items: center;
  gap: var(--ads-space-2);
}

.ads-browser-dots {
  display: flex;
  gap: var(--ads-space-1);
}

.ads-browser-dots span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1.5px solid rgba(34, 197, 94, 0.4);
  background: transparent;
}

.ads-browser-dots span:nth-child(1) { border-color: rgba(255, 95, 87, 0.5); }
.ads-browser-dots span:nth-child(2) { border-color: rgba(255, 189, 46, 0.5); }
.ads-browser-dots span:nth-child(3) { border-color: rgba(39, 201, 63, 0.5); }

.ads-browser-url {
  flex: 1;
  background: rgba(27, 27, 27, 0.6);
  border: 1px solid rgba(34, 197, 94, 0.15);
  border-radius: var(--ads-radius-sm);
  padding: 4px var(--ads-space-2);
  font-size: 0.65rem;
  color: rgba(34, 197, 94, 0.5);
  font-family: monospace;
  direction: ltr;
  text-align: left;
}

.ads-browser-content {
  background: var(--ads-color-bg-primary);
}

.ads-browser-content img {
  display: block;
  width: 100%;
  object-fit: contain;
}
```

- [ ] **Step 2: Commit**

```bash
git add packages/css-components/src/components/browser-frame.css
git commit -m "feat(css): add browser frame component"
```

---

### Task 16: CSS Index + Build

**Files:**
- Create: `packages/css-components/src/index.css`

- [ ] **Step 1: Create packages/css-components/src/index.css**

This file serves as documentation of what's included. The actual bundle is built by `cat` concatenation.

```css
/* Avi's Design System — CSS Components
 *
 * Import this file for all base styles + components.
 * Or import individual files from src/base/ and src/components/.
 *
 * Requires @avilevi/tokens CSS custom properties to be loaded first.
 */

@import './base/reset.css';
@import './base/typography.css';
@import './base/grid-background.css';
@import './components/card.css';
@import './components/tag.css';
@import './components/button.css';
@import './components/glass-panel.css';
@import './components/dots-nav.css';
@import './components/progress-bar.css';
@import './components/blockquote.css';
@import './components/terminal-frame.css';
@import './components/browser-frame.css';
```

- [ ] **Step 2: Run build**

Run: `cd packages/css-components && mkdir -p dist && cat src/base/reset.css src/base/typography.css src/base/grid-background.css src/components/card.css src/components/tag.css src/components/button.css src/components/glass-panel.css src/components/dots-nav.css src/components/progress-bar.css src/components/blockquote.css src/components/terminal-frame.css src/components/browser-frame.css > dist/index.css`
Expected: `dist/index.css` created with all styles concatenated

- [ ] **Step 3: Commit**

```bash
git add packages/css-components/src/index.css packages/css-components/dist/
git commit -m "feat(css): add index and build concatenation"
```

---

## Chunk 5: React Components Placeholder + Install

### Task 17: React Components Placeholder

**Files:**
- Create: `packages/react-components/package.json`
- Create: `packages/react-components/src/index.ts`

- [ ] **Step 1: Create packages/react-components/package.json**

```json
{
  "name": "@avilevi/react-components",
  "version": "0.1.0",
  "private": true,
  "description": "React components for Avi's Design System (placeholder)",
  "main": "src/index.ts",
  "dependencies": {
    "@avilevi/tokens": "^0.1.0"
  },
  "license": "MIT"
}
```

- [ ] **Step 2: Create packages/react-components/src/index.ts**

```typescript
// Placeholder — React components will be added here
// when Learn with Avi components are migrated in.
export {};
```

- [ ] **Step 3: Run npm install from root**

Run: `cd /path/to/root && npm install`
Expected: All workspaces linked, node_modules created

- [ ] **Step 4: Build tokens and css-components**

Run: `npm run build`
Expected: Both packages build successfully

- [ ] **Step 5: Commit**

```bash
git add packages/react-components/ package-lock.json
git commit -m "feat: add react-components placeholder package and install dependencies"
```

---

## Chunk 6: Storybook

### Task 18: Storybook Setup

**Files:**
- Create: `storybook/package.json`
- Create: `storybook/.storybook/main.ts`
- Create: `storybook/.storybook/preview.ts`
- Create: `storybook/.storybook/theme.ts`

- [ ] **Step 1: Create storybook/package.json**

```json
{
  "name": "storybook",
  "private": true,
  "scripts": {
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build"
  },
  "devDependencies": {
    "@storybook/html": "^8.0.0",
    "@storybook/html-vite": "^8.0.0",
    "@storybook/addon-essentials": "^8.0.0",
    "@storybook/addon-a11y": "^8.0.0",
    "@storybook/blocks": "^8.0.0",
    "@storybook/theming": "^8.0.0",
    "storybook": "^8.0.0"
  }
}
```

- [ ] **Step 2: Create storybook/.storybook/theme.ts**

```typescript
import { create } from '@storybook/theming';

export default create({
  base: 'dark',
  brandTitle: "Avi's Design System",
  brandUrl: 'https://github.com/booya1986/Avi-s-Blog-Design-System',

  // Colors
  colorPrimary: '#22C55E',
  colorSecondary: '#22C55E',

  // UI
  appBg: '#1b1b1b',
  appContentBg: '#1b1b1b',
  appPreviewBg: '#1b1b1b',
  appBorderColor: 'rgba(34, 197, 94, 0.12)',
  appBorderRadius: 10,

  // Text colors
  textColor: '#c5c1b9',
  textInverseColor: '#1b1b1b',

  // Toolbar
  barTextColor: '#a09d96',
  barSelectedColor: '#22C55E',
  barHoverColor: '#22C55E',
  barBg: '#1b1b1b',

  // Form colors
  inputBg: '#1b1b1b',
  inputBorder: 'rgba(34, 197, 94, 0.12)',
  inputTextColor: '#c5c1b9',
  inputBorderRadius: 6,
});
```

- [ ] **Step 3: Create storybook/.storybook/preview.ts**

```typescript
import type { Preview } from '@storybook/html';
import '@avilevi/tokens/src/index.css';
import '@avilevi/css-components/src/index.css';

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#1b1b1b' },
      ],
    },
    layout: 'centered',
  },
  decorators: [
    (story) => {
      const wrapper = document.createElement('div');
      wrapper.setAttribute('dir', 'rtl');
      wrapper.setAttribute('lang', 'he');
      wrapper.style.fontFamily = "'Heebo', sans-serif";
      wrapper.style.color = '#c5c1b9';
      wrapper.style.padding = '24px';
      const content = story();
      if (typeof content === 'string') {
        wrapper.innerHTML = content;
      } else if (content instanceof HTMLElement) {
        wrapper.appendChild(content);
      }
      return wrapper;
    },
  ],
};

export default preview;
```

- [ ] **Step 4: Create storybook/.storybook/main.ts**

```typescript
import type { StorybookConfig } from '@storybook/html-vite';

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-a11y',
  ],
  framework: {
    name: '@storybook/html-vite',
    options: {},
  },
};

export default config;
```

- [ ] **Step 5: Install storybook dependencies**

Run: `cd /path/to/root && npm install`
Expected: Storybook dependencies installed in storybook workspace

- [ ] **Step 6: Commit**

```bash
git add storybook/
git commit -m "feat(storybook): add Storybook config with dark theme and RTL decorator"
```

---

### Task 19: Token Stories

**Files:**
- Create: `storybook/stories/tokens/Colors.stories.ts`
- Create: `storybook/stories/tokens/Typography.stories.ts`

- [ ] **Step 1: Create storybook/stories/tokens/Colors.stories.ts**

```typescript
import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Tokens/Colors',
};
export default meta;

const swatch = (name: string, cssVar: string, value: string) =>
  `<div style="display:flex;align-items:center;gap:16px;margin-bottom:12px;">
    <div style="width:48px;height:48px;border-radius:10px;background:${value};border:1px solid rgba(255,255,255,0.1);"></div>
    <div>
      <div style="color:#dcdad5;font-weight:600;font-size:0.9rem;">${name}</div>
      <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;">${cssVar}</div>
      <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;">${value}</div>
    </div>
  </div>`;

export const AllColors: StoryObj = {
  render: () => `
    <div style="display:flex;flex-direction:column;gap:32px;max-width:600px;">
      <div>
        <h2 style="color:#dcdad5;margin-bottom:16px;">רקע</h2>
        ${swatch('רקע ראשי', '--ads-color-bg-primary', '#1b1b1b')}
        ${swatch('רקע טרמינל', '--ads-color-bg-terminal', '#0d1117')}
      </div>
      <div>
        <h2 style="color:#dcdad5;margin-bottom:16px;">הדגשה</h2>
        ${swatch('ירוק ראשי', '--ads-color-accent', '#22C55E')}
        ${swatch('ירוק בהיר', '--ads-color-accent-light', '#4ade80')}
      </div>
      <div>
        <h2 style="color:#dcdad5;margin-bottom:16px;">טקסט</h2>
        ${swatch('כותרות', '--ads-color-text-heading', '#dcdad5')}
        ${swatch('גוף', '--ads-color-text-body', '#c5c1b9')}
        ${swatch('משני', '--ads-color-text-muted', '#a09d96')}
      </div>
      <div>
        <h2 style="color:#dcdad5;margin-bottom:16px;">גבולות</h2>
        ${swatch('עדין', '--ads-color-border-subtle', 'rgba(34,197,94,0.12)')}
        ${swatch('ריחוף', '--ads-color-border-hover', 'rgba(34,197,94,0.3)')}
      </div>
      <div>
        <h2 style="color:#dcdad5;margin-bottom:16px;">רקע הדגשה</h2>
        ${swatch('עדין', '--ads-color-accent-bg-subtle', 'rgba(34,197,94,0.04)')}
        ${swatch('ריחוף', '--ads-color-accent-bg-hover', 'rgba(34,197,94,0.07)')}
        ${swatch('בינוני', '--ads-color-accent-bg-medium', 'rgba(34,197,94,0.1)')}
      </div>
      <div>
        <h2 style="color:#dcdad5;margin-bottom:16px;">זכוכית</h2>
        ${swatch('רקע זכוכית', '--ads-color-glass-bg', 'rgba(27,27,27,0.7)')}
      </div>
    </div>
  `,
};
```

- [ ] **Step 2: Create storybook/stories/tokens/Typography.stories.ts**

```typescript
import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Tokens/Typography',
};
export default meta;

export const Scale: StoryObj = {
  render: () => `
    <div style="display:flex;flex-direction:column;gap:24px;max-width:800px;">
      <div>
        <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;margin-bottom:8px;">h1 — clamp(2rem, 4vw, 3rem) / 700</div>
        <h1>מערכת עיצוב של אבי</h1>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;margin-bottom:8px;">h2 — clamp(1.5rem, 3.5vw, 2.4rem) / 600</div>
        <h2>כותרת משנית</h2>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;margin-bottom:8px;">h3 — clamp(1.1rem, 2.2vw, 1.5rem) / 500</div>
        <h3>כותרת שלישית</h3>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;margin-bottom:8px;">body — clamp(1rem, 2vw, 1.25rem) / 300</div>
        <p>טקסט גוף רגיל עם משקל קל ושורה גבוהה לקריאות נוחה.</p>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;margin-bottom:8px;">.ads-text-muted</div>
        <p class="ads-text-muted">טקסט משני בצבע עמום יותר.</p>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;margin-bottom:8px;">.ads-text-accent</div>
        <p class="ads-text-accent">טקסט מודגש בירוק עם זוהר.</p>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;margin-bottom:8px;">משקלים</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <span style="font-weight:300;">300 Light — קל</span>
          <span style="font-weight:400;">400 Regular — רגיל</span>
          <span style="font-weight:500;">500 Medium — בינוני</span>
          <span style="font-weight:600;">600 Semibold — חצי מודגש</span>
          <span style="font-weight:700;">700 Bold — מודגש</span>
          <span style="font-weight:800;">800 Extra Bold — מודגש במיוחד</span>
        </div>
      </div>
    </div>
  `,
};
```

- [ ] **Step 3: Create storybook/stories/tokens/Spacing.stories.ts**

```typescript
import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Tokens/Spacing',
};
export default meta;

const spacer = (name: string, cssVar: string, value: string) => {
  const px = parseInt(value);
  return `<div style="display:flex;align-items:center;gap:16px;margin-bottom:8px;">
    <div style="color:#a09d96;font-size:0.75rem;font-family:monospace;width:140px;">${cssVar}</div>
    <div style="width:${px}px;height:24px;background:rgba(34,197,94,0.3);border-radius:4px;border:1px solid rgba(34,197,94,0.5);"></div>
    <div style="color:#a09d96;font-size:0.75rem;">${value}</div>
  </div>`;
};

export const Scale: StoryObj = {
  render: () => `
    <div style="max-width:600px;">
      <h2 style="color:#dcdad5;margin-bottom:24px;">סולם מרווחים</h2>
      <div style="color:#a09d96;font-size:0.8rem;margin-bottom:16px;">יחידת בסיס: 4px | רשת ראשית: 8px</div>
      ${spacer('space-1', '--ads-space-1', '4px')}
      ${spacer('space-2', '--ads-space-2', '8px')}
      ${spacer('space-3', '--ads-space-3', '12px')}
      ${spacer('space-4', '--ads-space-4', '16px')}
      ${spacer('space-5', '--ads-space-5', '20px')}
      ${spacer('space-6', '--ads-space-6', '24px')}
      ${spacer('space-8', '--ads-space-8', '32px')}
      ${spacer('space-10', '--ads-space-10', '40px')}
      ${spacer('space-15', '--ads-space-15', '60px')}
      ${spacer('space-20', '--ads-space-20', '80px')}
    </div>
  `,
};
```

- [ ] **Step 4: Commit**

```bash
git add storybook/stories/tokens/
git commit -m "feat(storybook): add token stories for colors, typography, and spacing"
```

---

### Task 19b: Base Stories

**Files:**
- Create: `storybook/stories/base/Reset.stories.ts`
- Create: `storybook/stories/base/GridBackground.stories.ts`

- [ ] **Step 1: Create storybook/stories/base/Reset.stories.ts**

```typescript
import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Base/Reset',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div style="max-width:600px;">
      <h2 style="margin-bottom:16px;">הדגמת אתחול</h2>
      <p style="margin-bottom:16px;">כל האלמנטים מאותחלים עם <code style="color:#22C55E;">box-sizing: border-box</code>, אפס שוליים ומילוי, וכיוון RTL כברירת מחדל.</p>
      <div style="display:flex;gap:16px;margin-bottom:16px;">
        <button class="ads-btn">כפתור</button>
        <a href="#" style="color:#22C55E;">קישור ללא עיצוב ברירת מחדל</a>
      </div>
      <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='60' fill='%23222'%3E%3Crect width='200' height='60' rx='8'/%3E%3Ctext x='100' y='35' fill='%2322C55E' text-anchor='middle' font-size='14'%3Eתמונה (max-width: 100%25)%3C/text%3E%3C/svg%3E" alt="demo" />
    </div>
  `,
};
```

- [ ] **Step 2: Create storybook/stories/base/GridBackground.stories.ts**

```typescript
import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Base/GridBackground',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-grid-bg" style="width:100%;min-height:300px;background:#1b1b1b;display:flex;align-items:center;justify-content:center;">
      <h2 style="color:#dcdad5;">רקע רשת מונפש</h2>
    </div>
  `,
};
```

- [ ] **Step 3: Commit**

```bash
git add storybook/stories/base/
git commit -m "feat(storybook): add base stories for reset and grid background"
```

---

### Task 20: Component Stories

**Files:**
- Create: `storybook/stories/css-components/Card.stories.ts`
- Create: `storybook/stories/css-components/Tag.stories.ts`
- Create: `storybook/stories/css-components/Button.stories.ts`
- Create: `storybook/stories/css-components/GlassPanel.stories.ts`
- Create: `storybook/stories/css-components/DotsNav.stories.ts`
- Create: `storybook/stories/css-components/ProgressBar.stories.ts`
- Create: `storybook/stories/css-components/Blockquote.stories.ts`
- Create: `storybook/stories/css-components/TerminalFrame.stories.ts`
- Create: `storybook/stories/css-components/BrowserFrame.stories.ts`

- [ ] **Step 1: Create Card.stories.ts**

```typescript
import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/Card',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-card" style="max-width:320px;">
      <div class="ads-card-icon">
        <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
      </div>
      <div class="ads-card-title">כותרת הכרטיס</div>
      <div class="ads-card-desc">תיאור קצר של הכרטיס עם מידע נוסף על התוכן.</div>
    </div>
  `,
};

export const WithoutIcon: StoryObj = {
  render: () => `
    <div class="ads-card" style="max-width:320px;">
      <div class="ads-card-title">כרטיס ללא אייקון</div>
      <div class="ads-card-desc">כרטיס פשוט עם כותרת ותיאור בלבד.</div>
    </div>
  `,
};

export const Grid: StoryObj = {
  render: () => `
    <div style="display:flex;gap:20px;">
      <div class="ads-card" style="flex:1;">
        <div class="ads-card-icon">
          <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/></svg>
        </div>
        <div class="ads-card-title">רכיב ראשון</div>
        <div class="ads-card-desc">תיאור של הרכיב הראשון.</div>
      </div>
      <div class="ads-card" style="flex:1;">
        <div class="ads-card-icon">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
        </div>
        <div class="ads-card-title">רכיב שני</div>
        <div class="ads-card-desc">תיאור של הרכיב השני.</div>
      </div>
      <div class="ads-card" style="flex:1;">
        <div class="ads-card-icon">
          <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
        </div>
        <div class="ads-card-title">רכיב שלישי</div>
        <div class="ads-card-desc">תיאור של הרכיב השלישי.</div>
      </div>
    </div>
  `,
};
```

- [ ] **Step 2: Create Tag.stories.ts**

```typescript
import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/Tag',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div style="display:flex;flex-direction:column;gap:10px;">
      <div class="ads-tag">
        <span class="ads-tag-icon">🎨</span>
        עיצוב ממשק משתמש
      </div>
      <div class="ads-tag">
        <span class="ads-tag-icon">⚡</span>
        ביצועים גבוהים
      </div>
      <div class="ads-tag">
        <span class="ads-tag-icon">🔧</span>
        כלי פיתוח
      </div>
    </div>
  `,
};

export const WithoutIcon: StoryObj = {
  render: () => `
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <div class="ads-tag">React</div>
      <div class="ads-tag">TypeScript</div>
      <div class="ads-tag">CSS</div>
      <div class="ads-tag">Storybook</div>
    </div>
  `,
};
```

- [ ] **Step 3: Create Button.stories.ts**

```typescript
import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/Button',
};
export default meta;

export const CTA: StoryObj = {
  render: () => `
    <div style="display:flex;gap:16px;align-items:center;">
      <button class="ads-btn">בואו נתחיל ←</button>
      <button class="ads-btn" disabled>לא זמין</button>
    </div>
  `,
};

export const IconButton: StoryObj = {
  render: () => `
    <div style="display:flex;gap:16px;align-items:center;">
      <button class="ads-btn-icon">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <button class="ads-btn-icon">
        <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
      <button class="ads-btn-icon" disabled>
        <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    </div>
  `,
};
```

- [ ] **Step 4: Create GlassPanel.stories.ts**

```typescript
import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/GlassPanel',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-grid-bg" style="padding:40px;min-height:200px;background:#1b1b1b;">
      <div class="ads-glass" style="max-width:400px;padding:24px;">
        <h3 style="color:#dcdad5;margin-bottom:8px;">פאנל זכוכית</h3>
        <p style="color:#a09d96;font-size:0.9rem;">תוכן מוצג מעל רקע מטושטש עם אפקט זכוכית.</p>
      </div>
    </div>
  `,
};
```

- [ ] **Step 5: Create DotsNav.stories.ts**

```typescript
import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/DotsNav',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-dots">
      <button class="ads-dot active" aria-current="true" aria-label="שקף 1"></button>
      <button class="ads-dot" aria-label="שקף 2"></button>
      <button class="ads-dot" aria-label="שקף 3"></button>
      <button class="ads-dot" aria-label="שקף 4"></button>
      <button class="ads-dot" aria-label="שקף 5"></button>
    </div>
  `,
};
```

- [ ] **Step 6: Create ProgressBar.stories.ts**

```typescript
import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/ProgressBar',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div style="position:relative;width:100%;height:60px;">
      <div class="ads-progress" style="width:60%;position:absolute;"></div>
    </div>
  `,
};

export const States: StoryObj = {
  render: () => `
    <div style="display:flex;flex-direction:column;gap:24px;">
      <div>
        <div style="color:#a09d96;font-size:0.75rem;margin-bottom:8px;">0%</div>
        <div style="position:relative;height:3px;background:rgba(255,255,255,0.05);border-radius:2px;">
          <div class="ads-progress" style="width:0%;position:absolute;"></div>
        </div>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;margin-bottom:8px;">33%</div>
        <div style="position:relative;height:3px;background:rgba(255,255,255,0.05);border-radius:2px;">
          <div class="ads-progress" style="width:33%;position:absolute;"></div>
        </div>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;margin-bottom:8px;">66%</div>
        <div style="position:relative;height:3px;background:rgba(255,255,255,0.05);border-radius:2px;">
          <div class="ads-progress" style="width:66%;position:absolute;"></div>
        </div>
      </div>
      <div>
        <div style="color:#a09d96;font-size:0.75rem;margin-bottom:8px;">100%</div>
        <div style="position:relative;height:3px;background:rgba(255,255,255,0.05);border-radius:2px;">
          <div class="ads-progress" style="width:100%;position:absolute;"></div>
        </div>
      </div>
    </div>
  `,
};
```

- [ ] **Step 7: Create Blockquote.stories.ts**

```typescript
import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/Blockquote',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-blockquote">
      <div class="ads-blockquote-text">
        הדרך הטובה ביותר <mark>לחזות את העתיד</mark> היא ליצור אותו.
      </div>
      <a class="ads-blockquote-source" href="#">
        — אברהם לינקולן
      </a>
    </div>
  `,
};
```

- [ ] **Step 8: Create TerminalFrame.stories.ts**

```typescript
import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/TerminalFrame',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-terminal" style="max-width:520px;">
      <div class="ads-terminal-bar">
        <div class="ads-terminal-dots">
          <span></span><span></span><span></span>
        </div>
        <span class="ads-terminal-title">~/projects/design-system</span>
      </div>
      <div class="ads-terminal-body">
        <span class="ads-terminal-prompt">$ </span>
        <span class="ads-terminal-cmd">npm run build</span>
        <div class="ads-terminal-output">
          ✓ tokens.json → index.css<br>
          ✓ css-components → dist/index.css<br>
          ✓ Build complete
        </div>
      </div>
    </div>
  `,
};
```

- [ ] **Step 9: Create BrowserFrame.stories.ts**

```typescript
import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/BrowserFrame',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-browser" style="max-width:520px;">
      <div class="ads-browser-bar">
        <div class="ads-browser-dots">
          <span></span><span></span><span></span>
        </div>
        <div class="ads-browser-url">https://avi-design-system.vercel.app</div>
      </div>
      <div class="ads-browser-content" style="padding:40px;text-align:center;">
        <h2 style="color:#dcdad5;margin-bottom:8px;">מערכת עיצוב של אבי</h2>
        <p style="color:#a09d96;font-size:0.9rem;">תצוגה מקדימה של תוכן בתוך מסגרת דפדפן</p>
      </div>
    </div>
  `,
};
```

- [ ] **Step 10: Commit**

```bash
git add storybook/stories/css-components/
git commit -m "feat(storybook): add stories for all CSS components"
```

---

### Task 21: Visual Reference Story

**Files:**
- Create: `storybook/stories/showcase/VisualReference.stories.ts`

- [ ] **Step 1: Create storybook/stories/showcase/VisualReference.stories.ts**

```typescript
import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Showcase/Visual Reference',
  parameters: {
    layout: 'fullscreen',
  },
};
export default meta;

export const FullPage: StoryObj = {
  render: () => `
    <div class="ads-grid-bg" style="background:#1b1b1b;min-height:100vh;padding:60px 40px;">
      <!-- Header -->
      <div style="text-align:center;margin-bottom:60px;">
        <div style="color:#22C55E;font-size:0.85rem;font-weight:500;letter-spacing:3px;text-transform:uppercase;text-shadow:0 0 8px rgba(34,197,94,0.6);margin-bottom:16px;">מערכת עיצוב</div>
        <h1>מערכת העיצוב של אבי</h1>
        <p style="margin-top:12px;">כל הרכיבים והטוקנים במקום אחד</p>
      </div>

      <!-- Cards -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">כרטיסים</h2>
        <div style="display:flex;gap:20px;max-width:1000px;">
          <div class="ads-card" style="flex:1;">
            <div class="ads-card-icon"><svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/></svg></div>
            <div class="ads-card-title">רכיב ראשון</div>
            <div class="ads-card-desc">תיאור קצר של הרכיב.</div>
          </div>
          <div class="ads-card" style="flex:1;">
            <div class="ads-card-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg></div>
            <div class="ads-card-title">רכיב שני</div>
            <div class="ads-card-desc">תיאור קצר של הרכיב.</div>
          </div>
          <div class="ads-card" style="flex:1;">
            <div class="ads-card-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/></svg></div>
            <div class="ads-card-title">רכיב שלישי</div>
            <div class="ads-card-desc">תיאור קצר של הרכיב.</div>
          </div>
        </div>
      </div>

      <!-- Tags -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">תגיות</h2>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <div class="ads-tag"><span class="ads-tag-icon">🎨</span> עיצוב</div>
          <div class="ads-tag"><span class="ads-tag-icon">⚡</span> ביצועים</div>
          <div class="ads-tag"><span class="ads-tag-icon">🔧</span> כלים</div>
          <div class="ads-tag">React</div>
          <div class="ads-tag">TypeScript</div>
        </div>
      </div>

      <!-- Buttons -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">כפתורים</h2>
        <div style="display:flex;gap:16px;align-items:center;">
          <button class="ads-btn">בואו נתחיל ←</button>
          <button class="ads-btn" disabled>לא זמין</button>
          <button class="ads-btn-icon"><svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg></button>
          <button class="ads-btn-icon"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></button>
        </div>
      </div>

      <!-- Glass Panel -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">פאנל זכוכית</h2>
        <div class="ads-glass" style="max-width:400px;padding:24px;">
          <h3 style="color:#dcdad5;margin-bottom:8px;">פאנל שקוף</h3>
          <p style="color:#a09d96;font-size:0.9rem;">תוכן מעל רקע מטושטש.</p>
        </div>
      </div>

      <!-- Dots Nav -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">ניווט נקודות</h2>
        <div class="ads-dots">
          <button class="ads-dot active" aria-current="true"></button>
          <button class="ads-dot"></button>
          <button class="ads-dot"></button>
          <button class="ads-dot"></button>
          <button class="ads-dot"></button>
        </div>
      </div>

      <!-- Blockquote -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">ציטוט</h2>
        <div class="ads-blockquote" style="padding:40px;">
          <div class="ads-blockquote-text" style="font-size:1.5rem;">
            הדרך הטובה ביותר <mark>לחזות את העתיד</mark> היא ליצור אותו.
          </div>
          <a class="ads-blockquote-source" href="#">— אברהם לינקולן</a>
        </div>
      </div>

      <!-- Terminal -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">מסגרת טרמינל</h2>
        <div class="ads-terminal" style="max-width:520px;">
          <div class="ads-terminal-bar">
            <div class="ads-terminal-dots"><span></span><span></span><span></span></div>
            <span class="ads-terminal-title">~/projects</span>
          </div>
          <div class="ads-terminal-body">
            <span class="ads-terminal-prompt">$ </span>
            <span class="ads-terminal-cmd">npm run build</span>
            <div class="ads-terminal-output">✓ Build complete</div>
          </div>
        </div>
      </div>

      <!-- Browser Frame -->
      <div style="margin-bottom:48px;">
        <h2 style="margin-bottom:20px;">מסגרת דפדפן</h2>
        <div class="ads-browser" style="max-width:520px;">
          <div class="ads-browser-bar">
            <div class="ads-browser-dots"><span></span><span></span><span></span></div>
            <div class="ads-browser-url">https://example.com</div>
          </div>
          <div class="ads-browser-content" style="padding:40px;text-align:center;">
            <h3 style="color:#dcdad5;">תצוגה מקדימה</h3>
          </div>
        </div>
      </div>
    </div>
  `,
};
```

- [ ] **Step 2: Commit**

```bash
git add storybook/stories/showcase/
git commit -m "feat(storybook): add visual reference showcase page"
```

---

## Chunk 7: Visual Reference HTML + Final Setup

### Task 22: Standalone Visual Reference HTML

**Files:**
- Create: `docs/visual-reference.html`

- [ ] **Step 1: Create docs/visual-reference.html**

```html
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>מערכת העיצוב של אבי — מראה ויזואלי</title>
  <link rel="stylesheet" href="../packages/tokens/src/index.css">
  <link rel="stylesheet" href="../packages/css-components/dist/index.css">
  <style>
    body { min-height: 100vh; }
    section { margin-bottom: 60px; }
    section h2 { margin-bottom: 20px; }
    .ref-row { display: flex; gap: 20px; flex-wrap: wrap; align-items: flex-start; }
    .ref-swatch { width: 48px; height: 48px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.1); }
    .ref-swatch-item { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; }
    .ref-label { color: var(--ads-color-text-muted); font-size: 0.75rem; font-family: monospace; }
  </style>
</head>
<body class="ads-grid-bg">
  <div style="max-width:1100px;margin:0 auto;padding:60px 40px;">

    <header style="text-align:center;margin-bottom:60px;">
      <div class="ads-text-accent ads-text-small" style="letter-spacing:3px;text-transform:uppercase;margin-bottom:16px;">מערכת עיצוב</div>
      <h1>מערכת העיצוב של אבי</h1>
      <p style="margin-top:12px;">כל הרכיבים והטוקנים במקום אחד</p>
    </header>

    <section>
      <h2>צבעים</h2>
      <div class="ref-swatch-item"><div class="ref-swatch" style="background:#1b1b1b;"></div><span class="ref-label">--ads-color-bg-primary #1b1b1b</span></div>
      <div class="ref-swatch-item"><div class="ref-swatch" style="background:#0d1117;"></div><span class="ref-label">--ads-color-bg-terminal #0d1117</span></div>
      <div class="ref-swatch-item"><div class="ref-swatch" style="background:#22C55E;"></div><span class="ref-label">--ads-color-accent #22C55E</span></div>
      <div class="ref-swatch-item"><div class="ref-swatch" style="background:#4ade80;"></div><span class="ref-label">--ads-color-accent-light #4ade80</span></div>
      <div class="ref-swatch-item"><div class="ref-swatch" style="background:#dcdad5;"></div><span class="ref-label">--ads-color-text-heading #dcdad5</span></div>
      <div class="ref-swatch-item"><div class="ref-swatch" style="background:#c5c1b9;"></div><span class="ref-label">--ads-color-text-body #c5c1b9</span></div>
      <div class="ref-swatch-item"><div class="ref-swatch" style="background:#a09d96;"></div><span class="ref-label">--ads-color-text-muted #a09d96</span></div>
    </section>

    <section>
      <h2>טיפוגרפיה</h2>
      <h1>כותרת ראשית (H1)</h1>
      <h2>כותרת משנית (H2)</h2>
      <h3>כותרת שלישית (H3)</h3>
      <p>טקסט גוף רגיל.</p>
      <p class="ads-text-muted">טקסט משני.</p>
      <p class="ads-text-accent">טקסט מודגש בירוק.</p>
    </section>

    <section>
      <h2>כרטיסים</h2>
      <div class="ref-row">
        <div class="ads-card" style="flex:1;max-width:320px;">
          <div class="ads-card-icon"><svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/></svg></div>
          <div class="ads-card-title">רכיב ראשון</div>
          <div class="ads-card-desc">תיאור קצר של הרכיב.</div>
        </div>
        <div class="ads-card" style="flex:1;max-width:320px;">
          <div class="ads-card-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg></div>
          <div class="ads-card-title">רכיב שני</div>
          <div class="ads-card-desc">תיאור קצר של הרכיב.</div>
        </div>
        <div class="ads-card" style="flex:1;max-width:320px;">
          <div class="ads-card-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/></svg></div>
          <div class="ads-card-title">רכיב שלישי</div>
          <div class="ads-card-desc">תיאור קצר של הרכיב.</div>
        </div>
      </div>
    </section>

    <section>
      <h2>תגיות</h2>
      <div class="ref-row">
        <div class="ads-tag"><span class="ads-tag-icon">🎨</span> עיצוב</div>
        <div class="ads-tag"><span class="ads-tag-icon">⚡</span> ביצועים</div>
        <div class="ads-tag">React</div>
        <div class="ads-tag">TypeScript</div>
      </div>
    </section>

    <section>
      <h2>כפתורים</h2>
      <div class="ref-row" style="align-items:center;">
        <button class="ads-btn">בואו נתחיל ←</button>
        <button class="ads-btn" disabled>לא זמין</button>
        <button class="ads-btn-icon"><svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg></button>
        <button class="ads-btn-icon"><svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg></button>
      </div>
    </section>

    <section>
      <h2>פאנל זכוכית</h2>
      <div class="ads-glass" style="max-width:400px;padding:24px;">
        <h3 style="margin-bottom:8px;">פאנל שקוף</h3>
        <p class="ads-text-muted" style="font-size:0.9rem;">תוכן מעל רקע מטושטש.</p>
      </div>
    </section>

    <section>
      <h2>ניווט נקודות</h2>
      <div class="ads-dots">
        <button class="ads-dot active" aria-current="true"></button>
        <button class="ads-dot"></button>
        <button class="ads-dot"></button>
        <button class="ads-dot"></button>
        <button class="ads-dot"></button>
      </div>
    </section>

    <section>
      <h2>ציטוט</h2>
      <div class="ads-blockquote" style="padding:40px;">
        <div class="ads-blockquote-text" style="font-size:1.5rem;">
          הדרך הטובה ביותר <mark>לחזות את העתיד</mark> היא ליצור אותו.
        </div>
        <a class="ads-blockquote-source" href="#">— אברהם לינקולן</a>
      </div>
    </section>

    <section>
      <h2>מסגרת טרמינל</h2>
      <div class="ads-terminal" style="max-width:520px;">
        <div class="ads-terminal-bar">
          <div class="ads-terminal-dots"><span></span><span></span><span></span></div>
          <span class="ads-terminal-title">~/projects</span>
        </div>
        <div class="ads-terminal-body">
          <span class="ads-terminal-prompt">$ </span>
          <span class="ads-terminal-cmd">npm run build</span>
          <div class="ads-terminal-output">✓ Build complete</div>
        </div>
      </div>
    </section>

    <section>
      <h2>מסגרת דפדפן</h2>
      <div class="ads-browser" style="max-width:520px;">
        <div class="ads-browser-bar">
          <div class="ads-browser-dots"><span></span><span></span><span></span></div>
          <div class="ads-browser-url">https://example.com</div>
        </div>
        <div class="ads-browser-content" style="padding:40px;text-align:center;">
          <h3>תצוגה מקדימה</h3>
        </div>
      </div>
    </section>

  </div>
</body>
</html>
```

- [ ] **Step 2: Commit**

```bash
git add docs/visual-reference.html
git commit -m "docs: add standalone visual reference HTML page"
```

---

### Task 23: Verify Storybook Runs

- [ ] **Step 1: Install all dependencies**

Run: `cd /path/to/root && npm install`

- [ ] **Step 2: Build all packages**

Run: `npm run build`
Expected: tokens and css-components build successfully

- [ ] **Step 3: Start Storybook**

Run: `npm run storybook`
Expected: Storybook opens at localhost:6006 with dark theme, showing all stories

- [ ] **Step 4: Verify all stories render**

Check that Tokens/Colors, Tokens/Typography, all Components, and Showcase/Visual Reference render correctly.

---

### Task 24: Push to GitHub

- [ ] **Step 1: Push to remote**

```bash
git push -u origin main
```

Expected: All commits pushed to https://github.com/booya1986/Avi-s-Blog-Design-System
