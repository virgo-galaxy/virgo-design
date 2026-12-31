import { act, render, screen } from '@testing-library/react';
import { Alert } from '@virgo-design/ui';
import i18n from 'i18next';
import { expect, it } from 'vitest';

import { ComponentLocaleProvider } from './ComponentLocaleProvider';
import { initializeLocale } from './locale';

it('updates component labels after a language change and falls back to English', async () => {
  await initializeLocale('en-US');
  render(
    <ComponentLocaleProvider>
      <Alert>
        <Alert.Close />
      </Alert>
    </ComponentLocaleProvider>,
  );
  const close = screen.getByRole('button', { name: 'Close alert' });
  await act(async () => {
    await i18n.changeLanguage('zh-CN');
  });
  expect(screen.getByRole('button', { name: '关闭提示' })).toBe(close);
  for (const [locale, label] of [
    ['zh-TW', '關閉提示'],
    ['ja-JP', 'アラートを閉じる'],
    ['ko-KR', '알림 닫기'],
  ] as const) {
    await act(async () => {
      await i18n.changeLanguage(locale);
    });
    expect(screen.getByRole('button', { name: label })).toBe(close);
  }
  await act(async () => {
    await i18n.changeLanguage('fr-FR');
  });
  expect(screen.getByRole('button', { name: 'Close alert' })).toBe(close);
});
