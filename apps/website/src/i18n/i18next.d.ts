import 'i18next';

import type { enUS } from './registry';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: {
      translation: typeof enUS;
      componentApi: Record<string, string>;
      primitiveApi: Record<string, string>;
    };
    returnNull: false;
  }
}
