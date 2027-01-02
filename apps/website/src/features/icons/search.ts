import {
  type IconCategory,
  type IconManifestEntry,
  searchIcons,
} from '@virgo-design/icons/metadata';

import { type IconId, iconManifest } from './catalogue';
import { iconKeywords } from './search-keywords';

const categories = {
  actions: ['操作', '동작', '작동', '액션'],
  navigation: ['导航', '導覽', '導航', 'ナビゲーション', '내비게이션', '탐색'],
  layout: ['布局', '版面配置', '佈局', 'レイアウト', '레이아웃'],
  status: ['状态', '狀態', 'ステータス', '状態', '상태'],
  system: ['系统', '系統', 'システム', '시스템'],
  files: ['文件', '檔案', 'ファイル', '파일'],
  people: ['用户', '使用者', 'ユーザー', '사용자', 'users'],
  development: ['开发', '開發', '개발'],
  design: ['设计', '設計', 'デザイン', '디자인'],
  languages: [
    'languages and formats',
    '语言与格式',
    '语言',
    '编程语言',
    '文件格式',
    '語言與格式',
    '程式語言',
    '檔案格式',
    '言語と形式',
    'プログラミング言語',
    'ファイル形式',
    '언어 및 형식',
    '프로그래밍 언어',
    '파일 형식',
  ],
  brands: ['品牌', 'ブランド', '브랜드'],
} satisfies Record<IconCategory, readonly string[]>;

const variants = {
  color: ['彩色', '多色', '渐变', '漸層', 'カラー', '色', '컬러', '색상', '색깔'],
  filled: ['实心', '實心', '填充', '填滿', '塗りつぶし', '塗り', '채우기', '채움'],
  outline: [
    '轮廓',
    '线框',
    '常规',
    '輪廓',
    '線框',
    '輪郭',
    'アウトライン',
    '線画',
    '윤곽선',
    '외곽선',
    '테두리',
    '아웃라인',
  ],
} satisfies Record<IconManifestEntry['variant'], readonly string[]>;

// Keep shared search URLs valid when readers switch languages.
const websiteKeywords = Object.fromEntries(
  iconManifest.map((icon) => [
    icon.id,
    [
      ...Object.values(iconKeywords).flatMap((keywords) => keywords[icon.family]),
      ...categories[icon.category],
      ...variants[icon.variant],
    ],
  ]),
);

export function searchWebsiteIcons(query: string, category?: IconCategory, animated?: boolean) {
  return searchIcons(iconManifest, query, {
    ...(category ? { category } : {}),
    keywords: websiteKeywords,
  }).filter((icon) => animated === undefined || icon.animated === animated);
}

export function sortCatalogueIcons<T extends IconManifestEntry>(records: readonly T[]): T[] {
  return [...records].sort(
    (a, b) =>
      a.family.localeCompare(b.family, 'en', { sensitivity: 'base', numeric: true }) ||
      ['outline', 'filled', 'color'].indexOf(a.variant) -
        ['outline', 'filled', 'color'].indexOf(b.variant),
  );
}

export function iconAnimationIdeaKey(id: IconId) {
  const family = id.replace(/-filled$/, '');
  if (family.startsWith('arrow-')) return 'icons.animationIdeas.arrow';
  if (family.startsWith('chevron-')) return 'icons.animationIdeas.chevron';
  if (family.startsWith('chevrons-')) return 'icons.animationIdeas.chevrons';
  if (family === 'monitor-plug') return 'icons.animationIdeas.devicePlug';
  if (
    family === 'code' ||
    family === 'trash' ||
    family === 'copy' ||
    family === 'upload' ||
    family === 'download' ||
    family === 'settings' ||
    family === 'bell' ||
    family === 'external-link' ||
    family === 'bot' ||
    family === 'check' ||
    family === 'close' ||
    family === 'cybertruck' ||
    family === 'eye' ||
    family === 'gauge' ||
    family === 'globe' ||
    family === 'layers' ||
    family === 'lock' ||
    family === 'moon' ||
    family === 'pin' ||
    family === 'search' ||
    family === 'shapes' ||
    family === 'sun'
  )
    return `icons.animationIdeas.${family}` as const;
  return 'icons.animationIdeas.arrow';
}
