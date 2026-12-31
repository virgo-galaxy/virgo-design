import type { BackendModule } from 'i18next';

const translations = {
  'zh-TW': () => import('./zh-TW'),
  'ja-JP': () => import('./ja-JP'),
  'ko-KR': () => import('./ko-KR'),
};

export const localeBackend: BackendModule = {
  type: 'backend',
  init() {
    /* Static chunks require no setup. */
  },
  read(language, _namespace, callback) {
    if (language !== 'zh-TW' && language !== 'ja-JP' && language !== 'ko-KR') {
      callback(null, {});
      return;
    }
    void translations[language]().then(
      (module) => callback(null, module.messages),
      (error: unknown) =>
        callback(error instanceof Error ? error : new Error(String(error)), false),
    );
  },
};
