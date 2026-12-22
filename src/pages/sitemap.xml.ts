import type { APIRoute } from 'astro';
import { getSystems, getWriting, absoluteUrl } from '../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const writing = await getWriting();
  const systems = await getSystems();
  const origin = site ?? new URL('http://localhost:4321');
  const paths = [
    '/',
    '/about',
    '/blog',
    '/projects',
    '/docs',
    '/mcp',
    ...writing.map((entry) => `/writing/${entry.id}`),
    ...systems.map((entry) => `/systems/${entry.id}`),
  ];

  const urls = paths
    .map((path) => `  <url><loc>${absoluteUrl(path, origin)}</loc></url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
