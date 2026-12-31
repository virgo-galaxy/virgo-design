import type { TFunction } from 'i18next';

export function translateApiDescription(
  t: TFunction,
  translationKey: string,
  fallback: string,
): string {
  const namespace = translationKey.startsWith('components.') ? 'componentApi' : 'primitiveApi';
  return (
    t(translationKey as never, { ns: [namespace, 'translation'], defaultValue: fallback }) ||
    fallback
  );
}
