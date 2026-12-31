import { LocaleProvider } from '@virgo-design/ui/locale';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { normalizeAppLocale } from './model/locale';
import { packs } from './react/packs';

export function ComponentLocaleProvider({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation();
  return (
    <LocaleProvider locale={packs[normalizeAppLocale(i18n.resolvedLanguage)]}>
      {children}
    </LocaleProvider>
  );
}
