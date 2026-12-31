import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { setAppLocale } from '@/i18n';

import { LanguageControl } from './LanguageControl';

beforeEach(async () => {
  window.localStorage.clear();
  await setAppLocale('en-US');
});

afterEach(async () => {
  await setAppLocale('en-US');
  window.localStorage.clear();
});

describe('LanguageControl', () => {
  it('switches directly between all languages and persists the selection', async () => {
    const user = userEvent.setup();
    render(<LanguageControl />);
    const button = screen.getByRole('button', { name: 'Language' });

    for (const [name, locale] of [
      ['繁體中文', 'zh-TW'],
      ['日本語', 'ja-JP'],
      ['한국어', 'ko-KR'],
      ['简体中文', 'zh-CN'],
      ['English', 'en-US'],
    ] as const) {
      await user.click(button);
      const item = await screen.findByText(name);
      await user.click(item);
      await waitFor(() => expect(document.documentElement.lang).toBe(locale));
      expect(window.localStorage.getItem('virgo-design-locale')).toBe(locale);
    }
  });
});
