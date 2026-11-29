# PES Unity Design System (`MASTER.md`) — Dark SaaS Violet Edition

Synthesized using `ui-ux-pro-max` (`Space Grotesk` + `Inter` + `JetBrains Mono`, Dark Mode OLED + Flat SaaS patterns) aligned to the **PES Unity Complete Premium UI Redesign** visual specification.

## 1. Visual Direction & Aesthetic

- **Aesthetic**: Modern, high-contrast dark SaaS-style football gaming platform & digital mod hub.
- **Signature Surfaces**: Almost-black charcoal canvas (`#090910`), subtle `32px` geometric coordinate grid lines (`rgba(255, 255, 255, 0.03)`), soft ambient blurred violet gradients (`rgba(112, 71, 255, 0.16)`), elevated dark glass/card panels (`#11111C`, `#161626`), and thin hairline borders (`rgba(255, 255, 255, 0.08)`).
- **Accent System**: Vivid Royal Violet (`#7047FF` primary CTA, `#5E36EB` hover, `#A78BFA` readable link/badge highlight on dark).
- **Geometry**: Generous modern card & panel rounding (`12px`–`20px`: `rounded-xl`, `rounded-2xl`), clean button pills/rectangles (`10px`–`12px`), subtle hover lift (`-translate-y-0.5`), and soft violet border glow on card hover.

## 2. Color Tokens (WCAG AA Verified)

| Token | CSS Variable | Hex / Value | Usage |
|-------|--------------|-------------|-------|
| Canvas | `--bg-canvas` | `#090910` | Page background with geometric grid |
| Surface 1 | `--bg-surface` | `#10101A` | Primary cards, panels, header/footer |
| Surface 2 | `--bg-elevated` | `#161624` | Nested boxes, inputs, outlined buttons |
| Surface 3 | `--bg-hover` | `#1E1E32` | Interactive hover surfaces |
| Text Primary | `--text-primary` | `#F8FAFC` | Headlines & primary UI labels (>16:1 on `#090910`) |
| Text Secondary | `--text-secondary` | `#CBD5E1` | Body prose & descriptions (~11.5:1) |
| Text Muted | `--text-muted` | `#8E95B0` | Metadata, dates, subtle captions (~5.8:1) |
| Primary Violet | `--accent-primary` | `#7047FF` | Primary Download CTA, hero CTA (`#FFF` text ~5.4:1) |
| Primary Hover | `--accent-hover` | `#5B33E6` | Primary button hover |
| Violet Text | `--accent-text` | `#A78BFA` | Inline links, category accents (>6.4:1 on `#10101A`) |
| Border Subtle | `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Thin structural card borders |
| Border Strong | `--border-strong` | `rgba(112, 71, 255, 0.35)` | Highlighted download panels & focus hover |
| Success | `--status-success` | `#22C55E` | Copy confirmations & compatibility badges |
| Warning | `--status-warning` | `#F59E0B` | Archive password & external shortener notices |

## 3. Typography

- **Display (`--font-display`)**: `Space Grotesk` (500, 600, 700) — geometric SaaS authority for hero headlines, section titles, and cards.
- **Body (`--font-body`)**: `Inter` (400, 500, 600, 700) — high-legibility editorial prose and UI controls.
- **Mono (`--font-mono`)**: `JetBrains Mono` (400, 500) — archive passwords, filenames, paths, and tabular dates/counts.

## 4. Component Architecture

- `Navbar` (`src/components/layout/Navbar.tsx`)
- `HeroSection` (`src/components/homepage/HeroSection.tsx`)
- `SearchBar` (`src/components/search/SearchBar.tsx`)
- `FeaturedDownload` (`src/components/downloads/FeaturedDownload.tsx`)
- `DownloadCard` (`src/components/downloads/DownloadCard.tsx`)
- `DownloadButton` (`src/components/downloads/DownloadButton.tsx`)
- `DownloadPanel` (`src/components/downloads/DownloadPanel.tsx`)
- `CategoryCard` (`src/components/categories/CategoryCard.tsx`)
- `PostGrid` (`src/components/articles/PostGrid.tsx`)
- `PostHeader` (`src/components/articles/PostHeader.tsx`)
- `PostContent` (`src/components/articles/PostContent.tsx`)
- `RelatedPosts` (`src/components/articles/RelatedPosts.tsx`)
- `Footer` (`src/components/layout/Footer.tsx`)
