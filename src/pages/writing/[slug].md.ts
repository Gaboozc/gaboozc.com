import type { APIRoute } from 'astro';
import { getWriting } from '../../lib/content';

export async function getStaticPaths() {
  const writing = await getWriting();
  return writing.map((entry) => ({
    params: { slug: entry.id },
    props: { entry },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const entry = props.entry;
  const frontmatter = [
    '---',
    `title: ${JSON.stringify(entry.data.title)}`,
    `tags: [${entry.data.tags.join(', ')}]`,
    `minutes: ${entry.data.minutes}`,
    `dateLabel: ${entry.data.dateLabel}`,
    `lang: ${entry.data.lang}`,
    `mem: ${entry.data.mem}`,
    `fullText: ${entry.data.fullText}`,
    '---',
    '',
  ].join('\n');

  return new Response(`${frontmatter}${entry.body ?? ''}\n`, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
};
