import { afterEach, describe, expect, it } from 'vitest';

import { componentsApiZhCN } from '@/features/components/api-description-locales';
import { primitivesApiZhCN } from '@/features/primitives/api-description-locales';
import { componentApiReference, primitiveApiReference } from '@/generated/api-reference.generated';

import { collectApiDescriptionResources } from './api-description-resources';
import { i18nInstance, setAppLocale } from './runtime';
import { translateApiDescription } from './translate-api-description';

const entries = [componentApiReference, primitiveApiReference]
  .flatMap((registry) =>
    Object.values(registry).flatMap((doc) =>
      doc.declarations.flatMap((declaration) => [declaration, ...declaration.properties]),
    ),
  )
  .filter((entry) => entry.description.trim());

afterEach(async () => {
  await setAppLocale('en-US');
});

describe('API description translations', () => {
  it('keeps Chinese keys in sync with canonical API metadata', () => {
    const keys = (resources: Record<string, { api: Record<string, string> }>) =>
      Object.entries(resources)
        .flatMap(([slug, entry]) => Object.keys(entry.api).map((key) => slug + '.' + key))
        .sort();
    expect(keys(componentsApiZhCN)).toEqual(
      keys(collectApiDescriptionResources(componentApiReference)),
    );
    expect(keys(primitivesApiZhCN)).toEqual(
      keys(collectApiDescriptionResources(primitiveApiReference)),
    );
  });

  it.each(['zh-CN', 'zh-TW', 'ja-JP', 'ko-KR'] as const)(
    'resolves canonical JSDoc in English and overrides in %s',
    async (locale) => {
      expect(entries.length).toBeGreaterThan(0);
      await setAppLocale('en-US');
      for (const entry of entries)
        expect(
          translateApiDescription(
            i18nInstance.t,
            entry.descriptionTranslationKey,
            entry.description,
          ),
        ).toBe(entry.description);
      await i18nInstance.loadNamespaces(['componentApi', 'primitiveApi']);
      await setAppLocale(locale);
      for (const entry of entries) {
        const description = translateApiDescription(
          i18nInstance.t,
          entry.descriptionTranslationKey,
          entry.description,
        );
        expect(description, entry.descriptionTranslationKey).not.toBe(entry.description);
        expect(description.trim(), entry.descriptionTranslationKey).not.toBe('');
        expect(description, entry.descriptionTranslationKey).not.toBe(
          entry.descriptionTranslationKey,
        );
      }
    },
  );
});
