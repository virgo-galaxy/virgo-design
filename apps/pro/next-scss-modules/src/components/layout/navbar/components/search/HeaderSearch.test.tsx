// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router';
import { expect, it } from 'vitest';

import { i18nInstance } from '@/i18n';
import { canVisitRoute } from '@/routes';

import { HeaderSearch } from './HeaderSearch';
import { searchPages } from './page-search';

function Destination() {
  return <output>{useLocation().pathname}</output>;
}

it('includes only accessible routes with concrete paths', () => {
  const paths = (role: string) =>
    searchPages((key) => canVisitRoute({ role }, key)).map((page) => page.path);
  expect(paths('admin')).toContain('/result/success');
  expect(paths('manager')).toContain('/work/tasks/new');
  expect(paths('manager')).not.toContain('/result/success');
  expect(paths('member')).not.toContain('/work/tasks/new');
  expect(paths('member')).toContain('/work/task-cards');
  expect(paths('admin').every((path) => !/[:*]/.test(path))).toBe(true);
});

it('searches Japanese and English labels and navigates on confirmation', async () => {
  await i18nInstance.changeLanguage('ja-JP');
  render(
    <MemoryRouter>
      <HeaderSearch canVisit={(key) => canVisitRoute({ role: 'member' }, key)} />
      <Destination />
    </MemoryRouter>,
  );
  fireEvent.keyDown(window, { ctrlKey: true, key: 'k' });
  const input = await screen.findByRole('combobox', { name: 'ページを検索' });
  fireEvent.change(input, { target: { value: 'success' } });
  expect(await screen.findByText('該当するページがありません')).toBeVisible();
  for (const value of ['プロジェクト', 'projects']) {
    fireEvent.change(input, { target: { value } });
    expect(await screen.findByRole('option', { name: 'プロジェクト' })).toBeVisible();
  }
  fireEvent.keyDown(input, { key: 'Enter' });
  await waitFor(() => expect(screen.getByRole('status').textContent).toBe('/work/projects'));
});
