# aitools.direct — Style Guide v1.0

## 1. Brand Overview

**aitools.direct** is a curated directory of AI-powered tools. The design language communicates technical precision, trust, and modernity — dark-mode primary with strategic use of a cyan brand accent.

### Design Principles
- **Dark-first**: The interface is built on a near-black canvas. Content emerges from darkness.
- **Precision over decoration**: Every element earns its pixel. No unnecessary ornamentation.
- **Cyan as signal**: The brand color (#22d3ee) is used sparingly for CTAs, active states, and interactive accents.
- **Generous whitespace**: Sections breathe. Information density is managed through spacing, not visual noise.
- **Responsive by default**: Mobile → Tablet → Desktop with graceful degradation.

---

## 2. Color Palette

### Brand Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-brand` | `#22d3ee` | Primary CTA, links, active states, focus rings |
| `--color-brand-hover` | `#06b6d4` | Hover state for brand elements |
| `--color-brand-glow` | `rgba(34,211,238,0.15)` | Focus ring glow, subtle highlights |
| `--color-brand-surface` | `rgba(34,211,238,0.06)` | Badge backgrounds, tinted surfaces |

### Dark Surfaces
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-bg-primary` | `#0b0e14` | Page background (deepest) |
| `--color-bg-secondary` | `#111520` | Card backgrounds, sidebar |
| `--color-bg-tertiary` | `#181d2a` | Input backgrounds, elevated surfaces |
| `--color-bg-elevated` | `#1e2535` | Dropdowns, modals, hover states |
| `--color-bg-overlay` | `rgba(11,14,20,0.92)` | Navbar backdrop |

### Text Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-text-primary` | `#f1f5f9` | Headings, body text on dark |
| `--color-text-secondary` | `#94a3b8` | Descriptions, secondary content |
| `--color-text-tertiary` | `#64748b` | Metadata, timestamps, hints |
| `--color-text-quaternary` | `#475569` | Placeholders, disabled text |

### Border Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-border` | `rgba(148,163,184,0.10` | Default card/input borders |
| `--color-border-hover` | `rgba(148,163,184,0.20)` | Hover state borders |
| `--color-border-focus` | `rgba(34,211,238,0.40)` | Focus state borders |

### Status Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-success` | `#22c55e` | Success states, free pricing |
| `--color-success-bg` | `rgba(34,197,94,0.10)` | Success badge backgrounds |
| `--color-warning` | `#f59e0b` | Warning states, freemium pricing |
| `--color-warning-bg` | `rgba(245,158,11,0.10)` | Warning badge backgrounds |
| `--color-error` | `#ef4444` | Error states, destructive actions |
| `--color-error-bg` | `rgba(239,68,68,0.10)` | Error badge backgrounds |

### Category Accents
Each tool category has a distinct accent color for badges and icons:

| Category | Color |
|----------|-------|
| LLM & Chat | `#22d3ee` (cyan) |
| Image Gen | `#a78bfa` (violet) |
| Code Assist | `#60a5fa` (blue) |
| Video | `#fb923c` (orange) |
| Audio & Voice | `#34d399` (emerald) |
| Writing | `#c084fc` (purple) |
| Research | `#38bdf8` (sky) |
| Design | `#fb7185` (rose) |
| Productivity | `#facc15` (yellow) |
| Agents | `#f97316` (orange) |
| Data & Analytics | `#818cf8` (indigo) |
| DevTools | `#14b8a6` (teal) |

---

## 3. Typography

### Font Families
```css
--font-sans: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
```

### Type Scale
| Token | Size | Usage |
|-------|------|-------|
| `--text-xs` | 11px | Badges, micro labels |
| `--text-sm` | 13px | Secondary text, nav links, buttons |
| `--text-base` | 16px | Body text, inputs |
| `--text-lg` | 18px | Lead paragraphs, feature descriptions |
| `--text-xl` | 20px | Card titles, sub-headings |
| `--text-2xl` | 24px | Section sub-headings |
| `--text-3xl` | 32px | Section headings |
| `--text-4xl` | 40px | Page headings |
| `--text-5xl` | 48px | Hero headlines |
| `--text-6xl` | 60px | Display headlines |

### Font Weights
| Token | Value | Usage |
|-------|-------|-------|
| `--weight-normal` | 400 | Body text, descriptions |
| `--weight-medium` | 500 | Navigation, buttons, labels |
| `--weight-semibold` | 600 | Headings, emphasis |

### Letter Spacing
| Token | Value | Usage |
|-------|-------|-------|
| `--tracking-tight` | -0.02em | Headings (40px+) |
| `--tracking-normal` | 0 | Body text |
| `--tracking-wide` | 0.04em | Uppercase labels, badges |

---

## 4. Spacing System

Base unit: 8px

| Token | Value |
|-------|-------|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 20px |
| `--space-6` | 24px |
| `--space-8` | 32px |
| `--space-10` | 40px |
| `--space-12` | 48px |
| `--space-16` | 64px |
| `--space-20` | 80px |
| `--space-24` | 96px |

---

## 5. Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 4px | Badges, small elements |
| `--radius-md` | 8px | Buttons, inputs |
| `--radius-lg` | 12px | Cards, search bar |
| `--radius-xl` | 16px | Feature cards, panels |
| `--radius-2xl` | 24px | CTA sections, modals |
| `--radius-full` | 9999px | Pills, tags, avatars |

---

## 6. Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.2)` | Micro elevation |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.25)` | Card hover |
| `--shadow-lg` | `0 8px 32px rgba(0,0,0,0.3)` | Dropdowns, modals |
| `--shadow-glow` | `0 0 20px rgba(34,211,238,0.12)` | Brand glow on focus/hover |
| `--shadow-card` | `0 0 0 1px var(--color-border), 0 4px 16px rgba(0,0,0,0.2)` | Card default |

---

## 7. Components

### Buttons

**Primary (Brand)**
- Background: `--color-brand` (#22d3ee)
- Text: `--color-bg-primary` (#0b0e14)
- Padding: 8px 16px (regular), 12px 24px (large)
- Radius: `--radius-md` (8px)
- Hover: `--color-brand-hover` + `--shadow-glow`

**Secondary (Ghost)**
- Background: `--color-bg-tertiary`
- Text: `--color-text-primary`
- Border: 1px solid `--color-border`
- Hover: border → `--color-border-hover`, bg → `--color-bg-elevated`

**Tertiary (Ghost)**
- Background: transparent
- Text: `--color-text-secondary`
- Hover: text → `--color-text-primary`, bg → `--color-bg-tertiary`

### Badges / Pills
- Padding: 2px 8px
- Radius: `--radius-full` (9999px)
- Font: `--text-xs` (11px), `--weight-medium`
- Letter-spacing: `--tracking-wide` (0.04em)
- Text-transform: uppercase

### Cards
- Background: `--color-bg-secondary`
- Border: 1px solid `--color-border`
- Radius: `--radius-lg` (12px)
- Padding: `--space-6` (24px)
- Hover: border → `--color-border-hover`, shadow → `--shadow-md`, translateY(-2px)

### Inputs
- Background: `--color-bg-tertiary`
- Border: 1px solid `--color-border`
- Radius: `--radius-md` (8px)
- Padding: 12px 16px
- Focus: border → `--color-border-focus`, box-shadow → `0 0 0 3px --color-brand-glow`

### Tool Cards
- Icon: 44×44px, `--radius-md`, gradient background
- Title: `--text-base`, `--weight-semibold`
- Description: `--text-sm`, `--color-text-secondary`, 2-line clamp
- Footer: pricing badge + star rating, separated by border-top

### Navigation
- Sticky, 64px height
- Background: `--color-bg-overlay` with `backdrop-filter: blur(16px)`
- Bottom border: 1px solid `--color-border`
- Links: `--text-sm`, `--weight-medium`, `--color-text-secondary`
- Active/hover: `--color-text-primary`

---

## 8. Page Specifications

### Homepage
- **Hero**: Centered, 60px headline with gradient text, search bar (600px max), keyboard hints
- **Category Nav**: Horizontal scrollable pills with counts
- **Featured Tools**: 3-column grid, tab switcher (Trending/Newest/Popular/Editor's Pick)
- **Stats Bar**: 4-column metrics (tools listed, categories, visitors, reviews)
- **Category Grid**: 4-column icon cards with counts
- **CTA Section**: Gradient-bordered box with dual CTAs

### Search Results
- **Layout**: 260px sidebar + main content
- **Filters**: Category, pricing, price range slider, rating, features (checkboxes)
- **Active Filters**: Removable pill tags above results
- **Results Header**: Count + sort dropdown + grid/list toggle
- **Results Grid**: 2-column tool cards
- **Pagination**: Numbered with prev/next

### Tool Detail
- **Layout**: Main content + 340px sticky sidebar
- **Hero**: Icon (72px), title, badges, rating, CTA buttons
- **Screenshots**: 2×1 + 1×2 grid gallery
- **Content**: About, Pros/Cons (2-column), Specs table, Reviews
- **Sidebar**: Pricing card, stats, similar tools, share buttons

### Submit a Tool
- **Layout**: Centered, 720px max-width
- **Progress**: 4-step indicator (Basic Info → Details → Media → Review)
- **Sections**: Description, Pricing, Technical, Links
- **Inputs**: Text, textarea, select, tag input, toggle pills, file upload
- **Actions**: Back, Save Draft, Continue

---

## 9. Responsive Breakpoints

| Breakpoint | Width | Key Changes |
|------------|-------|-------------|
| Mobile | <640px | Single column, hamburger nav, compact spacing |
| Tablet | 640–1024px | 2-column grids, condensed filters |
| Desktop | 1024–1280px | Full layout, 3-column grids |
| Large Desktop | >1280px | Max-width container, generous margins |

### Collapsing Rules
- Hero headline: 60px → 40px → 32px
- Tool grid: 3-col → 2-col → 1-col
- Section padding: 80px → 48px
- Sidebar: becomes horizontal below content on tablet
- Category nav: horizontal scroll on mobile

---

## 10. Iconography

- Tool icons: 44×44px (cards), 72×72px (detail page)
- Gradient backgrounds using category accent color
- First letter of tool name as fallback
- Rounded corners: `--radius-md` (8px)

---

## 11. Accessibility

- Minimum contrast ratio: 4.5:1 for body text, 3:1 for large text
- Focus rings: 3px solid `--color-brand` with `--color-brand-glow` shadow
- Touch targets: minimum 44×44px
- Keyboard navigation: `/` for search, `⌘K` for command palette
- Screen reader: `.sr-only` class for visually hidden labels

---

## 12. File Structure

```
store-assets/
├── shared.css              # Design tokens & component library
├── homepage/
│   └── index.html          # Homepage mockup
├── search/
│   └── index.html          # Search results page mockup
├── detail/
│   └── index.html          # Tool detail page mockup
├── submit/
│   └── index.html          # Submit a tool page mockup
└── style-guide/
    └── style-guide.md      # This document
```

---

*Design System v1.0 — aitools.direct — May 2025*
