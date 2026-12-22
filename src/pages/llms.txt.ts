import type { APIRoute } from 'astro';
import { getGuides, getSystems, getWriting, absoluteUrl, guideSlug } from '../lib/content';
import { facts, site } from '../data/site';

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
    '- Role: AI & Full-Stack Engineer; founder of AlphaDev Studios (founded 2025)',
    '- Base: Mexico',
    '- Work: remote with teams in the US and Latin America',
    '- Studio: AlphaDev Studios — founded in 2025 during the transition from telecommunications to software development and AI engineering; collaborating across fields like marketing evolved into digital engineering (alphadev.studio)',
    '- Teaching: 4Geeks Academy — Teaching Assistant since May 2025; AI Engineering professor & mentor for US cohorts (students across the United States)',
    '- Before software: Telecommunications — Lead Technician & Project Manager Assistant, Wiring Technologies Inc (2022–2025); theme parks, hotels, and hospitals (Universal Orlando\'s Epic Universe, Orlando Health, Marriott renovations)',
    '- Current: AI & Backend Systems Engineer, Miami Dade College — Digital Platform (since Oct 2026)',
    '- Languages: Spanish (native) · English (C1, fluent)',
    '',
    '## About',
    '',
    `- ${absoluteUrl('/about', origin)}`,
    '',
    '## FAQs',
    '',
    `- ${absoluteUrl('/faqs', origin)}`,
    ...facts.map((fact) => `- ${fact.label}: ${fact.value}`),
    '',
    '## Blog',
    '',
    `- Index: ${absoluteUrl('/blog', origin)}`,
    ...writing.map((entry) => {
      return `- [${entry.data.title}](${absoluteUrl(`/blog/${entry.id}`, origin)}) — ${entry.data.tags.join(', ')} · ${entry.data.minutes} min · ${entry.data.dateLabel}`;
    }),
    '',
    '## Guides',
    '',
    `- Index: ${absoluteUrl('/guides', origin)} — AlphaDev Practical AI Guides (11 available, EN & ES). Summaries only; request full guides via the contact form.`,
    ...guides.map((entry) => {
      return `- [${entry.data.title}](${absoluteUrl(`/guides/${guideSlug(entry.id)}`, origin)}) — ${entry.data.hook}`;
    }),
    '',
    '## Projects',
    '',
    `- Index: ${absoluteUrl('/projects', origin)}`,
    ...systems.map((entry) => {
      return `- [${entry.data.title}](${absoluteUrl(`/projects/${entry.id}`, origin)}) — ${entry.data.summary}`;
    }),
    '',
    '## Contact',
    '',
    `- Form only: ${absoluteUrl('/contact', origin)}`,
    '- Direct email addresses are not published. Use the contact form for roles, consulting, or full guide requests.',
    '',
    '## Endpoints',
    '',
    `- Home: ${absoluteUrl('/', origin)}`,
    `- About: ${absoluteUrl('/about', origin)}`,
    `- FAQs: ${absoluteUrl('/faqs', origin)}`,
    `- Blog: ${absoluteUrl('/blog', origin)}`,
    `- Guides: ${absoluteUrl('/guides', origin)}`,
    `- Projects: ${absoluteUrl('/projects', origin)}`,
    `- Contact: ${absoluteUrl('/contact', origin)}`,
    `- Docs: ${absoluteUrl('/docs', origin)}`,
    `- llms.txt: ${absoluteUrl('/llms.txt', origin)}`,
    `- RSS: ${absoluteUrl('/rss.xml', origin)}`,
    `- MCP docs: ${absoluteUrl('/mcp', origin)}`,
    `- MCP JSON: ${absoluteUrl('/mcp.json', origin)}`,
    `- Sitemap: ${absoluteUrl('/sitemap.xml', origin)}`,
    '',
    '## Notes',
    '',
    '- No write APIs are offered except the contact form POST endpoint.',
    '- Guide PDFs are not hosted here; request full guides through /contact.',
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
