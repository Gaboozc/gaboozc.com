import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lang = z.enum(['en', 'es']).default('en');

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    tags: z.array(z.string()),
    minutes: z.number().int().positive(),
    dateLabel: z.string(),
    dateLabelLong: z.string(),
    pubDate: z.coerce.date(),
    lang,
    mem: z.number().int().positive(),
    draft: z.boolean().default(false),
    fullText: z.boolean().default(false),
  }),
});

const systems = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/systems' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tele: z.string(),
    order: z.number().int().positive(),
    lang,
    href: z.url().optional(),
    draft: z.boolean().default(false),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    order: z.number().int().min(1).max(11),
    number: z.string(),
    title: z.string(),
    hook: z.string(),
    summary: z.string(),
    audience: z.string(),
    track: z.enum(['business', 'technical']),
    level: z.string(),
    topics: z.array(z.string()),
    editions: z.array(z.string()).default(['en', 'es']),
  }),
});

export const collections = { writing, systems, guides };
