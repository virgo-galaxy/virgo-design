import i18nInstance from 'i18next';
import { initReactI18next } from 'react-i18next';

import { routeUrl } from '@/shared/routes/documentation';

import {
  type AppLocale,
  getLocaleFontFamily,
  isAppLocale,
  normalizeAppLocale,
  pathLocale,
} from './locale';
import { localeBackend } from './locales/backend';
import { enUS, zhCN } from './registry';

const STORAGE_KEY = 'virgo-design-locale';
const defaultLocale = normalizeAppLocale(
  typeof document === 'undefined' ? undefined : document.documentElement.lang,
);

function getInitialLocale(): AppLocale {
  if (typeof window === 'undefined') {
    return defaultLocale;
  }

  const explicit = pathLocale(window.location.pathname);
  if (explicit) return explicit;
  // Standalone previews share a single static route across languages.
  if (window.location.pathname.startsWith('/examples/')) {
    const locale = new URLSearchParams(window.location.search).get('locale');
    if (isAppLocale(locale)) return locale;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);

    return isAppLocale(saved) ? saved : defaultLocale;
  } catch {
    return defaultLocale;
  }
}

function applyDocumentLocale(locale: AppLocale) {
  if (typeof document === 'undefined') {
    return;
  }

  document.documentElement.lang = locale;
  document.documentElement.style.setProperty('--app-font-family', getLocaleFontFamily(locale));
}

const initialLocale = getInitialLocale();

applyDocumentLocale(initialLocale);

export const localeReady = i18nInstance
  .use(localeBackend)
  .use(initReactI18next)
  .init({
    partialBundledLanguages: true,
    load: 'currentOnly',
    initAsync: false,
    resources: {
      'en-US': {
        translation: enUS,
      },
      'zh-CN': {
        translation: zhCN,
      },
    },
    lng: initialLocale,
    fallbackLng: 'en-US',
    returnNull: false,
    interpolation: {
      escapeValue: false,
    },
  });

i18nInstance.on('languageChanged', (language) => {
  applyDocumentLocale(normalizeAppLocale(language));
});

export function setAppLocale(locale: AppLocale) {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Language switching remains available when browser storage is denied.
    }
    const { pathname } = window.location;
    const explicit = pathLocale(pathname);
    if (explicit && explicit !== locale) {
      const target = new URL(window.location.href);
      target.pathname = routeUrl(pathname.slice(explicit.length + 1) || '/', locale);
      window.location.replace(target.href);
      // The new document loads its own resources. Starting a second language load here
      // races the navigation and can briefly switch the departing page to fallback English.
      return;
    }
  }
  return i18nInstance.changeLanguage(locale);
}

export { i18nInstance };
