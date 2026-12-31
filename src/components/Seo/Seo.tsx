import { useEffect } from 'react';
import { SITE_URL } from '../../config/site';
import { useI18n } from '../../i18n/I18nProvider';

interface SeoProps {
  title: string;
  description: string;
  /** Route path, for example "/about". Used for the canonical URL. */
  path: string;
  image?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

/**
 * Keeps document metadata in sync with the active route and language.
 * index.html carries solid defaults for crawlers that do not run JavaScript.
 */
export function Seo({ title, description, path, image, type = 'website', noIndex = false }: SeoProps) {
  const { ogLocale, locale } = useI18n();

  useEffect(() => {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const url = `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;
    const imageUrl = `${SITE_URL}${image ?? '/og-cover.png'}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, follow' : 'index, follow');
    upsertCanonical(url);

    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', 'KUKSI STUDIO');
    upsertMeta('property', 'og:locale', ogLocale);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', imageUrl);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:image:alt', 'KUKSI STUDIO — Turning Ideas Into Digital Reality.');

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', imageUrl);
    upsertMeta('name', 'twitter:image:alt', 'KUKSI STUDIO — Turning Ideas Into Digital Reality.');
    upsertMeta('name', 'content-language', locale);
  }, [title, description, path, image, type, noIndex, ogLocale, locale]);

  return null;
}
