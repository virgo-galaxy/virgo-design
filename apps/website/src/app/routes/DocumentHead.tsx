import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { type AppLocale, isAppLocale } from '@/i18n/locale';
import { useAppLocale } from '@/i18n/use-app-locale';
import {
  documentationOrigin as origin,
  markdownPath,
  type PageMetadata,
  routeUrl,
  structuredData,
} from '@/shared/routes/documentation';

type Routes = Record<string, PageMetadata>;
const manifests = new Map<AppLocale, Promise<Routes>>();

function routes(locale: AppLocale): Promise<Routes> {
  const cached = manifests.get(locale);
  if (cached) return cached;
  const request = fetch('/docs/routes/' + locale + '.json')
    .then((response) => {
      if (!response.ok) throw new Error('Documentation metadata unavailable');
      return response.json() as Promise<Routes>;
    })
    .catch((): Routes => {
      manifests.delete(locale);
      return {};
    });
  manifests.set(locale, request);
  return request;
}

// Direct visits already have the complete head. Load just the small route index on SPA navigation.
export function DocumentHead() {
  const { pathname } = useLocation();
  const locale = useAppLocale();
  useEffect(() => {
    const canonical = document.querySelector<HTMLLinkElement>('link[rel=canonical]');
    if (!canonical || pathname.startsWith('/examples/')) return;
    const url = origin + routeUrl(pathname, locale);
    if (canonical.href === url) return;
    let active = true;
    void routes(locale).then((entries) => {
      const entry = entries[pathname];
      if (!active || !entry) return;
      const { title, description } = entry;
      document.title = title;
      canonical.href = url;
      for (const [selector, value] of [
        ['name="description"', description],
        ['property="og:title"', title],
        ['property="og:description"', description],
        ['property="og:url"', url],
        ['property="og:type"', pathname === '/' ? 'website' : 'article'],
      ] as const)
        document.querySelector(`meta[${selector}]`)?.setAttribute('content', value);
      for (const link of document.querySelectorAll<HTMLLinkElement>('link[hreflang]')) {
        link.href =
          origin + routeUrl(pathname, isAppLocale(link.hreflang) ? link.hreflang : 'en-US');
      }
      const markdown = document.querySelector<HTMLLinkElement>('link[type="text/markdown"]');
      if (markdown) markdown.href = origin + markdownPath(pathname, locale);
      const schema = document.querySelector('script[type="application/ld+json"]');
      if (schema) schema.textContent = JSON.stringify(structuredData(pathname, locale, entry));
    });
    return () => {
      active = false;
    };
  }, [pathname, locale]);
  return null;
}
