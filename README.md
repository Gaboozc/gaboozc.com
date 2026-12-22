# Gabriel Zavarse

Personal site for Gabriel Zavarse. Black-and-gold Animus interface, static Astro build, ready for Vercel.

## Stack

- Astro (static output)
- Markdown content collections for writing and systems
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

- Essays: `src/content/writing/*.md`
- Systems: `src/content/systems/*.md`
- Site copy: `src/data/site.ts`

Frontmatter supports `lang: en` or `lang: es`. Spanish entries render an `es` tag. There are no Spanish posts in the approved source yet.

Only the first essay has approved full text. The other listed essays keep their approved titles and metadata; their pages state that the full text is not published yet.

RSS `pubDate` uses the first day of the month shown in the approved date labels (`Dec 2026`, `Nov 2026`, `Oct 2026`), because those labels do not include a day.

## Agent endpoints

- `/llms.txt` — plain-text index
- `/rss.xml` — RSS 2.0 feed of writing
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

`vercel.json` sets clean URLs, security headers, and cache headers.

## Contact links

- Email uses the address published on the AlphaDev Studios privacy page for Leer con Monstruos: `zavarsegabriel@gmail.com`
- GitHub: `https://github.com/Gaboozc`
- LinkedIn: `https://www.linkedin.com/in/gabriel-zavarse`
- X: no public URL was listed in the approved prototype or on the verified public profiles, so the label stays visible without a destination.

## Design notes

Visual identity, copy, and motion follow the approved black-and-gold Animus prototype: deep black surfaces, gold telemetry, lattice canvas, chamfered panels, scanline row hover, title flicker, sync-wipe transitions, `FX: ON / REDUCED`, and a static layout under 640px.
