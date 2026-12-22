# Gabriel Zavarse

Personal site for Gabriel Zavarse. Black-and-gold Animus interface, static Astro build, ready for Vercel.

## Stack

- Astro (static output)
- Markdown content collections for blog posts (`writing`) and projects (`systems`)
- Self-hosted Geist and JetBrains Mono via Fontsource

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

- Blog posts: `src/content/writing/*.md` (4 complete posts)
- Projects: `src/content/systems/*.md` (5 complete project pages)
- Site copy: `src/data/site.ts`

Homepage sections: about me → quick facts → blog → projects → contact.

Human routes include `/about`, `/blog`, and `/projects`. Post URLs stay under `/writing/[slug]`; project URLs stay under `/systems/[slug]`.

Frontmatter supports `lang: en` or `lang: es`. Spanish entries render an `es` tag. There are no Spanish posts in the approved source yet.

RSS `pubDate` uses the first day of the month shown in the approved date labels (`Dec 2026`, `Nov 2026`, `Oct 2026`), because those labels do not include a day.

## Redirects

Configured in `vercel.json`:

- `/writing/ghostagent-what-we-built-and-cut` → `/blog` (301)
- `/systems/ghostagent` → `/systems/ghostoperator` (301)

## Agent endpoints

- `/llms.txt` — plain-text index
- `/rss.xml` — RSS 2.0 feed of blog posts
- `/docs` — site structure
- `/mcp` — read-only documentation (not a live MCP server)
- `/mcp.json` — JSON index of the same resources

## Deploy to Vercel

### From GitHub

1. Push this repository to GitHub.
2. In Vercel, import the repository.
3. Framework preset: Astro. Build command: `npm run build`. Output: `dist`.
4. Deploy.

Optional: set `SITE_URL` to the canonical production origin so RSS, sitemap, and `llms.txt` emit absolute URLs for that domain. If it is unset, the build uses `VERCEL_PROJECT_PRODUCTION_URL` or `VERCEL_URL`.

### From the CLI

```bash
npm i -g vercel
vercel
vercel --prod
```

`vercel.json` sets clean URLs, redirects, security headers, and cache headers.

## Contact links

- Email: `zavarsegabriel@gmail.com`
- GitHub: `https://github.com/Gaboozc`
- LinkedIn: `https://www.linkedin.com/in/gabriel-zavarse`
- Studio: `https://alphadev.studio`

Do not list phone numbers on the public site.

## Design notes

Visual identity, copy, and motion follow the approved black-and-gold Animus look: deep black surfaces, gold telemetry, lattice canvas, chamfered panels, scanline row hover, title flicker, sync-wipe transitions, `FX: ON / REDUCED`, and a static layout under 640px. Media-player UI is out of scope.
