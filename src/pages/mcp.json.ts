import type { APIRoute } from 'astro';
import { getGuides, getSystems, getWriting, absoluteUrl, guideSlug } from '../lib/content';
import { facts, site } from '../data/site';

export const GET: APIRoute = async ({ site: astroSite }) => {
  const writing = await getWriting();
  const guides = await getGuides();
  const systems = await getSystems();
  const origin = astroSite ?? new URL('http://localhost:4321');

  const body = {
    name: site.name,
    description: site.headline,
    readOnly: true,
    liveMcpServer: false,
    writeCapabilities: false,
    identity: {
      role: 'AI & Full-Stack Engineer',
      base: 'Mexico',
      work: 'Remote US & LATAM',
      studio: 'AlphaDev Studios (founded 2025)',
      studioOrigin:
        'Founded in 2025 during the transition from telecommunications to software development and AI engineering, collaborating with people across fields like marketing, which naturally evolved into digital engineering.',
      teaching:
        '4Geeks Academy — Teaching Assistant since May 2025; AI Engineering professor & mentor for US cohorts (students across the United States)',
      beforeSoftware:
        "Telecommunications — Lead Technician & Project Manager Assistant, Wiring Technologies Inc (2022–2025); theme parks, hotels, and hospitals (Universal Orlando's Epic Universe, Orlando Health, Marriott renovations)",
      current: 'AI & Backend Systems Engineer, Miami Dade College — Digital Platform',
      languages: ['Spanish (native)', 'English (C1, fluent)'],
    },
    endpoints: {
      home: absoluteUrl('/', origin),
      about: absoluteUrl('/about', origin),
      faqs: absoluteUrl('/faqs', origin),
      blog: absoluteUrl('/blog', origin),
      guides: absoluteUrl('/guides', origin),
      projects: absoluteUrl('/projects', origin),
      contact: absoluteUrl('/contact', origin),
      docs: absoluteUrl('/docs', origin),
      llms: absoluteUrl('/llms.txt', origin),
      rss: absoluteUrl('/rss.xml', origin),
      mcp: absoluteUrl('/mcp', origin),
      mcpJson: absoluteUrl('/mcp.json', origin),
      sitemap: absoluteUrl('/sitemap.xml', origin),
    },
    quickFacts: facts.map((fact) => ({
      label: fact.label,
      value: fact.value,
    })),
    contact: {
      method: 'form',
      url: absoluteUrl('/contact', origin),
      note: 'Direct email addresses are not published. Use the contact form for roles, consulting, or full guide requests.',
    },
    writing: writing.map((entry) => ({
      id: entry.id,
      title: entry.data.title,
      tags: entry.data.tags,
      minutes: entry.data.minutes,
      dateLabel: entry.data.dateLabel,
      lang: entry.data.lang,
      url: absoluteUrl(`/blog/${entry.id}`, origin),
      markdown: absoluteUrl(`/blog/${entry.id}.md`, origin),
    })),
    guides: guides.map((entry) => ({
      id: entry.id,
      slug: guideSlug(entry.id),
      order: entry.data.order,
      title: entry.data.title,
      hook: entry.data.hook,
      track: entry.data.track,
      topics: entry.data.topics,
      editions: entry.data.editions,
      url: absoluteUrl(`/guides/${guideSlug(entry.id)}`, origin),
      requestVia: absoluteUrl(`/contact?topic=guide&guide=${guideSlug(entry.id)}`, origin),
    })),
    systems: systems.map((entry) => ({
      id: entry.id,
      title: entry.data.title,
      summary: entry.data.summary,
      order: entry.data.order,
      url: absoluteUrl(`/projects/${entry.id}`, origin),
      href: entry.data.href ?? null,
    })),
  };

  return new Response(JSON.stringify(body, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
