import type { WorkLocationDto } from '@/api/users/types';

import { localeOptions, normalizeAppLocale } from '../locale/languages';
import { labels as jaJP } from './labels/ja-JP';
import { labels as koKR } from './labels/ko-KR';
import { labels as zhCN } from './labels/zh-CN';
import { labels as zhTW } from './labels/zh-TW';

const dictionaries = { 'zh-CN': zhCN, 'zh-TW': zhTW, 'ja-JP': jaJP, 'ko-KR': koKR };

export function businessLabel(value: string, language: string): string {
  const locale = normalizeAppLocale(language);
  if (locale === 'en-US') return value;

  const labels = dictionaries[locale];
  const lookup = (key: string) => (Object.hasOwn(labels, key) ? labels[key] : undefined);
  const translated = lookup(value);
  if (translated) return translated;

  const suffix = ' · Virgo Studio';
  if (value.endsWith(suffix)) return businessLabel(value.slice(0, -suffix.length), locale) + suffix;

  const title = value.split(': ');
  if (title.length === 2 && title.every(lookup)) {
    return title.map(lookup).join(locale === 'ko-KR' ? ': ' : '：');
  }

  const description = value.match(
    /^(.+\.) Scope: (.+) in (.+)\. The project manager confirms delivery after submission\.$/,
  );

  if (description) {
    const [summary, module, project] = description.slice(1).map(lookup);
    if (summary && module && project) {
      switch (locale) {
        case 'zh-TW':
          return `${summary}範圍：${project}的${module}模組。提交後由專案經理確認交付。`;
        case 'ja-JP':
          return `${summary}対象は「${project}」の「${module}」モジュールです。提出後、プロジェクトマネージャーが納品を確認します。`;
        case 'ko-KR':
          return `${summary} 범위는 ${project} 프로젝트의 ${module} 모듈입니다. 제출 후 프로젝트 관리자가 납품을 확인합니다.`;
        case 'zh-CN':
          return `${summary}范围：${project}的${module}模块。提交后由项目经理确认交付。`;
      }
    }
  }

  const milestone = value.match(/^Agree on the six modules and acceptance criteria for (.+)\.$/);
  const project = milestone && lookup(milestone[1]!);
  if (project) {
    switch (locale) {
      case 'zh-TW':
        return `確認${project}的六個模組與驗收標準。`;
      case 'ja-JP':
        return `「${project}」の 6 つのモジュールと受け入れ基準を確認します。`;
      case 'ko-KR':
        return `${project} 프로젝트의 모듈 6개와 인수 기준을 확인합니다.`;
      case 'zh-CN':
        return `确认${project}的六个模块与验收标准。`;
    }
  }

  return value;
}

export function businessSearchText(value: string): string {
  return localeOptions.map(({ value: locale }) => businessLabel(value, locale)).join(' ');
}

export function formatWorkLocation({ region, city }: WorkLocationDto, language: string): string {
  const regionLabel = businessLabel(region, language);
  const cityLabel = businessLabel(city, language);

  if (region === city) return cityLabel;

  return normalizeAppLocale(language) !== 'en-US'
    ? `${regionLabel} · ${cityLabel}`
    : `${cityLabel}, ${regionLabel}`;
}
