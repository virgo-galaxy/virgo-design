import '@/i18n';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';

import { setAppLocale } from '@/i18n';
import { LocaleProvider } from '@/i18n/react';
import { skillCommand, skillRepository } from '@/pages/home/model';
import { copyTextToClipboard } from '@/shared/lib/clipboard';

import { SkillPage } from './SkillPage';

vi.mock('@/shared/lib/clipboard', () => ({
  copyTextToClipboard: vi.fn().mockResolvedValue(undefined),
}));

afterEach(async () => {
  await setAppLocale('en-US');
  vi.clearAllMocks();
});

it.each(['en-US', 'zh-CN', 'zh-TW', 'ja-JP', 'ko-KR'] as const)(
  'copies the install command and localized prompt in %s',
  async (locale) => {
    await setAppLocale(locale);
    const user = userEvent.setup();
    render(
      <LocaleProvider>
        <SkillPage />
      </LocaleProvider>,
    );
    const command = screen.getByRole('article').querySelector('pre.nsh[data-language="bash"]');
    expect(command).toHaveAttribute('dir', 'ltr');
    expect(command?.textContent).toBe(skillCommand);
    const prompt = screen.getByRole('blockquote').textContent;
    const [install, example] = screen.getAllByRole('button');
    await user.click(install!);
    expect(copyTextToClipboard).toHaveBeenLastCalledWith(skillCommand);
    await user.click(example!);
    expect(prompt).toContain('Virgo Design');
    expect(copyTextToClipboard).toHaveBeenLastCalledWith(prompt);
    expect(screen.getByRole('link', { name: 'virgo-galaxy/virgo-design' })).toHaveAttribute(
      'href',
      skillRepository,
    );
    expect(screen.getByRole('link', { name: 'SKILL.md' })).toHaveAttribute(
      'href',
      '/skills/virgo-design/SKILL.md',
    );
  },
);
