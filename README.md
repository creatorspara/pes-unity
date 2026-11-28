# PES Unity — Independent Football Gaming Platform

Complete rebuild, Blogger content migration, and Vercel deployment of **PES Unity** (`https://pesunity.blogspot.com/`).

## Stack

- **Framework**: Next.js 16 (App Router, TypeScript, React 19)
- **Styling**: Tailwind CSS v4 with custom dark charcoal editorial tokens (`design-system/pes-unity/MASTER.md`)
- **Icons**: `lucide-react`
- **Migration & Asset Optimization**: `tsx`, `cheerio`, `fast-xml-parser`, `sharp`

## Content Migration Pipeline

The migration scripts support both **Blogger XML backup exports** (`content/import/blog-*.xml` or `--xml <path>`) and **Blogger Public Atom/JSON Feeds**:

```bash
npm run migrate:blogger      # Imports posts, pages, comments, downloads, and optimizes images to WebP
npm run migrate:redirects    # Generates 308 permanent redirect mappings from Blogger URLs
npm run migrate:validate     # Verifies zero missing local assets, zero inline base64 leaks, valid redirects
```

If you have a full Blogger `.xml` export containing drafts or private entries, drop it into `content/import/` and run:

```bash
npm run migrate:blogger -- --xml content/import/your-blogger-backup.xml
npm run migrate:redirects
npm run migrate:validate
```

## Development & Verification

```bash
npm run dev          # Local development server
npm run typecheck    # TypeScript verification
npm run lint         # ESLint check
npm run test         # Content, URL redirect, and taxonomy test suite
npm run build        # Production Next.js build
```
