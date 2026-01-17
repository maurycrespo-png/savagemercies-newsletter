# Savage Mercies Newsletter Platform

Custom newsletter platform built with Next.js 14, replacing Beehiiv with full control and native Claude Code integration.

## Project Status: Milestone 1 Complete ✅

**Static website with Opus 4.5 branding is live!**

### Features Implemented
- ✅ Homepage with hero section and latest posts
- ✅ Newsletter archive page
- ✅ Individual post pages with Markdown rendering
- ✅ Subscribe page (form UI only, backend in Milestone 2)
- ✅ Opus 4.5 branding (Crimson, Ivory, Gold, Sky, Graphite colors)
- ✅ Custom fonts: Playfair Display, Source Serif 4, Space Grotesk
- ✅ Fully responsive design

## Tech Stack

- **Framework**: Next.js 14 (App Router, React Server Components)
- **Styling**: Tailwind CSS 4.x
- **Language**: TypeScript
- **Content**: Markdown with gray-matter frontmatter
- **Hosting**: Vercel (deploying to staging)

## Running Locally

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit `http://localhost:3000` to see the website.

## Project Structure

```
savagemercies-newsletter/
├── app/
│   ├── layout.tsx              # Root layout with fonts and metadata
│   ├── page.tsx                # Homepage
│   ├── archive/                # Newsletter archive
│   ├── post/[slug]/            # Individual post pages
│   ├── subscribe/              # Subscribe form
│   ├── confirm/[token]/        # Email confirmation (placeholder)
│   └── unsubscribe/[token]/    # Unsubscribe (placeholder)
├── components/
│   └── layout/
│       ├── Header.tsx          # Site header
│       └── Footer.tsx          # Site footer
├── lib/
│   └── posts.ts                # Markdown file reading and parsing
├── content/
│   └── newsletters/            # Markdown newsletter files
└── public/
    └── images/                 # Images and assets
```

## Content Format

Newsletter posts are stored as Markdown files in `content/newsletters/` with frontmatter:

```markdown
---
title: "Your Post Title"
date: "2026-01-01"
excerpt: "Short description for preview"
scripture: "Reference (e.g., Hebrews 12:5-11)"
segments: ["all"]
status: "published"
---

Your content here in Markdown...
```

## Next Steps (Milestone 2)

- [ ] Set up Vercel Postgres database
- [ ] Implement subscribe API route with double opt-in
- [ ] Send confirmation emails via Resend
- [ ] Build subscriber management backend

## Documentation

Full project documentation available at: `../Projects/09-Custom-Newsletter-Platform/`

- README.md - Project overview and milestones
- TECH_STACK.md - Detailed technology documentation
- milestones/01-static-website.md - Milestone 1 implementation guide

---

**Last Updated**: January 16, 2026
**Milestone**: 1 of 5 (Static Website) ✅
