export const site = {
  name: 'Gabriel Zavarse',
  title: 'Gabriel Zavarse',
  description:
    'Shipping production AI systems and multi-agent workflows that survive contact with reality.',
  location: 'Mexico · Remote US & LATAM',
  kickerLeft: 'SUBJECT // GABRIEL ZAVARSE',
  kickerRight: 'MEXICO · REMOTE US & LATAM',
  headline:
    'Shipping production AI systems and multi-agent workflows that survive contact with reality.',
  subline:
    'Used to wire fiber for theme parks and hospitals; now I wire agents—and still hate messy cables.',
  about: {
    p1: 'I’m Gabriel Zavarse, founder of AlphaDev Studios, an AI and full-stack engineer based in Mexico, working remotely with teams in the US and Latin America.',
    p2: 'I teach and mentor AI engineering students at 4Geeks, contribute to the MDC / Caxton work, and build multi-agent workflows where humans approve what matters.',
    base: 'Mexico',
    studio: 'AlphaDev Studios',
    teaching: '4Geeks Academy',
    lang: 'EN',
  },
  writingDesc:
    'Quotidian notes on multi-agent systems, engineering discipline, and teaching AI',
  systemsDesc: 'Products, frameworks, and operational systems I build and ship',
  teachingDesc: 'Classrooms, mentoring, and field engineering before software',
  aboutDesc: 'Who is behind the work',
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
  x: {
    label: 'x',
    href: null as string | null,
  },
  studio: 'https://www.alphadev.studio',
} as const;

export const teaching = [
  {
    order: 1,
    title: '4Geeks Academy — AI Engineering Professor & TA',
    meta: 'teaching · since May 2025 · miami-ft-ai-engineering-2',
    tele: 'LOG // 01 · 4GEEKS ACADEMY',
  },
  {
    order: 2,
    title: 'Frontier Labs Hackathon',
    metaHtml: 'hackathon · <span class="gold">2nd place</span> · Challenge #2 · 2026',
    tele: 'LOG // 02 · FRONTIER LABS',
  },
  {
    order: 3,
    title: 'Before software — Wiring Technologies Inc',
    meta: 'telecom & field ops · 2022–2025 · Universal Epic Universe · Orlando Health · Marriott',
    tele: 'LOG // 03 · WIRING TECHNOLOGIES',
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
