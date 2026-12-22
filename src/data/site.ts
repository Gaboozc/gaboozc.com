export const site = {
  name: 'Gabriel Zavarse',
  title: 'Gabriel Zavarse',
  description:
    'Gabriel Zavarse — AI & Full-Stack Engineer, AI Engineering professor and mentor at 4Geeks Academy. Based in Mexico, working remotely with teams in the US and Latin America.',
  headline:
    'AI & Full-Stack Engineer building production APIs, RAG search, and governed multi-agent workflows.',
  subline:
    'Used to wire telecommunications for theme parks, hotels, and hospitals; now I wire agents—and still hate messy cables.',
  about: {
    p1: "I'm Gabriel Zavarse, an AI & Full-Stack Engineer based in Mexico. I work remotely with teams in the US and Latin America.",
    p2: "I moved into software after three years in telecommunications as Lead Technician & Project Manager Assistant at Wiring Technologies Inc, delivering network and cabling infrastructure across theme parks, hotels, and hospitals — including Universal Orlando's Epic Universe, Orlando Health, and Marriott renovations. I founded AlphaDev Studios in 2025 during that transition from telecommunications to software development and AI engineering, collaborating with people across fields like marketing, which naturally evolved into digital engineering. Today I build production APIs, RAG-powered search and governed agentic workflows with Python, TypeScript and PostgreSQL, and I teach and mentor AI Engineering students at 4Geeks Academy across US cohorts.",
  },
  aboutSubtitle: 'AI & Full-Stack Engineer · Mexico',
  faqsSubtitle: 'Answers to the questions visitors, recruiters, and clients ask most.',
  blogSubtitle: 'Notes on multi-agent workflows, teaching AI engineering, and the road from infrastructure to software.',
  guidesSubtitle:
    'Practical AI guides for business owners, teams, developers and agencies — available in English and Spanish. Read any summary, then ask for the full guide.',
  guidesIndexIntro:
    'Practical AI, Step by Step is a bilingual series of hands-on guides for business owners, freelancers, students, agencies and developers who want to use AI safely and with measurable results. Eleven guides are available today, every one in English and Spanish.',
  projectsSubtitle: 'Products, workflows, and work I build and teach.',
  contactSubtitle: 'Use the form below for roles, consulting, collaborations, or full guide requests.',
  contactIntro:
    'Fill out the contact form to reach me about engineering roles, AlphaDev Studios projects, teaching collaborations, or to request any of the AlphaDev Practical AI Guides (EN & ES editions). Direct email addresses are not published on this site.',
} as const;

export const links = {
  github: {
    label: 'github',
    href: 'https://github.com/Gaboozc',
  },
  linkedin: {
    label: 'linkedin',
    href: 'https://www.linkedin.com/in/gabriel-zavarse',
  },
  studio: {
    label: 'alphadev',
    href: 'https://alphadev.studio',
  },
} as const;

export const facts = [
  {
    label: 'based',
    value: 'Mexico · remote with teams in the US and Latin America',
  },
  {
    label: 'role',
    value: 'AI & Full-Stack Engineer',
  },
  {
    label: 'before software',
    value:
      "Telecommunications — Lead Technician & Project Manager Assistant, Wiring Technologies Inc (2022–2025); theme parks, hotels, and hospitals (Universal Orlando's Epic Universe, Orlando Health, Marriott renovations)",
  },
  {
    label: 'since 2025',
    value:
      'Founded AlphaDev Studios during the transition from telecommunications to software and AI engineering; digital engineering for US & LATAM',
  },
  {
    label: 'teaching',
    value:
      'Teaching Assistant at 4Geeks Academy since May 2025; AI Engineering professor & mentor for US cohorts (students across the United States)',
  },
  {
    label: 'current',
    value:
      'AI & Backend Systems Engineer, Miami Dade College — Digital Platform (since Oct 2026)',
  },
  {
    label: 'hackathon',
    value: 'GhostOperator — 2nd place, Frontier Labs Hackathon (Oct 2026)',
  },
  {
    label: 'how I build',
    value:
      'Multi-agent workflow with separate architect, builder, cleaner and independent QA phases; human approval before publishing',
  },
  {
    label: 'stack',
    value:
      'Python, TypeScript, React, FastAPI, Flask, Node.js, PostgreSQL, Supabase (RLS), RAG, MCP, LangGraph',
  },
  {
    label: 'languages',
    value: 'Spanish (native) · English (C1, fluent)',
  },
] as const;

export const ICONS = {
  about: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  faqs: 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01M22 12A10 10 0 1 1 12 2a10 10 0 0 1 10 10z',
  blog: 'M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z',
  guides: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z',
  projects: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  contact: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6',
} as const;

/**
 * Bilingual left-column date labels for featured project rows.
 * Sorted on the page via systems `order` (newest → oldest).
 */
export const projectDateLabels: Record<string, { en: string; es: string }> = {
  wirescope: { en: 'Dec 2026', es: 'Dic 2026' },
  'digimon-alysion-meta': { en: 'Dec 2026', es: 'Dic 2026' },
  'swarm-clean-code': { en: 'Dec 2026', es: 'Dic 2026' },
  'la-bocina': { en: 'Nov 2026', es: 'Nov 2026' },
  ghostoperator: { en: 'Oct 2026', es: 'Oct 2026' },
  'leads-inbox': { en: 'Oct 2026', es: 'Oct 2026' },
  myresume: { en: 'Mar 2026', es: 'Mar 2026' },
  athenea: { en: 'Feb 2026', es: 'Feb 2026' },
  myscriptum: { en: 'Jan 2026', es: 'Ene 2026' },
  'whatsapp-reservation': { en: '2025–2026', es: '2025–2026' },
  'alphadev-studios': { en: '2025–2026', es: '2025–2026' },
  'prisma-moneytracker': { en: 'Aug 2025', es: 'Ago 2025' },
  '4geeks-ai-engineering-teaching': { en: 'May 2025', es: 'May 2025' },
};

export function writingMeta(tags: string[], minutes: number, dateLabel: string): string {
  return `${tags.join(', ')} · ${minutes} min · ${dateLabel}`;
}

export function blogHref(id: string): string {
  return `/blog/${id}`;
}

export function projectsHref(id: string): string {
  return `/projects/${id}`;
}
