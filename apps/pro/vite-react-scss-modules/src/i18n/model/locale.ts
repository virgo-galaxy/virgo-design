import { internationalSans, sansLocaleMapping } from '@virgo-design/tokens';

import type { AppLocale } from '@/lib/locale/languages';

export * from '@/lib/locale/languages';

export function getLocaleFontFamily(locale: AppLocale) {
  return internationalSans[sansLocaleMapping[locale]].family;
}
