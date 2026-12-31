import { enUS, LocaleProvider, zhCN } from '@virgo-design/ui/locale';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

export function ComponentLocaleProvider({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation();
  return (
    <LocaleProvider locale={i18n.resolvedLanguage === 'zh-CN' ? zhCN : enUS}>
      {children}
    </LocaleProvider>
  );
}
