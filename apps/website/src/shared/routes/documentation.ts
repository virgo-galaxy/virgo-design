import type { AppLocale } from '@/i18n/locale';

export const documentationOrigin = 'https://design.virgogalaxy.com';

export function routeUrl(route: string, locale: AppLocale) {
  return locale === 'en-US' ? route : '/' + locale + (route === '/' ? '' : route);
}

export function markdownPath(route: string, locale: AppLocale = 'en-US') {
  return '/docs' + routeUrl(route === '/' ? '/getting-started' : route, locale) + '.md';
}

export type PageMetadata = { title: string; description: string };

export function structuredData(
  route: string,
  locale: AppLocale,
  { title, description }: PageMetadata,
) {
  return {
    '@context': 'https://schema.org',
    '@type': route === '/' ? 'WebSite' : 'TechArticle',
    name: route === '/' ? 'Virgo Design' : title,
    headline: title,
    description,
    url: documentationOrigin + routeUrl(route, locale),
    inLanguage: locale,
    ...(route === '/'
      ? {}
      : { isPartOf: { '@type': 'WebSite', name: 'Virgo Design', url: documentationOrigin + '/' } }),
  };
}
