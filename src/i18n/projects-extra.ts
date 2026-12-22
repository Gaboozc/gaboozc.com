export type ExtraProject = {
  title: string;
  en: string;
  es: string;
  href?: string;
};

/** Completed / shipped additional builds (public GitHub only when approved). */
export const additionalBuilds: ExtraProject[] = [
  {
    title: "Psique 'n' Pixel Web",
    en: 'Next.js, Supabase, TipTap',
    es: 'Next.js, Supabase, TipTap',
    href: 'https://github.com/Gaboozc/psiquenpixelweb',
  },
  {
    title: 'RackPlaner',
    en: 'Single-file HTML warehouse racking planner',
    es: 'Planificador de racking de almacén en un solo HTML',
  },
  {
    title: 'Leer con Monstruos',
    en: 'Android Capacitor + text-to-speech reading app',
    es: 'App de lectura Android con Capacitor + text-to-speech',
    href: 'https://github.com/Gaboozc/leer-con-monstruos',
  },
  {
    title: 'Wild Meta Rift',
    en: 'Wild Rift tier list in Next.js',
    es: 'Tier list de Wild Rift en Next.js',
    href: 'https://github.com/Gaboozc/wild-meta-rift',
  },
];

/** Completed client / organization work. */
export const clientWork: ExtraProject[] = [
  {
    title: 'Miami Dade College — Digital Platform',
    en: 'AI & backend systems engineering (Caxton CMS & Playground)',
    es: 'Ingeniería de sistemas AI y backend (Caxton CMS y Playground)',
  },
  {
    title: 'Imperial Barber',
    en: 'Barbershop web & booking',
    es: 'Web y reservas para barbería',
  },
  {
    title: 'Latin Grill',
    en: 'Restaurant web build',
    es: 'Sitio web para restaurante',
  },
  {
    title: 'KZ Air Services',
    en: 'HVAC services web build',
    es: 'Sitio web para servicios HVAC',
  },
  {
    title: 'BFS Martial Arts',
    en: 'Martial arts school site',
    es: 'Sitio para escuela de artes marciales',
    href: 'https://github.com/Gaboozc/bfs-karate',
  },
  {
    title: 'CFN Coacalco',
    en: 'Organization site',
    es: 'Sitio de la organización',
  },
  {
    title: 'Casa Sonora Restaurante',
    en: 'Restaurant web build',
    es: 'Sitio web para restaurante',
    href: 'https://github.com/Gaboozc/CasaSonoraRestaurante',
  },
  {
    title: 'Pan Melao',
    en: 'Bakery / food business web build',
    es: 'Sitio web para panadería / negocio de comida',
    href: 'https://github.com/Gaboozc/Pan-Melao',
  },
  {
    title: "Zambrano's Partners",
    en: 'Business site',
    es: 'Sitio de negocio',
    href: 'https://github.com/Gaboozc/zambranospartners',
  },
];

/**
 * Concepts, explorations, and client/internal initiatives in discussion
 * or early development (not presented as shipped products).
 */
export const projectsInDiscussion: ExtraProject[] = [
  {
    title: 'Scope Admin',
    en: 'Warehouse audit & YTS simulation tool with Claude — React, TypeScript, IndexedDB, Recharts',
    es: 'Herramienta de auditoría de almacén y simulación YTS con Claude — React, TypeScript, IndexedDB, Recharts',
  },
  {
    title: 'Game Prod',
    en: 'React RPG engine (10 races, 15 classes)',
    es: 'Motor RPG en React (10 razas, 15 clases)',
  },
  {
    title: 'AgentHub Admin Panel',
    en: 'Spec + HTML prototype',
    es: 'Spec + prototipo HTML',
    href: 'https://github.com/4GeeksAcademy/gaboozc-AgentHub-Admin-Panel-Specs-and-Prompt-Driven-Prototype',
  },
  {
    title: 'FenixGroup',
    en: 'Organization site',
    es: 'Sitio de la organización',
    href: 'https://github.com/Gaboozc/FenixGroup',
  },
  {
    title: 'Hablemos de Crear',
    en: 'Creative community site',
    es: 'Sitio de comunidad creativa',
    href: 'https://github.com/Gaboozc/hablemos-de-crear',
  },
];
