import { afterEach, expect, it, vi } from 'vitest';

import { loadThemeStyles } from './load-styles';
import { themePresets } from './registry';

afterEach(() => vi.unstubAllGlobals());

it('loads every scoped preset without switching the current theme', async () => {
  const previous = document.documentElement.dataset.virgoTheme;
  await Promise.all(themePresets.map(({ id }) => loadThemeStyles(id)));
  expect(document.documentElement.dataset.virgoTheme).toBe(previous);
});

it('leaves custom themes and server rendering to the application', async () => {
  await expect(loadThemeStyles('custom')).resolves.toBeUndefined();
  await expect(loadThemeStyles('constructor')).resolves.toBeUndefined();
  vi.stubGlobal('document', undefined);
  await expect(loadThemeStyles('glass')).resolves.toBeUndefined();
});
