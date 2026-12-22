import { getCollection, type CollectionEntry } from 'astro:content';

export async function getWriting(): Promise<CollectionEntry<'writing'>[]> {
  const entries = await getCollection('writing', ({ data }) => !data.draft);
  return entries.sort((a, b) => a.data.mem - b.data.mem);
}

export async function getSystems(): Promise<CollectionEntry<'systems'>[]> {
  const entries = await getCollection('systems', ({ data }) => !data.draft);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getGuides(): Promise<CollectionEntry<'guides'>[]> {
  const entries = await getCollection('guides');
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export function guideSlug(id: string): string {
  return id.replace(/^\d{2}-/, '');
}

export function guideHref(id: string): string {
  return `/guides/${guideSlug(id)}`;
}

export function guideTopicsMeta(topics: string[]): string {
  return topics.join(' · ');
}

/** Deep-link to the dedicated guide request form. */
export function guideContactHref(idOrSlug?: string): string {
  if (!idOrSlug) return '/guides#request-guide';
  const slug = guideSlug(idOrSlug);
  return `/guides/${encodeURIComponent(slug)}#request-guide`;
}

export function absoluteUrl(path: string, site: URL | undefined): string {
  const origin = site?.origin ?? 'http://localhost:4321';
  return new URL(path, origin).toString();
}

export function yearFromDate(date: Date): string {
  return String(date.getUTCFullYear());
}
