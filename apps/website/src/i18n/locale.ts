import { internationalSans, sansLocaleMapping } from '@virgo-design/tokens';

export const localeOptions = [
  { value: 'en-US', label: 'English' },
  { value: 'zh-CN', label: '简体中文' },
  { value: 'zh-TW', label: '繁體中文' },
  { value: 'ja-JP', label: '日本語' },
  { value: 'ko-KR', label: '한국어' },
] as const;

export type AppLocale = (typeof localeOptions)[number]['value'];
export type LocalePreference = 'auto' | AppLocale;

export function isAppLocale(value: unknown): value is AppLocale {
  return localeOptions.some((option) => option.value === value);
}

export function resolveAppLocale(
  preference: LocalePreference,
  languages: readonly string[],
): AppLocale {
  if (preference !== 'auto') return preference;

  for (const language of languages) {
    const [code, ...tags] = language.toLowerCase().split(/[-_]/);
    if (code === 'zh') {
      if (tags.includes('hans')) return 'zh-CN';
      return tags.some((tag) => ['hant', 'tw', 'hk', 'mo'].includes(tag)) ? 'zh-TW' : 'zh-CN';
    }
    if (code === 'ja') return 'ja-JP';
    if (code === 'ko') return 'ko-KR';
    if (code === 'en') return 'en-US';
  }

  return 'en-US';
}

export function normalizeAppLocale(language: string | null | undefined): AppLocale {
  return resolveAppLocale('auto', language ? [language] : []);
}

export function getLocaleFontFamily(locale: AppLocale) {
  return internationalSans[sansLocaleMapping[locale]].family;
}

export function pathLocale(pathname: string) {
  const segment = pathname.split('/')[1];
  return segment && isAppLocale(segment) && segment !== 'en-US' ? segment : undefined;
}
