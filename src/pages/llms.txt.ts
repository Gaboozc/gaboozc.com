import type { APIRoute } from 'astro';
import { getSystems, getWriting, absoluteUrl } from '../lib/content';
import { pad2, site } from '../data/site';

export const GET: APIRoute = async ({ site: astroSite }) => {
  const writing = await getWriting();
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
    '- Role: founder of AlphaDev Studios; AI and full-stack engineer',
    '- Base: Mexico',
    '- Work: remote with teams in the US and Latin America',
    '- Teaching: 4Geeks Academy — AI Engineering Professor & TA, since May 2025',
    '- Also: MDC / Caxton work; multi-agent workflows with human approval',
    '',
    '## Writing',
    '',
    ...writing.map((entry) => {
      const status = entry.data.fullText ? 'full text published' : 'title and metadata only; full text not published yet';
      return `- [${entry.data.title}](${absoluteUrl(`/writing/${entry.id}`, origin)}) — ${entry.data.tags.join(', ')} · ${entry.data.minutes} min · ${entry.data.dateLabel} · ${entry.data.lang} · ${status}`;
    }),
    '',
    '## Systems',
    '',
    ...systems.map((entry) => {
      return `- [${entry.data.title}](${absoluteUrl(`/systems/${entry.id}`, origin)}) — ${entry.data.summary}`;
    }),
    '',
    '## Teaching & community',
    '',
    '- 4Geeks Academy — AI Engineering Professor & TA · teaching · since May 2025 · miami-ft-ai-engineering-2',
    '- Frontier Labs Hackathon · hackathon · 2nd place · Challenge #2 · 2026',
    '- Before software — Wiring Technologies Inc · telecom & field ops · 2022–2025 · Universal Epic Universe · Orlando Health · Marriott',
    '',
    '## Endpoints',
    '',
    `- Home: ${absoluteUrl('/', origin)}`,
    `- Docs: ${absoluteUrl('/docs', origin)}`,
    `- llms.txt: ${absoluteUrl('/llms.txt', origin)}`,
    `- RSS: ${absoluteUrl('/rss.xml', origin)}`,
    `- MCP docs (read-only, not a live server): ${absoluteUrl('/mcp', origin)}`,
    `- MCP JSON index: ${absoluteUrl('/mcp.json', origin)}`,
    `- Sitemap: ${absoluteUrl('/sitemap.xml', origin)}`,
    '',
    '## Notes',
    '',
    '- Copy on this site comes from the approved Animus prototype.',
    '- No write APIs are offered.',
    `- MEM count: ${pad2(writing.length)}. SYS count: ${pad2(systems.length)}.`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
