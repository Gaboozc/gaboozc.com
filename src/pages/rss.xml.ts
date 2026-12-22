import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getWriting } from '../lib/content';
import { site } from '../data/site';

export const GET: APIRoute = async (context) => {
  const writing = await getWriting();
  return rss({
    title: `${site.name} — writing`,
    description: site.writingDesc,
    site: context.site ?? 'http://localhost:4321',
    items: writing.map((entry) => ({
      title: entry.data.title,
      description: `${entry.data.tags.join(', ')} · ${entry.data.minutes} min · ${entry.data.dateLabel}`,
      pubDate: entry.data.pubDate,
      link: `/writing/${entry.id}`,
      categories: [...entry.data.tags, entry.data.lang],
    })),
    customData: '<language>en</language>',
  });
};
