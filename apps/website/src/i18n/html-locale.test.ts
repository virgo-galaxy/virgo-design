import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.restoreAllMocks();
  window.history.replaceState({}, '', '/');
  window.localStorage.clear();
  document.documentElement.lang = 'en-US';
});

it('opens localized documentation in the requested language without overwriting preferences', async () => {
  window.localStorage.setItem('virgo-design-locale', 'en-US');
  window.history.replaceState({}, '', '/zh-CN/components/dialog');
  vi.resetModules();
  const { i18nInstance, localeReady } = await import('./runtime');
  await localeReady;
  expect(i18nInstance.language).toBe('zh-CN');
  expect(document.documentElement.lang).toBe('zh-CN');
  expect(window.localStorage.getItem('virgo-design-locale')).toBe('en-US');
});

it('starts from HTML and switches language when browser storage is denied', async () => {
  document.documentElement.lang = 'zh-CN';
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new Error('Storage denied');
  });
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('Storage denied');
  });
  vi.resetModules();

  const { i18nInstance, setAppLocale } = await import('./runtime');

  expect(i18nInstance.language).toBe('zh-CN');

  await setAppLocale('en-US');

  expect(i18nInstance.language).toBe('en-US');
  expect(document.documentElement.lang).toBe('en-US');
});

it.each([null, 'en-US'] as const)(
  'uses the HTML default unless the user has saved preference %s',
  async (saved) => {
    window.localStorage.clear();
    document.documentElement.lang = 'zh-CN';
    if (saved) window.localStorage.setItem('virgo-design-locale', saved);
    vi.resetModules();
    const { i18nInstance } = await import('./runtime');
    expect(i18nInstance.language).toBe(saved ?? 'zh-CN');
    expect(document.documentElement.lang).toBe(saved ?? 'zh-CN');
  },
);

it.each(['en-US', 'zh-CN', 'zh-TW', 'ja-JP', 'ko-KR'])(
  'opens a standalone example in %s without changing the saved preference',
  async (locale) => {
    const saved = locale === 'en-US' ? 'ko-KR' : 'en-US';
    window.localStorage.setItem('virgo-design-locale', saved);
    window.history.replaceState({}, '', '/examples/select-keyboard?theme=dark&locale=' + locale);
    vi.resetModules();
    const { localeReady } = await import('./runtime');
    await localeReady;
    expect(document.documentElement.lang).toBe(locale);
    expect(window.localStorage.getItem('virgo-design-locale')).toBe(saved);
  },
);

it.each([
  '/examples/select-keyboard?locale=invalid',
  '/examples/select-keyboard',
  '/components/select?locale=ko-KR',
])('keeps the saved language at %s', async (path) => {
  window.localStorage.setItem('virgo-design-locale', 'zh-CN');
  window.history.replaceState({}, '', path);
  vi.resetModules();
  const { localeReady } = await import('./runtime');
  await localeReady;
  expect(document.documentElement.lang).toBe('zh-CN');
});
