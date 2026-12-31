import { LocaleProvider as UILocaleProvider } from '@virgo-design/ui';
import { enUS, jaJP, koKR, zhCN, zhTW } from '@virgo-design/ui/locale';
import type { ReactNode } from 'react';

import { useAppLocale } from '../use-app-locale';

const packs = { 'en-US': enUS, 'zh-CN': zhCN, 'zh-TW': zhTW, 'ja-JP': jaJP, 'ko-KR': koKR };

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useAppLocale();
  return <UILocaleProvider locale={packs[locale]}>{children}</UILocaleProvider>;
}
