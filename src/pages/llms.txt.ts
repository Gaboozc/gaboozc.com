import type { APIRoute } from 'astro';
import { getGuides, getSystems, getWriting, absoluteUrl, guideSlug } from '../lib/content';
import { contactRows, facts, pad2, site } from '../data/site';

export const GET: APIRoute = async ({ site: astroSite }) => {
  const writing = await getWriting();
  const guides = await getGuides();
  const systems = await getSystems();
  const origin = astroSite ?? new URL('http://localhost:4321');

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.headline}`,
    '',
    site.subline,
    '',
    '## Identity',
    '',
    `- Name: ${site.name}`,
    '- Role: AI & Full-Stack Engineer; founder of AlphaDev Studios',
    '- Base: Mexico',
    '- Work: remote with teams in the US and Latin America',
    '- Teaching: 4Geeks Academy — AI Engineering professor & mentor; Teaching Assistant since May 2025',
    '- Current: AI & Backend Systems Engineer, Miami Dade College — Digital Platform (since Oct 2026)',
    '- Languages: Spanish (native) · English (C1, fluent)',
    '',
    '## About',
    '',
    `- Full about: ${absoluteUrl('/about', origin)}`,
    '',
    '## Quick facts',
    '',
    ...facts.map((fact) => `- ${fact.label}: ${fact.value}`),
    '',
    '## Blog',
    '',
    ...writing.map((entry) => {
      return `- [${entry.data.title}](${absoluteUrl(`/writing/${entry.id}`, origin)}) — ${entry.data.tags.join(', ')} · ${entry.data.minutes} min · ${entry.data.dateLabel} · ${entry.data.lang} · full text published`;
    }),
    '',
    '## Guides',
    '',
    `- Index: ${absoluteUrl('/guides', origin)} — AlphaDev Practical AI Guides (11 available, EN & ES). Summaries only; full guides by email request.`,
    ...guides.map((entry) => {
      return `- [${entry.data.title}](${absoluteUrl(`/guides/${guideSlug(entry.id)}`, origin)}) — ${entry.data.hook}`;
    }),
    '',
    '## Projects',
    '',
    ...systems.map((entry) => {
      return `- [${entry.data.title}](${absoluteUrl(`/systems/${entry.id}`, origin)}) — ${entry.data.summary}`;
    }),
    '',
    '## Contact',
    '',
    ...contactRows.map((row) => `- ${row.label}: ${row.href.startsWith('mailto:') ? row.value : row.href}`),
    '',
    '## Endpoints',
    '',
    `- Home: ${absoluteUrl('/', origin)}`,
    `- About: ${absoluteUrl('/about', origin)}`,
    `- Blog: ${absoluteUrl('/blog', origin)}`,
    `- Guides: ${absoluteUrl('/guides', origin)}`,
    `- Projects: ${absoluteUrl('/projects', origin)}`,
    `- Docs: ${absoluteUrl('/docs', origin)}`,
    `- llms.txt: ${absoluteUrl('/llms.txt', origin)}`,
    `- RSS: ${absoluteUrl('/rss.xml', origin)}`,
    `- MCP docs (read-only, not a live server): ${absoluteUrl('/mcp', origin)}`,
    `- MCP JSON index: ${absoluteUrl('/mcp.json', origin)}`,
    `- Sitemap: ${absoluteUrl('/sitemap.xml', origin)}`,
    '',
    '## Notes',
    '',
    '- No write APIs are offered.',
    '- Guide PDFs are not hosted here; request full guides by email.',
    `- BLOG count: ${pad2(writing.length)}. GUIDES count: ${pad2(guides.length)}. PROJECTS count: ${pad2(systems.length)}.`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
