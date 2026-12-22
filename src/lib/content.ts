import { getCollection, type CollectionEntry } from 'astro:content';

export async function getWriting(): Promise<CollectionEntry<'writing'>[]> {
  const entries = await getCollection('writing', ({ data }) => !data.draft);
  return entries.sort((a, b) => a.data.mem - b.data.mem);
}

export async function getSystems(): Promise<CollectionEntry<'systems'>[]> {
  const entries = await getCollection('systems', ({ data }) => !data.draft);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export function absoluteUrl(path: string, site: URL | undefined): string {
  const origin = site?.origin ?? 'http://localhost:4321';
  return new URL(path, origin).toString();
}
