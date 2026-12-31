import { createInstance, type Resource } from 'i18next';
import { initReactI18next } from 'react-i18next';

import { localStorageAccess } from '@/lib/storage';

import { localeBackend } from '../locales/backend';
import {
  type AppLocale,
  getLocaleFontFamily,
  isAppLocale,
  type LocalePreference,
  normalizeAppLocale,
  resolveAppLocale,
} from '../model/locale';

export const localeStorageKey = 'virgo-pro:locale';

const defaultLocale = normalizeAppLocale(
  typeof document === 'undefined' ? undefined : document.documentElement.lang,
);

function getInitialPreference(): LocalePreference {
  const saved = localStorageAccess.get(localeStorageKey).value;

  return saved === 'auto' || isAppLocale(saved) ? saved : defaultLocale;
}

function detectedLocale(preference: LocalePreference): AppLocale {
  return resolveAppLocale(
    preference,
    typeof navigator === 'undefined' ? [] : [...navigator.languages, navigator.language],
  );
}

let localePreference = getInitialPreference();
const preferenceListeners = new Set<() => void>();

export const getLocalePreference = () => localePreference;

export function subscribeLocalePreference(listener: () => void) {
  preferenceListeners.add(listener);

  return () => {
    preferenceListeners.delete(listener);
  };
}

function applyDocumentLocale(locale: AppLocale) {
  if (typeof document === 'undefined') return;

  document.documentElement.lang = locale;
  document.documentElement.style.setProperty('--app-font-family', getLocaleFontFamily(locale));
}

export const i18nInstance = createInstance();
const initialLocale = detectedLocale(localePreference);

applyDocumentLocale(initialLocale);

export function initializeI18n(resources: Resource) {
  startLocaleSync();
  return i18nInstance
    .use(localeBackend)
    .use(initReactI18next)
    .init({
      partialBundledLanguages: true,
      load: 'currentOnly',
      initAsync: false,
      resources,
      lng: initialLocale,
      fallbackLng: 'en-US',
      returnNull: false,
      interpolation: { escapeValue: false },
    });
}

i18nInstance.on('languageChanged', (language) => {
  applyDocumentLocale(normalizeAppLocale(language));
});

export function setAppLocale(locale: AppLocale) {
  return setAppLocalePreference(locale);
}

export function setAppLocalePreference(preference: LocalePreference) {
  localePreference = preference;
  localStorageAccess.set(localeStorageKey, preference);

  for (const listener of preferenceListeners) listener();

  return i18nInstance.changeLanguage(detectedLocale(preference));
}

export function resetAppLocale() {
  localePreference = defaultLocale;
  for (const listener of preferenceListeners) listener();

  return i18nInstance.changeLanguage(defaultLocale);
}

function onBrowserLanguageChange() {
  if (localePreference === 'auto') void i18nInstance.changeLanguage(detectedLocale('auto'));
}

let syncing = false;

export function startLocaleSync() {
  if (typeof window === 'undefined') return () => {};
  if (!syncing) window.addEventListener('languagechange', onBrowserLanguageChange);
  syncing = true;
  return () => {
    window.removeEventListener('languagechange', onBrowserLanguageChange);
    syncing = false;
  };
}
