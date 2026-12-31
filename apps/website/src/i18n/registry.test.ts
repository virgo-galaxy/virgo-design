import { describe, expect, it } from 'vitest';

import { messages as jaJP } from './locales/ja-JP';
import { messages as koKR } from './locales/ko-KR';
import { messages as zhTW } from './locales/zh-TW';
import { enUS, zhCN } from './registry';

function messageShape(value: object, prefix = ''): Record<string, string[]> {
  return Object.fromEntries(
    Object.entries(value).flatMap(([key, entry]): [string, string[]][] => {
      const path = prefix ? `${prefix}.${key}` : key;
      if (typeof entry === 'string') {
        return [[path, entry.match(/\{\{[^}]+\}\}/g)?.sort() ?? []]];
      }
      return Object.entries(messageShape(entry, path));
    }),
  );
}

describe('locale registry', () => {
  it.each(Object.entries({ zhCN, zhTW, jaJP, koKR }))(
    'keeps %s keys and placeholders aligned',
    (_, messages) => {
      expect(messageShape(messages)).toEqual(messageShape(enUS));
      expect(enUS).toHaveProperty('app');
      expect(enUS).toHaveProperty('foundations');
      expect(enUS).toHaveProperty('tokens');
      expect(enUS).toHaveProperty('docs');
    },
  );
});
