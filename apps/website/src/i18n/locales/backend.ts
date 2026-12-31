import type { BackendModule } from 'i18next';

const loaders = {
  translation: {
    'zh-TW': () => import('./zh-TW'),
    'ja-JP': () => import('./ja-JP'),
    'ko-KR': () => import('./ko-KR'),
  },
  componentApi: {
    'zh-TW': () => import('./components/zh-TW'),
    'ja-JP': () => import('./components/ja-JP'),
    'ko-KR': () => import('./components/ko-KR'),
  },
  primitiveApi: {
    'zh-TW': () => import('./primitives/zh-TW'),
    'ja-JP': () => import('./primitives/ja-JP'),
    'ko-KR': () => import('./primitives/ko-KR'),
  },
};

export const localeBackend: BackendModule = {
  type: 'backend',
  init() {
    /* Static chunks require no setup. */
  },
  read(language, namespace, callback) {
    if (language !== 'zh-TW' && language !== 'ja-JP' && language !== 'ko-KR') {
      callback(null, {});
      return;
    }
    const group =
      namespace === 'componentApi' || namespace === 'primitiveApi' ? namespace : 'translation';
    void loaders[group][language]().then(
      (module) => callback(null, module.messages),
      (error: unknown) =>
        callback(error instanceof Error ? error : new Error(String(error)), false),
    );
  },
};
