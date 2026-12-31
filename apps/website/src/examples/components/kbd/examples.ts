import type { ComponentExampleDefinition } from '@/components/docs/ComponentExample';
import { createExampleSource } from '@/examples/components/create-example-source';

import KbdShortcutExample from './KbdShortcutExample';
import source from './KbdShortcutExample.tsx?raw';

import styleSource from './KbdShortcutExample.module.scss?virgo-raw';

export const kbdExamples = {
  actions: {
    id: 'kbd-shortcut',
    title: 'Shortcut combinations',
    titleTranslationKey: 'components.kbd.actions',
    description: 'Group keys with a shared size and give symbolic combinations an accessible name.',
    descriptionTranslationKey: 'components.kbd.exampleDescription',
    Component: KbdShortcutExample,
    source: createExampleSource(source),
    styleSource,
  },
} as const satisfies Readonly<Record<string, ComponentExampleDefinition>>;
