import type { ComponentMetadata } from '../../metadata/ComponentMetadata';

export const kbdMetadata = {
  name: 'Kbd',
  package: '@virgo-design/ui',
  category: 'Data Display',
  description: 'Displays keyboard keys and shortcut combinations.',
  import: "import { Kbd } from '@virgo-design/ui';",
  sizes: [
    { name: 'small', description: 'Compact hints in controls.' },
    { name: 'medium', description: 'Standalone keys.' },
  ],
  states: ['default'],
  anatomy: [
    { name: 'key', description: 'Native kbd element.' },
    { name: 'group', description: 'Related keys with a shared size.' },
  ],
  capabilities: { group: true, nativeSemantics: true },
  accessibility: [
    'Name symbolic shortcuts with aria-label on Kbd.Group. Keep shortcut handling in the application.',
  ],
  examples: [],
} as const satisfies ComponentMetadata;
