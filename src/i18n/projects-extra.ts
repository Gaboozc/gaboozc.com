export type ExtraProject = {
  title: string;
  en: string;
  es: string;
  /** ISO date used only for newest→oldest sorting (not shown). */
  sortKey: string;
  dateEn: string;
  dateEs: string;
  href?: string;
};

/** Completed / shipped additional builds (public GitHub only when approved). Newest first. */
export const additionalBuilds: ExtraProject[] = [
  {
    title: 'Wild Meta Rift',
    en: 'Wild Rift tier list in Next.js',
    es: 'Tier list de Wild Rift en Next.js',
    sortKey: '2026-05-12',
    dateEn: 'May 2026',
    dateEs: 'May 2026',
    href: 'https://github.com/Gaboozc/wild-meta-rift',
  },
  {
    title: "Psique 'n' Pixel Web",
    en: 'Next.js, Supabase, TipTap',
    es: 'Next.js, Supabase, TipTap',
    sortKey: '2026-05-09',
    dateEn: 'May 2026',
    dateEs: 'May 2026',
    href: 'https://github.com/Gaboozc/psiquenpixelweb',
  },
  {
    title: 'Leer con Monstruos',
    en: 'Android Capacitor + text-to-speech reading app',
    es: 'App de lectura Android con Capacitor + text-to-speech',
    sortKey: '2026-05-06',
    dateEn: 'May 2026',
    dateEs: 'May 2026',
    href: 'https://github.com/Gaboozc/leer-con-monstruos',
  },
  {
    title: 'RackPlaner',
    en: 'Single-file HTML warehouse racking planner',
    es: 'Planificador de racking de almacén en un solo HTML',
    // No verified public repo creation date available — sort last; no fabricated month.
    sortKey: '0000-01-01',
    dateEn: '—',
    dateEs: '—',
  },
];

/** Completed client / organization work. Newest first. */
export const clientWork: ExtraProject[] = [
  {
    title: 'Miami Dade College — Digital Platform',
    en: 'AI & backend systems engineering (Caxton CMS & Playground)',
    es: 'Ingeniería de sistemas AI y backend (Caxton CMS y Playground)',
    sortKey: '2026-09-02',
    dateEn: 'Sep 2026',
    dateEs: 'Sep 2026',
  },
  {
    title: 'BFS Martial Arts',
    en: 'Martial arts school site',
    es: 'Sitio para escuela de artes marciales',
    sortKey: '2026-06-04',
    dateEn: 'Jun 2026',
    dateEs: 'Jun 2026',
    href: 'https://github.com/Gaboozc/bfs-karate',
  },
  {
    title: "Zambrano's Partners",
    en: 'Business site',
    es: 'Sitio de negocio',
    sortKey: '2026-03-13',
    dateEn: 'Mar 2026',
    dateEs: 'Mar 2026',
    href: 'https://github.com/Gaboozc/zambranospartners',
  },
  {
    title: 'CFN Coacalco',
    en: 'Organization site',
    es: 'Sitio de la organización',
    sortKey: '2026-02-02',
    dateEn: 'Feb 2026',
    dateEs: 'Feb 2026',
  },
  {
    title: 'Imperial Barber',
    en: 'Barbershop web & booking',
    es: 'Web y reservas para barbería',
    sortKey: '2025-12-14',
    dateEn: 'Dec 2025',
    dateEs: 'Dic 2025',
  },
  {
    title: 'KZ Air Services',
    en: 'HVAC services web build',
    es: 'Sitio web para servicios HVAC',
    sortKey: '2025-11-25',
    dateEn: 'Nov 2025',
    dateEs: 'Nov 2025',
  },
  {
    title: 'Pan Melao',
    en: 'Bakery / food business web build',
    es: 'Sitio web para panadería / negocio de comida',
    sortKey: '2025-08-26',
    dateEn: 'Aug 2025',
    dateEs: 'Ago 2025',
    href: 'https://github.com/Gaboozc/Pan-Melao',
  },
  {
    title: 'Casa Sonora Restaurante',
    en: 'Restaurant web build',
    es: 'Sitio web para restaurante',
    sortKey: '2025-08-25',
    dateEn: 'Aug 2025',
    dateEs: 'Ago 2025',
    href: 'https://github.com/Gaboozc/CasaSonoraRestaurante',
  },
  {
    title: 'Latin Grill',
    en: 'Restaurant web build',
    es: 'Sitio web para restaurante',
    // No verified public repo creation date available — sort last; no fabricated month.
    sortKey: '0000-01-01',
    dateEn: '—',
    dateEs: '—',
  },
];

/**
 * Concepts, explorations, and client/internal initiatives in discussion
 * or early development (not presented as shipped products). Newest first.
 */
export const projectsInDiscussion: ExtraProject[] = [
  {
    title: 'Game Prod',
    en: 'React RPG engine (10 races, 15 classes)',
    es: 'Motor RPG en React (10 razas, 15 clases)',
    sortKey: '2026-12-18',
    dateEn: 'Dec 2026',
    dateEs: 'Dic 2026',
  },
  {
    title: 'AgentHub Admin Panel',
    en: 'Spec + HTML prototype',
    es: 'Spec + prototipo HTML',
    sortKey: '2026-07-16',
    dateEn: 'Jul 2026',
    dateEs: 'Jul 2026',
    href: 'https://github.com/4GeeksAcademy/gaboozc-AgentHub-Admin-Panel-Specs-and-Prompt-Driven-Prototype',
  },
  {
    title: 'Scope Admin',
    en: 'Warehouse audit & YTS simulation tool with Claude — React, TypeScript, IndexedDB, Recharts',
    es: 'Herramienta de auditoría de almacén y simulación YTS con Claude — React, TypeScript, IndexedDB, Recharts',
    sortKey: '2026-02-06',
    dateEn: 'Feb 2026',
    dateEs: 'Feb 2026',
  },
  {
    title: 'FenixGroup',
    en: 'Organization site',
    es: 'Sitio de la organización',
    sortKey: '2026-01-12',
    dateEn: 'Jan 2026',
    dateEs: 'Ene 2026',
    href: 'https://github.com/Gaboozc/FenixGroup',
  },
  {
    title: 'Hablemos de Crear',
    en: 'Creative community site',
    es: 'Sitio de comunidad creativa',
    sortKey: '2026-01-11',
    dateEn: 'Jan 2026',
    dateEs: 'Ene 2026',
    href: 'https://github.com/Gaboozc/hablemos-de-crear',
  },
];
