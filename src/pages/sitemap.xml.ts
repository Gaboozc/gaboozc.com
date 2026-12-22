import type { APIRoute } from 'astro';
import { getGuides, getSystems, getWriting, absoluteUrl, guideSlug } from '../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const writing = await getWriting();
  const guides = await getGuides();
  const systems = await getSystems();
  const origin = site ?? new URL('http://localhost:4321');
  const paths = [
    '/',
    '/about',
    '/facts',
    '/blog',
    '/guides',
    '/projects',
    '/contact',
    '/docs',
    '/mcp',
    ...writing.map((entry) => `/blog/${entry.id}`),
    ...guides.map((entry) => `/guides/${guideSlug(entry.id)}`),
    ...systems.map((entry) => `/projects/${entry.id}`),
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
