import type { APIRoute } from 'astro';
import { getSystems, getWriting, absoluteUrl } from '../lib/content';
import { site } from '../data/site';

export const GET: APIRoute = async ({ site: astroSite }) => {
  const writing = await getWriting();
  const systems = await getSystems();
  const origin = astroSite ?? new URL('http://localhost:4321');

  const body = {
    name: site.name,
    description: site.headline,
    readOnly: true,
    liveMcpServer: false,
    writeCapabilities: false,
    identity: {
      base: 'Mexico',
      work: 'Remote US & LATAM',
      studio: 'AlphaDev Studios',
      teaching: '4Geeks Academy',
    },
    endpoints: {
      home: absoluteUrl('/', origin),
      docs: absoluteUrl('/docs', origin),
      llms: absoluteUrl('/llms.txt', origin),
      rss: absoluteUrl('/rss.xml', origin),
      mcp: absoluteUrl('/mcp', origin),
      mcpJson: absoluteUrl('/mcp.json', origin),
      sitemap: absoluteUrl('/sitemap.xml', origin),
    },
    writing: writing.map((entry) => ({
      id: entry.id,
      title: entry.data.title,
      tags: entry.data.tags,
      minutes: entry.data.minutes,
      dateLabel: entry.data.dateLabel,
      lang: entry.data.lang,
      mem: entry.data.mem,
      fullText: entry.data.fullText,
      url: absoluteUrl(`/writing/${entry.id}`, origin),
      markdown: absoluteUrl(`/writing/${entry.id}.md`, origin),
    })),
    systems: systems.map((entry) => ({
      id: entry.id,
      title: entry.data.title,
      summary: entry.data.summary,
      lang: entry.data.lang,
      order: entry.data.order,
      url: absoluteUrl(`/systems/${entry.id}`, origin),
      href: entry.data.href ?? null,
    })),
  };

  return new Response(JSON.stringify(body, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
