import { LocaleProvider as UILocaleProvider } from '@virgo-design/ui';
import type { ReactNode } from 'react';

import { useAppLocale } from '../hooks/use-app-locale';
import { packs } from './packs';

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useAppLocale();

  return <UILocaleProvider locale={packs[locale]}>{children}</UILocaleProvider>;
}
