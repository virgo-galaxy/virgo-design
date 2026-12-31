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
  await act(async () => {
    await i18n.changeLanguage('fr-FR');
  });
  expect(screen.getByRole('button', { name: 'Close alert' })).toBe(close);
});
