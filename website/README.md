# SKISP Framework Documentation Website

Professional responsive documentation portal for the **SKISP Operational Framework** — built with Next.js, React, Tailwind CSS, and Markdown rendering.

## Project Description

This website converts all SKISP framework `.md` documents into a searchable, category-organized documentation portal with:

> **✔ Corporate Policy — Core Member Governance:** Documentation reflects SKISP's **twelve (12) Core Member** governance model (Board + all officers). See parent **03 Constitution and By-Laws** and **04 Membership Policy** Policy 1A.

- Homepage with featured documents and category cards
- Collapsible sidebar navigation grouped by domain
- Document pages with table of contents, print support, and prev/next navigation
- Client-side search (Ctrl+K) across titles, headings, and content
- Dark mode, responsive layout, and print-friendly styling

**Source documents** remain in the parent project folder (`d:\2026_Projects\DTIP\*.md`). They are synced into `content/` before dev/build — originals are never modified or deleted.

## Prerequisites

- Node.js 18+
- npm

## Run Locally

```bash
cd website
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

The `predev` script automatically syncs markdown files from the parent directory into `website/content/`.

## Build for Production

```bash
cd website
npm run build
npm start
```

## Add a New Document

1. **Add the markdown file** to the project root (e.g. `33 New Document.md`).

2. **Register it** in `lib/navigation.ts`:

```ts
{
  title: "New Document",
  slug: "new-document",
  category: "Operations",
  file: "33 New Document.md",
  description: "Short summary for cards and search.",
  order: 34,
  documentId: "SKISP-OPS-033",
}
```

3. **Sync content** (automatic on dev/build, or manual):

```bash
npm run sync-content
```

4. Restart dev server if running. The new page will be available at `/docs/new-document`.

## Edit Sidebar Navigation

All navigation is controlled by **`lib/navigation.ts`**:

| Field | Purpose |
|-------|---------|
| `title` | Display name in sidebar and page header |
| `slug` | URL path (`/docs/[slug]`) |
| `category` | Sidebar group (must match `DocCategory` type) |
| `file` | Markdown filename in project root |
| `description` | Homepage cards, metadata, search excerpt |
| `order` | Sort order within the full document list |
| `documentId` | Optional badge (e.g. SKISP-GOV-001) |

Category groups and order are defined in `CATEGORY_ORDER` in the same file.

## Folder Structure

```
website/
├── app/
│   ├── layout.tsx          # Root layout, metadata, theme
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Theme + print styles
│   └── docs/
│       ├── layout.tsx      # Docs shell with sidebar
│       └── [slug]/page.tsx # Document pages
├── components/             # UI components
├── content/                # Synced markdown (generated)
├── lib/
│   ├── navigation.ts       # Document registry ← edit this
│   ├── documents.ts        # File reading + search index
│   └── types.ts
├── scripts/
│   └── sync-content.js     # Copies ../\*.md → content/
└── public/
    └── favicon.svg
```

## Deployment Options

| Platform | Notes |
|----------|-------|
| **Vercel** | Deploy the `website/` folder; ensure parent markdown is synced via `prebuild` (included). Connect repo root or monorepo path. |
| **Netlify** | Build command: `npm run build`, publish: `.next` or use Next.js plugin |
| **Docker** | Multi-stage build: copy parent `*.md`, run sync, then `next build` |
| **Static export** | Not configured by default (uses SSR/SSG hybrid). All doc pages are statically generated. |

**Recommended:** Deploy from the full DTIP repository so `scripts/sync-content.js` can read parent markdown during CI build.

## Manual Steps Remaining

- **PDF download** button is a placeholder (disabled)
- **Customize** favicon/branding assets in `public/`
- **Add** analytics or auth if needed for internal-only deployment
- **Run** `npm run sync-content` after editing source markdown outside dev/build

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- react-markdown + remark-gfm + rehype-slug
- fuse.js (search)
- lucide-react (icons)
