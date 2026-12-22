export const site = {
  name: 'Gabriel Zavarse',
  title: 'Gabriel Zavarse',
  description:
    'Gabriel Zavarse — AI & Full-Stack Engineer, founder of AlphaDev Studios, AI Engineering professor and mentor at 4Geeks Academy. Based in Mexico, working remotely with teams in the US and Latin America.',
  location: 'Mexico · Remote US & LATAM',
  kickerLeft: 'SUBJECT // GABRIEL ZAVARSE',
  kickerRight: 'MEXICO · REMOTE US & LATAM',
  headline:
    'AI & Full-Stack Engineer building production APIs, RAG search, and governed multi-agent workflows.',
  subline:
    'Used to wire fiber for theme parks and hospitals; now I wire agents—and still hate messy cables.',
  about: {
    p1: "I'm Gabriel Zavarse, an AI & Full-Stack Engineer and founder of AlphaDev Studios. I'm based in Mexico and work remotely with teams in the US and Latin America.",
    p2: 'I moved into software in 2024 after three years leading network and cabling infrastructure crews for projects such as Universal Orlando\'s Epic Universe, Orlando Health and Marriott hotel renovations. Today I build production APIs, RAG-powered search and governed agentic workflows with Python, TypeScript and PostgreSQL, and I teach and mentor AI Engineering students at 4Geeks Academy.',
    base: 'Mexico',
    studio: 'AlphaDev Studios',
    teaching: '4Geeks Academy',
  },
  aboutDesc: 'Who is behind the work',
  factsDesc: 'The short version',
  blogDesc:
    'Notes on multi-agent workflows, teaching AI engineering, and the road from infrastructure to software',
  guidesDesc:
    'Practical AI guides I wrote for business owners, teams, developers and agencies, in English and Spanish. Read the summary, then ask me for the full guide.',
  guidesIndexIntro:
    '"Practical AI, Step by Step": a bilingual series of hands-on guides for business owners, freelancers, students, agencies and developers who want to use AI safely and with measurable results. 11 guides are available today, every guide in English and Spanish.',
  projectsDesc: 'Products, workflows, and work I build and teach',
  contactDesc: 'The best way to reach me',
  contactIntro:
    'For roles, collaborations, or projects with AlphaDev Studios, email is the fastest way to reach me.',
  footerSigLeft: 'END OF MEMORY BLOCK',
  footerSigRight: 'GZ · 2026',
} as const;

export const links = {
  email: {
    label: 'email',
    href: 'mailto:zavarsegabriel@gmail.com',
  },
  github: {
    label: 'github',
    href: 'https://github.com/Gaboozc',
  },
  linkedin: {
    label: 'linkedin',
    href: 'https://www.linkedin.com/in/gabriel-zavarse',
  },
  studio: {
    label: 'alphadev.studio',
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
    value: 'AI & Full-Stack Engineer · Founder of AlphaDev Studios',
  },
  {
    label: 'before software',
    value:
      "Lead Technician & Project Manager Assistant, Wiring Technologies Inc (2022–2025) — Universal Orlando's Epic Universe, Orlando Health, Marriott hotel renovations",
  },
  {
    label: 'since 2024',
    value: 'Full-Stack development; founded AlphaDev Studios',
  },
  {
    label: 'teaching',
    value:
      'Teaching Assistant at 4Geeks Academy since May 2025; AI Engineering professor & mentor, Miami Full-Time cohort',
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
  {
    label: 'contact',
    value: 'zavarsegabriel@gmail.com',
    href: 'mailto:zavarsegabriel@gmail.com',
  },
] as const;

export const contactRows = [
  {
    label: 'email',
    value: 'zavarsegabriel@gmail.com',
    href: 'mailto:zavarsegabriel@gmail.com',
  },
  {
    label: 'github',
    value: 'github.com/Gaboozc',
    href: 'https://github.com/Gaboozc',
  },
  {
    label: 'linkedin',
    value: 'linkedin.com/in/gabriel-zavarse',
    href: 'https://www.linkedin.com/in/gabriel-zavarse',
  },
  {
    label: 'studio',
    value: 'alphadev.studio',
    href: 'https://alphadev.studio',
  },
] as const;

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function writingHref(id: string): string {
  return `/writing/${id}`;
}

export function systemsHref(id: string): string {
  return `/systems/${id}`;
}

export function writingMeta(tags: string[], minutes: number, dateLabel: string): string {
  return `${tags.join(', ')} · ${minutes} min · ${dateLabel}`;
}
