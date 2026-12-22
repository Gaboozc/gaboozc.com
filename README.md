# Gabriel Zavarse

Personal site for Gabriel Zavarse. Obsidian dark + warm gold Bento layout, static Astro build, ready for Vercel.

## Stack

- Astro (static output)
- Markdown content collections for blog (`writing`), projects (`systems`), and guides
- Self-hosted Plus Jakarta Sans and JetBrains Mono via Fontsource
- Contact form via Vercel Serverless Function + Resend (`api/contact.ts`)

## Local development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Content

- Blog posts: `src/content/writing/*.md` → `/blog/[slug]`
- Projects: `src/content/systems/*.md` → `/projects/[slug]`
- Guides: `src/content/guides/*.md` → `/guides/[slug]` (summaries only; request full guides via `/contact`)
- Site copy: `src/data/site.ts`

Human routes: `/`, `/about`, `/facts`, `/blog`, `/guides`, `/projects`, `/contact`.

## Contact

Direct email addresses are **not** published. Visitors use the form on `/contact`, which posts to `/api/contact`.

Configure these Vercel environment variables (see `.env.example`):

- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL` (optional)

## Redirects

Configured in `vercel.json`:

- `/writing/:slug` → `/blog/:slug`
- `/systems/:slug` → `/projects/:slug`
- `/writing/ghostagent-what-we-built-and-cut` → `/blog`
- `/systems/ghostagent` → `/projects/ghostoperator`

## Agent endpoints

- `/llms.txt` — plain-text index
- `/rss.xml` — RSS 2.0 feed of blog posts
- `/docs` — site structure
- `/mcp` — read-only documentation (not a live MCP server)
- `/mcp.json` — JSON index

## Profiles

- GitHub: `https://github.com/Gaboozc`
- LinkedIn: `https://www.linkedin.com/in/gabriel-zavarse`
- Studio: `https://alphadev.studio`

Do not list phone numbers or personal email addresses on the public site.
