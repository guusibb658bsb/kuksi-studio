import type { ProjectSlug } from '../types/content';

export interface ProjectMeta {
  slug: ProjectSlug;
  number: string;
  route: string;
  /** Short label shown on the typographic cover placeholder. */
  coverLabel: string;
  /** Accent colour used only for the placeholder cover. */
  accent: string;
  /** Category used for the pill on cards. Not translated through data. */
  categoryKey: 'education' | 'hospitality' | 'leisure';
}

export const projects: ProjectMeta[] = [
  {
    slug: 'gymnasium-10',
    number: '01',
    route: '/portfolio/gymnasium-10',
    coverLabel: 'Гимназия №10',
    accent: '#D9B46B',
    categoryKey: 'education',
  },
  {
    slug: 'shafran',
    number: '02',
    route: '/portfolio/shafran',
    coverLabel: 'SHAFRAN',
    accent: '#C98F6B',
    categoryKey: 'hospitality',
  },
  {
    slug: 'irbis',
    number: '03',
    route: '/portfolio/irbis',
    coverLabel: 'IRBIS',
    accent: '#6FC3E8',
    categoryKey: 'leisure',
  },
];

export function getProject(slug: string | undefined): ProjectMeta | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: ProjectSlug): ProjectMeta {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
