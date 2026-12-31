import '@/i18n/runtime';

import { render, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';

import {
  documentationOrigin as origin,
  markdownPath,
  routeUrl,
  structuredData,
} from '@/shared/routes/documentation';

import { DocumentHead } from './DocumentHead';

afterEach(() => {
  vi.unstubAllGlobals();
  document.head.querySelectorAll('[data-test-head]').forEach((node) => node.remove());
});

it('uses unprefixed English URLs and distinct localized landing pages', () => {
  expect(routeUrl('/', 'en-US')).toBe('/');
  expect(routeUrl('/', 'ja-JP')).toBe('/ja-JP');
  expect(markdownPath('/', 'zh-CN')).toBe('/docs/zh-CN/getting-started.md');
  expect(markdownPath('/components/button')).toBe('/docs/components/button.md');
});

it('keeps the website name distinct from the localized home title', () => {
  const title = 'Virgo Design — React 元件庫與設計系統';
  expect(structuredData('/', 'zh-TW', { title, description: 'React UI' })).toMatchObject({
    '@type': 'WebSite',
    name: 'Virgo Design',
    headline: title,
    url: origin + '/zh-TW',
    inLanguage: 'zh-TW',
  });
});

it('updates the canonical URL, language links and structured data after navigation', async () => {
  const title = 'Button · Components · Virgo Design';
  const description = 'Trigger an action';
  const url = origin + '/components/button';
  document.head.insertAdjacentHTML(
    'beforeend',
    `
    <title data-test-head>Virgo Design</title>
    <link data-test-head rel="canonical" href="${origin}/">
    <link data-test-head hreflang="ko-KR">
    <link data-test-head hreflang="x-default">
    <link data-test-head type="text/markdown">
    <meta data-test-head name="description">
    <script data-test-head type="application/ld+json">{}</script>
  `,
  );
  const request = vi
    .fn()
    .mockResolvedValue(Response.json({ '/components/button': { title, description } }));
  vi.stubGlobal('fetch', request);
  render(
    <MemoryRouter initialEntries={['/components/button?theme=dark#api']}>
      <DocumentHead />
    </MemoryRouter>,
  );
  await waitFor(() => expect(document.title).toBe(title));
  expect(request).toHaveBeenCalledWith('/docs/routes/en-US.json');
  expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute('href', url);
  expect(document.querySelector('link[hreflang="ko-KR"]')).toHaveAttribute(
    'href',
    origin + '/ko-KR/components/button',
  );
  expect(document.querySelector('link[hreflang="x-default"]')).toHaveAttribute('href', url);
  expect(document.querySelector('link[type="text/markdown"]')).toHaveAttribute(
    'href',
    origin + '/docs/components/button.md',
  );
  expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
    'content',
    description,
  );
  const schema = document.querySelector('script[type="application/ld+json"]');
  expect(JSON.parse(schema!.textContent!)).toMatchObject({
    '@type': 'TechArticle',
    url,
    inLanguage: 'en-US',
    headline: title,
  });
});
