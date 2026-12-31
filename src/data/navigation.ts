export interface NavItem {
  key: 'home' | 'about' | 'portfolio' | 'services' | 'process' | 'blog' | 'contact';
  path: string;
}

export const mainNavigation: NavItem[] = [
  { key: 'home', path: '/' },
  { key: 'about', path: '/about' },
  { key: 'portfolio', path: '/portfolio' },
  { key: 'services', path: '/services' },
  { key: 'process', path: '/process' },
  { key: 'blog', path: '/blog' },
  { key: 'contact', path: '/contact' },
];

export const projectLinks = [
  { slug: 'gymnasium-10', path: '/portfolio/gymnasium-10', title: 'Гимназия №10' },
  { slug: 'shafran', path: '/portfolio/shafran', title: 'SHAFRAN' },
  { slug: 'irbis', path: '/portfolio/irbis', title: 'IRBIS' },
] as const;
