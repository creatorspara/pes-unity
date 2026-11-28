# PES Unity Design System (`MASTER.md`)

Synthesized using `ui-ux-pro-max`, `frontend-design`, and `frontend-ui-engineering` guidelines for **PES Unity — Independent Football Gaming Platform**.

## 1. Visual Direction & Editorial Identity

- **Aesthetic**: Matchday Pressroom & Mod Dossier — dark charcoal editorial surface architecture inspired by premier football publications and precision game-mod archives.
- **Anti-Patterns Rejected**: Purple/indigo AI defaults, neon gradients, heavy drop shadows, uniform `rounded-2xl` SaaS card grids, fake download counters, fake ratings, all-caps eyebrow clutter above every element, and placeholder ads.
- **Hierarchy Strategy**: Strong typographic contrast between condensed editorial display headlines (`Barlow Condensed`) and legible technical/editorial body copy (`Barlow`), paired with `JetBrains Mono` strictly for file specs, archive passwords, folder paths, and dates.

## 2. Color Tokens (WCAG AA Verified)

| Token | CSS Variable | Hex / Value | Usage |
|-------|--------------|-------------|-------|
| Canvas | `--bg-canvas` | `#090A0C` | Page root background |
| Surface 1 | `--bg-surface` | `#111318` | Primary content containers, header, footer |
| Surface 2 | `--bg-elevated` | `#171A21` | Cards, download panels, drawers |
| Surface 3 | `--bg-hover` | `#1F242E` | Interactive hover states, active pills |
| Text Primary | `--text-primary` | `#F4F5F7` | Headlines, primary labels (contrast ~17:1 on `#111318`) |
| Text Secondary | `--text-secondary` | `#B2B8C4` | Excerpts, article prose (contrast ~8.8:1 on `#111318`) |
| Text Muted | `--text-muted` | `#848C9C` | Metadata, dates, breadcrumbs (contrast ~5.1:1 on `#111318`) |
| Accent Red | `--accent-primary` | `#D9232E` | Primary CTA buttons, active indicator bars (`#FFF` on `#D9232E` = 5.2:1) |
| Accent Hover | `--accent-hover` | `#B91C26` | Primary CTA hover |
| Accent Text | `--accent-text` | `#F87171` | Inline accent links & red badge text on dark surfaces (contrast ~6.3:1) |
| Border Subtle | `--border-subtle` | `#232732` | Card frames, structural hairlines |
| Border Strong | `--border-strong` | `#323846` | Inputs, focus containers, table headers |
| Success | `--status-success` | `#22C55E` | Copy-password confirmation, verified download link badge |
| Warning | `--status-warning` | `#F59E0B` | Installation warnings, archive notes, external mirror notices |

## 3. Typography Scale

- **Display (`--font-display`)**: `Barlow Condensed` (600, 700, 800) — tight tracking (`-0.01em`), crisp uppercase/title-case editorial headers.
  - Hero Headline: `clamp(2rem, 4vw, 3.25rem)` / line-height `1.05`
  - Page H1: `clamp(1.75rem, 3vw, 2.5rem)` / line-height `1.1`
  - Section H2: `clamp(1.375rem, 2vw, 1.75rem)` / line-height `1.15`
  - Card H3: `1.125rem`–`1.25rem` / line-height `1.22`
- **Body (`--font-body`)**: `Barlow` (400, 500, 600, 700)
  - Article Body: `1.0625rem` (`17px`) / line-height `1.7`, measure `65ch–72ch`
  - UI / Meta: `0.875rem` (`14px`) / `0.75rem` (`12px`)
- **Mono (`--font-mono`)**: `JetBrains Mono` (400, 500) — strictly for CPK/EXE paths, archive passwords, version tags, and tabular metadata.

## 4. Spacing, Radii & Layout Grid

- **Container Max Width**: `1280px` (`max-w-7xl`) with `16px` mobile / `24px` tablet / `32px` desktop gutters.
- **Spacing Scale**: Strict 4px/8px system (`4, 8, 12, 16, 24, 32, 48, 64`).
- **Corner Radius Hierarchy**:
  - Badges / Buttons / Inputs: `6px` (`rounded-md`)
  - Cards / Media Frames: `8px` (`rounded-lg`)
  - Hero Showcase / Download Dossier: `10px` (`rounded-[10px]`)
  - No exaggerated pill-blobs on structural cards.
- **Breakpoints Verified**: `320px`, `375px`, `768px`, `1024px`, `1440px`.

## 5. Component Contracts & Accessibility (WCAG 2.1 AA)

- Sticky top bar (`64px`) with PES Unity custom vector emblem, concise primary navigation (`Home`, `Releases`, `Downloads`, `Tutorials`, `Categories`, `About`), live search trigger (`/` or search bar), and accessible mobile drawer (`aria-expanded`, focus management, Escape to close).
- Visible `2px` focus rings (`outline: 2px solid #F87171; outline-offset: 2px`) on every focusable element.
- Reduced motion (`@media (prefers-reduced-motion: reduce)`) disables non-essential transitions.
- All external download buttons clearly indicate provider name and external target (`ExternalLink` icon, `target="_blank" rel="noopener noreferrer"`).
- All interactive controls perform real navigation, filtering, search, or clipboard copy; zero dead `#` links.
