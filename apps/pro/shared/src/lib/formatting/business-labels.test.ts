import { describe, expect, it } from 'vitest';

import { businessLabel, businessSearchText, formatWorkLocation } from './business-labels';

describe('work location labels', () => {
  it.each([
    ['China', 'Shanghai', 'ja-JP', '中国 · 上海'],
    ['China', 'Shanghai', 'ko-KR', '중국 · 상하이'],
    ['China', 'Shanghai', 'zh-TW', '中國 · 上海'],
    ['China', 'Shanghai', 'zh-CN', '中国 · 上海'],
    ['China', 'Shanghai', 'en-US', 'Shanghai, China'],
    ['United Kingdom', 'London', 'zh-CN', '英国 · 伦敦'],
    ['United Kingdom', 'London', 'en-US', 'London, United Kingdom'],
    ['Singapore', 'Singapore', 'zh-CN', '新加坡'],
    ['Singapore', 'Singapore', 'en-US', 'Singapore'],
  ])('formats %s / %s in %s as %s', (region, city, language, expected) => {
    expect(formatWorkLocation({ region, city }, language)).toBe(expected);
  });
});

it('matches translated demo titles and preserves user content', () => {
  const names = businessSearchText('Online Store: Search');
  expect(names).toContain('オンラインストア：検索');
  expect(names).toContain('온라인 스토어: 검색');
  expect(names).toContain('搜尋');
  expect(businessLabel('constructor', 'ko-KR')).toBe('constructor');
  expect(businessLabel('Custom project: Search', 'ja-JP')).toBe('Custom project: Search');
});
